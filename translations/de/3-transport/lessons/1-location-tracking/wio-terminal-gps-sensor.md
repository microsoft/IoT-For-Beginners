# GPS-Daten lesen – Wio Terminal

In diesem Teil der Lektion fügst du deinem Wio Terminal einen GPS-Sensor hinzu und liest Werte von ihm aus.

## Hardware

Das Wio Terminal benötigt einen GPS-Sensor.

Der Sensor, den du verwenden wirst, ist ein [Grove-GPS-Air530-Sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Dieser Sensor kann sich mit mehreren GPS-Systemen verbinden, um schnell eine präzise Positionsbestimmung zu ermöglichen. Der Sensor besteht aus zwei Teilen – der Elektronik des Sensors und einer externen Antenne, die über ein dünnes Kabel angeschlossen ist, um die Funkwellen der Satelliten zu empfangen.

Dies ist ein UART-Sensor, der GPS-Daten über UART sendet.

### GPS-Sensor anschließen

Der Grove-GPS-Sensor kann an das Wio Terminal angeschlossen werden.

#### Aufgabe – GPS-Sensor anschließen

Schließe den GPS-Sensor an.

![Ein Grove-GPS-Sensor](../../../../../translated_images/de/grove-gps-sensor.247943bf69b03f0d.webp)

1. Stecke ein Ende eines Grove-Kabels in die Buchse des GPS-Sensors. Es passt nur in einer Ausrichtung hinein.

1. Trenne das Wio Terminal von deinem Computer oder einer anderen Stromversorgung und verbinde das andere Ende des Grove-Kabels mit der linken Grove-Buchse des Wio Terminals, wenn du auf den Bildschirm schaust. Dies ist die Buchse, die sich am nächsten am Ein-/Ausschalter befindet.

    ![Der Grove-GPS-Sensor ist an die linke Buchse angeschlossen](../../../../../translated_images/de/wio-gps-sensor.19fd52b81ce58095.webp)

1. Positioniere den GPS-Sensor so, dass die angeschlossene Antenne freie Sicht zum Himmel hat – idealerweise neben einem offenen Fenster oder im Freien. Das Signal ist klarer, wenn die Antenne durch nichts abgeschirmt wird.

1. Jetzt kannst du das Wio Terminal mit deinem Computer verbinden.

1. Der GPS-Sensor hat zwei LEDs – eine blaue LED, die beim Senden von Daten blinkt, und eine grüne LED, die jede Sekunde blinkt, wenn Daten von Satelliten empfangen werden. Achte darauf, dass die blaue LED blinkt, wenn du das Wio Terminal einschaltest. Nach einigen Minuten blinkt die grüne LED. Falls nicht, musst du die Antenne möglicherweise anders positionieren.

## GPS-Sensor programmieren

Jetzt kann das Wio Terminal für die Verwendung des angeschlossenen GPS-Sensors programmiert werden.

### Aufgabe – GPS-Sensor programmieren

Programmiere das Gerät.

1. Erstelle mit PlatformIO ein ganz neues Wio-Terminal-Projekt. Nenne dieses Projekt `gps-sensor`. Füge Code in die `setup` Funktion ein, um den seriellen Anschluss zu konfigurieren.

1. Füge die folgende Include-Direktive am Anfang der `main.cpp` Datei hinzu. Dadurch wird eine Headerdatei mit Funktionen eingebunden, um den linken Grove-Anschluss für UART zu konfigurieren.

    ```cpp
    #include <wiring_private.h>
    ```

1. Füge darunter die folgende Codezeile ein, um eine serielle Verbindung zum UART-Anschluss zu deklarieren:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Du musst Code hinzufügen, um einige interne Signal-Handler an diesen seriellen Anschluss umzuleiten. Füge den folgenden Code unterhalb der `Serial3` Deklaration ein:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Konfiguriere in der `setup` Funktion weiter unten, in der der `Serial` Anschluss konfiguriert wird, den UART-Anschluss mit dem folgenden Code:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Füge unterhalb dieses Codes in der `setup` Funktion den folgenden Code ein, um den Grove-Pin mit dem seriellen Anschluss zu verbinden:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Füge die folgende Funktion vor der `loop` Funktion ein, um die GPS-Daten an den seriellen Monitor zu senden:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Füge in der `loop` Funktion den folgenden Code ein, um Daten vom UART-Anschluss zu lesen und die Ausgabe an den seriellen Monitor zu senden:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Dieser Code liest Daten vom UART-Anschluss. Die `readStringUntil` Funktion liest bis zu einem Abschlusszeichen – in diesem Fall einem Zeilenumbruch. Dadurch wird ein vollständiger NMEA-Satz gelesen (NMEA-Sätze enden mit einem Zeilenumbruchzeichen). Solange Daten vom UART-Anschluss gelesen werden können, werden sie gelesen und über die `printGPSData` Funktion an den seriellen Monitor gesendet. Sobald keine weiteren Daten gelesen werden können, wartet die `loop` eine Sekunde ((1.000 ms)).

1. Erstelle den Code und lade ihn auf das Wio Terminal hoch.

1. Nach dem Hochladen kannst du die GPS-Daten mit dem seriellen Monitor überwachen.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Du findest diesen Code im [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) Ordner.

😀 Dein GPS-Sensorprogramm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->