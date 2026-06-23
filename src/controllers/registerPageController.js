const { sendHtml } = require("../utils/response");
const { parseFormData } = require("../utils/request");
const { escapeHtml } = require("../utils/escapeHtml");
const { validateRegistrationData } = require("../validation/dataValidation");
const { hashPassword } = require("../utils/passwordUtils");
const { createUser } = require("../repositories/userRepository");
const { parseCookies, createCaptchaCookie, clearCaptchaCookie } = require("../utils/cookies");
const { createCaptchaChallenge, validateCaptchaAnswer, } = require("../services/captchaService");
const { renderPage } = require("../utils/layout");

function renderErrorList(errors) {
    const allErrors = Object.values(errors || {}).flat();

    if (allErrors.length === 0) {
        return "";
    }

    return `
        <div class="error-box">
            <strong>Please fix the following errors:</strong>
            <ul>
                ${allErrors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}
            </ul>
        </div>
    `;
}

function renderRegisterPage(errors = {}, values = {}, captchaQuestion = "") {
    const content = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Register</title>
      </head>
      <body>
        <h1>Register</h1>

        ${renderErrorList(errors)}

        <form method="POST" action="/register">
          <label>Email:</label>
          <input type="email" name="email" value="${escapeHtml(values.email || "")}">

          <label>First name:</label>
          <input type="text" name="firstName" value="${escapeHtml(values.firstName || "")}">

          <label>Last name:</label>
          <input type="text" name="lastName" value="${escapeHtml(values.lastName || "")}">

          <label>Password:</label>
          <input type="password" name="password">

          <label>Confirm password:</label><br>
          <input type="password" name="confirmPassword">

          <label>CAPTCHA: ${escapeHtml(captchaQuestion)}</label>
          <input type="text" name="captchaAnswer">

          <div class="form-actions">
                <button type="submit">Register</button>
          </div>
        </form>

        <p class="small-link">
            Already have an account? <a href="/login">Login here</a>
        </p>

        <p class="small-link">
            <a href="/">Back to home</a>
        </p>
      </body>
    </html>
  `;

    return renderPage("Register", content);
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

        const successContent = `
            <h1>Registration successful</h1>

            <div class="success-box">
                Your account was created successfully.
            </div>

            <p>
                User with email <strong>${escapeHtml(newUser.email)}</strong> was created.
            </p>

            <div class="nav-links">
                <a class="button-link" href="/login">Go to login</a>
                <a class="button-link" href="/">Back to home</a>
            </div>
        `;

        return sendHtml(
            res,
            201,
            renderPage("Registration successful", successContent),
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