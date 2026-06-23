const test = require("node:test");
const assert = require("node:assert");

const {
    parseCookies,
    createSessionCookie,
    clearSessionCookie,
    createCaptchaCookie,
    clearCaptchaCookie,
} = require("../src/utils/cookies");

test("parseCookies returns empty object when no cookie header exists", () => {
    const req = {
        headers: {},
    };

    const result = parseCookies(req);

    assert.deepStrictEqual(result, {});
});

test("parseCookies parses cookie header", () => {
    const req = {
        headers: {
            cookie: "session_token=abc123; captcha_token=xyz789",
        },
    };

    const result = parseCookies(req);

    assert.strictEqual(result.session_token, "abc123");
    assert.strictEqual(result.captcha_token, "xyz789");
});

test("createSessionCookie returns secure session cookie string", () => {
    const cookie = createSessionCookie("abc123");

    assert.ok(cookie.includes("session_token=abc123"));
    assert.ok(cookie.includes("HttpOnly"));
    assert.ok(cookie.includes("SameSite=Lax"));
    assert.ok(cookie.includes("Path=/"));
});

test("clearSessionCookie expires session cookie", () => {
    const cookie = clearSessionCookie();

    assert.ok(cookie.includes("session_token="));
    assert.ok(cookie.includes("Max-Age=0"));
});

test("createCaptchaCookie returns secure captcha cookie string", () => {
    const cookie = createCaptchaCookie("xyz789");

    assert.ok(cookie.includes("captcha_token=xyz789"));
    assert.ok(cookie.includes("HttpOnly"));
    assert.ok(cookie.includes("SameSite=Lax"));
    assert.ok(cookie.includes("Max-Age=300"));
});

test("clearCaptchaCookie expires captcha cookie", () => {
    const cookie = clearCaptchaCookie();

    assert.ok(cookie.includes("captcha_token="));
    assert.ok(cookie.includes("Max-Age=0"));
});