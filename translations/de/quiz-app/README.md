# Quizfragen

Dies sind die Quizfragen vor und nach der Vorlesung für [IoT für Anfänger](https://aka.ms/iot-beginners). Die App verwendet Vue 3, Vue Router 4 und Vue I18n 11 sowie Vite für Entwicklungs- und Produktionsbuilds.

Die Quizfragen werden aus `src/assets/translations`gebündelt. Behalten Sie beim Bearbeiten der Fragen das vorhandene JSON-Format bei; der Fragetext wird als Klartext angezeigt, nicht als HTML oder als Ausdruck für Übersetzungsnachrichten.

## Projekteinrichtung

Installieren Sie Node.js 22.12 oder neuer aus der Node-22-Reihe oder Node.js 24 oder neuer. Führen Sie im `quiz-app` Ordner die Installation mit den im Lockfile festgehaltenen exakten Versionen aus:

```sh
npm ci
```

Starten Sie den Entwicklungsserver und öffnen Sie dann die in Ihrem Terminal angezeigte localhost-URL:

```sh
npm run serve
```

Der Entwicklungsserver bindet an `127.0.0.1`. Betreiben Sie ihn nur lokal: Er ist kein Produktionsserver und sollte nicht dem Internet ausgesetzt werden.

## Build und Überprüfung

Erstellen Sie statische Produktionsdateien in `dist`, und überprüfen Sie anschließend den Quellcode mit ESLint:

```sh
npm run build
npm run lint
```

Um den Produktionsbuild lokal auszuprobieren, führen Sie `npm run preview`aus. Sowohl die Entwicklungs- als auch die Vorschau-Befehle sind nur für den lokalen Einsatz vorgesehen.

Browser-Regressionstests decken alle vier unterstützten Gebietsschemata, Quizantworten und den Abschluss, die Navigation sowie nicht unterstützte Gebietsschemaeingaben ab. Nachdem Sie die Quiz-App oben erstellt haben, führen Sie diese Befehle im Stammverzeichnis des Repositorys aus, um die Testabhängigkeiten und den Browser zu installieren und anschließend die Tests auszuführen:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Bereitstellung auf Azure

Stellen Sie den Inhalt von `quiz-app/dist`bereit, nicht den Quellbaum oder den Entwicklungsserver. Verbinden Sie in [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)Ihren Fork und verwenden Sie diese Build-Einstellungen:

| Einstellung | Wert |
| --- | --- |
| App-Speicherort | `quiz-app` |
| API-Speicherort | Leer lassen |
| Ausgabespeicherort | `dist` |
| Node.js | Eine Version, die unterstützt wird von `package.json` |

Lassen Sie Azure den Bereitstellungsworkflow generieren und speichern Sie das Bereitstellungstoken als GitHub-Actions-Geheimnis. Legen Sie das Token niemals im Quellcode ab.

Die enthaltene `public/staticwebapp.config.json` schreibt clientseitige Routen wie `/quiz/1` auf `index.html`um, sodass das Aktualisieren einer Quiz-URL funktioniert. Andere statische Hosting-Anbieter benötigen denselben History-Fallback. Um in einem Unterverzeichnis bereitzustellen, legen Sie die Vite- `base` Option in `vite.config.mjs`fest; der Router verwendet diese Basis automatisch.

Danksagung: Basierend auf [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->