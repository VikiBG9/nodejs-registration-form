function sendHtml(res, statusCode, html, headers = {}) {
    res.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8", ...headers, });

    res.end(html);
};

function redirect(res, location, headers = {}) {
    res.writeHead(302, {
        Location: location,
        ...headers,
    });

    res.end();
}

module.exports = { sendHtml, redirect, };