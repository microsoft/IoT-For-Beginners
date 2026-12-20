# Benachrichtigungen mit Twilio senden

## Anweisungen

Bisher hast du in deinem Code lediglich die Entfernung zum Geofence protokolliert. In dieser Aufgabe musst du eine Benachrichtigung hinzufügen, entweder eine SMS oder eine E-Mail, wenn sich die GPS-Koordinaten innerhalb des Geofence befinden.

Azure Functions bietet viele Optionen für Bindungen, darunter auch für Dienste von Drittanbietern wie Twilio, einer Kommunikationsplattform.

* Registriere dich kostenlos bei [Twilio.com](https://www.twilio.com)
* Lies die Dokumentation zur Bindung von Azure Functions an Twilio SMS auf der Seite [der Microsoft-Dokumentation zur Twilio-Bindung für Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Lies die Dokumentation zur Bindung von Azure Functions an Twilio SendGrid zum Versenden von E-Mails auf der Seite [der Microsoft-Dokumentation zu SendGrid-Bindungen für Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Füge die Bindung zu deiner Functions-App hinzu, um benachrichtigt zu werden, wenn sich die GPS-Koordinaten entweder innerhalb oder außerhalb des Geofence befinden – nicht beides.

## Bewertungsschema

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| Die Funktionsbindungen konfigurieren und eine E-Mail oder SMS empfangen | Die Funktionsbindungen konnten konfiguriert und eine E-Mail oder SMS empfangen werden, wenn sich die Koordinaten innerhalb oder außerhalb des Geofence befanden, aber nicht beides | Die Bindungen konnten konfiguriert werden, aber die E-Mail oder SMS konnte nicht versendet werden, oder sie konnte nur versendet werden, wenn sich die Koordinaten sowohl innerhalb als auch außerhalb des Geofence befanden | Die Bindungen konnten nicht konfiguriert und keine E-Mail oder SMS versendet werden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->