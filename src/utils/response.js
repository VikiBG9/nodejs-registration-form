function sendHtml(res, statusCode, html) {
    res.writeHead(statusCode, {"Content-Type" : "text/html; charset=utf-8",});

    res.end(html);
};

module.exports = { sendHtml, };