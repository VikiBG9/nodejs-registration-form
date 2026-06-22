const { pool } = require("../db/connection");

async function createUser(user) {
    const query = `
        INSERT INTO users (email, first_name, last_name, password_hash)
        VALUES ($1, $2, $3, $4)
        RETURNING id, email, first_name, last_name, created_at
    `;

    const values = [
        user.email,
        user.firstName,
        user.lastName,
        user.passwordHash,
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
}

async function findUserByEmail(email) {
    const query = `
        SELECT id, email, first_name, last_name, password_hash
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0] || null;
}

module.exports = {
    createUser,
    findUserByEmail,
};