# tds-ai-claude-plugin

Claude-Code-Marketplace von Tracht Digital Solutions mit dem Plugin **tds-content**:
Ratgeber-Artikel und Shop-Produkte als Entwürfe anlegen und bearbeiten, Veröffentlichtes
auf ausdrücklichen Auftrag live korrigieren.

Das Plugin verbindet Claude Code mit dem MCP-Server der TDS-API
(`https://api.tracht-digital.de/mcp`) und bringt zwei Skills mit, die die Textregeln von
Tracht Digital enthalten: `ratgeber-artikel` und `shop-produkt`.

## Einrichten

1. Im Admin-Panel unter *Einstellungen → KI-Zugänge* einen Token ausstellen, mit den
   Rechten für Ratgeber und/oder Shop. Das Recht „Veröffentlichte bearbeiten“ nur
   vergeben, wenn live korrigiert werden soll.
2. Den Token als Umgebungsvariable `TDS_API_TOKEN` setzen, z. B. in PowerShell dauerhaft:
   `[Environment]::SetEnvironmentVariable("TDS_API_TOKEN", "<Token>", "User")`,
   unter macOS/Linux in der Shell-Konfiguration: `export TDS_API_TOKEN=<Token>`.
3. In Claude Code:

   ```
   /plugin marketplace add Tracht-Digital-Labs/tds-ai-claude-plugin
   /plugin install tds-content@tracht-digital
   ```

4. Claude Code neu starten. `/mcp` zeigt den Server `tds` als verbunden.

## Was geht, was nicht

- Lesen: Ratgeber-Artikel, Shop-Produkte und -Kategorien.
- Schreiben: neue Entwürfe anlegen, Entwürfe ändern.
- Mit dem Recht „Veröffentlichte bearbeiten“: Text und Felder veröffentlichter Artikel
  und freigegebener Produkte ändern, sofort live. Die Skills tun das nur auf
  ausdrücklichen Auftrag und zeigen jede Änderung vorher.
- Nicht: veröffentlichen, zurückziehen, löschen, Preise oder Angebote ändern. Das bleibt
  im Panel.

Die Werkzeuge und ihre Regeln liegen in
[`tds-ext-ai-pkg`](https://github.com/Tracht-Digital-Labs/tds-ext-ai-pkg).

## Entwicklung

`node scripts/check.mjs` prüft Marketplace, Plugin-Manifest, MCP-Konfiguration und Skills
(läuft in CI). Releases über den Workflow „Release“.
