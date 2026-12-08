import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { createClient } from "@supabase/supabase-js";

export interface ContactEnquiryInput {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  description: string;
  userAgent?: string;
  ipAddress?: string;
}

export interface StoredEnquiryResult {
  id: string;
  storage: "supabase" | "sqlite";
  createdAt: string;
}

interface SqliteDb {
  exec(sql: string): void;
  prepare(sql: string): {
    run(...params: unknown[]): void;
  };
}

function getSqliteDb(): SqliteDb {
  const baseDir = process.env.VERCEL ? os.tmpdir() : process.cwd();
  const dataDir = path.join(baseDir, "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const dbPath = path.join(dataDir, "enquiries.db");
  const req = createRequire(import.meta.url);
  const { DatabaseSync } = req("node:sqlite") as {
    DatabaseSync: new (file: string) => SqliteDb;
  };
  const db = new DatabaseSync(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS contact_enquiries (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      service TEXT NOT NULL,
      description TEXT NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      created_at TEXT NOT NULL
    )
  `);
  return db;
}

export async function persistContactEnquiry(
  input: ContactEnquiryInput
): Promise<StoredEnquiryResult> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Use Supabase if configured in production environment
  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    });

    const { error } = await supabase.from("contact_enquiries").insert({
      id,
      full_name: input.fullName,
      phone: input.phone,
      email: input.email,
      service: input.service,
      description: input.description,
      ip_address: input.ipAddress ?? null,
      user_agent: input.userAgent ?? null,
      created_at: createdAt,
    });

    if (error) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }

    return { id, storage: "supabase", createdAt };
  }

  // Persistent local SQLite database via built-in node:sqlite
  const db = getSqliteDb();
  const stmt = db.prepare(`
    INSERT INTO contact_enquiries (
      id, full_name, phone, email, service, description, ip_address, user_agent, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    id,
    input.fullName,
    input.phone,
    input.email,
    input.service,
    input.description,
    input.ipAddress ?? null,
    input.userAgent ?? null,
    createdAt
  );

  return { id, storage: "sqlite", createdAt };
}
