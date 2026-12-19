# Temperatur messen – Wio Terminal

In diesem Teil der Lektion fügen Sie Ihrem Wio Terminal einen Temperatursensor hinzu und lesen Temperaturwerte von ihm aus.

## Hardware

Das Wio Terminal benötigt einen Temperatursensor.

Der Sensor, den Sie verwenden werden, ist ein [DHT11-Feuchtigkeits- und Temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), der zwei Sensoren in einem Gehäuse vereint. Diese Kombination ist recht beliebt; es gibt eine Reihe handelsüblicher Sensoren, die Temperatur, Feuchtigkeit und manchmal auch den Luftdruck messen. Die Temperaturmesskomponente ist ein negativer Temperaturkoeffizient- (NTC) -Thermistor, ein Thermistor, dessen Widerstand mit steigender Temperatur abnimmt.

Dies ist ein digitaler Sensor und verfügt daher über einen integrierten ADC, der ein digitales Signal mit Temperatur- und Feuchtigkeitsdaten erzeugt, die der Mikrocontroller auslesen kann.

### Temperatursensor anschließen

Der Grove-Temperatursensor kann an den digitalen Anschluss des Wio Terminal angeschlossen werden.

#### Aufgabe – Temperatursensor anschließen

Schließen Sie den Temperatursensor an.

![Ein Grove-Temperatursensor](../../../../../translated_images/de/grove-dht11.07f8eafceee17004.webp)

1. Stecken Sie ein Ende eines Grove-Kabels in die Buchse am Feuchtigkeits- und Temperatursensor. Es lässt sich nur in einer Richtung einstecken.

1. Trennen Sie das Wio Terminal von Ihrem Computer oder einer anderen Stromversorgung und schließen Sie das andere Ende des Grove-Kabels an die rechte Grove-Buchse des Wio Terminal an, wenn Sie auf den Bildschirm schauen. Dies ist die Buchse, die am weitesten vom Ein-/Ausschalter entfernt ist.

![Der Grove-Temperatursensor ist an die rechte Buchse angeschlossen](../../../../../translated_images/de/wio-temperature-sensor.2934928f38c7f79a.webp)

## Temperatursensor programmieren

Das Wio Terminal kann nun so programmiert werden, dass es den angeschlossenen Temperatursensor verwendet.

### Aufgabe: Temperatursensor programmieren

Programmieren Sie das Gerät.

1. Erstellen Sie mit PlatformIO ein ganz neues Wio-Terminal-Projekt. Nennen Sie dieses Projekt `temperature-sensor`. Fügen Sie im `setup` -Funktion Code zum Konfigurieren der seriellen Schnittstelle hinzu.

    > ⚠️ Bei Bedarf können Sie auf [die Anleitung zum Erstellen eines PlatformIO-Projekts in Projekt 1, Lektion 1 zurückgreifen](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Fügen Sie dem Projekt eine Bibliotheksabhängigkeit für die Seeed Grove Humidity and Temperature sensor library hinzu `platformio.ini` Datei:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Bei Bedarf können Sie auf [die Anleitung zum Hinzufügen von Bibliotheken zu einem PlatformIO-Projekt in Projekt 1, Lektion 4 zurückgreifen](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Fügen Sie die folgenden `#include` Direktiven am Anfang der Datei unter den vorhandenen `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Damit werden Dateien eingebunden, die für die Kommunikation mit dem Sensor benötigt werden. Die `DHT.h` Headerdatei enthält den Code für den Sensor selbst; durch das Hinzufügen der `SPI.h` Headerdatei wird sichergestellt, dass der Code für die Kommunikation mit dem Sensor beim Kompilieren der Anwendung eingebunden wird.

1. Vor der`setup` -Funktion deklarieren Sie den DHT-Sensor:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Damit wird eine Instanz der `DHT` Klasse deklariert, die den **D**igital **H**umidity und **T**emperature-Sensor verwaltet. Dieser ist an Anschluss `D0`angeschlossen, also an die rechte Grove-Buchse des Wio Terminal. Der zweite Parameter gibt dem Code an, welcher Sensor verwendet wird: der *DHT11* -Sensor – die verwendete Bibliothek unterstützt auch andere Varianten dieses Sensors.

1. Fügen Sie in der `setup` -Funktion Code zum Einrichten der seriellen Verbindung hinzu:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Fügen Sie am Ende der `setup` -Funktion nach dem letzten `delay`einen Aufruf zum Starten des DHT-Sensors hinzu:

    ```cpp
    dht.begin();
    ```

1. Fügen Sie in der `loop` -Funktion Code hinzu, um den Sensor auszulesen und die Temperatur über die serielle Schnittstelle auszugeben:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Dieser Code deklariert ein leeres Array mit zwei Fließkommazahlen und übergibt es an den Aufruf von `readTempAndHumidity` für die `DHT` -Instanz. Dieser Aufruf füllt das Array mit zwei Werten: Die Feuchtigkeit wird im Element 0 des Arrays abgelegt (denken Sie daran, dass Arrays in C++ bei 0 beginnen, das Element 0 also das „erste“ Element im Array ist), und die Temperatur wird im Element 1 abgelegt.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Kompilieren Sie den Code und laden Sie ihn auf das Wio Terminal hoch.

    > ⚠️ Bei Bedarf können Sie auf [die Anleitung zum Erstellen eines PlatformIO-Projekts in Projekt 1, Lektion 1 zurückgreifen](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Nach dem Hochladen können Sie die Temperatur mit dem seriellen Monitor überwachen:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Diesen Code finden Sie im Ordner [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Ihr Temperatursensorprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->