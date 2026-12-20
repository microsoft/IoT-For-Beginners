# Funktionsbindungen untersuchen

## Anweisungen

Funktionsbindungen ermöglichen es deinem Code, Blobs im Blob-Speicher zu speichern, indem er sie aus der `main` Funktion zurückgibt. Das Azure-Speicherkonto, die Sammlung und weitere Details werden in der `function.json` Datei konfiguriert.

Bei der Arbeit mit Azure oder anderen Microsoft-Technologien ist die beste Informationsquelle [die Microsoft-Dokumentation unter docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). In dieser Aufgabe musst du die Dokumentation zu Azure Functions-Bindungen lesen, um herauszufinden, wie die Ausgabebindung eingerichtet wird.

Hier findest du einige Seiten für den Einstieg:

* [Konzepte zu Triggern und Bindungen in Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Übersicht über Blob Storage-Bindungen für Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Blob Storage-Ausgabebindung für Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Bewertungskriterien

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| Blob Storage-Ausgabebindung konfigurieren | Die Ausgabebindung konnte konfiguriert und das Blob zurückgegeben werden, sodass es erfolgreich im Blob-Speicher gespeichert wurde | Die Ausgabebindung konnte konfiguriert oder das Blob zurückgegeben werden, es konnte jedoch nicht erfolgreich im Blob-Speicher gespeichert werden |  Die Ausgabebindung konnte nicht konfiguriert werden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->