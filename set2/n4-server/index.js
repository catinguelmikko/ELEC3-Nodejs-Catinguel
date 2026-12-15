
// Name: Mikko Catinguel
// Section: IV-BSIT C
// Activity: N4 - Basic HTTP Server
// Date: December 15, 2026
// Reference: ChatGPT-assisted practice example

const http = require("http");

const PORT = 8000;

function createPage(title, content) {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>${title}</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f1f5f9;
                    padding: 50px;
                    color: #1e293b;
                }

                main {
                    max-width: 700px;
                    margin: auto;
                    background: white;
                    padding: 35px;
                    border-radius: 12px;
                    border: 1px solid #cbd5e1;
                }

                nav {
                    margin-bottom: 30px;
                }

                nav a {
                    margin-right: 20px;
                    color: #2563eb;
                    text-decoration: none;
                }

                h1 {
                    color: #1d4ed8;
                }

                footer {
                    margin-top: 35px;
                    color: #64748b;
                    font-size: 14px;
                }
            </style>
        </head>

        <body>
            <main>
                <nav>
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                </nav>

                <h1>${title}</h1>

                ${content}

                <footer>
                    Mikko Catinguel | IV-BSIT C
                    <p>ELEC 3 - N4 Basic HTTP Server</p>
                </footer>
            </main>
        </body>
        </html>
    `;
}

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (req.url === "/") {

        res.statusCode = 200;

        res.end(createPage(
            "Welcome to My Website",
            `
                <h2>Mikko Catinguel</h2>
                <p>Section: IV-BSIT C</p>
                <p>This website is powered by Node.js.</p>
            `
        ));

    } else if (req.url === "/about") {

        res.statusCode = 200;

        res.end(createPage(
            "About",
            `
                <p>This project demonstrates a basic HTTP
                server using the built-in Node.js HTTP module.</p>

                <p>It handles different routes and returns
                appropriate HTTP responses.</p>
            `
        ));

    } else if (req.url === "/contact") {

        res.statusCode = 200;

        res.end(createPage(
            "Contact",
            `
                <p>Name: Mikko Catinguel</p>
                <p>Course: BS Information Technology</p>
                <p>Section: IV-BSIT C</p>
            `
        ));

    } else {

        res.statusCode = 404;

        res.end(createPage(
            "404 - Page Not Found",
            `
                <p>The requested page does not exist.</p>
                <a href="/">Return to Home</a>
            `
        ));
    }
});

server.listen(PORT, () => {

    console.log("====================================");
    console.log("MIKKO CATINGUEL");
    console.log("IV-BSIT C");
    console.log("N4 - BASIC HTTP SERVER");
    console.log("====================================");
    console.log(`Server running at http://localhost:${PORT}`);
});
