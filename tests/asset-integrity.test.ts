import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { MEDIA_ASSETS } from "@content/data/media";

const ROOT = path.resolve(import.meta.dirname, "..");

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full));
    } else if (entry.name !== ".gitkeep") {
      files.push(full);
    }
  }
  return files;
}

describe("Media & Asset Integrity (Phase 1.5)", () => {
  it("verifies every local MediaAsset src path resolves to a valid file in public/", () => {
    for (const asset of MEDIA_ASSETS) {
      if (!asset.src) continue;
      expect(asset.src.startsWith("/")).toBe(true);
      const diskPath = path.join(ROOT, "public", asset.src.slice(1));
      expect(fs.existsSync(diskPath), `Missing public asset: ${asset.src}`).toBe(true);
      expect(fs.statSync(diskPath).size).toBeGreaterThan(0);
    }
  });

  it("verifies PNG and ICO asset headers are valid and non-corrupt", () => {
    const files = [
      ...walkFiles(path.join(ROOT, "public")),
      path.join(ROOT, "src", "app", "favicon.ico"),
      path.join(ROOT, "src", "app", "apple-icon.png"),
    ];

    for (const file of files) {
      const buf = fs.readFileSync(file);
      expect(buf.length, `Empty asset: ${file}`).toBeGreaterThan(16);
      if (file.endsWith(".png")) {
        // PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
        expect(buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(true);
      } else if (file.endsWith(".ico")) {
        // ICO reserved=0 (00 00) and type=1 (01 00)
        expect(buf.readUInt16LE(0)).toBe(0);
        expect(buf.readUInt16LE(2)).toBe(1);
      }
    }
  });

  it("detects zero exact duplicate files inside public/ via SHA-256 hash", () => {
    const files = walkFiles(path.join(ROOT, "public"));
    const hashes = new Map<string, string>();
    for (const file of files) {
      const digest = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
      const rel = path.relative(ROOT, file);
      expect(
        hashes.has(digest),
        `Duplicate binary detected: ${rel} matches ${hashes.get(digest)}`
      ).toBe(false);
      hashes.set(digest, rel);
    }
  });

  it("validates docs/content-audit/ASSET_MANIFEST.json integrity", () => {
    const manifestPath = path.join(ROOT, "docs", "content-audit", "ASSET_MANIFEST.json");
    expect(fs.existsSync(manifestPath)).toBe(true);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
      schemaVersion: string;
      assets: Array<{ optimizedPath?: string }>;
    };
    expect(manifest.schemaVersion).toBe("1.0.0");
    expect(Array.isArray(manifest.assets)).toBe(true);
    for (const entry of manifest.assets) {
      if (entry.optimizedPath) {
        const disk = path.join(ROOT, entry.optimizedPath);
        expect(fs.existsSync(disk), `Broken manifest path: ${entry.optimizedPath}`).toBe(true);
      }
    }
  });
});
