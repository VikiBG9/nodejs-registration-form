const { sendHtml } = require("../utils/response");

function showRegisterPage(req, res) {
    const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Register</title>
      </head>
      <body>
        <h1>Register</h1>

        <form method="POST" action="/register">
          <label>Email:</label><br>
          <input type="email" name="email"><br><br>

          <label>First name:</label><br>
          <input type="text" name="firstName"><br><br>

          <label>Last name:</label><br>
          <input type="text" name="lastName"><br><br>

          <label>Password:</label><br>
          <input type="password" name="password"><br><br>

          <label>Confirm password:</label><br>
          <input type="password" name="confirmPassword"><br><br>

          <button type="submit">Register</button>
        </form>

        <p><a href="/">Back to home</a></p>
      </body>
    </html>
    `;

    return sendHtml(res, 200, html);
}

module.exports = { showRegisterPage, };