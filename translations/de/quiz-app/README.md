# Quizze

Dies sind die Quizze vor und nach den Vorlesungen zu [IoT für Anfänger](https://aka.ms/iot-beginners). Die App verwendet Vue 3, Vue Router 4 und Vue I18n 11 sowie Vite für Entwicklungs- und Produktions-Builds.

Quizfragen werden aus `src/assets/translations`. Behalte beim Bearbeiten der Fragen ihr bestehendes JSON-Format bei; Fragetexte werden als Klartext angezeigt, nicht als HTML oder Ausdrücke für Übersetzungsnachrichten.

## Projekteinrichtung

Installiere Node.js 22.12 oder höher aus der Node-22-Reihe oder Node 24 oder höher. Wechsle vom `quiz-app` Ordner aus und installiere die im Lockfile aufgezeichneten exakten Versionen:

```sh
npm ci
```

Starte den Entwicklungsserver und öffne dann die in deinem Terminal ausgegebene localhost-URL:

```sh
npm run serve
```

Der Entwicklungsserver bindet sich an `127.0.0.1`. Lass ihn lokal: Er ist kein Produktionsserver und sollte nicht dem Internet ausgesetzt werden.

## Build und Prüfung

Erstelle statische Produktionsdateien in `dist`und prüfe anschließend den Quellcode mit ESLint:

```sh
npm run build
npm run lint
```

Um den Produktions-Build lokal auszuprobieren, führe `npm run preview`aus. Sowohl die Entwicklungs- als auch die Vorschau-Befehle sind ausschließlich für die lokale Verwendung vorgesehen.

Browser-Regressionstests decken alle vier unterstützten Gebietsschemata, Quizantworten und den Abschluss des Quiz, die Navigation sowie nicht unterstützte Gebietsschema-Eingaben ab. Nachdem du die Quiz-App oben erstellt hast, führe diese Befehle im Stammverzeichnis des Repositorys aus, um die Testabhängigkeiten und den Browser zu installieren und anschließend die Tests auszuführen:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Bereitstellung in Azure

Stelle den Inhalt von `quiz-app/dist`bereit, nicht den Quellcodebaum oder den Entwicklungsserver. Verbinde in [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)deinen Fork und verwende diese Build-Einstellungen:

| Einstellung | Wert |
| --- | --- |
| App-Speicherort | `quiz-app` |
| API-Speicherort | Leer lassen |
| Ausgabespeicherort | `dist` |
| Node.js | Eine von `package.json` |

Azure unterstützte Version

Die enthaltene `public/staticwebapp.config.json` schreibt clientseitige Routen wie `/quiz/1` um in `index.html`, sodass das Aktualisieren einer Quiz-URL funktioniert. Andere statische Hosts benötigen denselben Fallback für den Browserverlauf. Um die App in einem Unterverzeichnis bereitzustellen, setze Vites `base` Option in `vite.config.mjs`; der Router verwendet diese Basis automatisch.

Danksagung: Basierend auf [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->