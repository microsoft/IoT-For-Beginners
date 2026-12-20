# Einen universellen Übersetzer bauen

## Anleitung

Ein universeller Übersetzer ist ein Gerät, das zwischen mehreren Sprachen übersetzen kann und so Menschen, die unterschiedliche Sprachen sprechen, die Kommunikation ermöglicht. Nutze das, was du in den letzten Lektionen gelernt hast, um mit 2 IoT-Geräten einen universellen Übersetzer zu bauen.

> Wenn du keine 2 Geräte hast, befolge die Schritte aus den vorherigen Lektionen, um ein virtuelles IoT-Gerät als eines der IoT-Geräte einzurichten.

Konfiguriere ein Gerät für eine Sprache und das andere für eine weitere. Jedes Gerät sollte Sprache entgegennehmen, in Text umwandeln und über IoT Hub und eine Functions-App an das andere Gerät senden. Dort wird der Text übersetzt und die übersetzte Sprache ausgegeben.

> 💁 Tipp: Wenn du Sprache von einem Gerät an ein anderes sendest, übermittle auch die Sprache, in der sie gesprochen wird. So lässt sie sich leichter übersetzen. Du könntest sogar jedes Gerät zuerst über IoT Hub und eine Functions-App registrieren lassen und dabei die unterstützte Sprache übermitteln, damit sie in Azure Storage gespeichert wird. Anschließend könntest du eine Functions-App für die Übersetzungen verwenden und den übersetzten Text an das IoT-Gerät senden.

## Bewertungskriterien

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| Einen universellen Übersetzer erstellen | Konnte einen universellen Übersetzer bauen, der von einem Gerät erkannte Sprache in eine andere Sprache übersetzt und über ein anderes Gerät ausgibt | Konnte einige Komponenten zum Funktionieren bringen, etwa die Spracherfassung oder die Übersetzung, aber keine vollständige Lösung erstellen | Konnte keine funktionierenden Bestandteile eines universellen Übersetzers erstellen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->