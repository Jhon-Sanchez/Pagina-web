import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import multer from "multer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists - creating it at root to avoid Vite public folder issues
const uploadsDir = path.resolve(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Storage for settings
const settingsPath = path.resolve(process.cwd(), "site-settings.json");

// Multer config for uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  
  // Serve uploads ALWAYS, before any other middleware
  app.use("/uploads", express.static(uploadsDir));

  // Lead Submission
  app.post("/api/leads", (req, res) => {
    const { name, email, whatsapp, budget, type, dates, inclusion, comments } = req.body;
    console.log("New Lead Received:", { name, email, whatsapp, budget, type, dates });
    res.status(200).json({ 
      success: true, 
      message: "Lead captured successfully. Our concierge will contact you within 24h." 
    });
  });

  // Get Site Settings
  app.get("/api/settings", (req, res) => {
    if (fs.existsSync(settingsPath)) {
      const settings = fs.readFileSync(settingsPath, "utf-8");
      res.json(JSON.parse(settings));
    } else {
      res.json({});
    }
  });

  // Save Site Settings
  app.post("/api/settings", (req, res) => {
    fs.writeFileSync(settingsPath, JSON.stringify(req.body, null, 2));
    res.json({ success: true });
  });

  // Upload Image
  app.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    res.json({ url: `/uploads/${req.file.filename}` });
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
