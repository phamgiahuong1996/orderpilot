import express from "express";

const PORT = 4000;
const app = express();

app.disable("x-powered-by");

app.use((_, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  next();
});

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Cannot start server on port ${PORT}`);
    throw error;
  }
  console.log(`Server is running at http://localhost:${PORT}`);
});
