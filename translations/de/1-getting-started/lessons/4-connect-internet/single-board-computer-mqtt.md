# Steuere dein Nachtlicht über das Internet – virtuelle IoT-Hardware und Raspberry Pi

Das IoT-Gerät muss so programmiert werden, dass es mit *test.mosquitto.org* über MQTT kommuniziert, um Telemetriewerte mit den Messwerten des Lichtsensors zu senden und Befehle zum Steuern der LED zu empfangen.

In diesem Teil der Lektion verbindest du deinen Raspberry Pi oder dein virtuelles IoT-Gerät mit einem MQTT-Broker.

## Installiere das MQTT-Clientpaket

Um mit dem MQTT-Broker zu kommunizieren, musst du ein MQTT-Bibliothekspaket mit pip installieren, entweder auf deinem Pi oder in deiner virtuellen Umgebung, wenn du ein virtuelles Gerät verwendest.

### Aufgabe

Installiere das pip-Paket

1. Öffne das Nachtlichtprojekt in VS Code.

1. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass das Terminal in der virtuellen Umgebung ausgeführt wird. Wenn du einen Raspberry Pi verwendest, nutzt du keine virtuelle Umgebung.

1. Führe den folgenden Befehl aus, um das MQTT-pip-Paket zu installieren:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programmiere das Gerät

Das Gerät kann jetzt programmiert werden.

### Aufgabe

Schreibe den Gerätecode.

1. Füge den folgenden Import am Anfang der `app.py` Datei hinzu:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Die `paho.mqtt.client` Bibliothek ermöglicht es deiner App, über MQTT zu kommunizieren.

1. Füge den folgenden Code nach den Definitionen des Lichtsensors und der LED hinzu:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Ersetze `<ID>` durch eine eindeutige ID, die als Name dieses Geräte-Clients und später für die Topics verwendet wird, die dieses Gerät veröffentlicht und abonniert. Der *test.mosquitto.org* -Broker ist öffentlich und wird von vielen Personen genutzt, darunter auch andere Lernende, die diese Aufgabe bearbeiten. Ein eindeutiger MQTT-Clientname und eindeutige Topic-Namen sorgen dafür, dass dein Code nicht mit dem anderer Personen kollidiert. Du benötigst diese ID auch, wenn du später in dieser Aufgabe den Servercode erstellst.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Füge den folgenden Code unter diesem neuen Code hinzu, um ein MQTT-Clientobjekt zu erstellen und eine Verbindung zum MQTT-Broker herzustellen:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Dieser Code erstellt das Clientobjekt mithilfe der Callback-API der Version 2 von Paho, wobei `client_id` auf deinen eindeutigen Clientnamen gesetzt ist. Der Code verbindet sich mit dem öffentlichen MQTT-Broker und startet eine Verarbeitungsschleife, die in einem Hintergrundthread ausgeführt wird und auf Nachrichten zu allen abonnierten Topics wartet. Paho 2 erfordert Python 3.7 oder neuer. Verwende eine aktuell unterstützte Python-Version.

1. Führe den Code auf dieselbe Weise aus wie den Code aus dem vorherigen Teil der Aufgabe. Wenn du ein virtuelles IoT-Gerät verwendest, stelle sicher, dass die CounterFit-App ausgeführt wird und der Lichtsensor sowie die LED an den richtigen Pins angelegt wurden.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Du findest diesen Code im [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) -Ordner oder im [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) -Ordner.

😀 Du hast dein Gerät erfolgreich mit einem MQTT-Broker verbunden.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->