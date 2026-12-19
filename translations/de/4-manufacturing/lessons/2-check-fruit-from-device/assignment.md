# Auf Klassifizierungsergebnisse reagieren

## Anleitung

Dein Gerät hat Bilder klassifiziert und verfügt über die Vorhersagewerte. Dein Gerät kann diese Informationen verwenden, um etwas zu tun – es könnte sie zur Verarbeitung durch andere Systeme an IoT Hub senden oder einen Aktor steuern, beispielsweise eine LED einschalten, wenn die Frucht unreif ist.

Füge deinem Gerät Code hinzu, damit es auf eine von dir gewählte Weise reagiert – entweder indem es Daten an IoT Hub sendet, einen Aktor steuert oder beides kombiniert und Daten an IoT Hub sendet, wo serverloser Code bestimmt, ob die Frucht reif ist, und einen Befehl zur Steuerung eines Aktors zurücksendet.

## Bewertungskriterien

| Kriterien | Hervorragend | Ausreichend | Verbesserungsbedarf |
| -------- | --------- | -------- | ----------------- |
| Auf Vorhersagen reagieren | Es wurde eine Reaktion auf Vorhersagen implementiert, die bei Vorhersagen mit demselben Wert zuverlässig funktioniert. | Es wurde eine Reaktion implementiert, die nicht von den Vorhersagen abhängt, beispielsweise das bloße Senden von Rohdaten an IoT Hub. | Das Gerät konnte nicht so programmiert werden, dass es auf die Vorhersagen reagiert. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->