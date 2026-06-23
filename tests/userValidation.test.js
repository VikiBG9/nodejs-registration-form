const test = require("node:test");
const assert = require("node:assert");

const {
    validateEmail,
    validateName,
    validatePassword,
    validateRegistrationData,
} = require("../src/validation/dataValidation");

test("validateEmail accepts valid email", () => {
    const errors = validateEmail("test@example.com");
    assert.deepStrictEqual(errors, []);
});

test("validateEmail rejects empty email", () => {
    const errors = validateEmail("");
    assert.ok(errors.includes("Email is required."));
});

test("validateEmail rejects invalid email format", () => {
    const errors = validateEmail("invalid-email");
    assert.ok(errors.includes("Email format is invalid."));
});

test("validateName accepts valid name", () => {
    const errors = validateName("Victor", "First name");
    assert.deepStrictEqual(errors, []);
});

test("validateName rejects empty name", () => {
    const errors = validateName("", "First name");
    assert.ok(errors.includes("First name is required."));
});

test("validateName rejects too short name", () => {
    const errors = validateName("A", "First name");
    assert.ok(errors.includes("First name must be between 2 and 50 characters."));
});

test("validateName rejects invalid characters", () => {
    const errors = validateName("John123", "First name");
    assert.ok(errors.includes("First name contains invalid characters."));
});

test("validatePassword accepts strong matching password", () => {
    const errors = validatePassword("Password123", "Password123");
    assert.deepStrictEqual(errors, []);
});

test("validatePassword rejects short password", () => {
    const errors = validatePassword("Pass1", "Pass1");
    assert.ok(errors.includes("Password must be at least 8 characters long."));
});

test("validatePassword rejects missing lowercase letter", () => {
    const errors = validatePassword("PASSWORD123", "PASSWORD123");
    assert.ok(errors.includes("Password must contain at least one lowercase letter."));
});

test("validatePassword rejects missing uppercase letter", () => {
    const errors = validatePassword("password123", "password123");
    assert.ok(errors.includes("Password must contain at least one uppercase letter."));
});

test("validatePassword rejects missing number", () => {
    const errors = validatePassword("Password", "Password");
    assert.ok(errors.includes("Password must contain at least one number."));
});

test("validatePassword rejects different confirmation password", () => {
    const errors = validatePassword("Password123", "Password321");
    assert.ok(errors.includes("Password confirmation does not match."));
});

test("validateRegistrationData accepts valid registration data", () => {
    const result = validateRegistrationData({
        email: "TEST@Example.com",
        firstName: "Victor",
        lastName: "Kostadinov",
        password: "Password123",
        confirmPassword: "Password123",
    });

    assert.strictEqual(result.isValid, true);
    assert.strictEqual(result.values.email, "test@example.com");
    assert.strictEqual(result.values.firstName, "Victor");
    assert.strictEqual(result.values.lastName, "Kostadinov");
});

test("validateRegistrationData rejects invalid registration data", () => {
    const result = validateRegistrationData({
        email: "bad-email",
        firstName: "",
        lastName: "K",
        password: "123",
        confirmPassword: "456",
    });

    assert.strictEqual(result.isValid, false);
    assert.ok(result.errors.email.length > 0);
    assert.ok(result.errors.firstName.length > 0);
    assert.ok(result.errors.lastName.length > 0);
    assert.ok(result.errors.password.length > 0);
});