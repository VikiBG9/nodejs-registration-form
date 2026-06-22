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

async function findUserByIdWithPassword(userId) {
    const query = `
        SELECT id, email, first_name, last_name, password_hash
        FROM users
        WHERE id = $1
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0] || null;
}

async function updateUserNames(userId, firstName, lastName) {
    const query = `
        UPDATE users
        SET first_name = $1,
            last_name = $2,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $3
        RETURNING id, email, first_name, last_name
    `;

    const result = await pool.query(query, [firstName, lastName, userId]);

    return result.rows[0];
}

async function updateUserPassword(userId, passwordHash) {
    const query = `
        UPDATE users
        SET password_hash = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
    `;

    await pool.query(query, [passwordHash, userId]);
}

module.exports = {
    createUser,
    findUserByEmail,
    findUserByIdWithPassword,
    updateUserNames,
    updateUserPassword,
};