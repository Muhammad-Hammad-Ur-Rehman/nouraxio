const http = require('http');
const fs = require('fs');
const path = require('path');

// Simple static file server for development. No external dependencies.
const port = process.env.PORT || 3000;

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon'
};

http
  .createServer((req, res) => {
    let filePath = '.' + req.url;
    // Map root to index.html
    if (filePath === './' || filePath === './index.html') {
      filePath = './public/index.html';
    } else {
      filePath = './public' + req.url;
    }
    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';
    fs.readFile(filePath, (error, content) => {
      if (error) {
        if (error.code === 'ENOENT') {
          // If file not found, return 404 page
          fs.readFile('./public/404.html', (err, notFoundContent) => {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(notFoundContent, 'utf-8');
          });
        } else {
          res.writeHead(500);
          res.end('Sorry, error: ' + error.code + '\n');
        }
      } else {
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content, 'utf-8');
      }
    });
  })
  .listen(port, () => {
    console.log(`Server running on port ${port}`);
  });