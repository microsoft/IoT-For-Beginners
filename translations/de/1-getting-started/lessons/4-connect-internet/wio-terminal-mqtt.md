# Steuern Sie Ihr Nachtlicht über das Internet – Wio Terminal

Das IoT-Gerät muss so programmiert werden, dass es mit *test.mosquitto.org* über MQTT kommuniziert, um Telemetriewerte mit den Messwerten des Lichtsensors zu senden und Befehle zur Steuerung der LED zu empfangen.

In diesem Teil der Lektion verbinden Sie Ihr Wio Terminal mit einem MQTT-Broker.

## Installieren der WiFi- und MQTT-Arduino-Bibliotheken

Um mit dem MQTT-Broker zu kommunizieren, müssen Sie einige Arduino-Bibliotheken installieren, die den WiFi-Chip im Wio Terminal nutzen und die Kommunikation mit MQTT ermöglichen. Bei der Entwicklung für Arduino-Geräte können Sie eine Vielzahl von Bibliotheken verwenden, die Open-Source-Code enthalten und zahlreiche Funktionen bereitstellen. Seeed veröffentlicht Bibliotheken für das Wio Terminal, mit denen es über WiFi kommunizieren kann. Andere Entwickler haben Bibliotheken zur Kommunikation mit MQTT-Brokern veröffentlicht. Diese werden Sie mit Ihrem Gerät verwenden.

Diese Bibliotheken werden als Quellcode bereitgestellt, der automatisch in PlatformIO importiert und für Ihr Gerät kompiliert werden kann. Auf diese Weise funktionieren Arduino-Bibliotheken auf jedem Gerät, das das Arduino-Framework unterstützt, sofern das Gerät über die für die jeweilige Bibliothek erforderliche Hardware verfügt. Einige Bibliotheken, wie die Seeed-WiFi-Bibliotheken, sind auf bestimmte Hardware zugeschnitten.

Bibliotheken können global installiert und bei Bedarf kompiliert oder in ein bestimmtes Projekt eingebunden werden. Für diese Aufgabe werden die Bibliotheken im Projekt installiert.

