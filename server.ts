import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Lead Submissions
  app.post("/api/leads", (req, res) => {
    const { name, email, whatsapp, budget, type, dates, inclusion, comments } = req.body;
    
    // Simulate CRM/Email integration
    console.log("New Lead Received:", { name, email, whatsapp, budget, type, dates });
    
    // In a real prod environment, you'd connect to Zapier, Google Sheets, or a Mailer
    res.status(200).json({ 
      success: true, 
      message: "Lead captured successfully. Our concierge will contact you within 24h." 
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
