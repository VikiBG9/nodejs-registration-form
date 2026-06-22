const { pool } = require("../db/connection");

async function saveCaptcha(token, answer) {
    const query = `
        INSERT INTO captchas (token, answer, expires_at)
        VALUES ($1, $2, NOW() + INTERVAL '5 minutes')
    `;

    await pool.query(query, [token, answer]);
}

async function findCaptchaByToken(token) {
    const query = `
        SELECT token, answer
        FROM captchas
        WHERE token = $1
        AND expires_at > NOW()
    `;

    const result = await pool.query(query, [token]);

    return result.rows[0] || null;
}

async function deleteCaptcha(token) {
    await pool.query("DELETE FROM captchas WHERE token = $1", [token]);
}

module.exports = {
    saveCaptcha,
    findCaptchaByToken,
    deleteCaptcha,
};