✅ Weitere Informationen zur Bibliotheksverwaltung sowie zum Suchen und Installieren von Bibliotheken finden Sie in der [PlatformIO-Bibliotheksdokumentation](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Aufgabe – WiFi- und MQTT-Arduino-Bibliotheken installieren

Installieren Sie die Arduino-Bibliotheken.

1. Öffnen Sie das Nachtlichtprojekt in VS Code.

1. Fügen Sie Folgendes am Ende der `platformio.ini` Datei hinzu:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Dadurch werden die Seeed-WiFi-Bibliotheken eingebunden. Die `@ <number>` Syntax verweist auf eine bestimmte Versionsnummer der Bibliothek.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Fügen Sie Folgendes zur `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Dadurch wird [PubSubClient](https://github.com/knolleary/pubsubclient), ein Arduino-MQTT-Client, eingebunden

## Mit WiFi verbinden

Das Wio Terminal kann jetzt mit WiFi verbunden werden.

### Aufgabe – mit WiFi verbinden

Verbinden Sie das Wio Terminal mit WiFi.

1. Erstellen Sie eine neue Datei im `src` Ordner mit dem Namen `config.h`. Sie können dies tun, indem Sie den `src` , oder die `main.cpp` darin enthaltene Datei auswählen und die **Neue Datei** Schaltfläche im Explorer auswählen. Diese Schaltfläche wird nur angezeigt, wenn sich der Cursor über dem Explorer befindet.

    ![Die Schaltfläche „Neue Datei“](../../../../../translated_images/de/vscode-new-file-button.182702340fe6723c.webp)

1. Fügen Sie dieser Datei den folgenden Code hinzu, um Konstanten für Ihre WiFi-Zugangsdaten festzulegen:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Ersetzen Sie `<SSID>` durch die SSID Ihres WiFi-Netzwerks. Ersetzen Sie `<PASSWORD>` durch Ihr WiFi-Passwort.

1. Öffnen Sie die `main.cpp` Datei

1. Fügen Sie die folgenden `#include` Direktiven am Anfang der Datei hinzu:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Dadurch werden Headerdateien für die zuvor hinzugefügten Bibliotheken sowie die Konfigurations-Headerdatei eingebunden. Diese Headerdateien teilen PlatformIO mit, dass der Code aus den Bibliotheken eingebunden werden soll. Wenn Sie diese Headerdateien nicht ausdrücklich einbinden, wird ein Teil des Codes nicht kompiliert und es treten Compilerfehler auf.

1. Fügen Sie den folgenden Code oberhalb der `setup` Funktion hinzu:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Dieser Code läuft in einer Schleife, solange das Gerät nicht mit WiFi verbunden ist, und versucht, mithilfe der SSID und des Passworts aus der Konfigurations-Headerdatei eine Verbindung herzustellen.

1. Fügen Sie am Ende der `setup` Funktion, nachdem die Pins konfiguriert wurden, einen Aufruf dieser Funktion hinzu.

    ```cpp
    connectWiFi();
    ```

1. Laden Sie diesen Code auf Ihr Gerät hoch, um zu überprüfen, ob die WiFi-Verbindung funktioniert. Dies sollte im seriellen Monitor angezeigt werden.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Mit MQTT verbinden

Sobald das Wio Terminal mit WiFi verbunden ist, kann es eine Verbindung zum MQTT-Broker herstellen.

### Aufgabe – mit MQTT verbinden

Verbinden Sie sich mit dem MQTT-Broker.

1. Fügen Sie den folgenden Code am Ende der `config.h` Datei hinzu, um die Verbindungsdaten für den MQTT-Broker festzulegen:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Ersetzen Sie `<ID>` durch eine eindeutige ID, die als Name dieses Geräteclients und später für die Themen verwendet wird, die dieses Gerät veröffentlicht und abonniert. Der *test.mosquitto.org* Broker ist öffentlich und wird von vielen Personen genutzt, darunter auch von anderen Lernenden, die diese Aufgabe bearbeiten. Ein eindeutiger MQTT-Clientname und eindeutige Themennamen stellen sicher, dass Ihr Code nicht mit dem Code anderer kollidiert. Sie benötigen diese ID auch später in dieser Aufgabe, wenn Sie den Servercode erstellen.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Öffnen Sie die `main.cpp` Datei und fügen Sie den folgenden Code unterhalb der `connectWiFi` Funktion und oberhalb der `setup` Funktion ein:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Dieser Code erstellt mithilfe der WiFi-Bibliotheken des Wio Terminal einen WiFi-Client und verwendet ihn, um einen MQTT-Client zu erstellen.

1. Fügen Sie unterhalb dieses Codes Folgendes ein:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Diese Funktion prüft die Verbindung zum MQTT-Broker und stellt sie wieder her, falls sie unterbrochen wurde. Solange keine Verbindung besteht, läuft sie in einer Schleife und versucht, mithilfe des eindeutigen Clientnamens aus der Konfigurations-Headerdatei eine Verbindung herzustellen.

    If the connection fails, it retries after 5 seconds.

1. Fügen Sie den folgenden Code unterhalb der `reconnectMQTTClient` Funktion hinzu:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Dieser Code legt den MQTT-Broker für den Client fest und richtet außerdem den Callback ein, der beim Empfang einer Nachricht ausgeführt wird. Anschließend versucht er, eine Verbindung zum Broker herzustellen.

1. Rufen Sie die `createMQTTClient` Funktion in der `setup` Funktion auf, nachdem die WiFi-Verbindung hergestellt wurde.

1. Ersetzen Sie die gesamte `loop` Funktion durch Folgendes:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Dieser Code stellt zunächst die Verbindung zum MQTT-Broker wieder her. Diese Verbindungen können leicht abbrechen. Daher empfiehlt es sich, regelmäßig zu prüfen, ob eine erneute Verbindung erforderlich ist, und diese gegebenenfalls wiederherzustellen. Anschließend wird die `loop` Methode des MQTT-Clients aufgerufen, um eingehende Nachrichten zu verarbeiten, die über das abonnierte Thema eintreffen. Diese App arbeitet mit einem einzelnen Thread. Daher können Nachrichten nicht in einem Hintergrundthread empfangen werden. Der Hauptthread muss deshalb Zeit für die Verarbeitung von Nachrichten einräumen, die über die Netzwerkverbindung eingehen.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Laden Sie den Code auf Ihr Wio Terminal hoch und verwenden Sie den seriellen Monitor, um zu sehen, wie sich das Gerät mit WiFi und MQTT verbindet.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Diesen Code finden Sie im [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) Ordner.

😀 Sie haben Ihr Gerät erfolgreich mit einem MQTT-Broker verbunden.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->