const test = require("node:test");
const assert = require("node:assert");

const {
    hashPassword,
    verifyPassword,
} = require("../src/utils/passwordUtils");

test("hashPassword returns a string containing salt and hash", async () => {
    const hashedPassword = await hashPassword("Password123");

    assert.strictEqual(typeof hashedPassword, "string");
    assert.ok(hashedPassword.includes(":"));
});

test("verifyPassword returns true for correct password", async () => {
    const hashedPassword = await hashPassword("Password123");

    const result = await verifyPassword("Password123", hashedPassword);

    assert.strictEqual(result, true);
});

test("verifyPassword returns false for incorrect password", async () => {
    const hashedPassword = await hashPassword("Password123");

    const result = await verifyPassword("WrongPassword123", hashedPassword);

    assert.strictEqual(result, false);
});

test("hashPassword creates different hashes for same password", async () => {
    const firstHash = await hashPassword("Password123");
    const secondHash = await hashPassword("Password123");

    assert.notStrictEqual(firstHash, secondHash);
});