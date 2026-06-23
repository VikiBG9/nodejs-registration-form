const { sendHtml } = require("../utils/response");
const { renderPage } = require("../utils/layout");

function showHomePage(req, res) {
    const content = `
        <h1>Registration Form</h1>
        <p>This is the home page! Register or Login to access your account.</p>

        <div class="nav-links">
            <a class="button-link" href="/register">Register</a>
            <a class="button-link" href="/login">Login</a>
        </div>
    `;

    return sendHtml(res, 200, renderPage("Home", content));
}

module.exports = { showHomePage, };