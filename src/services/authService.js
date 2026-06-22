const { parseCookies } = require("../utils/cookies");
const { findUserBySessionToken } = require("../repositories/sessionRepository");

async function getCurrentUser(req) {
    const cookies = parseCookies(req);
    const token = cookies.session_token;
    if (!token) {
        return null;
    }

    return await findUserBySessionToken(token);
}

module.exports = {
    getCurrentUser,
};