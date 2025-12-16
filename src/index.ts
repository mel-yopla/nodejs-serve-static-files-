import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const requestListener: http.RequestListener = (req, res) => {
  const url = req.url;
  const method = req.method;

  if (!url) {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }

  const publicPath = path.join(__dirname, "..", "public");
  const filePath = path.join(publicPath, url);
  const fileExt = path.extname(filePath);
  let contentType = "text/html";

  if (fileExt === ".js") {
    contentType = "text/javascript";
  }

  if (fileExt === ".css") {
    contentType = "text/css";
  }

  if (fileExt === ".png") {
    contentType = "image/png";
  }

  fs.readFile(filePath, (err, data) => {
    if (method !== "GET") {
      res.writeHead(405);
      res.end("Method Not Allowed");
      return;
    }

    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404);
        res.end("Not found");
      } else {
        res.writeHead(500);
        res.end("Internal server error");
      }

      return;
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.write(data);
    return;
  });
};

const server = http.createServer(requestListener);
server.listen(5500, () => {
  console.log("Server running on 5500 port");
});
