# Einen Detektor für die Fruchtqualität erstellen

## Anweisungen

Erstellen Sie den Detektor für die Fruchtqualität!

Nutzen Sie alles, was Sie bisher gelernt haben, und erstellen Sie den Prototyp eines Detektors für die Fruchtqualität. Lösen Sie anhand der Nähe eine Bildklassifizierung mit einem am Edge ausgeführten KI-Modell aus, speichern Sie die Klassifizierungsergebnisse und steuern Sie eine LED abhängig vom Reifegrad der Frucht.

Sie sollten dies mithilfe von Code umsetzen können, den Sie in den bisherigen Lektionen geschrieben haben.

## Bewertungskriterien

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| Alle Dienste konfigurieren | Konnte einen IoT Hub, eine Azure Functions-Anwendung und Azure Storage einrichten | Konnte den IoT Hub einrichten, aber weder die Azure Functions-Anwendung noch Azure Storage | Konnte keine internetbasierten IoT-Dienste einrichten |
| Nähe überwachen und die Daten an den IoT Hub senden, wenn sich ein Objekt näher als eine vordefinierte Entfernung befindet, und die Kamera per Befehl auslösen | Konnte die Entfernung messen und eine Nachricht an einen IoT Hub senden, wenn sich ein Objekt nahe genug befindet, und einen Befehl zum Auslösen der Kamera senden lassen | Konnte die Nähe messen und Daten an den IoT Hub senden, aber keinen Befehl an die Kamera senden | Konnte weder die Entfernung messen und eine Nachricht an den IoT Hub senden noch einen Befehl auslösen  |
| Ein Bild aufnehmen, klassifizieren und die Ergebnisse an den IoT Hub senden | Konnte ein Bild aufnehmen, es mit einem Edge-Gerät klassifizieren und die Ergebnisse an den IoT Hub senden | Konnte das Bild klassifizieren, jedoch nicht mit einem Edge-Gerät, oder die Ergebnisse nicht an den IoT Hub senden | Konnte kein Bild klassifizieren |
| Die LED abhängig von den Klassifizierungsergebnissen durch einen an ein Gerät gesendeten Befehl ein- oder ausschalten | Konnte die LED per Befehl einschalten, wenn die Frucht unreif war | Konnte den Befehl an das Gerät senden, aber die LED nicht steuern | Konnte keinen Befehl zum Steuern der LED senden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->