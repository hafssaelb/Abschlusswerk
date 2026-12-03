# Abschlusswerk – Website online stellen

Die Website besteht nur aus statischen Dateien. Mit GitHub Pages kostet das Hosting nichts. Die einzigen Kosten entstehen für die Domain lektorat-abschlusswerk.de, das sind bei netcup oder INWX ungefähr 5 bis 6 € im Jahr.

## 1. Vor dem Hochladen ausfüllen

- `impressum.html` und `datenschutz.html`: alle Stellen, die farbig hinterlegt und in [ECKIGE KLAMMERN] gesetzt sind, ersetzen (Anschrift, Umsatzsteuer, Aufsichtsbehörde, Grundlage der Datenübermittlung in die USA). Beide Texte sind Muster und sollten rechtlich geprüft werden.
- `leistungen.html`: im Kommentar über der Preistabelle den Hinweis zur Umsatzsteuer ergänzen.
- `leistungen.html`, Abschnitt FAQ: die Aussagen zu Probelektorat und Vertraulichkeit an deine tatsächlichen Bedingungen anpassen.

## 2. Auf GitHub veröffentlichen

1. Kostenloses Konto auf github.com anlegen.
2. Oben rechts auf **+** und dann **New repository** klicken, einen Namen wie `abschlusswerk` eintragen, **Public** wählen und auf **Create repository** klicken.
3. Auf **uploading an existing file** klicken und den *Inhalt* dieses Ordners hineinziehen, also alle Dateien und den Ordner `fonts`, nicht den Ordner selbst. Danach auf **Commit changes** klicken.
4. Unter **Settings → Pages** bei **Source** die Option „Deploy from a branch“ wählen, bei **Branch** `main` und `/ (root)` einstellen und speichern.
5. Nach ein bis zwei Minuten ist die Seite unter `https://DEINNAME.github.io/abschlusswerk/` erreichbar.

## 3. Eigene Domain verbinden

1. Die Domain lektorat-abschlusswerk.de bei netcup oder INWX registrieren.
2. Im DNS-Bereich des Anbieters vier A-Einträge für `@` anlegen: 185.199.108.153, 185.199.109.153, 185.199.110.153 und 185.199.111.153. Dazu einen CNAME-Eintrag für `www`, der auf `DEINNAME.github.io` zeigt.
3. In GitHub unter **Settings → Pages** bei **Custom domain** `lektorat-abschlusswerk.de` eintragen. Die Datei `CNAME` liegt schon bei. Sobald das Zertifikat bereit ist, **Enforce HTTPS** anhaken.

## 4. Bei Google anmelden

1. search.google.com/search-console öffnen, **Property hinzufügen** wählen und dann **Domain** mit `lektorat-abschlusswerk.de`.
2. Den angezeigten TXT-Eintrag im DNS-Bereich deines Domain-Anbieters eintragen und anschließend auf **Bestätigen** klicken.
3. Unter **Sitemaps** die Adresse `sitemap.xml` einreichen.

## 5. Optional: Formular ohne E-Mail-Programm

Standardmäßig öffnet das Formular das E-Mail-Programm der Besucherin. Wenn Nachrichten direkt in deinem Postfach landen sollen, findest du die Anleitung im Kommentar in `kontakt.html` (über Web3Forms, kostenlos).
