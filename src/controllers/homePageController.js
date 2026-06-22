const { sendHtml } = require("../utils/response");

function showHomePage(req, res) {
    const html = `
    <!DOCTYPE html>
    <html>
        <head>
            <title>Homepage</title>
        </head>
    <body>
        <h1>Welcome to the Home Page</h1>
        <p>Vanilla Node.js web application</p>

        <nav>
            <a href="/register">Register</a>
            <a href="/login">Login</a>
        </nav>
    </body>
    </html>
    `;

    return sendHtml(res, 200, html);
}

module.exports = { showHomePage, };