function parseFormData(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();

      if (body.length > 1000000) {
        reject(new Error("Request body is too large"));
      }
    });

    req.on("end", () => {
      const params = new URLSearchParams(body);
      const data = {};

      for (const [key, value] of params.entries()) {
        data[key] = value;
      }

      resolve(data);
    });

    req.on("error", reject);
  });
}

module.exports = {
  parseFormData,
};