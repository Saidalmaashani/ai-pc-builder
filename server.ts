import express from "express";
import https from "https";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { searchBuilds } from "./src/services/searchService.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT ?? 5000);
  const HOST = process.env.HOST ?? "0.0.0.0";
  const displayHost = HOST === "0.0.0.0" ? "localhost" : HOST;

  app.use(express.json());

  // API routes
  app.post("/api/build", (req, res) => {
    const { budget, purpose, algorithm } = req.body;
    
    if (!budget || !purpose || !algorithm) {
      return res.status(400).json({ error: "Missing required parameters" });
    }

    try {
      const results = searchBuilds(Number(budget), purpose, algorithm);
      res.json(results);
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ error: "Internal server error during search" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const useHttps = process.env.HTTPS === "true";
  const protocol = useHttps ? "https" : "http";

  if (useHttps) {
    const keyPath = process.env.HTTPS_KEY;
    const certPath = process.env.HTTPS_CERT;

    if (!keyPath || !certPath) {
      throw new Error("HTTPS enabled but HTTPS_KEY and HTTPS_CERT must be set.");
    }

    const key = fs.readFileSync(path.resolve(process.cwd(), keyPath));
    const cert = fs.readFileSync(path.resolve(process.cwd(), certPath));
    const httpsServer = https.createServer({ key, cert }, app);

    httpsServer.listen(PORT, HOST, () => {
      console.log(`Server running on https://${displayHost}:${PORT}`);
      console.log(`Accessible on the local network at https://<your-ip>:${PORT}`);
    });
  } else {
    app.listen(PORT, HOST, () => {
      console.log(`Server running on http://${displayHost}:${PORT}`);
      console.log(`Accessible on the local network at http://<your-ip>:${PORT}`);
    });
  }
}

startServer();
