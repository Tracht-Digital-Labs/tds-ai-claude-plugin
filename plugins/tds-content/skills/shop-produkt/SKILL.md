---
name: shop-produkt
description: Ein Produkt oder eine Leistung für den Shop von Tracht Digital (shop.tracht-digital.de) beschreiben und als Entwurf anlegen oder überarbeiten. Verwenden, wenn ein Shop-Produkt, ein Leistungspaket oder eine Produktbeschreibung angelegt oder geändert werden soll.
---

# Shop-Produkt als Entwurf

Die Werkzeuge des MCP-Servers `tds` legen Produkte nur als Entwurf an und ändern nur
Entwürfe. Freigabe, Preise und Angebote bleiben im Admin-Panel.

## Ablauf

1. `shop_list_categories` und `shop_list_products` aufrufen: passende Kategorie wählen,
   keine Dopplung anlegen.
2. Ein vergleichbares Produkt mit `shop_get_product` lesen und dessen Aufbau übernehmen.
3. Neu: `shop_create_product`. Änderung: `shop_update_product` mit der ID; nur die
   Felder senden, die sich ändern.
4. `shop_check_product` aufrufen und dem Nutzer nennen, was zur Freigabe noch fehlt
   (oft der Preis, der im Panel gesetzt wird).

## Felder

- `kind`: `digital` für eine eigene Leistung, `affiliate` für ein Partnerprodukt.
- `teaser`: ein bis zwei Sätze, was der Kunde bekommt.
- `summary`: die vollständige Antwort in zwei bis drei Sätzen, höchstens 400 Zeichen,
  ohne Einleitung („Kurz gesagt“ setzt die Seite selbst davor).
- `facts`: bei eigenen Leistungen Umfang, Dauer, Aufwand und Ergebnis, knapp.
- `faq`: echte Fragen eines Kunden; jede Antwort beginnt mit der Antwort.
- `metaDescription`: höchstens 160 Zeichen; `metaTitle` nur, wenn der Name länger als
  70 Zeichen ist.
- `body` einer eigenen Leistung in Markdown mit genau diesen Abschnitten:
  `## Das ist enthalten` (Liste), `## So läuft es ab` (nummerierte Schritte),
  `## Nicht enthalten` (Liste), `## Gut zu wissen` (Absatz). Davor ein kurzer Absatz,
  für wen die Leistung ist.

## Sprache

- Deutsch zuerst, Kunden mit „Sie“ ansprechen.
- **Kein Satz beginnt mit „Ich“.** Umstellen oder das Ergebnis zum Subjekt machen:
  „Ihre Webseite wird auf Ladezeit geprüft.“
- Das Unternehmen heißt Tracht Digital Solutions, **mit Sitz in Schwarzenbek bei
  Hamburg** (nie „aus Schwarzenbek“).
- Keine leeren Wörter (maßgeschneidert, ganzheitlich, nahtlos, innovativ, Mehrwert),
  keine Gedankenstriche als Rhythmus, keine erfundenen Zahlen, Kunden oder Bewertungen.
- Preise nie in den Text schreiben: der Preis kommt aus dem Angebot im Panel.
