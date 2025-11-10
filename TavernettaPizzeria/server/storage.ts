import {
  type User,
  type InsertUser,
  type AdminSession,
  type InsertAdminSession,
  type ContentEntry,
  type InsertContentEntry,
  type Asset,
  type InsertAsset,
} from "@shared/schema";
import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "server", "data");
const USERS_FILE = join(DATA_DIR, "users.json");
const SESSIONS_FILE = join(DATA_DIR, "sessions.json");
const CONTENT_FILE = join(DATA_DIR, "content.json");
const ASSETS_FILE = join(DATA_DIR, "assets.json");

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getSessionByToken(token: string): Promise<AdminSession | undefined>;
  createSession(session: InsertAdminSession): Promise<AdminSession>;
  deleteSession(token: string): Promise<void>;
  
  getAllContent(): Promise<ContentEntry[]>;
  getContentBySection(section: string): Promise<ContentEntry[]>;
  getContentById(id: string): Promise<ContentEntry | undefined>;
  createContent(content: InsertContentEntry): Promise<ContentEntry>;
  updateContent(id: string, content: Partial<InsertContentEntry>): Promise<ContentEntry>;
  deleteContent(id: string): Promise<void>;
  
  getAllAssets(): Promise<Asset[]>;
  getAssetById(id: string): Promise<Asset | undefined>;
  createAsset(asset: InsertAsset): Promise<Asset>;
  deleteAsset(id: string): Promise<void>;
}

export class JSONStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private sessions: Map<string, AdminSession> = new Map();
  private content: Map<string, ContentEntry> = new Map();
  private assets: Map<string, Asset> = new Map();

  constructor() {
    this.init();
  }

  private async init() {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await this.loadData();
    } catch (error) {
      console.error("Failed to initialize storage:", error);
    }
  }

  private async loadData() {
    try {
      const usersData = await fs.readFile(USERS_FILE, "utf-8");
      const users = JSON.parse(usersData);
      this.users = new Map(users.map((u: User) => [u.id, u]));
    } catch {
      this.users = new Map();
    }

    try {
      const sessionsData = await fs.readFile(SESSIONS_FILE, "utf-8");
      const sessions = JSON.parse(sessionsData);
      this.sessions = new Map(sessions.map((s: AdminSession) => [s.token, s]));
    } catch {
      this.sessions = new Map();
    }

    try {
      const contentData = await fs.readFile(CONTENT_FILE, "utf-8");
      const content = JSON.parse(contentData);
      this.content = new Map(content.map((c: ContentEntry) => [c.id, c]));
    } catch {
      this.content = new Map();
    }

    try {
      const assetsData = await fs.readFile(ASSETS_FILE, "utf-8");
      const assets = JSON.parse(assetsData);
      this.assets = new Map(assets.map((a: Asset) => [a.id, a]));
    } catch {
      this.assets = new Map();
    }
  }

  private async saveUsers() {
    const data = Array.from(this.users.values());
    await fs.writeFile(USERS_FILE, JSON.stringify(data, null, 2));
  }

  private async saveSessions() {
    const data = Array.from(this.sessions.values());
    await fs.writeFile(SESSIONS_FILE, JSON.stringify(data, null, 2));
  }

  private async saveContent() {
    const data = Array.from(this.content.values());
    await fs.writeFile(CONTENT_FILE, JSON.stringify(data, null, 2));
  }

  private async saveAssets() {
    const data = Array.from(this.assets.values());
    await fs.writeFile(ASSETS_FILE, JSON.stringify(data, null, 2));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      isAdmin: insertUser.isAdmin ?? 0
    };
    this.users.set(id, user);
    await this.saveUsers();
    return user;
  }

  async getSessionByToken(token: string): Promise<AdminSession | undefined> {
    const session = this.sessions.get(token);
    if (session && new Date(session.expiresAt) < new Date()) {
      this.sessions.delete(token);
      await this.saveSessions();
      return undefined;
    }
    return session;
  }

  async createSession(insertSession: InsertAdminSession): Promise<AdminSession> {
    const id = randomUUID();
    const session: AdminSession = { ...insertSession, id };
    this.sessions.set(session.token, session);
    await this.saveSessions();
    return session;
  }

  async deleteSession(token: string): Promise<void> {
    this.sessions.delete(token);
    await this.saveSessions();
  }

  async getAllContent(): Promise<ContentEntry[]> {
    return Array.from(this.content.values()).sort((a, b) => 
      (a.sortOrder || 0) - (b.sortOrder || 0)
    );
  }

  async getContentBySection(section: string): Promise<ContentEntry[]> {
    return Array.from(this.content.values())
      .filter((c) => c.section === section)
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  }

  async getContentById(id: string): Promise<ContentEntry | undefined> {
    return this.content.get(id);
  }

  async createContent(insertContent: InsertContentEntry): Promise<ContentEntry> {
    const id = randomUUID();
    const content: ContentEntry = { 
      ...insertContent, 
      id,
      valueText: insertContent.valueText ?? null,
      valueJson: insertContent.valueJson ?? null,
      valueAssetId: insertContent.valueAssetId ?? null,
      sortOrder: insertContent.sortOrder ?? null
    };
    this.content.set(id, content);
    await this.saveContent();
    return content;
  }

  async updateContent(id: string, updates: Partial<InsertContentEntry>): Promise<ContentEntry> {
    const existing = this.content.get(id);
    if (!existing) {
      throw new Error("Content not found");
    }
    const updated = { ...existing, ...updates };
    this.content.set(id, updated);
    await this.saveContent();
    return updated;
  }

  async deleteContent(id: string): Promise<void> {
    this.content.delete(id);
    await this.saveContent();
  }

  async getAllAssets(): Promise<Asset[]> {
    return Array.from(this.assets.values());
  }

  async getAssetById(id: string): Promise<Asset | undefined> {
    return this.assets.get(id);
  }

  async createAsset(insertAsset: InsertAsset): Promise<Asset> {
    const id = randomUUID();
    const asset: Asset = { 
      ...insertAsset, 
      id,
      altText: insertAsset.altText ?? null,
      width: insertAsset.width ?? null,
      height: insertAsset.height ?? null
    };
    this.assets.set(id, asset);
    await this.saveAssets();
    return asset;
  }

  async deleteAsset(id: string): Promise<void> {
    this.assets.delete(id);
    await this.saveAssets();
  }
}

export const storage = new JSONStorage();
