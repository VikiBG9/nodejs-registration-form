const { sendHtml, redirect } = require("../utils/response");
const { escapeHtml } = require("../utils/escapeHtml");
const { getCurrentUser } = require("../services/authService");
const { validateName, validatePassword } = require("../validation/userValidation");
const { findUserByIdWithPassword, updateUserNames, updateUserPassword, } = require("../repositories/userRepository");
const { hashPassword, verifyPassword } = require("../utils/passwordUtils");
const { parseFormData } = require("../utils/request");

function renderMessage(message) {
    if (!message) {
        return "";
    }

    return `<p style="color: green;">${escapeHtml(message)}</p>`;
}

function renderErrors(errors) {
    if (!errors || errors.length === 0) {
        return "";
    }

    return `
        <div style="color: red;">
            <ul>
                ${errors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}
            </ul>
        </div>
    `;
}

function renderProfilePage(user, options = {}) {
    const message = options.message || "";
    const errors = options.errors || [];

    return `
        <!DOCTYPE html>
        <html>
            <head>
                <title>Profile</title>
            </head>
            <body>
                <h1>Profile</h1>

                ${renderMessage(message)}
                ${renderErrors(errors)}

                <p><strong>Email:</strong> ${escapeHtml(user.email)}</p>

                <h2>Change names</h2>

                <form method="POST" action="/profile/names">
                    <label>First name:</label><br>
                    <input type="text" name="firstName" value="${escapeHtml(user.first_name)}"><br><br>

                    <label>Last name:</label><br>
                    <input type="text" name="lastName" value="${escapeHtml(user.last_name)}"><br><br>

                    <button type="submit">Update names</button>
                </form>

                <h2>Change password</h2>

                <form method="POST" action="/profile/password">
                    <label>Current password:</label><br>
                    <input type="password" name="currentPassword"><br><br>

                    <label>New password:</label><br>
                    <input type="password" name="newPassword"><br><br>

                    <label>Confirm new password:</label><br>
                    <input type="password" name="confirmNewPassword"><br><br>

                    <button type="submit">Update password</button>
                </form>

                <br>

                <form method="POST" action="/logout">
                    <button type="submit">Logout</button>
                </form>

                <p><a href="/">Back to home</a></p>
            </body>
        </html>
    `;
}

async function showProfilePage(req, res) {
    const user = await getCurrentUser(req);

    if (!user) {
        return redirect(res, "/login");
    }

    const url = new URL(req.url, `http://${req.headers.host}`);
    const message = url.searchParams.get("message") || "";

    return sendHtml(res, 200, renderProfilePage(user, { message }));
}

async function handleUpdateNames(req, res) {
    const user = await getCurrentUser(req);

    if (!user) {
        return redirect(res, "/login");
    }

    const formData = await parseFormData(req);

    const firstName = String(formData.firstName || "").trim();
    const lastName = String(formData.lastName || "").trim();

    const errors = [
        ...validateName(firstName, "First name"),
        ...validateName(lastName, "Last name"),
    ];

    if (errors.length > 0) {
        return sendHtml(res, 400, renderProfilePage(user, { errors }));
    }

    await updateUserNames(user.id, firstName, lastName);

    return redirect(res, "/profile?message=Names updated successfully");
}

async function handleUpdatePassword(req, res) {
    const user = await getCurrentUser(req);

    if (!user) {
        return redirect(res, "/login");
    }

    const formData = await parseFormData(req);

    const currentPassword = String(formData.currentPassword || "");
    const newPassword = String(formData.newPassword || "");
    const confirmNewPassword = String(formData.confirmNewPassword || "");

    const errors = [];

    if (!currentPassword) {
        errors.push("Current password is required.");
    }

    errors.push(...validatePassword(newPassword, confirmNewPassword));

    if (errors.length > 0) {
        return sendHtml(res, 400, renderProfilePage(user, { errors }));
    }

    const userWithPassword = await findUserByIdWithPassword(user.id);

    const currentPasswordIsValid = await verifyPassword(
        currentPassword,
        userWithPassword.password_hash
    );

    if (!currentPasswordIsValid) {
        return sendHtml(
            res,
            400,
            renderProfilePage(user, {
                errors: ["Current password is incorrect."],
            })
        );
    }

    const newPasswordHash = await hashPassword(newPassword);

    await updateUserPassword(user.id, newPasswordHash);

    return redirect(res, "/profile?message=Password updated successfully");
}

module.exports = {
    showProfilePage,
    handleUpdateNames,
    handleUpdatePassword,
};