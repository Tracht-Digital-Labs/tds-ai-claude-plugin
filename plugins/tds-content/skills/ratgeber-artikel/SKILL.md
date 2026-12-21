---
name: ratgeber-artikel
description: Einen Artikel für den Ratgeber von Tracht Digital (blog.tracht-digital.de) als Entwurf schreiben oder überarbeiten, oder einen veröffentlichten Artikel auf ausdrücklichen Auftrag live korrigieren. Verwenden, wenn ein Blog- oder Ratgeber-Artikel angelegt, umgeschrieben, ergänzt oder aktualisiert werden soll.
---

# Ratgeber-Artikel

Neue Artikel und Überarbeitungen entstehen als Entwurf; veröffentlicht wird im
Admin-Panel. Einen bereits veröffentlichten Artikel ändert nur `blog_update_published`,
und das ist sofort live (siehe unten).

## Ablauf

1. `blog_list_posts` aufrufen: vorhandene Themen, Kategorien und Adressen kennen, keine
   Dopplung schreiben.
2. Einen verwandten Artikel mit `blog_get_post` lesen und Aufbau, Länge und Ton übernehmen.
3. Den Entwurf mit `blog_save_draft` speichern, zuerst auf Deutsch (`lang: de`). Eine
   englische Fassung nur auf Wunsch, mit eigener, englischer Adresse.
4. Dem Nutzer Adresse, Titel und den Hinweis nennen, dass der Entwurf im Panel geprüft und
   veröffentlicht wird.

## Veröffentlichte Artikel überarbeiten

`blog_update_published` ändert einen veröffentlichten Artikel sofort auf der Seite. Er
bleibt veröffentlicht, Adresse und Datum bleiben. Das Werkzeug braucht einen Token mit dem
Recht „Veröffentlichte bearbeiten“ und lehnt Entwürfe ab (dafür `blog_save_draft`).

1. Nur auf ausdrücklichen Auftrag des Nutzers, etwa „korrigiere den veröffentlichten
   Artikel“. Ein Auftrag zum Schreiben oder Überarbeiten allein reicht nicht; im Zweifel
   als Entwurf unter neuer Adresse vorschlagen.
2. Den Artikel mit `blog_get_post` lesen.
3. Dem Nutzer jede Änderung zeigen: Feld, bisheriger und neuer Text. Erst nach seinem
   Ja speichern.
4. Nur die Felder senden, die sich ändern; der Rest bleibt erhalten. Jede Sprachfassung
   ist ein eigener Aufruf mit `lang`.
5. Danach die Adresse nennen, unter der die Änderung live ist.

## Felder

- `slug`: kurz, sprechend, Kleinbuchstaben und Bindestriche, ohne Füllwörter
  (`buero-wlan-das-ueberall-funktioniert`).
- `title`: nennt den Gegenstand. Keine Slogans, kein Doppelpunkt-Teaser.
- `excerpt`: ein bis zwei Sätze, die sagen, was der Leser danach weiß.
- `meta_description`: höchstens 160 Zeichen, eine konkrete Aussage.
- `body`: Markdown, Zwischenüberschriften ab `##`, der erste Absatz beantwortet die
  Frage des Titels.
- `short_answer`: die Antwort auf den Titel in zwei bis drei Sätzen, mit ihren Bedingungen,
  höchstens 400 Zeichen. Steht über dem Text. Ein Link zur Leistung im Shop ist erlaubt,
  ein Preis nicht: den Ab-Preis zeigt der Kasten „Passende Leistung“.
- `related_product`: Slug einer eigenen Leistung aus `shop_list_products`, in der Sprache des
  Artikels, nur wenn sie zum Thema passt. Ohne passende Leistung weglassen; dann steht dort
  der allgemeine Kontaktkasten.
- `faq`: drei bis vier echte Fragen von Lesern, höchstens sechs. Jede Antwort beginnt mit der
  Antwort. Steht am Artikelende und wird als `FAQPage` markiert; denselben Inhalt nicht
  zusätzlich als Abschnitt „## Häufige Fragen“ in den `body` schreiben.

## Sprache

- Deutsch zuerst, Leser mit „Sie“ ansprechen.
- **Kein Satz beginnt mit „Ich“.** Umstellen: „Wo der Engpass liegt, sage ich Ihnen.“
- Das Unternehmen heißt Tracht Digital Solutions, **mit Sitz nahe Hamburg**. Nie „Schwarzenbek bei Hamburg“;
  wo ein konkreter Ort gebraucht wird (Adresse, Impressum), nur „Schwarzenbek“.
- Keine leeren Wörter: maßgeschneidert, ganzheitlich, nahtlos, innovativ, Mehrwert,
  auf Augenhöhe, mit Leidenschaft. Stattdessen sagen, was passiert und was danach da ist.
- Keine Dreierreihen aus Reflex, keine Gedankenstriche als Rhythmus (Punkt, Doppelpunkt
  oder Komma), keine Einleitungen wie „In der heutigen digitalen Welt“.
- Keine erfundenen Zahlen, Zitate, Kunden oder Erfahrungsberichte. Was nicht belegt ist,
  wird nicht behauptet.
