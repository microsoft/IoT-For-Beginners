# Læs GPS-data – Wio Terminal

I denne del af lektionen tilføjer du en GPS-sensor til din Wio Terminal og læser værdier fra den.

## Hardware

Wio Terminal skal bruge en GPS-sensor.

Den sensor, du skal bruge, er en [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Denne sensor kan oprette forbindelse til flere GPS-systemer for hurtigt at få en præcis position. Sensoren består af 2 dele – sensorens kerneelektronik og en ekstern antenne, der er forbundet med en tynd ledning, så den kan opfange radiobølgerne fra satellitterne.

Dette er en UART-sensor, så den sender GPS-data via UART.

### Tilslut GPS-sensoren

Grove GPS-sensoren kan tilsluttes Wio Terminal.

#### Opgave – tilslut GPS-sensoren

Tilslut GPS-sensoren.

![En Grove GPS-sensor](../../../../../translated_images/da/grove-gps-sensor.247943bf69b03f0d.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på GPS-sensoren. Det kan kun sættes i på én måde.

1. Mens Wio Terminal er frakoblet computeren eller en anden strømforsyning, skal du tilslutte den anden ende af Grove-kablet til Grove-stikket i venstre side af Wio Terminal, når du ser på skærmen. Det er stikket nærmest tænd/sluk-knappen.

    ![Grove GPS-sensoren tilsluttet stikket i venstre side](../../../../../translated_images/da/wio-gps-sensor.19fd52b81ce58095.webp)

1. Placer GPS-sensoren, så den tilsluttede antenne har frit udsyn til himlen – helst ved siden af et åbent vindue eller udendørs. Det er nemmere at få et tydeligere signal, når der ikke er noget i vejen for antennen.

1. Nu kan du tilslutte Wio Terminal til din computer.

1. GPS-sensoren har 2 LED'er – en blå LED, der blinker, når der sendes data, og en grøn LED, der blinker hvert sekund, når den modtager data fra satellitterne. Sørg for, at den blå LED blinker, når du tænder Wio Terminal. Efter et par minutter begynder den grønne LED at blinke. Hvis ikke, skal du muligvis flytte antennen.

## Programmér GPS-sensoren

Nu kan Wio Terminal programmeres til at bruge den tilsluttede GPS-sensor.

### Opgave – programmér GPS-sensoren

Programmér enheden.

1. Opret et helt nyt Wio Terminal-projekt med PlatformIO. Kald projektet `gps-sensor`. Tilføj kode i `setup` funktionen for at konfigurere den serielle port.

1. Tilføj følgende include-direktiv øverst i `main.cpp` filen. Det inkluderer en headerfil med funktioner til at konfigurere Grove-porten i venstre side til UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Tilføj derefter følgende kodelinje for at erklære en seriel portforbindelse til UART-porten:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Du skal tilføje noget kode for at omdirigere nogle interne signalhåndteringer til denne serielle port. Tilføj følgende kode under `Serial3` erklæringen:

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

1. I `setup` funktionen nedenfor, hvor `Serial` porten konfigureres, skal du konfigurere UART-serielporten med følgende kode:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Under denne kode i `setup` funktionen skal du tilføje følgende kode for at forbinde Grove-stiften til den serielle port:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Tilføj følgende funktion før `loop` funktionen for at sende GPS-dataene til den serielle monitor:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. I `loop` funktionen skal du tilføje følgende kode for at læse fra UART-serielporten og udskrive resultatet til den serielle monitor:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Denne kode læser fra UART-serielporten. Funktionen `readStringUntil` læser indtil et afslutningstegn, i dette tilfælde et linjeskift. På den måde læses en hel NMEA-sætning (NMEA-sætninger afsluttes med et linjeskifttegn). Så længe der kan læses data fra UART-serielporten, læses dataene og sendes til den serielle monitor via `printGPSData` funktionen. Når der ikke kan læses flere data, `loop` forsinkes programmet i 1 sekund (1.000 ms).

1. Byg koden, og upload den til Wio Terminal.

1. Når koden er uploadet, kan du overvåge GPS-dataene ved hjælp af den serielle monitor.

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

> 💁 Du kan finde denne kode i mappen [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Dit program til GPS-sensoren fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->