const { showHomePage } = require("./controllers/homePageController");
const { showRegisterPage, handleRegisterSubmit, } = require("./controllers/registerPageController");
const { showLoginPage, handleLoginSubmit, } = require("./controllers/loginPageController");
const { sendHtml } = require("./utils/response");
const { handleLogout } = require("./controllers/logoutController");
const { showProfilePage, handleUpdateNames, handleUpdatePassword, } = require("./controllers/profilePageController");

async function handleRequest(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/") {
        return showHomePage(req, res);
    }

    if (req.method === "GET" && url.pathname === "/register") {
        return showRegisterPage(req, res);
    }

    if (req.method === "POST" && url.pathname === "/register") {
        return handleRegisterSubmit(req, res);
    }

    if (req.method === "GET" && url.pathname === "/login") {
        return showLoginPage(req, res);
    }

    if (req.method === "POST" && url.pathname === "/login") {
        return handleLoginSubmit(req, res);
    }

    if (req.method === "GET" && url.pathname === "/profile") {
        return showProfilePage(req, res);
    }

    if (req.method === "POST" && url.pathname === "/logout") {
        return handleLogout(req, res);
    }

    if (req.method === "POST" && url.pathname === "/profile/names") {
        return handleUpdateNames(req, res);
    }

    if (req.method === "POST" && url.pathname === "/profile/password") {
        return handleUpdatePassword(req, res);
    }

    return sendHtml(res, 404, "<h1>404 - Page not found</h1>");
}

module.exports = {
    handleRequest,
};