import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.argv[2] ?? "build";
const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (/\.(?:html|json|js|txt|xml)$/.test(entry.name)) files.push(path);
  }
}
await walk(root);
const forbidden = [/\.\.\/rfcs/i, /RFC Vault/i, /Vault-only/i, /private RFC/i, /RFC-\d+/i, /\/home\/dev-luch/i, /\/media\/dev-luch/i, /file:\/\//i];
for (const file of files) {
  const content = await readFile(file, "utf8");
  for (const pattern of forbidden) if (pattern.test(content)) throw new Error(`Public boundary violation in ${file}: ${pattern}`);
}
console.log(`Validated public boundary in ${files.length} generated files.`);
