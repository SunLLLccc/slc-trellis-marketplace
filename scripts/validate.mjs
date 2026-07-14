import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const index = JSON.parse(fs.readFileSync(path.join(root, "index.json"), "utf8"));
if (index.version !== 1 || !Array.isArray(index.templates)) throw new Error("invalid index");
const ids = new Set();
for (const template of index.templates) {
  if (template.type !== "spec" || ids.has(template.id)) throw new Error(`invalid template: ${template.id}`);
  ids.add(template.id);
  const directory = path.resolve(root, template.path);
  if (!directory.startsWith(`${root}${path.sep}`) || !fs.existsSync(path.join(directory, "README.md"))) {
    throw new Error(`missing template path: ${template.path}`);
  }
}

const markdownFiles = fs.readdirSync(path.join(root, "specs"), { recursive: true })
  .filter((entry) => String(entry).endsWith(".md"))
  .map((entry) => path.join(root, "specs", String(entry)));
const forbidden = /com\.sunlc|dsp[-_.]|AgentScope|Text2API|BEGIN (?:RSA |OPENSSH )?PRIVATE KEY|password\s*[:=]|https?:\/\/(?:10\.|127\.0\.0\.1|localhost|[^/]*\.internal)/i;
for (const file of markdownFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (forbidden.test(content)) throw new Error(`private marker in ${path.relative(root, file)}`);
  for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+\.md)\)/g)) {
    if (!fs.existsSync(path.resolve(path.dirname(file), match[1]))) throw new Error(`broken link ${match[1]} in ${file}`);
  }
}
console.log(`validated ${index.templates.length} templates and ${markdownFiles.length} Markdown files`);
