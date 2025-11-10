import bcrypt from "bcrypt";
import { storage } from "./storage";

async function setup() {
  console.log("🔧 Setting up La Tavernetta admin...");

  const adminUsername = "admin";
  const adminPassword = "tavernetta2024";

  const existing = await storage.getUserByUsername(adminUsername);
  
  if (existing) {
    console.log("✓ Admin user already exists");
    return;
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  
  await storage.createUser({
    username: adminUsername,
    password: hashedPassword,
    isAdmin: 1
  });

  console.log("✓ Admin user created successfully");
  console.log("  Username:", adminUsername);
  console.log("  Password:", adminPassword);
  console.log("\n⚠️  IMPORTANT: Change the password after first login!");
  console.log("\n🌐 Access admin panel at: /admin/login");
}

setup().catch(console.error);
