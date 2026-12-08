---
name: ratgeber-artikel
description: Einen Artikel für den Ratgeber von Tracht Digital (blog.tracht-digital.de) schreiben oder überarbeiten und als Entwurf speichern. Verwenden, wenn ein Blog- oder Ratgeber-Artikel angelegt, umgeschrieben oder ergänzt werden soll.
---

# Ratgeber-Artikel als Entwurf

Die Werkzeuge des MCP-Servers `tds` speichern nur Entwürfe. Veröffentlicht wird im
Admin-Panel. Ein bereits veröffentlichter Artikel wird nicht verändert; dafür einen neuen
Entwurf unter neuer Adresse vorschlagen oder auf das Panel verweisen.

## Ablauf

1. `blog_list_posts` aufrufen: vorhandene Themen, Kategorien und Adressen kennen, keine
   Dopplung schreiben.
2. Einen verwandten Artikel mit `blog_get_post` lesen und Aufbau, Länge und Ton übernehmen.
3. Den Entwurf mit `blog_save_draft` speichern, zuerst auf Deutsch (`lang: de`). Eine
   englische Fassung nur auf Wunsch, mit eigener, englischer Adresse.
4. Dem Nutzer Adresse, Titel und den Hinweis nennen, dass der Entwurf im Panel geprüft und
   veröffentlicht wird.

## Felder

- `slug`: kurz, sprechend, Kleinbuchstaben und Bindestriche, ohne Füllwörter
  (`buero-wlan-das-ueberall-funktioniert`).
- `title`: nennt den Gegenstand. Keine Slogans, kein Doppelpunkt-Teaser.
- `excerpt`: ein bis zwei Sätze, die sagen, was der Leser danach weiß.
- `meta_description`: höchstens 160 Zeichen, eine konkrete Aussage.
- `body`: Markdown, Zwischenüberschriften ab `##`, der erste Absatz beantwortet die
  Frage des Titels.

## Sprache

- Deutsch zuerst, Leser mit „Sie“ ansprechen.
- **Kein Satz beginnt mit „Ich“.** Umstellen: „Wo der Engpass liegt, sage ich Ihnen.“
- Das Unternehmen heißt Tracht Digital Solutions, **mit Sitz in Schwarzenbek bei
  Hamburg** (nie „aus Schwarzenbek“).
- Keine leeren Wörter: maßgeschneidert, ganzheitlich, nahtlos, innovativ, Mehrwert,
  auf Augenhöhe, mit Leidenschaft. Stattdessen sagen, was passiert und was danach da ist.
- Keine Dreierreihen aus Reflex, keine Gedankenstriche als Rhythmus (Punkt, Doppelpunkt
  oder Komma), keine Einleitungen wie „In der heutigen digitalen Welt“.
- Keine erfundenen Zahlen, Zitate, Kunden oder Erfahrungsberichte. Was nicht belegt ist,
  wird nicht behauptet.
