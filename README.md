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
Die Daten stecken im Teil hinter `#` der Adresse. Dieser Teil wird nicht an den Server geschickt, auch nicht an GitHub Pages. Der Bericht zeigt den Stand beim Senden, für einen neuen Stand einfach erneut senden.

**PIN:** Unter *Einstellungen* lässt sich eine PIN (4 bis 8 Ziffern) festlegen. Dann fragt der Elternbereich sie ab, sobald man ihn öffnet. Ohne PIN kommt man nicht an „Lernstand löschen“.
Die PIN ist eine Kindersicherung und kein echter Schutz. Wer sie vergisst, muss die App vom Home-Bildschirm löschen und neu hinzufügen, dabei geht auch der Lernstand verloren.

## Auf dem iPhone installieren

Damit Safari die Seite als App installieren und offline speichern kann, muss sie über **https** im Internet erreichbar sein.
Am einfachsten geht das kostenlos mit GitHub Pages:

1. Auf [github.com](https://github.com) ein kostenloses Konto anlegen.
2. Neues Repository erstellen (z. B. `vokabeln`, Sichtbarkeit **Public**).
3. **Add file → Upload files**: alle Dateien aus diesem Ordner hochladen, auch den Ordner `icons`.
4. **Settings → Pages**: bei *Branch* `main` und `/ (root)` wählen, **Save**.
5. Nach 1–2 Minuten ist die App unter `https://DEIN-NAME.github.io/vokabeln/` erreichbar.
6. Auf dem iPhone diese Adresse in **Safari** öffnen → **Teilen** (Quadrat mit Pfeil) → **„Zum Home-Bildschirm“** → **Hinzufügen**.

Alternative ohne Git: [Netlify Drop](https://app.netlify.com/drop). Den Ordner `EnglishApp` ins Browserfenster ziehen, mit kostenlosem Konto speichern, dann Schritt 6.

## Am PC testen

```bash
cd EnglishApp
python -m http.server 8000
```

Dann im Browser `http://localhost:8000` öffnen. (Einfach `index.html` doppelklicken geht auch, dann aber ohne Offline-Modus.)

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

**Wichtig nach jeder Änderung:** in [sw.js](sw.js) die Versionsnummer erhöhen (z. B. `ct6-v2` → `ct6-v3`) und neu hochladen.
Sonst zeigt das iPhone weiter die alte Version aus dem Offline-Speicher.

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
