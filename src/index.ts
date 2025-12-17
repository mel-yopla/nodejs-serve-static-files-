import http from "node:http";
import fs from "node:fs";
import path from "node:path";

/* const requestListener: http.RequestListener = (req, res) => {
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
}); */

// ACEPTAR MÁS MIME TYPES
const MIME_TYPES: Record<string, string> = {
  // HTML y XML
  ".html": "text/html",
  ".htm": "text/html",
  ".xml": "application/xml",

  // Estilos
  ".css": "text/css",

  // JavaScript
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",

  // Imágenes
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",

  // Fuentes
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",

  // Audio/Video
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",

  // Documentos
  ".pdf": "application/pdf",
  ".txt": "text/plain",

  // Otros
  ".zip": "application/zip",
  ".gz": "application/gzip",
};

/**
 * Obtiene el MIME type basado en la extensión del archivo
 */
function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || "application/octet-stream";
}

/**
 * Construye la ruta completa del archivo solicitado
 */
function buildFilePath(url: string): string {
  const publicPath = path.join(__dirname, "..", "public");
  return path.join(publicPath, url);
}

/**
 * Maneja los errores al leer archivos
 */
function handleFileReadError(
  err: NodeJS.ErrnoException,
  res: http.ServerResponse
): void {
  if (err.code === "ENOENT") {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 - Archivo no encontrado");
  } else if (err.code === "EISDIR") {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("403 - No se puede acceder a directorios");
  } else {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("500 - Error interno del servidor");
  }
}

/**
 * Sirve un archivo estático
 */
function serveStaticFile(filePath: string, res: http.ServerResponse): void {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      handleFileReadError(err, res);
      return;
    }

    const contentType = getMimeType(filePath);
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

/**
 * Listener principal del servidor
 */
const requestListener: http.RequestListener = (req, res) => {
  const url = req.url;
  const method = req.method;

  // Validar que existe una URL
  if (!url) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("400 - Solicitud inválida");
    return;
  }

  // Solo aceptar método GET
  if (method !== "GET") {
    res.writeHead(405, { "Content-Type": "text/plain" });
    res.end("405 - Método no permitido");
    return;
  }

  // Construir ruta del archivo y servirlo
  const filePath = buildFilePath(url);
  serveStaticFile(filePath, res);
};

// Crear y iniciar el servidor
const server = http.createServer(requestListener);
const PORT = 5500;

server.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});
