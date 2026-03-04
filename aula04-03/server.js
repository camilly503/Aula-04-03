const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer ((req, res) => {
    // 1. Resolve the file path properly
    let filePath = req.url === '/' ? './index.html' : `.${req.url}`;

    // 2. Get the extension (Added the missing parentheses!)
    const extname = path.extname (filePath).toLowerCase();
    
    const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    };

    const contenType = mimeTypes [extname] || 'application/octet-stream';

    // 3. Read and serve 
    fs.readFile(filePath, (error,content) => {
    if (error) {
        if (error.code === 'ENOENT') {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Error 404: Arquivo não encontrado');
          } else {
              res.writeHead(500);
              res.end(`Erro no servidor: ${error.code}`);
          }
      } else {
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content, 'utf-8');
      }
   });
});