import type { Request, Response, NextFunction } from "express";
import { storage } from "../storage";

export interface AuthRequest extends Request {
  userId?: string;
  isAdmin?: boolean;
}

export async function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.cookies?.adminToken;
    
    if (!token) {
      return res.status(401).json({ error: "Niste prijavljeni" });
    }

    const session = await storage.getSessionByToken(token);
    if (!session) {
      return res.status(401).json({ error: "Sesija je istekla" });
    }

    const user = await storage.getUser(session.userId);
    if (!user || !user.isAdmin) {
      return res.status(403).json({ error: "Nemate dozvolu" });
    }

    req.userId = user.id;
    req.isAdmin = true;
    next();
  } catch (error) {
    res.status(500).json({ error: "Greška na serveru" });
  }
}
