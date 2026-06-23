const test = require("node:test");
const assert = require("node:assert");

const {
    sendHtml,
    redirect,
} = require("../src/utils/response");

function createFakeResponse() {
    return {
        statusCode: null,
        headers: null,
        body: null,

        writeHead(statusCode, headers) {
            this.statusCode = statusCode;
            this.headers = headers;
        },

        end(body) {
            this.body = body;
        },
    };
}

test("sendHtml sends HTML response", () => {
    const res = createFakeResponse();

    sendHtml(res, 200, "<h1>Hello</h1>");

    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.headers["Content-Type"], "text/html; charset=utf-8");
    assert.strictEqual(res.body, "<h1>Hello</h1>");
});

test("sendHtml supports extra headers", () => {
    const res = createFakeResponse();

    sendHtml(res, 200, "<h1>Hello</h1>", {
        "Set-Cookie": "test=value",
    });

    assert.strictEqual(res.headers["Set-Cookie"], "test=value");
});

test("redirect sends 302 response", () => {
    const res = createFakeResponse();

    redirect(res, "/login");

    assert.strictEqual(res.statusCode, 302);
    assert.strictEqual(res.headers.Location, "/login");
});

test("redirect supports extra headers", () => {
    const res = createFakeResponse();

    redirect(res, "/profile", {
        "Set-Cookie": "session_token=abc123",
    });

    assert.strictEqual(res.statusCode, 302);
    assert.strictEqual(res.headers.Location, "/profile");
    assert.strictEqual(res.headers["Set-Cookie"], "session_token=abc123");
});