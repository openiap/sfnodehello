console.log(`Script start`);
const http = require('http');
const server = http.createServer((req, res) => {
  const dt = new Date();
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  let version = process.env.SF_TAG || 'latest';
  console.log(`Request received: ${req.method} ${req.url} from ${req.socket.remoteAddress}`);
  res.end(`{"message": "Hello from nodejs", "dt": "${dt.toISOString()}", "version": "${version}"}`);
});
console.log(`Server created`);
server.listen(3000, '0.0.0.0', () => {
  console.log(`Server listening callback`);
  console.log(`Server running on 0.0.0.0:3000`);
});
