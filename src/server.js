const http = require("http");
const { handleRequest } = require("./router");

const PORT = 3000;

const server = http.createServer(async (req, res) => {
    try {
        await handleRequest(req, res);
    } catch (error) {
        console.error(error);

        res.writeHead(500, {
            "Content-Type": "text/html; charset=utf-8",
        });

        res.end("<h1>500 - Internal Server Error</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});