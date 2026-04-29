# SDS Calculator (Digitale Souveränität – SDS)

Eine einfache, clientseitige Ein-Seiten-Anwendung zur Berechnung des „Score der Digitalen Souveränität (SDS)“ basierend auf einer kurzen Checkliste. Keine Build-Tools, keine Abhängigkeiten.

## Inhalte
- index.html – Semantisches Markup mit 6 Fragen (Q0–Q5), Score-Anzeige und Fußnoten
- styles.css – Gestaltung in tiefem Blau, responsive, zugänglich
- app.js – Logik für Auswahl, Gating (Q0) und Live-Berechnung inkl. aria-live

## Nutzung
1. Diese Dateien lokal speichern (oder Repo klonen).
2. index.html im Browser öffnen (Chrome, Firefox, Safari, Edge).
3. Frage 0 beantworten:
   - „Nein“: Score ist fest 5; Fragen 1–5 sind deaktiviert und haben keinen Einfluss.
   - „Ja“: Fragen 1–5 aktiv; jede „Ja“-Antwort zieht 1 Punkt ab.
4. Die Anzeige aktualisiert sich live; die Fortschrittsleiste füllt sich proportional (0–5).

Tastaturbedienung: Tab wechselt zwischen Gruppen, Pfeiltasten wählen innerhalb einer Gruppe.
Screenreader: Die Score-Änderung wird in einem aria-live-Bereich höflich angesagt.

## Logik (Kurzfassung)
- Startwert: 5
- Gating über Q0:
  - Q0 = „Nein“ → Endscore = 5 (Fragen 1–5 ohne Einfluss)
  - Q0 = „Ja“ → Score = 5 + Summe(Q1..Q5), wobei Ja = −1, Nein = 0
- Gültiger Bereich: 0..5 (keine zusätzliche Begrenzung nötig)

## Bekannte Einschränkungen
- Keine Persistenz (kein Backend, kein localStorage).
- Die Optik ist an eine Referenz angelehnt, jedoch ohne externe Assets/Fonts.

## Lizenz
Dieses Beispielprojekt ist rein exemplarisch und ohne Gewähr. Verwenden Sie es frei für Demos, interne Tools oder als Ausgangspunkt für Weiterentwicklungen.
