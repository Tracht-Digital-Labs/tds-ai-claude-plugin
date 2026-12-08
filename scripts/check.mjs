// Checks what Claude Code reads from this repository before a user installs it:
// the marketplace, each plugin's manifest and MCP config, and every skill's
// frontmatter. No dependencies, so CI runs it with plain Node.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const problems = [];
const fail = (msg) => problems.push(msg);
const json = (path) => {
  try {
    return JSON.parse(readFileSync(join(root, path), "utf8"));
  } catch (e) {
    fail(`${path}: ${e.message}`);
    return null;
  }
};

const marketplace = json(".claude-plugin/marketplace.json");
for (const entry of marketplace?.plugins ?? []) {
  const dir = entry.source.replace(/^\.\//, "");
  const manifest = json(`${dir}/.claude-plugin/plugin.json`);
  if (manifest?.name !== entry.name) fail(`${dir}: plugin.json name "${manifest?.name}" is not "${entry.name}"`);
  if (!/^\d+\.\d+\.\d+$/.test(manifest?.version ?? "")) fail(`${dir}: version is not semver`);

  const mcp = existsSync(join(root, dir, ".mcp.json")) ? json(`${dir}/.mcp.json`) : null;
  for (const [name, server] of Object.entries(mcp?.mcpServers ?? {})) {
    if (!String(server.url ?? "").startsWith("https://")) fail(`${dir}/.mcp.json ${name}: url must be https`);
    const auth = server.headers?.Authorization ?? "";
    // The token comes from the user's environment, never from this repository.
    if (auth !== "Bearer ${TDS_API_TOKEN}") fail(`${dir}/.mcp.json ${name}: Authorization must read TDS_API_TOKEN`);
  }

  const skills = join(root, dir, "skills");
  for (const skill of existsSync(skills) ? readdirSync(skills) : []) {
    const text = readFileSync(join(skills, skill, "SKILL.md"), "utf8");
    const front = /^---\n([\s\S]*?)\n---\n/.exec(text.replace(/\r\n/g, "\n"))?.[1] ?? "";
    if (!new RegExp(`^name: ${skill}$`, "m").test(front)) fail(`${dir}/skills/${skill}: name must be "${skill}"`);
    if (!/^description: .{40,}$/m.test(front)) fail(`${dir}/skills/${skill}: description missing or too short`);
  }
}

const tracked = (dir) =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) =>
    e.name === ".git" || e.name === "node_modules" ? [] : e.isDirectory() ? tracked(join(dir, e.name)) : [join(dir, e.name)],
  );
for (const file of tracked(".")) {
  if (/tds_pat_[0-9a-f]{8}/.test(readFileSync(join(root, file), "utf8"))) fail(`${file}: contains what looks like an API token`);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("plugin check: ok");
