import express from "express";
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

  app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${displayHost}:${PORT}`);
    console.log(`Accessible on the local network at http://<your-ip>:${PORT}`);
  });
}

startServer();
