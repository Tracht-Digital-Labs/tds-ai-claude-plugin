# AGENTS.md — tds-ai-claude-plugin

Claude Code marketplace `tracht-digital` with the plugin `tds-content`: an MCP connection to
`https://api.tracht-digital.de/mcp` (tools from `tds-ext-ai-pkg`) and two writing skills. Drafts by default; the skills use `*_update_published` only on an explicit request and after showing the change.

## Commands

```bash
node scripts/check.mjs   # marketplace, plugin.json, .mcp.json, skill frontmatter, no tokens
```

## Hard rules

- The token comes from `TDS_API_TOKEN` in the user's environment. Never commit a token.
- Tools are defined in `tds-ext-ai-pkg` only; skills describe how to write, not what a tool does.
- Skills carry the house copy rules: German first, no sentence opens with "Ich", "mit Sitz nahe Hamburg" (never "Schwarzenbek bei Hamburg"; a concrete place is just "Schwarzenbek"), the TDS quality standard (`tds-ops/standards/quality.md`).
- Versions move via the Release workflow only.
