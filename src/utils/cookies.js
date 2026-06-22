function parseCookies(req) {
    const cookieHeader = req.headers.cookie;

    if (!cookieHeader) {
        return {};
    }

    return cookieHeader.split(";").reduce((cookies, cookie) => {
        const [name, ...rest] = cookie.trim().split("=");
        cookies[name] = decodeURIComponent(rest.join("="));
        return cookies;
    }, {});
}

function createSessionCookie(token) {
    return `session_token=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400`;
}

function clearSessionCookie() {
    return "session_token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0";
}

function createCaptchaCookie(token) {
    return `captcha_token=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=300`;
}

function clearCaptchaCookie() {
    return "captcha_token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0";
}

module.exports = {
    parseCookies,
    createSessionCookie,
    clearSessionCookie,
    createCaptchaCookie,
    clearCaptchaCookie,
};