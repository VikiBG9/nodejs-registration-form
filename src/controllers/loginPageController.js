const { sendHtml } = require("../utils/response");

function showLoginPage(req, res) {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Login</title>
      </head>
      <body>
        <h1>Login</h1>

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

  return sendHtml(res, 200, html);
}

module.exports = { showLoginPage, };