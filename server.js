import express from 'express';
import apiApp from './api/index.js';

const server = express();
server.use(apiApp);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Local development server running on port ${PORT}`);
});
