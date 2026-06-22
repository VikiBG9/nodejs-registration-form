const crypto = require("crypto");
const { promisify } = require("util");

const scryptAsync = promisify(crypto.scrypt);

async function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const derivedKey = await scryptAsync(password, salt, 64);

    return `${salt}:${derivedKey.toString("hex")}`;
}

async function verifyPassword(password, storedPasswordHash) {
    const [salt, storedHash] = storedPasswordHash.split(":");

    const derivedKey = await scryptAsync(password, salt, 64);
    const storedKeyBuffer = Buffer.from(storedHash, "hex");

    return crypto.timingSafeEqual(derivedKey, storedKeyBuffer);
}

module.exports = {
    hashPassword,
    verifyPassword,
};