# Vokabeltrainer Camden Town 6

Web-App (PWA) zum Vokabellernen passend zu **Camden Town 6** (Westermann, Allgemeine Ausgabe 2020 für Gymnasien, Klasse 6).
Sie läuft auf dem iPhone wie eine App: eigenes Icon auf dem Home-Bildschirm, Vollbild, funktioniert offline.

## Funktionen

- **Themen wählen:** Theme 1–6 (Theme 6 optional), jeweils Intro, Part A, Part B und Extras, 722 Vokabeln.
- **Richtung:** Deutsch → Englisch, Englisch → Deutsch oder gemischt.
- **Übungsarten:** Schreiben (wie im Vokabeltest), Auswählen (4 Antworten), Karteikarten.
- **Wortauswahl:** alle Wörter, nur die noch nicht sicheren oder nur die mit Fehlern. 10, 20, 30 oder alle pro Runde.
- **Wiederholung:** Falsche Wörter kommen in der Runde noch einmal. Wer ein Wort mehrmals richtig hat, bei dem gilt es als „sicher“.
- **Aussprache:** Englische Wörter werden vorgelesen (britische Stimme, falls vorhanden).
- **Eigene Vokabeln:** Einzeln oder als Liste (`englisch = deutsch`) zu einem Theme hinzufügen. Unpassende Wörter in der Wortliste ausblenden.
- **Elternübersicht** (Tab „Eltern“): was wann geübt wurde und wie gut die einzelnen Abschnitte sitzen, siehe unten.
- Lernstand wird auf dem Gerät gespeichert.

Die Antwortprüfung ist tolerant: „celebrate“ zählt für „to celebrate“, „Urlaub“ für „der Urlaub / die Ferien“, „I am“ für „I'm“, „ae“ für „ä“.
Wenn die App trotzdem zu streng war, gibt es den Knopf **„Ich hatte recht“**.

## Elternübersicht

Im Tab **Eltern** steht:

- **Kennzahlen der letzten 7 Tage:** Lernzeit (im Vergleich zur Woche davor), aktive Tage und Serie, abgefragte Wörter mit Trefferquote, Anzahl sicherer Wörter.
- **Lernzeit pro Tag** für die letzten 14 Tage. Tippen auf einen Tag zeigt Dauer, Wörter und Trefferquote.
- **Abschnitte:** für jedes Intro, Part A, Part B und Extra ein Balken (sicher / am Lernen / noch nicht geübt), eine Einstufung (*Noch nicht geübt*, *Angefangen*, *Gut dabei*, *Gemeistert*), die Trefferquote getrennt nach DE → EN und EN → DE und wann zuletzt geübt wurde.
- **Wörter mit Fehlern:** die zehn Wörter, die noch nicht sicher sind und am häufigsten falsch waren.
- **Verlauf:** jede Übungsrunde mit Uhrzeit, Abschnitten, Übungsart, Richtung, Dauer und Ergebnis. Dort steht auch, wie oft „Ich hatte recht“ getippt wurde.

Begriffe: *Sicher* heißt, das Wort war zuletzt mindestens dreimal hintereinander richtig. *Gemeistert* heißt, 90 % der Wörter eines Abschnitts sind sicher.
Die Lernzeit zählt nur aktive Zeit: Pausen über 90 Sekunden zwischen zwei Antworten werden abgeschnitten.
Der Verlauf wird ab dieser Version aufgezeichnet. Ältere Runden erscheinen nicht im Verlauf, ihr Lernstand zählt aber in den Abschnitten mit.

**Bericht aufs eigene Handy:** „Bericht senden“ öffnet das Teilen-Menü (z. B. WhatsApp, iMessage, Mail). Der Link öffnet die gleiche Übersicht auf dem Eltern-Handy, nur zum Ansehen.
Die Daten stecken im Teil hinter `#` der Adresse. Dieser Teil wird nicht an den Server geschickt, auch nicht an Netlify. Wer den Link öffnet, braucht zusätzlich das Familien-Passwort. Der Bericht zeigt den Stand beim Senden, für einen neuen Stand einfach erneut senden.

**Eltern-PIN:** Der Eltern-Tab fragt jedes Mal die Eltern-PIN ab. Sie gilt auf allen Geräten und lässt sich in der App nicht ändern oder abschalten.
Nach dem Verlassen des Tabs oder dem Wechsel in eine andere App ist er wieder gesperrt. Nach fünf falschen Versuchen ist die Eingabe eine Minute gesperrt.
Ohne PIN kommt man nicht an „Lernstand löschen“ und „Bericht senden“. Ein empfangener Bericht-Link braucht keine PIN, nur das Familien-Passwort.
Die PIN ist eine Kindersicherung und kein echter Schutz.

*Eltern-PIN ändern:* Im Code steht nur ihr Prüfwert, nicht die PIN selbst. Den neuen Prüfwert erzeugen (NEUEPIN ersetzen):

```bash
node -e "crypto.subtle.digest('SHA-256', new TextEncoder().encode('ct6-eltern|NEUEPIN')).then(b => console.log(Buffer.from(b).toString('hex')))"
```

