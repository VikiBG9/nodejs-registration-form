const { sendHtml, redirect } = require("../utils/response");
const { escapeHtml } = require("../utils/escapeHtml");
const { getCurrentUser } = require("../services/authService");

async function showProfilePage(req, res) {
    const user = await getCurrentUser(req);

    if (!user) {
        return redirect(res, "/login");
    }

    return sendHtml(
        res,
        200,
        `
        <!DOCTYPE html>
        <html>
            <head>
                <title>Profile</title>
            </head>
            <body>
                <h1>Profile</h1>

                <p><strong>Email:</strong> ${escapeHtml(user.email)}</p>
                <p><strong>First name:</strong> ${escapeHtml(user.first_name)}</p>
                <p><strong>Last name:</strong> ${escapeHtml(user.last_name)}</p>

                <form method="POST" action="/logout">
                    <button type="submit">Logout</button>
                </form>

                <p><a href="/">Back to home</a></p>
            </body>
        </html>
        `
    );
}

module.exports = {
    showProfilePage,
};