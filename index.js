require('./db/config');
const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const User = require('./db/user');
const problemset = require('./db/problemset');
const cheerio = require('cheerio');
const axios = require('axios');
const cloudinary = require('cloudinary').v2;
const platformRoutes = require('./routes/platform.routes');
const multer = require('multer');
const cron = require('node-cron');
const morgan = require('morgan');
const jwtKey = process.env.JWT_PASS;
const blogModel = require('./db/blog');
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:3000",
    },
});

io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("send_message", (data) => {
        console.log(data);
        socket.broadcast.emit("receive_message", data);
    });
});

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(morgan("common"));

// Cloudinary config
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Login
app.post('/login', async (req, res) => {
    if (req.body.email && req.body.password) {
        let user = await User.find(req.body).select("-password");
        if (user.length) {
            const token = jwt.sign({ username: user[0]._id }, jwtKey, { expiresIn: "10d" });
            res.send({ username: user[0].opusername, auth: token });
        } else {
            res.send({ result: "No user found 1" });
        }
    } else {
        res.send({ result: "No user found 2" });
    }
});

// Register
app.get('/register/:opusername', async (req, res) => {
    let result = await User.find({ "opusername": req.params.opusername });
    res.send(result.length > 0 ? false : true);
});

app.post('/register', async (req, res) => {
    let user = new User(req.body);
    let result = await user.save();
    res.send({ result });
});

// Profile
app.get('/profile/:opusername', async (req, res) => {
    let result = await User.find({ "opusername": req.params.opusername });
    res.send(result.length > 0 ? result : true);
});

// Messaging
app.post('/messaging', verifyToken, async (req, res) => {
    return res.send({ "val": "Here is all messages" });
});

// Sort & Rank
function sortAndAddRank(users) {
    users.sort((a, b) => b.rating - a.rating);
    let count = 1;
    return users.map((data) => ({ ...data, rank: count++ }));
}

// Platform Rating Fetchers
async function getCF(username) {
    try {
        if (!username) return 0;
        const url = `https://codeforces.com/api/user.info?handles=${username}`;
        let { data } = await axios.get(url);
        if (data.status !== "OK") return 0;
        return data.result[0].maxRating || 0;
    } catch {
        return 0;
    }
}

async function getCC(username) {
    try {
        if (!username) return 0;
        const url = `https://www.codechef.com/users/${username}`;
        const { data: html } = await axios.get(url);
        const $ = cheerio.load(html);
        const rating = $('.rating-number').text().slice(0, 4);
        if (!rating) return 0;
        return Number(rating) || 0;
    } catch {
        return 0;
    }
}

async function getLC(username) {
    try {
        if (!username) return 0;
        const url = `https://leetcode.com/${username}`;
        const { data: html } = await axios.get(url);
        const $ = cheerio.load(html);
        let details = $('.rating-contest-graph').prev().first().text().toString();
        let rating = details.slice(14, 19).replace(",", "");
        return Number(rating) || 0;
    } catch {
        return 0;
    }
}

async function getAT(username) {
    try {
        if (!username) return 0;
        const url = `https://atcoder.jp/users/${username}`;
        const { data: html } = await axios.get(url);
        const $ = cheerio.load(html);
        const rating = $('[id=user-nav-tabs]').eq(1).next().find('tbody tr').eq(1).find('td span').first().text().toString();
        return Number(rating) || 0;
    } catch {
        return 0;
    }
}

function getHR(username) {
    return 0;
}

// Update Ratings
async function updateRating() {
    const currentDate = new Date();
    let formattedDate = currentDate.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
    console.log(`Ratings last updated: ${formattedDate}`);

    let users = await User.find({});
    for (let user of users) {
        let cfRating = await getCF(user.cf);
        let ccRating = await getCC(user.cc);
        let LCRating = await getLC(user.sp);
        let atRating = await getAT(user.at);
        let hrRating = getHR(user.hr);

        await User.updateOne(
            { _id: user._id },
            {
                ...user._doc,
                cfrating: cfRating,
                ccrating: ccRating,
                sprating: LCRating,
                atrating: atRating,
                hrrating: hrRating,
                lastupdate: formattedDate,
            }
        );
    }
}

app.get('/ratings', async (req, res) => {
    try {
        let users = await User.find({});
        let userWithRating = users.map(user => {
            let val = Math.max(user.cfrating, Number(user.ccrating) - 612, Number(user.atrating) + 222, Number(user.sprating) - 317);
            if (val <= 300) val = 0;
            return { ...user._doc, rating: val };
        });
        res.send(sortAndAddRank(userWithRating));
    } catch (e) {
        res.send(e);
    }
});

// Verify Token
function verifyToken(req, res, next) {
    let token = req.headers['authorization'];
    if (token) {
        try {
            token = token.split(' ')[1];
            const decoded = jwt.verify(token, jwtKey);
            req._id = decoded.username;
            next();
        } catch {
            res.status(401).send({ result: "Invalid token" });
        }
    } else {
        res.status(406).send({ result: "Please add token with headers" });
    }
}

// Cron job
cron.schedule('0 */4 * * *', updateRating);

// Problemset
app.post('/problemset/postproblem', async (req, res) => {
    let ps = new problemset(req.body);
    ps = await ps.save();
    res.send(ps);
});

app.get('/problemset', async (req, res) => {
    let ps = await problemset.find({});
    res.send(ps);
});

const upload = multer({ storage: multer.memoryStorage() });

// Blog
app.get('/blog', async (req, res) => {
    try {
        const blogList = await blogModel.find({});
        const newList = [];
        for (const blog of blogList) {
            const user = await User.findById(blog.userid);
            newList.push({ ...blog._doc, name: user.name });
        }
        newList.sort((a, b) => b.createdAt - a.createdAt);
        res.send(newList);
    } catch {
        res.send("Not able to fetch blogs");
    }
});

app.post('/blog', verifyToken, async (req, res) => {
    try {
        const { title, description, files } = req.body;
        const userid = req._id;
        let image = await cloudinary.uploader.upload(files, { folder: "posts" });
        const newBlog = new blogModel({ userid, title, description, imagelink: { url: image.url, public_id: image.public_id } });
        await newBlog.save();
        res.status(201).send(newBlog);
    } catch {
        res.status(500).send("Could not create post");
    }
});

app.post('/blog/like', verifyToken, async (req, res) => {
    const { _id } = req.body;
    let userid = req._id;
    let givenPost = await blogModel.findOne({ _id });
    if (givenPost.like.includes(userid)) {
        givenPost.like = givenPost.like.filter(id => id !== userid);
    } else {
        givenPost.like.push(userid);
    }
    await givenPost.save();
    res.send({ likeCount: givenPost.like.length });
});

app.post('/problemset/changestatus', async (req, res) => {
    let { user, link } = req.body;
    let dataContainLink = await problemset.findOne({ link });
    if (dataContainLink.status.includes(user)) {
        dataContainLink.status = dataContainLink.status.filter(name => name !== user);
        await dataContainLink.save();
        res.send(false);
    } else {
        dataContainLink.status.push(user);
        await dataContainLink.save();
        res.send(true);
    }
});

// Root
app.get('/', (req, res) => {
    res.send("Server is up and running");
});

httpServer.listen(5000, () => {
    console.log("Server is running on port 5000");
});
