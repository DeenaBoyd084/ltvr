import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import multer from "multer";
import bcrypt from "bcrypt";
import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import { join } from "path";
import { storage } from "./storage";
import { requireAuth } from "./middleware/auth";
import { insertUserSchema, insertContentEntrySchema, insertAssetSchema } from "@shared/schema";
import cookieParser from "cookie-parser";

const UPLOADS_DIR = join(process.cwd(), "uploads");

const upload = multer({
  storage: multer.diskStorage({
    destination: async (_req, _file, cb) => {
      await fs.mkdir(UPLOADS_DIR, { recursive: true });
      cb(null, UPLOADS_DIR);
    },
    filename: (_req, file, cb) => {
      const ext = file.originalname.split('.').pop();
      cb(null, `${randomUUID()}.${ext}`);
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Dozvoljen je samo upload slika'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(cookieParser());
  app.use("/uploads", express.static(UPLOADS_DIR));

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await storage.getUserByUsername(username);
      if (!user || !user.isAdmin) {
        return res.status(401).json({ error: "Pogrešno korisničko ime ili lozinka" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Pogrešno korisničko ime ili lozinka" });
      }

      const token = randomUUID();
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      
      await storage.createSession({
        userId: user.id,
        token,
        expiresAt
      });

      res.cookie('adminToken', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      res.json({ 
        user: { 
          id: user.id, 
          username: user.username,
          isAdmin: user.isAdmin 
        } 
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Greška prilikom prijave" });
    }
  });

  app.post("/api/auth/logout", requireAuth, async (req: any, res) => {
    try {
      const token = req.cookies?.adminToken;
      if (token) {
        await storage.deleteSession(token);
      }
      res.clearCookie('adminToken');
      res.json({ success: true });
    } catch (error) {
      console.error("Logout error:", error);
      res.status(500).json({ error: "Greška prilikom odjave" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      const token = req.cookies?.adminToken;
      if (!token) {
        return res.json({ user: null });
      }

      const session = await storage.getSessionByToken(token);
      if (!session) {
        res.clearCookie('adminToken');
        return res.json({ user: null });
      }

      const user = await storage.getUser(session.userId);
      if (!user) {
        return res.json({ user: null });
      }

      res.json({ 
        user: { 
          id: user.id, 
          username: user.username,
          isAdmin: user.isAdmin 
        } 
      });
    } catch (error) {
      console.error("Auth check error:", error);
      res.json({ user: null });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      const existing = await storage.getUserByUsername(data.username);
      if (existing) {
        return res.status(400).json({ error: "Korisnik već postoji" });
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await storage.createUser({
        ...data,
        password: hashedPassword
      });

      res.json({ 
        user: { 
          id: user.id, 
          username: user.username,
          isAdmin: user.isAdmin 
        } 
      });
    } catch (error: any) {
      console.error("Registration error:", error);
      res.status(400).json({ error: error.message || "Greška prilikom registracije" });
    }
  });

  app.get("/api/content", async (_req, res) => {
    try {
      const content = await storage.getAllContent();
      res.json(content);
    } catch (error) {
      console.error("Get content error:", error);
      res.status(500).json({ error: "Greška pri učitavanju sadržaja" });
    }
  });

  app.get("/api/content/:section", async (req, res) => {
    try {
      const content = await storage.getContentBySection(req.params.section);
      res.json(content);
    } catch (error) {
      console.error("Get content by section error:", error);
      res.status(500).json({ error: "Greška pri učitavanju sadržaja" });
    }
  });

  app.post("/api/content", requireAuth, async (req, res) => {
    try {
      const data = insertContentEntrySchema.parse(req.body);
      const content = await storage.createContent(data);
      res.json(content);
    } catch (error: any) {
      console.error("Create content error:", error);
      res.status(400).json({ error: error.message || "Greška pri kreiranju sadržaja" });
    }
  });

  app.patch("/api/content/:id", requireAuth, async (req, res) => {
    try {
      const content = await storage.updateContent(req.params.id, req.body);
      res.json(content);
    } catch (error: any) {
      console.error("Update content error:", error);
      res.status(400).json({ error: error.message || "Greška pri ažuriranju sadržaja" });
    }
  });

  app.delete("/api/content/:id", requireAuth, async (req, res) => {
    try {
      await storage.deleteContent(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete content error:", error);
      res.status(500).json({ error: "Greška pri brisanju sadržaja" });
    }
  });

  app.post("/api/assets", requireAuth, upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Nije odabrana slika" });
      }

      const url = `/uploads/${req.file.filename}`;
      const asset = await storage.createAsset({
        filename: req.file.filename,
        altText: req.body.altText || req.file.originalname,
        width: req.body.width ? parseInt(req.body.width) : null,
        height: req.body.height ? parseInt(req.body.height) : null,
        contentType: req.file.mimetype,
        url
      });

      res.json(asset);
    } catch (error: any) {
      console.error("Upload asset error:", error);
      res.status(400).json({ error: error.message || "Greška pri upload-u slike" });
    }
  });

  app.delete("/api/assets/:id", requireAuth, async (req, res) => {
    try {
      const asset = await storage.getAssetById(req.params.id);
      if (!asset) {
        return res.status(404).json({ error: "Slika nije pronađena" });
      }

      const filepath = join(UPLOADS_DIR, asset.filename);
      try {
        await fs.unlink(filepath);
      } catch (err) {
        console.error("Error deleting file:", err);
      }

      await storage.deleteAsset(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete asset error:", error);
      res.status(500).json({ error: "Greška pri brisanju slike" });
    }
  });

  app.get("/api/assets", async (_req, res) => {
    try {
      const assets = await storage.getAllAssets();
      res.json(assets);
    } catch (error) {
      console.error("Get assets error:", error);
      res.status(500).json({ error: "Greška pri učitavanju slika" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
