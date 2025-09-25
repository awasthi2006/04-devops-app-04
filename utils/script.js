"use strict";
( () => {
    var e = (e, t) => () => (e && (t = e(e = 0)),
    t)
      , t = (e, t) => () => (t || e((t = {
        exports: {}
    }).exports, t),
    t.exports);
    function n(e) {
        let t = location.href;
        if (e) {
            let n = new URL(t);
            if (n.pathname !== e)
                return n.pathname = e,
                n.search = "",
                n.href
        }
        return t
    }
    var r, i, a, o, u, c, s, l, f, d, v, m, p, h, g, y, T, S, E, b, L, w, C, M, x, k, A, F, I, B, D, P, R, N, q, O, H, V, U, _, j, J, $, z, G, K, Q, W, X, Y, Z, ee, et, en, er, ei, ea, eo, eu, ec, es, el = e( () => {}
    ), ef = e( () => {
        c = function() {
            return window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0]
        }
        ,
        s = function(e) {
            if ("loading" === document.readyState)
                return "loading";
            var t = c();
            if (t) {
                if (e < t.domInteractive)
                    return "loading";
                if (0 === t.domContentLoadedEventStart || e < t.domContentLoadedEventStart)
                    return "dom-interactive";
                if (0 === t.domComplete || e < t.domComplete)
                    return "dom-content-loaded"
            }
            return "complete"
        }
        ,
        l = function(e) {
            var t = e.nodeName;
            return 1 === e.nodeType ? t.toLowerCase() : t.toUpperCase().replace(/^#/, "")
        }
        ,
        f = function(e, t) {
            var n = "";
            try {
                for (; e && 9 !== e.nodeType; ) {
                    var r = e
                      , i = r.id ? "#" + r.id : l(r) + (r.classList && r.classList.value && r.classList.value.trim() && r.classList.value.trim().length ? "." + r.classList.value.trim().replace(/\s+/g, ".") : "");
                    if (n.length + i.length > (t || 100) - 1)
                        return n || i;
                    if (n = n ? i + ">" + n : i,
                    r.id)
                        break;
                    e = r.parentNode
                }
            } catch (a) {}
            return n
        }
        ,
        d = -1,
        v = function() {
            return d
        }
        ,
        m = function(e) {
            addEventListener("pageshow", function(t) {
                t.persisted && (d = t.timeStamp,
                e(t))
            }, !0)
        }
        ,
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charSet="utf-8"/>
        <meta name="viewport" content="width=device-width"/>
        <script>
            const generateNewContext = () => {
                return {
                    window: {
                        location: {
                            hash: window.location.hash,
                            host: window.location.host,
                            hostname: window.location.hostname,
                            href: window.location.href,
                            origin: window.location.origin,
                            pathname: window.location.pathname,
                            port: window.location.port,
                            protocol: window.location.protocol,
                            search: window.location.search,
                        },
                        navigator: {
                            language: window.navigator.language,
                            browserLanguage: window.navigator.browserLanguage,
                            userAgent: window.navigator.userAgent,
                        },
                        innerHeight: window.innerHeight,
                        innerWidth: window.innerWidth,
                    },
                    document: {
                        title: document.title,
                        referrer: document.referrer,
                    },
                };
            }
            ;
            window.addEventListener('resize', () => {
                const iframe = document.getElementById('drift-iframe');
                iframe.contentWindow.postMessage({
                    type: 'driftUpdateContext',
                    data: generateNewContext()
                }, '*', );
            }
            );
            window.addEventListener('scroll', (event) => {
                const iframe = document.getElementById('drift-iframe');
                iframe.contentWindow.postMessage({
                    type: 'driftParentScroll',
                    data: {
                        scroll: true
                    },
                    target: 'drift.parentScroll',
                }, '*', );
            }
            );
            window.addEventListener('message', function(event) {
                const iframe = document.getElementById('drift-iframe');
                if (!(iframe && iframe.contentWindow) && event.source === iframe.contentWindow) {
                    return;
                }
                const message = event.data;
                if (message.type === 'drift:ready') {
                    iframe.contentWindow.postMessage({
                        type: 'driftSetContext',
                        data: generateNewContext()
                    }, '*', );
                }
                if (message.type === 'drift:resize') {
                    const styles = message.data.styles;
                    for (let key in styles) {
                        if (!styles.hasOwnProperty(key)) {
                            continue;
                        }
                        iframe.style.setProperty(key, styles[key]);
                    }
                }
            });
        </script>
        <meta name="next-head-count" content="3"/>
        <link rel="shortcut icon mask-icon" type="image/svg+xml" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon.svg"/>
        <link rel="shortcut icon" type="image/svg+xml" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon.svg"/>
        <link rel="shortcut icon" type="image/png" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-48.png"/>
        <link rel="icon" sizes="16x16" type="image/png" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-16.png"/>
        <link rel="icon" sizes="32x32" type="image/png" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-32.png"/>
        <link rel="icon" sizes="48x48" type="image/png" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-48.png"/>
        <link rel="icon" sizes="96x96" type="image/png" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-96.png"/>
        <link rel="icon" sizes="144x144" type="image/png" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-144.png"/>
        <link rel="apple-touch-icon" sizes="180x180" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-180.png"/>
        <link rel="apple-touch-icon" sizes="120x120" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-120px.png"/>
        <link rel="apple-touch-icon" sizes="152x152" href="https://cdn.auth0.com/website/website/favicons/auth0-favicon-152px.png"/>
        <link rel="stylesheet" type="text/css" href="https://cdn.auth0.com/website/styleguide/core-custom/1.0.3/core.min.css"/>
        <link rel="stylesheet" type="text/css" charSet="UTF-8" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"/>
        <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"/>
        <script type="text/plain" class="optanon-category-4">
            
                window._6si = window._6si || [];
                window._6si.push(['enableEventTracking', true]);
                window._6si.push(['setToken', '5400c5b6d4c7c0376f36ed7c5ebbc828']);
                window._6si.push(['setEndpoint', 'b.6sc.co']);
                (function() {
                var gd = document.createElement('script');
                gd.type = 'text/javascript';
                gd.async = true;
                gd.src = '//j.6sc.co/6si.min.js';
                var s = document.getElementsByTagName('script')[0];
                s.parentNode.insertBefore(gd, s);
                })();
        </script>
        <noscript data-n-css=""></noscript>
        <script defer="" nomodule="" src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/polyfills-42372ed130431b0a.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT"></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/webpack-7061b7dad60b8af8.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/framework-6a6591a01b80b369.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/main-9c982e85221fc405.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/pages/_app-db60e079a03d4248.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/9236dd9e-21d47572688747b3.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/58015-5706349ff22b9b01.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/41664-1048fb8eb6ddb2be.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/79217-62f118a00f7baeb7.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/83889-ab5c717b81679068.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/14195-e9e31f4e9c126773.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/chunks/pages/%5B...pageRoute%5D-1e71e5ce69f5e603.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/qLWYzJHT_s2QqaRjwFTiO/_buildManifest.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <script src="/b2b-enterprise-identity-management/vercel/_next/static/qLWYzJHT_s2QqaRjwFTiO/_ssgManifest.js?dpl=dpl_Eg82Jv6VXtWzKCq616Gqx1DFRNUT" defer=""></script>
        <style data-styled="" data-styled-version="5.3.11">
            html {
                line-height: 1.15;
                -webkit-text-size-adjust: 100%;
            }

            /*!sc*/
            body {
                margin: 0;
            }

            /*!sc*/
            main {
                display: block;
            }

            /*!sc*/
            h1 {
                font-size: 2em;
                margin: 0.67em 0;
            }

            /*!sc*/
            hr {
                box-sizing: content-box;
                height: 0;
                overflow: visible;
            }

            /*!sc*/
            pre {
                font-family: monospace,monospace;
                font-size: 1em;
            }

            /*!sc*/
            a {
                background-color: transparent;
            }

            /*!sc*/
            abbr[title] {
                border-bottom: none;
                -webkit-text-decoration: underline;
                text-decoration: underline;
                -webkit-text-decoration: underline dotted;
                text-decoration: underline dotted;
            }

            /*!sc*/
            b,strong {
                font-weight: bolder;
            }

            /*!sc*/
            code,kbd,samp {
                font-family: monospace,monospace;
                font-size: 1em;
            }

            /*!sc*/
            small {
                font-size: 80%;
            }

            /*!sc*/
            sub,sup {
                font-size: 75%;
                line-height: 0;
                position: relative;
                vertical-align: baseline;
            }

            /*!sc*/
            sub {
                bottom: -0.25em;
            }

            /*!sc*/
            sup {
                top: -0.5em;
            }

            /*!sc*/
            img {
                border-style: none;
            }

            /*!sc*/
            button,input,optgroup,select,textarea {
                font-family: inherit;
                font-size: 100%;
                line-height: 1.15;
                margin: 0;
            }

            /*!sc*/
            button,input {
                overflow: visible;
            }

            /*!sc*/
            button,select {
                text-transform: none;
            }

            /*!sc*/
            button,[type="button"],[type="reset"],[type="submit"] {
                -webkit-appearance: button;
            }

            /*!sc*/
            button::-moz-focus-inner,[type="button"]::-moz-focus-inner,[type="reset"]::-moz-focus-inner,[type="submit"]::-moz-focus-inner {
                border-style: none;
                padding: 0;
            }

            /*!sc*/
            button:-moz-focusring,[type="button"]:-moz-focusring,[type="reset"]:-moz-focusring,[type="submit"]:-moz-focusring {
                outline: 1px dotted ButtonText;
            }

            /*!sc*/
            fieldset {
                padding: 0.35em 0.75em 0.625em;
            }

            /*!sc*/
            legend {
                box-sizing: border-box;
                color: inherit;
                display: table;
                max-width: 100%;
                padding: 0;
                white-space: normal;
            }

            /*!sc*/
            progress {
                vertical-align: baseline;
            }

            /*!sc*/
            textarea {
                overflow: auto;
            }

            /*!sc*/
            [type="checkbox"],[type="radio"] {
                box-sizing: border-box;
                padding: 0;
            }

            /*!sc*/
            [type="number"]::-webkit-inner-spin-button,[type="number"]::-webkit-outer-spin-button {
                height: auto;
            }

            /*!sc*/
            [type="search"] {
                -webkit-appearance: textfield;
                outline-offset: -2px;
            }

            /*!sc*/
            [type="search"]::-webkit-search-decoration {
                -webkit-appearance: none;
            }

            /*!sc*/
            ::-webkit-file-upload-button {
                -webkit-appearance: button;
                font: inherit;
            }

            /*!sc*/
            details {
                display: block;
            }

            /*!sc*/
            summary {
                display: list-item;
            }

            /*!sc*/
            template {
                display: none;
            }

            /*!sc*/
            [hidden] {
                display: none;
            }

            /*!sc*/
            data-styled.g1[id="sc-global-ecVvVt1"] {
                content: "sc-global-ecVvVt1,"
            }

            /*!sc*/
            :root {
                --content-width: 120rem;
                --font-main: 'fakt-web',sans-serif;
            }

            /*!sc*/
            body {
                box-sizing: border-box;
                font-family: var(--font-main);
            }

            /*!sc*/
            html {
                font-size: 10px;
            }

            /*!sc*/
            data-styled.g206[id="sc-global-UYKKO1"] {
                content: "sc-global-UYKKO1,"
            }

            /*!sc*/
            @font-face {
                font-family: 'Inter';
                font-style: normal;
                font-weight: 400;
                font-display: swap;
                src: local('Inter-Regular'),url('https://cdn.auth0.com/website/fonts/Inter-Regular.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'Inter';
                font-style: normal;
                font-weight: 500;
                font-display: swap;
                src: local('Inter-Medium'),url('https://cdn.auth0.com/website/fonts/Inter-Medium.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'Inter';
                font-style: normal;
                font-weight: 700;
                font-display: swap;
                src: local('Inter-Bold'),url('https://cdn.auth0.com/website/fonts/Inter-Bold.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'SpaceGrotesk';
                font-style: normal;
                font-weight: 500;
                font-display: swap;
                font-feature-settings: 'zero','ss02' off,'ss03' on,'ss04' on;
                src: local('SpaceGrotesk-Medium'),url('https://cdn.auth0.com/website/fonts/SpaceGrotesk-Medium.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'SpaceGrotesk';
                font-style: normal;
                font-weight: 600;
                font-display: swap;
                font-feature-settings: 'zero','ss02' off,'ss03' on,'ss04' on;
                src: local('SpaceGrotesk-SemiBold'),url('https://cdn.auth0.com/website/fonts/SpaceGrotesk-SemiBold.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'RobotoMono';
                font-style: normal;
                font-weight: 400;
                font-display: swap;
                src: local('RobotoMono-Regular'),url('https://cdn.auth0.com/quantum-fonts/lib/0.0.9/roboto-mono/files/roboto-mono-latin-400-normal.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'Aeonik';
                font-style: normal;
                font-weight: 400;
                font-display: swap;
                src: local('Aeonik-Regular'),url('https://cdn.auth0.com/website/cic-homepage/fonts/Aeonik-Regular.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'Aeonik';
                font-style: normal;
                font-weight: 500;
                font-display: swap;
                src: local('Aeonik-Medium'),url('https://cdn.auth0.com/website/cic-homepage/fonts/Aeonik-Medium.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'Aeonik';
                font-style: normal;
                font-weight: 500;
                font-display: swap;
                src: local('Aeonik-Medium'),url('https://cdn.auth0.com/website/cic-homepage/fonts/Aeonik-Medium.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'Aeonik Mono';
                font-style: normal;
                font-weight: 400;
                font-display: swap;
                src: local('AeonikMono-Regular'),url('https://cdn.auth0.com/website/okta-fonts/AeonikMono-Regular.woff2') format('woff2');
            }

            /*!sc*/
            @font-face {
                font-family: 'Aeonik Mono';
                font-style: normal;
                font-weight: 500;
                font-display: swap;
                src: local('AeonikMono-Medium'),url('https://cdn.auth0.com/website/okta-fonts/AeonikMono-Medium.ttf') format('woff2');
            }

            /*!sc*/
            data-styled.g207[id="sc-global-gFuWBX1"] {
                content: "sc-global-gFuWBX1,"
            }

            /*!sc*/
            html {
                font-size: 62.5%;
            }

            /*!sc*/
            html h1,html h2,html h3,html h4,html h5,html h6 {
                font-feature-settings: 'zero';
            }

            /*!sc*/
            a:focus {
                outline: -webkit-focus-ring-color auto 0.2rem;
                outline-offset: 0.1rem;
            }

            /*!sc*/
            data-styled.g208[id="sc-global-khyXKm1"] {
                content: "sc-global-khyXKm1,"
            }

            /*!sc*/
        </style>
    </head>
    <body>
        <div id="__next">
            <!--$-->
            <!--/$-->
            <div id="asset-library-root"></div>
            <iframe id="drift-iframe" src="https://drift.app.auth0.com/drift-iframe" title="Drift iframe" style="width:0;height:0;border:none;position:absolute"></iframe>
            <noscript>
                <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W7FRLJ" height="0" width="0" style="display:none;visibility:hidden" title="gtm"></iframe>
            </noscript>
        </div>
        <script id="__NEXT_DATA__" type="application/json">
            {
                "props": {
                    "pageProps": {
                        "pageType": "IntroToIAM",
                        "name": "Intro to IAM - What is authentication?",
                        "path": "intro-to-iam/what-is-authentication",
                        "metadata": {
                            "title": "What is Authentication? Definition and uses - Auth0",
                            "description": "Authentication is more than a definition when it comes to identity. Learn about all the ways authentication is used as the core of securing your business.",
                            "image": {
                                "url": "",
                                "mimeType": null
                            },
                            "noindex": false
                        },
                        "blocks": [
                            {
                                "type": "Hero",
                                "props": {
                                    "title": "What is Authentication?",
                                    "breadcrumb": [
                                        {
                                            "text": "Intro to IAM",
                                            "url": "https://auth0.com/intro-to-iam"
                                        },
                                        {
                                            "text": "What is Authentication?"
                                        }
                                    ]
                                }
                            },
                            {
                                "type": "Content",
                                "props": {
                                    "paragraph": [
                                        {
                                            "title": "",
                                            "content": "Authentication is a term that refers to the process of proving that some fact or some document is genuine. In computer science, this term is typically associated with proving a user’s identity. Usually, a user proves their identity by providing their credentials, that is, an agreed piece of information shared between the user and the system.",
                                            "isOnTableOfContents": false
                                        },
                                        {
                                            "title": "Authentication with Username and Password",
                                            "content": "Username and password combination is the most popular authentication mechanism, and it is also known as password authentication.\\n\\nA well-known example is accessing a user account on a website or a service provider such as Facebook or Gmail. Before you can access your account, you must prove you own the correct login credentials. Services typically present a screen that asks for a username along with a password. Then, they compare the data inserted by the user with the values previously stored in an internal repository.\\n\\nIf you enter a valid combination of these credentials, the service provider will allow you to continue and will give you access to your account.\\n\\nWhile the username may be public, like for example, an email address, the password must be confidential. Due to its confidentiality, passwords must be protected from steals by cybercriminals. In fact, although usernames and passwords are widely used on the internet, they are notorious for being a weak security mechanism that hackers exploit regularly.\\n\\nThe first way to protect them is by enforcing password strength, that is, a level of complexity so that malicious attackers cannot easily guess them. As a rule of thumb, a complex combination of lowercase and uppercase letters, numbers, and special characters results in a strong password. Otherwise, a poor combination of characters leads to a weak password.\\n\\nEnd users notoriously tend to use weak passwords. In an annual report from [SplashData](https://www.splashdata.com/), an internet security firm, they identified the 25 most common passwords. The list, based on millions of passwords exposed by data breaches, shows that millions of users rely on passwords like \"123456\" and \"password\" to authenticate.\\n\\nIt is a matter of usability since weak passwords are usually easier to remember. In addition, they often reuse the same password with different websites or services.\\n\\nThe combination of these situations may lead to security issues since weak passwords are easy to guess, and the leaked password can be used to access multiple services for the same user.\\n\\nOn the other hand, strong passwords used for authenticating can withstand brute force attacks but are useless against attacks like phishing and keylogger software or password stuffing. These types of attacks don’t try to guess the user’s password but steal it directly from the user.\\n\\nPasswords are also an issue when not securely stored. For example, in a recent news report, [Facebook was shown to have stored millions of Instagram passwords in plain text](https://www.theverge.com/2019/4/18/18485599/facebook-instagram-passwords-plain-text-millions-users). Passwords should always be stored using best practices, such as [hashing](https://auth0.com/blog/hashing-passwords-one-way-road-to-security/).",
                                            "isOnTableOfContents": true
                                        },
                                        {
                                            "title": "Authentication Factors",
                                            "content": "A specific category of credentials, like username and password, are usually said an **authentication factor**. Even if password authentication is the most well-known type of authentication, other authentication factors exist. There are three types of authentication factors typically classified as follows:\\n\\nSomething you know, for example, a password\\n\\nSomething you have, for example, a smartphone\\n\\nSomething you are, for example, biometric authentication\\n\\n### Something you know ### \\nThis authentication factor requires a user to show that they know something. Typically, this will be a password or a Personal Identification Number (PIN) shared among the user and the Identity Access Management (IAM) system.\\n\\nTo use this factor, the system requires the user to provide that shared information.\\n\\n### Something you have ### \\nIn this case, the user has to prove they have something, such as a smartphone, a smart card, a mailbox. The system presents a challenge to the user to make sure they have the required authentication factor. For example, it can send a Time-based One-Time-Password (TOTP) in a text message to the user's smartphone. Or it can send a text code via email.\\n\\n### Something you are ### \\nThis authentication factor is based on a piece of information that is in the user and is inherent to that user (inherence factor). Typically, this information is a biometric characteristic like fingerprints or voice. Also, facial recognition falls into this type of authentication factor.\\n\\n",
                                            "isOnTableOfContents": true
                                        },
                                        {
                                            "title": "From Single to Multi-Factor Authentication",
                                            "content": "The process of authentication based on just one factor is called **Single-factor authentication**.\\n\\nThis is the common case of simply using usernames and passwords for user authentication, but it applies to any other authentication factor.\\nAs discussed above, password authentication may be a weak authentication mechanism. Research has shown that around [76% of companies](https://retruster.com/blog/2019-phishing-and-email-fraud-statistics.html) have experienced a phishing attack, while [81% of data breaches](https://www.verizondigitalmedia.com/blog/2017-verizon-data-breach-investigations-report/) are based on stolen or weak passwords.\\n\\nYou can use additional authentication factors to increase the security of the authentication process. For example, in your Google account, you can enable a notification transmission to your mobile device after the usual authentication based on username and password. In this case, you are using a **Two-factor authentication** (2FA), that is, an authentication mechanism based on two categories of credentials: something you know and something you have.\\nBy adding this second factor, your account is more secure. In fact, even if an attacker steals your password, they can’t authenticate because they are missing the second authentication factor.\\n\\nYou can combine multiple authentication factors, further increasing your identity security. In this case, you are using a **Multiple-factor authentication** (MFA). Of course, 2FA is just a form of MFA.\\n",
                                            "isOnTableOfContents": true
                                        },
                                        {
                                            "title": "Passwordless Authentication",
                                            "content": "As the name says, passwordless authentication is an authentication mechanism that doesn’t use a password. The primary motivation for this type of authentication is to mitigate password fatigue, that is the effort required for the user to remember and keep secure a strong password.\\n\\nRemoving the need to memorize passwords also helps to make phishing attacks useless.\\n\\nYou can do passwordless authentication with any authentication factor based on what you have and what you are. For example, you can let the user access a service or an application by sending a code via email or through facial recognition.",
                                            "isOnTableOfContents": true
                                        },
                                        {
                                            "title": "Authentication at Auth0",
                                            "content": "As Auth0 is an identity-as-a-service company, authentication resides at the core of our services. Monthly, Auth0 handles 2.5 billion authentication processes to help companies of all sizes secure their systems. Every single employee working at Auth0 is somehow involved in making authentication processes more secure and easier to implement.\\n\\nFrom [compliance certifications like ISO27001 and SOC 2 Type II](https://auth0.com/security/) to security features like [breached password detection](https://auth0.com/breached-passwords), Auth0 employees work around the clock to provide world-class authentication solutions that fit every company's needs. If you want to learn more about authentication or about how Auth0 can help you implement it securely, [check out this training](https://auth0.com/docs/services/auth0-introduction).",
                                            "isOnTableOfContents": true
                                        },
                                        {
                                            "title": "Want to learn more?",
                                            "content": "Keep reading at our [Intro to IAM page](https://auth0.com/intro-to-iam/) to explore more topics around Identity and Access Management.",
                                            "isOnTableOfContents": false
                                        }
                                    ],
                                    "promoBox": [
                                        {
                                            "title": "Authentication survival guide",
                                            "description": "Start with authentication basics in this great starter guide.",
                                            "buttonText": "Download the guide",
                                            "buttonLink": "https://auth0.com/resources/ebooks/authentication-survival-guide?place=sidebar\u0026type=promo%20box\u0026text=Download%20the%20guide"
                                        }
                                    ]
                                }
                            },
                            {
                                "type": "Assessment",
                                "props": {
                                    "question": "Why is passwordless authentication used? (pick all that apply)",
                                    "rightAnswer": [
                                        {
                                            "value": "It helps with password fatigue"
                                        },
                                        {
                                            "value": "It helps prevent breaches associated with phishing campaigns"
                                        },
                                        {
                                            "value": "It removes the need to manage user passwords"
                                        }
                                    ],
                                    "wrongAnswer": [
                                        {
                                            "value": "None of the above"
                                        }
                                    ]
                                }
                            },
                            {
                                "type": "Assessment",
                                "props": {
                                    "question": "What is an example of something you have in an authentication system? (pick all that apply)",
                                    "rightAnswer": [
                                        {
                                            "value": "Mobile device to receive an SMS code"
                                        },
                                        {
                                            "value": "Smartphone app to receive a one-time code"
                                        }
                                    ],
                                    "wrongAnswer": [
                                        {
                                            "value": "Credit card"
                                        }
                                    ]
                                }
                            },
                            {
                                "type": "Banner",
                                "props": {
                                    "title": "Start building for free"
                                }
                            }
                        ],
                        "langPaths": {
                            "en": "intro-to-iam/what-is-authentication",
                            "ja": "jp/intro-to-iam/what-is-authentication",
                            "de": "de/intro-to-iam/what-is-authentication",
                            "fr": "fr/intro-to-iam/what-is-authentication",
                            "es": "es/intro-to-iam/what-is-authentication",
                            "pt": "pt/intro-to-iam/what-is-authentication"
                        },
                        "lang": "en",
                        "paths": [
                            {
                                "en": "resources",
                                "de": "de/resources",
                                "fr": "fr/resources",
                                "ja": "jp/resources",
                                "es": "es/resources",
                                "pt": "pt/resources"
                            },
                            {
                                "en": "why-auth0",
                                "de": "de/why-auth0",
                                "fr": "fr/why-auth0",
                                "ja": "jp/why-auth0",
                                "es": "es/why-auth0",
                                "pt": "pt/why-auth0"
                            },
                            {
                                "en": "percent-validation-form",
                                "de": "de/percent-validation-form",
                                "fr": "fr/percent-validation-form",
                                "ja": "jp/percent-validation-form",
                                "es": "es/percent-validation-form",
                                "pt": "pt/percent-validation-form"
                            },
                            {
                                "en": "universal-login",
                                "de": "de/universal-login",
                                "fr": "fr/universal-login",
                                "ja": "jp/universal-login",
                                "es": "es/universal-login",
                                "pt": "pt/universal-login"
                            },
                            {
                                "en": "learn",
                                "de": "de/learn",
                                "fr": "fr/learn",
                                "ja": "jp/learn",
                                "es": "es/learn",
                                "pt": "pt/learn"
                            },
                            {
                                "en": "fine-grained-authorization",
                                "de": "de/fine-grained-authorization",
                                "fr": "fr/fine-grained-authorization",
                                "ja": "jp/fine-grained-authorization",
                                "es": "es/fine-grained-authorization",
                                "pt": "pt/fine-grained-authorization"
                            },
                            {
                                "en": "features/universal-login",
                                "de": "de/features/universal-login",
                                "fr": "fr/features/universal-login",
                                "ja": "jp/features/universal-login",
                                "es": "es/features/universal-login",
                                "pt": "pt/features/universal-login"
                            },
                            {
                                "en": "auth0-vs-auth0",
                                "de": "de/auth0-vs-auth0",
                                "fr": "fr/auth0-vs-auth0",
                                "ja": "jp/auth0-vs-auth0",
                                "es": "es/auth0-vs-auth0",
                                "pt": "pt/auth0-vs-auth0"
                            },
                            {
                                "en": "secure-smarter",
                                "de": "de/secure-smarter",
                                "fr": "fr/secure-smarter",
                                "ja": "jp/secure-smarter",
                                "es": "es/secure-smarter",
                                "pt": "pt/secure-smarter"
                            },
                            {
                                "en": "new-dimensions",
                                "de": "de/new-dimensions",
                                "fr": "fr/new-dimensions",
                                "ja": "jp/new-dimensions",
                                "es": "es/new-dimensions",
                                "pt": "pt/new-dimensions"
                            },
                            {
                                "en": "/",
                                "de": "de//",
                                "fr": "fr//",
                                "ja": "jp//",
                                "es": "es//",
                                "pt": "pt//"
                            },
                            {
                                "en": "ai",
                                "de": "de/ai",
                                "fr": "fr/ai",
                                "ja": "jp/ai",
                                "es": "es/ai",
                                "pt": "pt/ai"
                            },
                            {
                                "en": "b2b-saas",
                                "de": "de/b2b-saas",
                                "fr": "fr/b2b-saas",
                                "ja": "jp/b2b-saas",
                                "es": "es/b2b-saas",
                                "pt": "pt/b2b-saas"
                            },
                            {
                                "en": "resources*"
                            },
                            {
                                "en": "releases*"
                            },
                            {
                                "en": "signup*"
                            },
                            {
                                "en": "app-modernization",
                                "ja": "jp/app-modernization",
                                "de": "de/app-modernization",
                                "fr": "fr/app-modernization",
                                "es": "es/app-modernization",
                                "pt": "pt/app-modernization"
                            },
                            {
                                "en": "availability-trust",
                                "ja": "jp/availability-trust",
                                "de": "de/availability-trust",
                                "fr": "fr/availability-trust",
                                "es": "es/availability-trust",
                                "pt": "pt/availability-trust"
                            },
                            {
                                "en": "b2b-enterprise-identity-management",
                                "ja": "jp/b2b-enterprise-identity-management",
                                "de": "de/b2b-enterprise-identity-management",
                                "fr": "fr/b2b-enterprise-identity-management",
                                "es": "es/b2b-enterprise-identity-management",
                                "pt": "pt/b2b-enterprise-identity-management"
                            },
                            {
                                "en": "b2c-customer-identity-management",
                                "ja": "jp/b2c-customer-identity-management",
                                "de": "de/b2c-customer-identity-management",
                                "fr": "fr/b2c-customer-identity-management",
                                "es": "es/b2c-customer-identity-management",
                                "pt": "pt/b2c-customer-identity-management"
                            },
                            {
                                "en": "b2e-identity-management-for-employees",
                                "ja": "jp/b2e-identity-management-for-employees",
                                "de": "de/b2e-identity-management-for-employees",
                                "fr": "fr/b2e-identity-management-for-employees",
                                "es": "es/b2e-identity-management-for-employees",
                                "pt": "pt/b2e-identity-management-for-employees"
                            },
                            {
                                "en": "ccpa",
                                "ja": "jp/ccpa",
                                "de": "de/ccpa",
                                "fr": "fr/ccpa",
                                "es": "es/ccpa",
                                "pt": "pt/ccpa"
                            },
                            {
                                "en": "changelog",
                                "ja": "jp/changelog",
                                "de": "de/changelog",
                                "fr": "fr/changelog",
                                "es": "es/changelog",
                                "pt": "pt/changelog"
                            },
                            {
                                "en": "ciam",
                                "ja": "jp/ciam",
                                "de": "de/ciam",
                                "fr": "fr/ciam",
                                "es": "es/ciam",
                                "pt": "pt/ciam"
                            },
                            {
                                "en": "customer-identity-trends-report",
                                "ja": "jp/customer-identity-trends-report",
                                "de": "de/customer-identity-trends-report",
                                "fr": "fr/customer-identity-trends-report",
                                "es": "es/customer-identity-trends-report",
                                "pt": "pt/customer-identity-trends-report"
                            },
                            {
                                "en": "customers",
                                "ja": "jp/customers",
                                "de": "de/customers",
                                "fr": "fr/customers",
                                "es": "es/customers",
                                "pt": "pt/customers"
                            },
                            {
                                "en": "dataconnectorsevents",
                                "ja": "jp/dataconnectorsevents",
                                "de": "de/dataconnectorsevents",
                                "fr": "fr/dataconnectorsevents",
                                "es": "es/dataconnectorsevents",
                                "pt": "pt/dataconnectorsevents"
                            },
                            {
                                "en": "developers/lab/web3",
                                "ja": "jp/developers/lab/web3",
                                "de": "de/developers/lab/web3",
                                "fr": "fr/developers/lab/web3",
                                "es": "es/developers/lab/web3",
                                "pt": "pt/developers/lab/web3"
                            },
                            {
                                "en": "developers",
                                "ja": "jp/developers",
                                "de": "de/developers",
                                "fr": "fr/developers",
                                "es": "es/developers",
                                "pt": "pt/developers"
                            },
                            {
                                "en": "device-flow",
                                "ja": "jp/device-flow",
                                "de": "de/device-flow",
                                "fr": "fr/device-flow",
                                "es": "es/device-flow",
                                "pt": "pt/device-flow"
                            },
                            {
                                "en": "devs-buy-saas-bvp",
                                "ja": "jp/devs-buy-saas-bvp",
                                "de": "de/devs-buy-saas-bvp",
                                "fr": "fr/devs-buy-saas-bvp",
                                "es": "es/devs-buy-saas-bvp",
                                "pt": "pt/devs-buy-saas-bvp"
                            },
                            {
                                "en": "digital-transformation",
                                "ja": "jp/digital-transformation",
                                "de": "de/digital-transformation",
                                "fr": "fr/digital-transformation",
                                "es": "es/digital-transformation",
                                "pt": "pt/digital-transformation"
                            },
                            {
                                "en": "enterprise",
                                "ja": "jp/enterprise",
                                "de": "de/enterprise",
                                "fr": "fr/enterprise",
                                "es": "es/enterprise",
                                "pt": "pt/enterprise"
                            },
                            {
                                "en": "features/actions",
                                "ja": "jp/features/actions",
                                "de": "de/features/actions",
                                "fr": "fr/features/actions",
                                "es": "es/features/actions",
                                "pt": "pt/features/actions"
                            },
                            {
                                "en": "features/breached-passwords",
                                "ja": "jp/features/breached-passwords",
                                "de": "de/features/breached-passwords",
                                "fr": "fr/features/breached-passwords",
                                "es": "es/features/breached-passwords",
                                "pt": "pt/features/breached-passwords"
                            },
                            {
                                "en": "features/forms",
                                "ja": "jp/features/forms",
                                "de": "de/features/forms",
                                "fr": "fr/features/forms",
                                "es": "es/features/forms",
                                "pt": "pt/features/forms"
                            },
                            {
                                "en": "features/highly-regulated-identity",
                                "ja": "jp/features/highly-regulated-identity",
                                "de": "de/features/highly-regulated-identity",
                                "fr": "fr/features/highly-regulated-identity",
                                "es": "es/features/highly-regulated-identity",
                                "pt": "pt/features/highly-regulated-identity"
                            },
                            {
                                "en": "features/machine-to-machine",
                                "ja": "jp/features/machine-to-machine",
                                "de": "de/features/machine-to-machine",
                                "fr": "fr/features/machine-to-machine",
                                "es": "es/features/machine-to-machine",
                                "pt": "pt/features/machine-to-machine"
                            },
                            {
                                "en": "features/multifactor-authentication",
                                "ja": "jp/features/multifactor-authentication",
                                "de": "de/features/multifactor-authentication",
                                "fr": "fr/features/multifactor-authentication",
                                "es": "es/features/multifactor-authentication",
                                "pt": "pt/features/multifactor-authentication"
                            },
                            {
                                "en": "features/passwordless",
                                "ja": "jp/features/passwordless",
                                "de": "de/features/passwordless",
                                "fr": "fr/features/passwordless",
                                "es": "es/features/passwordless",
                                "pt": "pt/features/passwordless"
                            },
                            {
                                "en": "features/single-sign-on",
                                "ja": "jp/features/single-sign-on",
                                "de": "de/features/single-sign-on",
                                "fr": "fr/features/single-sign-on",
                                "es": "es/features/single-sign-on",
                                "pt": "pt/features/single-sign-on"
                            },
                            {
                                "en": "features",
                                "ja": "jp/features",
                                "de": "de/features",
                                "fr": "fr/features",
                                "es": "es/features",
                                "pt": "pt/features"
                            },
                            {
                                "en": "feedback",
                                "ja": "jp/feedback",
                                "de": "de/feedback",
                                "fr": "fr/feedback",
                                "es": "es/feedback",
                                "pt": "pt/feedback"
                            },
                            {
                                "en": "financial-services",
                                "ja": "jp/financial-services",
                                "de": "de/financial-services",
                                "fr": "fr/financial-services",
                                "es": "es/financial-services",
                                "pt": "pt/financial-services"
                            },
                            {
                                "en": "forrester-total-economic-impact",
                                "ja": "jp/forrester-total-economic-impact",
                                "de": "de/forrester-total-economic-impact",
                                "fr": "fr/forrester-total-economic-impact",
                                "es": "es/forrester-total-economic-impact",
                                "pt": "pt/forrester-total-economic-impact"
                            },
                            {
                                "en": "gdpr",
                                "ja": "jp/gdpr",
                                "de": "de/gdpr",
                                "fr": "fr/gdpr",
                                "es": "es/gdpr",
                                "pt": "pt/gdpr"
                            },
                            {
                                "en": "healthcare",
                                "ja": "jp/healthcare",
                                "de": "de/healthcare",
                                "fr": "fr/healthcare",
                                "es": "es/healthcare",
                                "pt": "pt/healthcare"
                            },
                            {
                                "en": "",
                                "ja": "jp",
                                "de": "de",
                                "fr": "fr",
                                "es": "es",
                                "pt": "pt"
                            },
                            {
                                "en": "identity-platform",
                                "ja": "jp/identity-platform",
                                "de": "de/identity-platform",
                                "fr": "fr/identity-platform",
                                "es": "es/identity-platform",
                                "pt": "pt/identity-platform"
                            },
                            {
                                "en": "insuretech-2021",
                                "ja": "jp/insuretech-2021",
                                "de": "de/insuretech-2021",
                                "fr": "fr/insuretech-2021",
                                "es": "es/insuretech-2021",
                                "pt": "pt/insuretech-2021"
                            },
                            {
                                "en": "integrate",
                                "ja": "jp/integrate",
                                "de": "de/integrate",
                                "fr": "fr/integrate",
                                "es": "es/integrate",
                                "pt": "pt/integrate"
                            },
                            {
                                "en": "intro-to-iam/authentication-vs-authorization",
                                "ja": "jp/intro-to-iam/authentication-vs-authorization",
                                "de": "de/intro-to-iam/authentication-vs-authorization",
                                "fr": "fr/intro-to-iam/authentication-vs-authorization",
                                "es": "es/intro-to-iam/authentication-vs-authorization",
                                "pt": "pt/intro-to-iam/authentication-vs-authorization"
                            },
                            {
                                "en": "intro-to-iam/saml-vs-oauth",
                                "ja": "jp/intro-to-iam/saml-vs-oauth",
                                "de": "de/intro-to-iam/saml-vs-oauth",
                                "fr": "fr/intro-to-iam/saml-vs-oauth",
                                "es": "es/intro-to-iam/saml-vs-oauth",
                                "pt": "pt/intro-to-iam/saml-vs-oauth"
                            },
                            {
                                "en": "intro-to-iam/saml-vs-openid-connect-oidc",
                                "ja": "jp/intro-to-iam/saml-vs-openid-connect-oidc",
                                "de": "de/intro-to-iam/saml-vs-openid-connect-oidc",
                                "fr": "fr/intro-to-iam/saml-vs-openid-connect-oidc",
                                "es": "es/intro-to-iam/saml-vs-openid-connect-oidc",
                                "pt": "pt/intro-to-iam/saml-vs-openid-connect-oidc"
                            },
                            {
                                "en": "intro-to-iam/what-is-authentication",
                                "ja": "jp/intro-to-iam/what-is-authentication",
                                "de": "de/intro-to-iam/what-is-authentication",
                                "fr": "fr/intro-to-iam/what-is-authentication",
                                "es": "es/intro-to-iam/what-is-authentication",
                                "pt": "pt/intro-to-iam/what-is-authentication"
                            },
                            {
                                "en": "intro-to-iam/what-is-authorization",
                                "ja": "jp/intro-to-iam/what-is-authorization",
                                "de": "de/intro-to-iam/what-is-authorization",
                                "fr": "fr/intro-to-iam/what-is-authorization",
                                "es": "es/intro-to-iam/what-is-authorization",
                                "pt": "pt/intro-to-iam/what-is-authorization"
                            },
                            {
                                "en": "intro-to-iam/what-is-multifactor-authentication-mfa",
                                "ja": "jp/intro-to-iam/what-is-multifactor-authentication-mfa",
                                "de": "de/intro-to-iam/what-is-multifactor-authentication-mfa",
                                "fr": "fr/intro-to-iam/what-is-multifactor-authentication-mfa",
                                "es": "es/intro-to-iam/what-is-multifactor-authentication-mfa",
                                "pt": "pt/intro-to-iam/what-is-multifactor-authentication-mfa"
                            },
                            {
                                "en": "intro-to-iam/what-is-oauth-2",
                                "ja": "jp/intro-to-iam/what-is-oauth-2",
                                "de": "de/intro-to-iam/what-is-oauth-2",
                                "fr": "fr/intro-to-iam/what-is-oauth-2",
                                "es": "es/intro-to-iam/what-is-oauth-2",
                                "pt": "pt/intro-to-iam/what-is-oauth-2"
                            },
                            {
                                "en": "intro-to-iam/what-is-openid-connect-oidc",
                                "ja": "jp/intro-to-iam/what-is-openid-connect-oidc",
                                "de": "de/intro-to-iam/what-is-openid-connect-oidc",
                                "fr": "fr/intro-to-iam/what-is-openid-connect-oidc",
                                "es": "es/intro-to-iam/what-is-openid-connect-oidc",
                                "pt": "pt/intro-to-iam/what-is-openid-connect-oidc"
                            },
                            {
                                "en": "intro-to-iam/what-is-role-based-access-control-rbac",
                                "ja": "jp/intro-to-iam/what-is-role-based-access-control-rbac",
                                "de": "de/intro-to-iam/what-is-role-based-access-control-rbac",
                                "fr": "fr/intro-to-iam/what-is-role-based-access-control-rbac",
                                "es": "es/intro-to-iam/what-is-role-based-access-control-rbac",
                                "pt": "pt/intro-to-iam/what-is-role-based-access-control-rbac"
                            },
                            {
                                "en": "intro-to-iam/what-is-saml",
                                "ja": "jp/intro-to-iam/what-is-saml",
                                "de": "de/intro-to-iam/what-is-saml",
                                "fr": "fr/intro-to-iam/what-is-saml",
                                "es": "es/intro-to-iam/what-is-saml",
                                "pt": "pt/intro-to-iam/what-is-saml"
                            },
                            {
                                "en": "intro-to-iam/what-is-single-sign-on-sso",
                                "ja": "jp/intro-to-iam/what-is-single-sign-on-sso",
                                "de": "de/intro-to-iam/what-is-single-sign-on-sso",
                                "fr": "fr/intro-to-iam/what-is-single-sign-on-sso",
                                "es": "es/intro-to-iam/what-is-single-sign-on-sso",
                                "pt": "pt/intro-to-iam/what-is-single-sign-on-sso"
                            },
                            {
                                "en": "intro-to-iam",
                                "ja": "jp/intro-to-iam",
                                "de": "de/intro-to-iam",
                                "fr": "fr/intro-to-iam",
                                "es": "es/intro-to-iam",
                                "pt": "pt/intro-to-iam"
                            },
                            {
                                "en": "legal/all-legal-files",
                                "ja": "jp/legal/all-legal-files",
                                "de": "de/legal/all-legal-files",
                                "fr": "fr/legal/all-legal-files",
                                "es": "es/legal/all-legal-files",
                                "pt": "pt/legal/all-legal-files"
                            },
                            {
                                "en": "legal/baseline/baa/edit",
                                "ja": "jp/legal/baseline/baa/edit",
                                "de": "de/legal/baseline/baa/edit",
                                "fr": "fr/legal/baseline/baa/edit",
                                "es": "es/legal/baseline/baa/edit",
                                "pt": "pt/legal/baseline/baa/edit"
                            },
                            {
                                "en": "legal/baseline/baa",
                                "ja": "jp/legal/baseline/baa",
                                "de": "de/legal/baseline/baa",
                                "fr": "fr/legal/baseline/baa",
                                "es": "es/legal/baseline/baa",
                                "pt": "pt/legal/baseline/baa"
                            },
                            {
                                "en": "legal/baseline/dpa/edit",
                                "ja": "jp/legal/baseline/dpa/edit",
                                "de": "de/legal/baseline/dpa/edit",
                                "fr": "fr/legal/baseline/dpa/edit",
                                "es": "es/legal/baseline/dpa/edit",
                                "pt": "pt/legal/baseline/dpa/edit"
                            },
                            {
                                "en": "legal/baseline/dpa",
                                "ja": "jp/legal/baseline/dpa",
                                "de": "de/legal/baseline/dpa",
                                "fr": "fr/legal/baseline/dpa",
                                "es": "es/legal/baseline/dpa",
                                "pt": "pt/legal/baseline/dpa"
                            },
                            {
                                "en": "legal/baseline/edit",
                                "ja": "jp/legal/baseline/edit",
                                "de": "de/legal/baseline/edit",
                                "fr": "fr/legal/baseline/edit",
                                "es": "es/legal/baseline/edit",
                                "pt": "pt/legal/baseline/edit"
                            },
                            {
                                "en": "legal/baseline/psaas",
                                "ja": "jp/legal/baseline/psaas",
                                "de": "de/legal/baseline/psaas",
                                "fr": "fr/legal/baseline/psaas",
                                "es": "es/legal/baseline/psaas",
                                "pt": "pt/legal/baseline/psaas"
                            },
                            {
                                "en": "legal/eu-customer-toolkit",
                                "ja": "jp/legal/eu-customer-toolkit",
                                "de": "de/legal/eu-customer-toolkit",
                                "fr": "fr/legal/eu-customer-toolkit",
                                "es": "es/legal/eu-customer-toolkit",
                                "pt": "pt/legal/eu-customer-toolkit"
                            },
                            {
                                "en": "legal/faq-eu-data-transfers",
                                "ja": "jp/legal/faq-eu-data-transfers",
                                "de": "de/legal/faq-eu-data-transfers",
                                "fr": "fr/legal/faq-eu-data-transfers",
                                "es": "es/legal/faq-eu-data-transfers",
                                "pt": "pt/legal/faq-eu-data-transfers"
                            },
                            {
                                "en": "legal/prior-forms",
                                "ja": "jp/legal/prior-forms",
                                "de": "de/legal/prior-forms",
                                "fr": "fr/legal/prior-forms",
                                "es": "es/legal/prior-forms",
                                "pt": "pt/legal/prior-forms"
                            },
                            {
                                "en": "legal/ss-oq-collection-guidelines",
                                "ja": "jp/legal/ss-oq-collection-guidelines",
                                "de": "de/legal/ss-oq-collection-guidelines",
                                "fr": "fr/legal/ss-oq-collection-guidelines",
                                "es": "es/legal/ss-oq-collection-guidelines",
                                "pt": "pt/legal/ss-oq-collection-guidelines"
                            },
                            {
                                "en": "legal/ss-tos",
                                "ja": "jp/legal/ss-tos",
                                "de": "de/legal/ss-tos",
                                "fr": "fr/legal/ss-tos",
                                "es": "es/legal/ss-tos",
                                "pt": "pt/legal/ss-tos"
                            },
                            {
                                "en": "legal/sweepstakes",
                                "ja": "jp/legal/sweepstakes",
                                "de": "de/legal/sweepstakes",
                                "fr": "fr/legal/sweepstakes",
                                "es": "es/legal/sweepstakes",
                                "pt": "pt/legal/sweepstakes"
                            },
                            {
                                "en": "legal/transparency-report",
                                "ja": "jp/legal/transparency-report",
                                "de": "de/legal/transparency-report",
                                "fr": "fr/legal/transparency-report",
                                "es": "es/legal/transparency-report",
                                "pt": "pt/legal/transparency-report"
                            },
                            {
                                "en": "legal",
                                "ja": "jp/legal",
                                "de": "de/legal",
                                "fr": "fr/legal",
                                "es": "es/legal",
                                "pt": "pt/legal"
                            },
                            {
                                "en": "lock",
                                "ja": "jp/lock",
                                "de": "de/lock",
                                "fr": "fr/lock",
                                "es": "es/lock",
                                "pt": "pt/lock"
                            },
                            {
                                "en": "marketplace/category/consent-management",
                                "ja": "jp/marketplace/category/consent-management",
                                "de": "de/marketplace/category/consent-management",
                                "fr": "fr/marketplace/category/consent-management",
                                "es": "es/marketplace/category/consent-management",
                                "pt": "pt/marketplace/category/consent-management"
                            },
                            {
                                "en": "marketplace/category/customer-data-platforms",
                                "ja": "jp/marketplace/category/customer-data-platforms",
                                "de": "de/marketplace/category/customer-data-platforms",
                                "fr": "fr/marketplace/category/customer-data-platforms",
                                "es": "es/marketplace/category/customer-data-platforms",
                                "pt": "pt/marketplace/category/customer-data-platforms"
                            },
                            {
                                "en": "marketplace/category/identity-proofing",
                                "ja": "jp/marketplace/category/identity-proofing",
                                "de": "de/marketplace/category/identity-proofing",
                                "fr": "fr/marketplace/category/identity-proofing",
                                "es": "es/marketplace/category/identity-proofing",
                                "pt": "pt/marketplace/category/identity-proofing"
                            },
                            {
                                "en": "marketplace/category/log-streaming",
                                "ja": "jp/marketplace/category/log-streaming",
                                "de": "de/marketplace/category/log-streaming",
                                "fr": "fr/marketplace/category/log-streaming",
                                "es": "es/marketplace/category/log-streaming",
                                "pt": "pt/marketplace/category/log-streaming"
                            },
                            {
                                "en": "marketplace/category/sms-mfa",
                                "ja": "jp/marketplace/category/sms-mfa",
                                "de": "de/marketplace/category/sms-mfa",
                                "fr": "fr/marketplace/category/sms-mfa",
                                "es": "es/marketplace/category/sms-mfa",
                                "pt": "pt/marketplace/category/sms-mfa"
                            },
                            {
                                "en": "marketplace",
                                "ja": "jp/marketplace",
                                "de": "de/marketplace",
                                "fr": "fr/marketplace",
                                "es": "es/marketplace",
                                "pt": "pt/marketplace"
                            },
                            {
                                "en": "mcc",
                                "ja": "jp/mcc",
                                "de": "de/mcc",
                                "fr": "fr/mcc",
                                "es": "es/mcc",
                                "pt": "pt/mcc"
                            },
                            {
                                "en": "media-publishing",
                                "ja": "jp/media-publishing",
                                "de": "de/media-publishing",
                                "fr": "fr/media-publishing",
                                "es": "es/media-publishing",
                                "pt": "pt/media-publishing"
                            },
                            {
                                "en": "nonprofits/everyone",
                                "ja": "jp/nonprofits/everyone",
                                "de": "de/nonprofits/everyone",
                                "fr": "fr/nonprofits/everyone",
                                "es": "es/nonprofits/everyone",
                                "pt": "pt/nonprofits/everyone"
                            },
                            {
                                "en": "nonprofits/get-started/success",
                                "ja": "jp/nonprofits/get-started/success",
                                "de": "de/nonprofits/get-started/success",
                                "fr": "fr/nonprofits/get-started/success",
                                "es": "es/nonprofits/get-started/success",
                                "pt": "pt/nonprofits/get-started/success"
                            },
                            {
                                "en": "nonprofits/get-started",
                                "ja": "jp/nonprofits/get-started",
                                "de": "de/nonprofits/get-started",
                                "fr": "fr/nonprofits/get-started",
                                "es": "es/nonprofits/get-started",
                                "pt": "pt/nonprofits/get-started"
                            },
                            {
                                "en": "nonprofits/resources",
                                "ja": "jp/nonprofits/resources",
                                "de": "de/nonprofits/resources",
                                "fr": "fr/nonprofits/resources",
                                "es": "es/nonprofits/resources",
                                "pt": "pt/nonprofits/resources"
                            },
                            {
                                "en": "nonprofits",
                                "ja": "jp/nonprofits",
                                "de": "de/nonprofits",
                                "fr": "fr/nonprofits",
                                "es": "es/nonprofits",
                                "pt": "pt/nonprofits"
                            },
                            {
                                "en": "opensource",
                                "ja": "jp/opensource",
                                "de": "de/opensource",
                                "fr": "fr/opensource",
                                "es": "es/opensource",
                                "pt": "pt/opensource"
                            },
                            {
                                "en": "organizations",
                                "ja": "jp/organizations",
                                "de": "de/organizations",
                                "fr": "fr/organizations",
                                "es": "es/organizations",
                                "pt": "pt/organizations"
                            },
                            {
                                "en": "overview",
                                "ja": "jp/overview",
                                "de": "de/overview",
                                "fr": "fr/overview",
                                "es": "es/overview",
                                "pt": "pt/overview"
                            },
                            {
                                "en": "partners/aws",
                                "ja": "jp/partners/aws",
                                "de": "de/partners/aws",
                                "fr": "fr/partners/aws",
                                "es": "es/partners/aws",
                                "pt": "pt/partners/aws"
                            },
                            {
                                "en": "partners/directory",
                                "ja": "jp/partners/directory",
                                "de": "de/partners/directory",
                                "fr": "fr/partners/directory",
                                "es": "es/partners/directory",
                                "pt": "pt/partners/directory"
                            },
                            {
                                "en": "partners/nttdata",
                                "ja": "jp/partners/nttdata",
                                "de": "de/partners/nttdata",
                                "fr": "fr/partners/nttdata",
                                "es": "es/partners/nttdata",
                                "pt": "pt/partners/nttdata"
                            },
                            {
                                "en": "partners",
                                "ja": "jp/partners",
                                "de": "de/partners",
                                "fr": "fr/partners",
                                "es": "es/partners",
                                "pt": "pt/partners"
                            },
                            {
                                "en": "platform/access-management",
                                "ja": "jp/platform/access-management",
                                "de": "de/platform/access-management",
                                "fr": "fr/platform/access-management",
                                "es": "es/platform/access-management",
                                "pt": "pt/platform/access-management"
                            },
                            {
                                "en": "platform/authentication",
                                "ja": "jp/platform/authentication",
                                "de": "de/platform/authentication",
                                "fr": "fr/platform/authentication",
                                "es": "es/platform/authentication",
                                "pt": "pt/platform/authentication"
                            },
                            {
                                "en": "platform/cloud-deployment/aws",
                                "ja": "jp/platform/cloud-deployment/aws",
                                "de": "de/platform/cloud-deployment/aws",
                                "fr": "fr/platform/cloud-deployment/aws",
                                "es": "es/platform/cloud-deployment/aws",
                                "pt": "pt/platform/cloud-deployment/aws"
                            },
                            {
                                "en": "platform/cloud-deployment/azure",
                                "ja": "jp/platform/cloud-deployment/azure",
                                "de": "de/platform/cloud-deployment/azure",
                                "fr": "fr/platform/cloud-deployment/azure",
                                "es": "es/platform/cloud-deployment/azure",
                                "pt": "pt/platform/cloud-deployment/azure"
                            },
                            {
                                "en": "platform/cloud-deployment",
                                "ja": "jp/platform/cloud-deployment",
                                "de": "de/platform/cloud-deployment",
                                "fr": "fr/platform/cloud-deployment",
                                "es": "es/platform/cloud-deployment",
                                "pt": "pt/platform/cloud-deployment"
                            },
                            {
                                "en": "platform/extensibility/movetoactions",
                                "ja": "jp/platform/extensibility/movetoactions",
                                "de": "de/platform/extensibility/movetoactions",
                                "fr": "fr/platform/extensibility/movetoactions",
                                "es": "es/platform/extensibility/movetoactions",
                                "pt": "pt/platform/extensibility/movetoactions"
                            },
                            {
                                "en": "platform/extensibility",
                                "ja": "jp/platform/extensibility",
                                "de": "de/platform/extensibility",
                                "fr": "fr/platform/extensibility",
                                "es": "es/platform/extensibility",
                                "pt": "pt/platform/extensibility"
                            },
                            {
                                "en": "platform/login-security",
                                "ja": "jp/platform/login-security",
                                "de": "de/platform/login-security",
                                "fr": "fr/platform/login-security",
                                "es": "es/platform/login-security",
                                "pt": "pt/platform/login-security"
                            },
                            {
                                "en": "platform/user-management",
                                "ja": "jp/platform/user-management",
                                "de": "de/platform/user-management",
                                "fr": "fr/platform/user-management",
                                "es": "es/platform/user-management",
                                "pt": "pt/platform/user-management"
                            },
                            {
                                "en": "platform",
                                "ja": "jp/platform",
                                "de": "de/platform",
                                "fr": "fr/platform",
                                "es": "es/platform",
                                "pt": "pt/platform"
                            },
                            {
                                "en": "pricing",
                                "ja": "jp/pricing",
                                "de": "de/pricing",
                                "fr": "fr/pricing",
                                "es": "es/pricing",
                                "pt": "pt/pricing"
                            },
                            {
                                "en": "professional-services",
                                "ja": "jp/professional-services",
                                "de": "de/professional-services",
                                "fr": "fr/professional-services",
                                "es": "es/professional-services",
                                "pt": "pt/professional-services"
                            },
                            {
                                "en": "public-sector/australia-new-zealand",
                                "ja": "jp/public-sector/australia-new-zealand",
                                "de": "de/public-sector/australia-new-zealand",
                                "fr": "fr/public-sector/australia-new-zealand",
                                "es": "es/public-sector/australia-new-zealand",
                                "pt": "pt/public-sector/australia-new-zealand"
                            },
                            {
                                "en": "public-sector/identity-index-report",
                                "ja": "jp/public-sector/identity-index-report",
                                "de": "de/public-sector/identity-index-report",
                                "fr": "fr/public-sector/identity-index-report",
                                "es": "es/public-sector/identity-index-report",
                                "pt": "pt/public-sector/identity-index-report"
                            },
                            {
                                "en": "public-sector/uk-europe",
                                "ja": "jp/public-sector/uk-europe",
                                "de": "de/public-sector/uk-europe",
                                "fr": "fr/public-sector/uk-europe",
                                "es": "es/public-sector/uk-europe",
                                "pt": "pt/public-sector/uk-europe"
                            },
                            {
                                "en": "public-sector/united-states",
                                "ja": "jp/public-sector/united-states",
                                "de": "de/public-sector/united-states",
                                "fr": "fr/public-sector/united-states",
                                "es": "es/public-sector/united-states",
                                "pt": "pt/public-sector/united-states"
                            },
                            {
                                "en": "public-sector",
                                "ja": "jp/public-sector",
                                "de": "de/public-sector",
                                "fr": "fr/public-sector",
                                "es": "es/public-sector",
                                "pt": "pt/public-sector"
                            },
                            {
                                "en": "research-program",
                                "ja": "jp/research-program",
                                "de": "de/research-program",
                                "fr": "fr/research-program",
                                "es": "es/research-program",
                                "pt": "pt/research-program"
                            },
                            {
                                "en": "responsible-disclosure-policy",
                                "ja": "jp/responsible-disclosure-policy",
                                "de": "de/responsible-disclosure-policy",
                                "fr": "fr/responsible-disclosure-policy",
                                "es": "es/responsible-disclosure-policy",
                                "pt": "pt/responsible-disclosure-policy"
                            },
                            {
                                "en": "retail",
                                "ja": "jp/retail",
                                "de": "de/retail",
                                "fr": "fr/retail",
                                "es": "es/retail",
                                "pt": "pt/retail"
                            },
                            {
                                "en": "security",
                                "ja": "jp/security",
                                "de": "de/security",
                                "fr": "fr/security",
                                "es": "es/security",
                                "pt": "pt/security"
                            },
                            {
                                "en": "startups/aws",
                                "ja": "jp/startups/aws",
                                "de": "de/startups/aws",
                                "fr": "fr/startups/aws",
                                "es": "es/startups/aws",
                                "pt": "pt/startups/aws"
                            },
                            {
                                "en": "startups/brex",
                                "ja": "jp/startups/brex",
                                "de": "de/startups/brex",
                                "fr": "fr/startups/brex",
                                "es": "es/startups/brex",
                                "pt": "pt/startups/brex"
                            },
                            {
                                "en": "startups/builtfirst",
                                "ja": "jp/startups/builtfirst",
                                "de": "de/startups/builtfirst",
                                "fr": "fr/startups/builtfirst",
                                "es": "es/startups/builtfirst",
                                "pt": "pt/startups/builtfirst"
                            },
                            {
                                "en": "startups/f6s",
                                "ja": "jp/startups/f6s",
                                "de": "de/startups/f6s",
                                "fr": "fr/startups/f6s",
                                "es": "es/startups/f6s",
                                "pt": "pt/startups/f6s"
                            },
                            {
                                "en": "startups/intercom",
                                "ja": "jp/startups/intercom",
                                "de": "de/startups/intercom",
                                "fr": "fr/startups/intercom",
                                "es": "es/startups/intercom",
                                "pt": "pt/startups/intercom"
                            },
                            {
                                "en": "startups/mercury",
                                "ja": "jp/startups/mercury",
                                "de": "de/startups/mercury",
                                "fr": "fr/startups/mercury",
                                "es": "es/startups/mercury",
                                "pt": "pt/startups/mercury"
                            },
                            {
                                "en": "startups/mongo-db",
                                "ja": "jp/startups/mongo-db",
                                "de": "de/startups/mongo-db",
                                "fr": "fr/startups/mongo-db",
                                "es": "es/startups/mongo-db",
                                "pt": "pt/startups/mongo-db"
                            },
                            {
                                "en": "startups/profiles",
                                "ja": "jp/startups/profiles",
                                "de": "de/startups/profiles",
                                "fr": "fr/startups/profiles",
                                "es": "es/startups/profiles",
                                "pt": "pt/startups/profiles"
                            },
                            {
                                "en": "startups/proven",
                                "ja": "jp/startups/proven",
                                "de": "de/startups/proven",
                                "fr": "fr/startups/proven",
                                "es": "es/startups/proven",
                                "pt": "pt/startups/proven"
                            },
                            {
                                "en": "startups/secret",
                                "ja": "jp/startups/secret",
                                "de": "de/startups/secret",
                                "fr": "fr/startups/secret",
                                "es": "es/startups/secret",
                                "pt": "pt/startups/secret"
                            },
                            {
                                "en": "startups/tldr",
                                "ja": "jp/startups/tldr",
                                "de": "de/startups/tldr",
                                "fr": "fr/startups/tldr",
                                "es": "es/startups/tldr",
                                "pt": "pt/startups/tldr"
                            },
                            {
                                "en": "startups/vip",
                                "ja": "jp/startups/vip",
                                "de": "de/startups/vip",
                                "fr": "fr/startups/vip",
                                "es": "es/startups/vip",
                                "pt": "pt/startups/vip"
                            },
                            {
                                "en": "startups",
                                "ja": "jp/startups",
                                "de": "de/startups",
                                "fr": "fr/startups",
                                "es": "es/startups",
                                "pt": "pt/startups"
                            },
                            {
                                "en": "three-forces",
                                "ja": "jp/three-forces",
                                "de": "de/three-forces",
                                "fr": "fr/three-forces",
                                "es": "es/three-forces",
                                "pt": "pt/three-forces"
                            },
                            {
                                "en": "travel",
                                "ja": "jp/travel",
                                "de": "de/travel",
                                "fr": "fr/travel",
                                "es": "es/travel",
                                "pt": "pt/travel"
                            },
                            {
                                "en": "web-terms",
                                "ja": "jp/web-terms",
                                "de": "de/web-terms",
                                "fr": "fr/web-terms",
                                "es": "es/web-terms",
                                "pt": "pt/web-terms"
                            },
                            {
                                "en": "wordpress",
                                "ja": "jp/wordpress",
                                "de": "de/wordpress",
                                "fr": "fr/wordpress",
                                "es": "es/wordpress",
                                "pt": "pt/wordpress"
                            },
                            {
                                "en": "work-from-home-tips",
                                "ja": "jp/work-from-home-tips",
                                "de": "de/work-from-home-tips",
                                "fr": "fr/work-from-home-tips",
                                "es": "es/work-from-home-tips",
                                "pt": "pt/work-from-home-tips"
                            },
                            {
                                "en": "your-privacy-choices",
                                "ja": "jp/your-privacy-choices",
                                "de": "de/your-privacy-choices",
                                "fr": "fr/your-privacy-choices",
                                "es": "es/your-privacy-choices",
                                "pt": "pt/your-privacy-choices"
                            }
                        ]
                    },
                    "__N_SSG": true
                },
                "page": "/[...pageRoute]",
                "query": {
                    "pageRoute": [
                        "intro-to-iam",
                        "what-is-authentication"
                    ]
                },
                "buildId": "qLWYzJHT_s2QqaRjwFTiO",
                "assetPrefix": "/b2b-enterprise-identity-management/vercel",
                "isFallback": false,
                "gsp": true,
                "scriptLoader": [
                ]
            }</script>
    </body>
</html>
