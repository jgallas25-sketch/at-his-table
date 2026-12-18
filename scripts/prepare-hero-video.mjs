// Reconstruct the approved static video from its repository transport parts.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const bundle = resolve(root, "assets/hero-video/morning-welcome-hd-20261217");
const manifest = JSON.parse(await readFile(resolve(bundle, "manifest.json"), "utf8"));
const output = resolve(root, manifest.output);
if (!output.startsWith(resolve(root, "public/video") + "/")) {
  throw new Error("Invalid hero video output path");
}
if (!manifest.parts.every((name) => /^part-\d{3}\.bin$/.test(name))) {
  throw new Error("Invalid hero video part name");
}
const parts = await Promise.all(manifest.parts.map((name) => readFile(resolve(bundle, name))));
const bytes = Buffer.concat(parts);
const sha256 = createHash("sha256").update(bytes).digest("hex");
if (bytes.length !== manifest.size || sha256 !== manifest.sha256) {
  throw new Error("Hero video parts do not match the approved video");
}
await mkdir(dirname(output), { recursive: true });
await writeFile(output, bytes);
console.log("Prepared approved silent hero video (" + bytes.length + " bytes).");

