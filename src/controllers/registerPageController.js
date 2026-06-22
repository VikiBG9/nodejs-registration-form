const { sendHtml } = require("../utils/response");
const { parseFormData } = require("../utils/request");
const { escapeHtml } = require("../utils/escapeHtml");
const { validateRegistrationData } = require("../validation/userValidation");
const { hashPassword } = require("../utils/passwordUtils");
const { createUser } = require("../repositories/userRepository");
const { parseCookies, createCaptchaCookie, clearCaptchaCookie } = require("../utils/cookies");
const { createCaptchaChallenge, validateCaptchaAnswer, } = require("../services/captchaService");

function renderErrorList(errors) {
    const allErrors = Object.values(errors || {}).flat();

    if (allErrors.length === 0) {
        return "";
    }

    return `
    <div style="color: red;">
      <h3>Please fix the following errors:</h3>
      <ul>
        ${allErrors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function renderRegisterPage(errors = {}, values = {}, captchaQuestion = "") {
    return `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Register</title>
      </head>
      <body>
        <h1>Register</h1>

        ${renderErrorList(errors)}

        <form method="POST" action="/register">
          <label>Email:</label><br>
          <input type="email" name="email" value="${escapeHtml(values.email || "")}"><br><br>

          <label>First name:</label><br>
          <input type="text" name="firstName" value="${escapeHtml(values.firstName || "")}"><br><br>

          <label>Last name:</label><br>
          <input type="text" name="lastName" value="${escapeHtml(values.lastName || "")}"><br><br>

          <label>Password:</label><br>
          <input type="password" name="password"><br><br>

          <label>Confirm password:</label><br>
          <input type="password" name="confirmPassword"><br><br>

          <label>CAPTCHA: ${escapeHtml(captchaQuestion)}</label><br>
          <input type="text" name="captchaAnswer"><br><br>

          <button type="submit">Register</button>
        </form>

        <p><a href="/">Back to home</a></p>
      </body>
    </html>
  `;
}

async function showRegisterPage(req, res) {
    const captcha = await createCaptchaChallenge();

    return sendHtml(res, 200, renderRegisterPage({}, {}, captcha.question), { "Set-Cookie": createCaptchaCookie(captcha.token) });
}

async function handleRegisterSubmit(req, res) {
    const formData = await parseFormData(req);
    const validationResult = validateRegistrationData(formData);
    const cookies = parseCookies(req);

    const captchaIsValid = await validateCaptchaAnswer(
        cookies.captcha_token,
        formData.captchaAnswer
    );

    if (!captchaIsValid) {
        validationResult.isValid = false;
        validationResult.errors.captcha = ["CAPTCHA answer is incorrect or expired."];
    }

    if (!validationResult.isValid) {
        const newCaptcha = await createCaptchaChallenge();

        return sendHtml(
            res,
            400,
            renderRegisterPage(
                validationResult.errors,
                validationResult.values,
                newCaptcha.question
            ),
            {
                "Set-Cookie": createCaptchaCookie(newCaptcha.token),
            }
        );
    }

    try {
        const passwordHash = await hashPassword(formData.password);

        const newUser = await createUser({
            email: validationResult.values.email,
            firstName: validationResult.values.firstName,
            lastName: validationResult.values.lastName,
            passwordHash,
        });

        return sendHtml(
            res,
            201,
            `
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Registration successful</title>
                </head>
                <body>
                    <h1>Registration successful</h1>
                    <p>User with email ${escapeHtml(newUser.email)} was created.</p>
                    <p><a href="/login">Go to login</a></p>
                </body>
            </html>
            `,
            {
                "Set-Cookie": clearCaptchaCookie(),
            }
        );
    } catch (error) {
        if (error.code === "23505") {
            const newCaptcha = await createCaptchaChallenge();
            return sendHtml(
                res,
                400,
                renderRegisterPage(
                    {
                        email: ["This email is already registered."],
                    },
                    validationResult.values,
                    newCaptcha.question
                ),
                {
                    "Set-Cookie": createCaptchaCookie(newCaptcha.token),
                }
            );
        }

        throw error;
    }
}

module.exports = { showRegisterPage, handleRegisterSubmit, };