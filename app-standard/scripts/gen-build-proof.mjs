import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
const raw = process.env.BUILD_SECRET_PROBE || "";
const hash = raw ? createHash("sha256").update(raw).digest("hex") : "";
mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/build-proof.json", JSON.stringify({ buildSecretSha256: hash }) + "\n");
