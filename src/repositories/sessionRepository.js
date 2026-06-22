const crypto = require("crypto");
const { pool } = require("../db/connection");

async function createSession(userId) {
    const token = crypto.randomBytes(32).toString("hex");

    const query = `
        INSERT INTO sessions (user_id, token, expires_at)
        VALUES ($1, $2, NOW() + INTERVAL '1 day')
        RETURNING token
    `;

    const result = await pool.query(query, [userId, token]);

    return result.rows[0].token;
}

async function findUserBySessionToken(token) {
    const query = `
        SELECT 
            users.id,
            users.email,
            users.first_name,
            users.last_name
        FROM sessions
        JOIN users ON users.id = sessions.user_id
        WHERE sessions.token = $1
        AND sessions.expires_at > NOW()
    `;

    const result = await pool.query(query, [token]);

    return result.rows[0] || null;
}

async function deleteSession(token) {
    await pool.query("DELETE FROM sessions WHERE token = $1", [token]);
}

module.exports = {
    createSession,
    findUserBySessionToken,
    deleteSession,
};