const { redirect } = require("../utils/response");
const { parseCookies, clearSessionCookie } = require("../utils/cookies");
const { deleteSession } = require("../repositories/sessionRepository");

async function handleLogout(req, res) {
    const cookies = parseCookies(req);
    const token = cookies.session_token;

    if (token) {
        await deleteSession(token);
    }

    return redirect(res, "/login", {
        "Set-Cookie": clearSessionCookie(),
    });
}

module.exports = {
    handleLogout,
};