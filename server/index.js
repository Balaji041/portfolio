import express from "express";
import cors from "cors";
import { existsSync, readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const resume = JSON.parse(readFileSync(join(__dirname, "resume.json"), "utf8"));

const app = express();
const PORT = process.env.PORT || 3001;
const clientDist = join(__dirname, "..", "client", "dist");

app.use(cors({ origin: true }));
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/resume", (_req, res) => {
  res.json(resume);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({
      error: "Please provide name, email, and message.",
    });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email));
  if (!emailOk) {
    return res.status(400).json({ error: "Invalid email address." });
  }
  // In production, send email or persist to a store; here we acknowledge receipt.
  console.log("[contact]", { name, email, messageLength: String(message).length });
  res.json({ success: true });
});

if (existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(join(clientDist, "index.html"));
  });
}

const server = app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  if (existsSync(clientDist)) {
    console.log("Serving client from client/dist");
  }
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Stop the other process (e.g. lsof -i :${PORT}) or run PORT=3002 npm start`
    );
    process.exit(1);
  }
  throw err;
});
