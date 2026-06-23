const test = require("node:test");
const assert = require("node:assert");

const { escapeHtml } = require("../src/utils/escapeHtml");

test("escapeHtml escapes dangerous HTML characters", () => {
    const result = escapeHtml(`<script>alert("xss")</script>`);

    assert.strictEqual(
        result,
        "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"
    );
});

test("escapeHtml escapes ampersand", () => {
    const result = escapeHtml("Tom & Jerry");

    assert.strictEqual(result, "Tom &amp; Jerry");
});

test("escapeHtml handles empty value", () => {
    const result = escapeHtml();

    assert.strictEqual(result, "");
});