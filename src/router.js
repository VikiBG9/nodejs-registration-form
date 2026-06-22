const { showHomePage } = require("./controllers/homePageController");
const { showRegisterPage } = require("./controllers/registerPageController");
const { showLoginPage } = require("./controllers/loginPageController");
const { sendHtml } = require("./utils/response");

function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/") {
    return showHomePage(req, res);
  }

  if (req.method === "GET" && url.pathname === "/register") {
    return showRegisterPage(req, res);
  }

  if (req.method === "GET" && url.pathname === "/login") {
    return showLoginPage(req, res);
  }

  return sendHtml(res, 404, "<h1>404 - Page not found</h1>");
}

module.exports = {
  handleRequest,
};