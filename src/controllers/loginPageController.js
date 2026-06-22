const { sendHtml, redirect } = require("../utils/response");
const { parseFormData } = require("../utils/request");
const { escapeHtml } = require("../utils/escapeHtml");
const { findUserByEmail } = require("../repositories/userRepository");
const { verifyPassword } = require("../utils/passwordUtils");
const { createSession } = require("../repositories/sessionRepository");
const { createSessionCookie } = require("../utils/cookies");

function renderLoginPage(error = "") {
    const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Login</title>
      </head>
      <body>
        <h1>Login</h1>
        ${error
            ? `<p style="color:red;">${escapeHtml(error)}</p>`
            : ""
        }
        <form method="POST" action="/login">
          <label>Email:</label><br>
          <input type="email" name="email"><br><br>

          <label>Password:</label><br>
          <input type="password" name="password"><br><br>

          <button type="submit">Login</button>
        </form>

        <p><a href="/">Back to home</a></p>
      </body>
    </html>
  `;

    return html;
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