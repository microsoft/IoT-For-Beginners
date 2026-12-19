# X.509-Zertifikat in deinem Gerätecode verwenden – Virtuelle IoT-Hardware und Raspberry Pi

In diesem Teil der Lektion verbindest du dein virtuelles IoT-Gerät oder deinen Raspberry Pi mithilfe des X.509-Zertifikats mit deinem IoT Hub.

## Gerät mit dem IoT Hub verbinden

Als Nächstes verbindest du dein Gerät mithilfe der X.509-Zertifikate mit dem IoT Hub.

### Aufgabe – Verbindung mit dem IoT Hub herstellen

1. Kopiere die Schlüssel- und Zertifikatsdateien in den Ordner mit dem Code deines IoT-Geräts. Wenn du einen Raspberry Pi über VS Code Remote SSH verwendest und die Schlüssel auf deinem PC oder Mac erstellt hast, kannst du die Dateien per Drag-and-drop in den Explorer von VS Code ziehen, um sie zu kopieren.

1. Öffne die `app.py` Datei

1. Für die Verbindung mit einem X.509-Zertifikat benötigst du den Hostnamen des IoT Hubs und das X.509-Zertifikat. Erstelle zunächst eine Variable mit dem Hostnamen, indem du den folgenden Code vor dem Erstellen des Geräteclients hinzufügst:

    ```python
    host_name = "<host_name>"
    ```

    Ersetze `<host_name>` durch den Hostnamen deines IoT Hubs. Du findest ihn im Abschnitt `HostName` des `connection_string`. Es ist der Name deines IoT Hubs und endet auf `.azure-devices.net`

1. Deklariere darunter eine Variable mit der Geräte-ID:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Du benötigst eine Instanz der `X509` Klasse mit den X.509-Dateien. Füge `X509` zur Liste der Klassen hinzu, die aus dem `azure.iot.device` Modul importiert werden:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Erstelle eine Instanz der `X509` Klasse mit deinen Zertifikats- und Schlüsseldateien, indem du den folgenden Code unterhalb der `host_name` Deklaration hinzufügst:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Dadurch wird die Klasse `X509` mit den Dateien `soil-moisture-sensor-x509-cert.pem` und `soil-moisture-sensor-x509-key.pem` erstellt, die du zuvor angelegt hast.

1. Ersetze die Codezeile, die den `device_client` aus einer Verbindungszeichenfolge erstellt, durch Folgendes:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Dadurch wird die Verbindung mithilfe des X.509-Zertifikats statt einer Verbindungszeichenfolge hergestellt.
    
1. Lösche die Zeile mit der `connection_string` Variable.

1. Führe deinen Code aus. Überwache die an den IoT Hub gesendeten Nachrichten und sende wie zuvor direkte Methodenanforderungen. Du siehst, wie das Gerät eine Verbindung herstellt und Bodenfeuchtigkeitswerte sendet sowie direkte Methodenanforderungen empfängt.

> 💁 Diesen Code findest du unter [Code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) oder [Code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) Ordner.

😀 Dein Bodenfeuchtigkeitssensor-Programm ist mithilfe eines X.509-Zertifikats mit deinem IoT Hub verbunden!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->