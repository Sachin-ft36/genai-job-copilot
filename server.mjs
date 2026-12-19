import http from 'node:http';
import { handleRequest } from './lib/appHandler.mjs';

const PORT = Number(process.env.PORT || 3000);
const server = http.createServer(handleRequest);

server.listen(PORT, () => {
  console.log(`\n🚀 GenAI Job Copilot running at http://localhost:${PORT}\n`);
});
