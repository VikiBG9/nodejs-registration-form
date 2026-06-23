const { sendHtml, redirect } = require("../utils/response");
const { parseFormData } = require("../utils/request");
const { escapeHtml } = require("../utils/escapeHtml");
const { findUserByEmail } = require("../repositories/userRepository");
const { verifyPassword } = require("../utils/passwordUtils");
const { createSession } = require("../repositories/sessionRepository");
const { createSessionCookie } = require("../utils/cookies");
const { renderPage } = require("../utils/layout");

function renderLoginPage(error = "") {
    const content = `
        <h1>Login</h1>

        ${
            error
                ? `<div class="error-box">${escapeHtml(error)}</div>`
                : ""
        }

        <form method="POST" action="/login">
            <label>Email:</label>
            <input type="email" name="email">

            <label>Password:</label>
            <input type="password" name="password">

            <div class="form-actions">
                <button type="submit">Login</button>
            </div>
        </form>

        <p class="small-link">
            No account yet? <a href="/register">Register here</a>
        </p>

        <p class="small-link">
            <a href="/">Back to home</a>
        </p>
    `;

    return renderPage("Login", content);
}

function showLoginPage(req, res) {
    return sendHtml(res, 200, renderLoginPage());
}

async function handleLoginSubmit(req, res) {
    const formData = await parseFormData(req);

    const email = String(formData.email || "").trim().toLowerCase();
    const password = String(formData.password || "");

    if (!email || !password) {
        return sendHtml(res, 400, renderLoginPage("Email and password are required."));
    }

    const user = await findUserByEmail(email);

    if (!user) {
        return sendHtml(res, 401, renderLoginPage("Invalid email or password."));
    }

    const passwordIsValid = await verifyPassword(password, user.password_hash);

    if (!passwordIsValid) {
        return sendHtml(res, 401, renderLoginPage("Invalid email or password."));
    }

    const sessionToken = await createSession(user.id);
    const cookie = createSessionCookie(sessionToken);

    return redirect(res, "/profile", {
        "Set-Cookie": cookie,
    });
}

module.exports = { showLoginPage, handleLoginSubmit, };