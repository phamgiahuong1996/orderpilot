import express from 'express';

const PORT = 4000;
const app = express();

app.disable('x-powered-by');

app.get('/health', (_, res) => {
  res.json({"status":"ok"});
});

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Cannot start server on port ${PORT}`);
    throw error;
  }
  console.log(`Server is running at http://localhost:${PORT}`);
});