Das Ergebnis in [app.js](app.js) bei `PARENT_PIN_HASH` eintragen, bei `PARENT_PIN_LEN` die Anzahl der Ziffern. Dann `node build.js`, committen und pushen.

## Nur für die Familie: Passwortschutz

Das Repository ist privat. Veröffentlicht wird nur der Ordner `dist/`. Dort sind Oberfläche, Logik und Vokabeln mit dem **Familien-Passwort** verschlüsselt (AES-256-GCM, Schlüssel per PBKDF2 mit 600.000 Runden).
Wer die Adresse ohne Passwort öffnet, sieht nur die Passwort-Abfrage und kann die App weder nutzen noch ihren Inhalt lesen.

- Das Passwort steht in der Datei `.passwort`. Sie bleibt nur auf diesem PC und wird nicht hochgeladen (`.gitignore`).
- Groß- und Kleinschreibung spielen bei der Eingabe keine Rolle.
- Jedes Gerät fragt das Passwort einmal ab und merkt es sich dann. Auf dem iPhone sind Safari und die Home-Bildschirm-App getrennt, deshalb dort in der App selbst eingeben.
- **Passwort ändern:** neues Passwort in `.passwort` schreiben, `node build.js` ausführen, committen und pushen. Danach fragen alle Geräte einmal nach dem neuen Passwort. Der Lernstand bleibt erhalten.
- Das Passwort nur persönlich oder im Familien-Chat weitergeben.

## Veröffentlichen mit Netlify (kostenlos)

GitHub Pages geht hier nicht: Mit einem kostenlosen Konto funktioniert Pages nur für öffentliche Repositories.
Netlify veröffentlicht auch private Repositories kostenlos. Die Einstellungen stehen schon in `netlify.toml`.

1. Auf [app.netlify.com](https://app.netlify.com) mit **„Sign up with GitHub“** anmelden.
2. **Add new project → Import an existing project → GitHub** wählen. Netlify den Zugriff auf das Repository `Vokabeln` erlauben und es auswählen.
3. Die Einstellungen übernimmt Netlify aus `netlify.toml`: Veröffentlicht wird `dist`. Auf **Deploy** tippen.
4. Optional unter **Project configuration → Change project name** einen Namen wählen, z. B. `vokabeln-familie-xyz`. Die Adresse ist dann `https://vokabeln-familie-xyz.netlify.app`.
5. Auf dem iPhone die Adresse in **Safari** öffnen → **Teilen** → **„Zum Home-Bildschirm“** → **Hinzufügen**.
6. Die App vom Home-Bildschirm starten und einmal das Passwort eingeben.

Jeder Push auf `main` veröffentlicht automatisch die neue Fassung. Die iPhones holen sie beim nächsten Öffnen mit Internet.

## Am PC testen

Ungeschützte Fassung zum Entwickeln:

```bash
python -m http.server 8000
```

Dann `http://localhost:8000` öffnen.

Geschützte Fassung, wie sie veröffentlicht wird:

```bash
node build.js
cd dist
python -m http.server 8001
```

Dann `http://localhost:8001` öffnen. Die Entschlüsselung braucht https oder localhost, darum `localhost` statt der IP-Adresse verwenden.

## Vokabeln ändern

Alle Wörter stehen in [vocab.js](vocab.js), eine Vokabel pro Zeile:

```
to celebrate = feiern
holiday = der Urlaub / die Ferien
to borrow = (sich) ausleihen
much = viel # nicht zählbar
```

- ` / ` trennt mehrere richtige Antworten.
- Teile in `( )` sind beim Eintippen optional.
- Nach ` # ` steht ein Hinweis, der beim Abfragen angezeigt wird (nur auf Deutsch, damit er die Lösung nicht verrät).

**Nach jeder Änderung** `node build.js` ausführen, dann committen und pushen.
Das Skript verschlüsselt neu und vergibt automatisch eine neue Versionsnummer für den Offline-Speicher, damit die iPhones die neue Fassung laden.

## Hinweis zum Inhalt

Inoffizielle Lernhilfe, nicht vom Westermann Verlag. Themen und Teile folgen dem öffentlichen Stoffverteilungsplan des Verlags zu Camden Town 6.
Die Wörter sind passend zu den dort genannten Wortfeldern ausgewählt und **nicht identisch** mit dem Vokabelteil des Buchs.
Fehlende Wörter aus dem Buch lassen sich in der App unter „Eigene“ ergänzen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Oberfläche |
| `styles.css` | Gestaltung (hell und dunkel) |
| `app.js` | Logik: Abfrage, Prüfung, Lernstand, Elternübersicht |
| `vocab.js` | Vokabeln nach Theme und Teil |
| `sw.js` | Offline-Speicher |
| `manifest.webmanifest`, `icons/` | App-Name und Icons für die Installation |
| `build.js` | Baut die verschlüsselte Fassung nach `dist/` |
| `dist/` | Veröffentlichte, verschlüsselte Fassung (nicht von Hand ändern) |
| `netlify.toml` | Netlify-Einstellungen: veröffentlicht `dist/` |
| `salz.txt` | Zufallswert für die Verschlüsselung (nicht geheim, bitte nicht ändern) |
| `.passwort` | Familien-Passwort, nur lokal, wird nicht hochgeladen |
