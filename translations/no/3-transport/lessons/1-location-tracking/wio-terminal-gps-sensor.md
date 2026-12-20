# Les GPS-data – Wio Terminal

I denne delen av leksjonen legger du til en GPS-sensor på Wio Terminal og leser verdier fra den.

## Maskinvare

Wio Terminal trenger en GPS-sensor.

Sensoren du skal bruke, er en [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Denne sensoren kan koble seg til flere GPS-systemer for å få en rask og nøyaktig posisjonsbestemmelse. Sensoren består av to deler – selve elektronikken og en ekstern antenne som er koblet til med en tynn ledning for å fange opp radiobølgene fra satellittene.

Dette er en UART-sensor, så den sender GPS-data via UART.

### Koble til GPS-sensoren

Grove GPS-sensoren kan kobles til Wio Terminal.

#### Oppgave – koble til GPS-sensoren

Koble til GPS-sensoren.

![En Grove GPS-sensor](../../../../../translated_images/no/grove-gps-sensor.247943bf69b03f0d.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på GPS-sensoren. Den passer bare én vei.

1. Mens Wio Terminal er koblet fra datamaskinen eller en annen strømkilde, kobler du den andre enden av Grove-kabelen til Grove-kontakten på venstre side av Wio Terminal når du ser på skjermen. Dette er kontakten nærmest av/på-knappen.

    ![Grove GPS-sensoren koblet til kontakten på venstre side](../../../../../translated_images/no/wio-gps-sensor.19fd52b81ce58095.webp)

1. Plasser GPS-sensoren slik at den tilhørende antennen har fri sikt mot himmelen – helst ved et åpent vindu eller utendørs. Det er lettere å få et tydelig signal når det ikke er noe i veien for antennen.

1. Nå kan du koble Wio Terminal til datamaskinen.

1. GPS-sensoren har to LED-lamper – en blå LED som blinker når data overføres, og en grønn LED som blinker hvert sekund når den mottar data fra satellitter. Kontroller at den blå LED-lampen blinker når du slår på Wio Terminal. Etter noen minutter begynner den grønne LED-lampen å blinke. Hvis ikke, må du kanskje flytte antennen.

## Programmer GPS-sensoren

Nå kan Wio Terminal programmeres til å bruke den tilkoblede GPS-sensoren.

### Oppgave – programmer GPS-sensoren

Programmer enheten.

1. Opprett et helt nytt Wio Terminal-prosjekt med PlatformIO. Kall prosjektet `gps-sensor`. Legg til kode i `setup` funksjonen for å konfigurere serieporten.

1. Legg til følgende include-direktiv øverst i `main.cpp` filen. Dette inkluderer en headerfil med funksjoner for å konfigurere Grove-porten på venstre side for UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Legg til følgende kodelinje nedenfor for å deklarere en serieporttilkobling til UART-porten:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Du må legge til kode for å videresende noen interne signalbehandlere til denne serieporten. Legg til følgende kode nedenfor `Serial3` deklarasjonen:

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

1. I `setup` funksjonen nedenfor, der `Serial` porten konfigureres, konfigurerer du UART-serieporten med følgende kode:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Legg til følgende kode nedenfor denne koden i `setup` funksjonen for å koble Grove-pinnen til serieporten:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Legg til følgende funksjon før `loop` funksjonen for å sende GPS-dataene til seriemonitoren:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. I `loop` funksjonen legger du til følgende kode for å lese fra UART-serieporten og skrive utdataene til seriemonitoren:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Denne koden leser fra UART-serieporten. Funksjonen `readStringUntil` leser fram til et avslutningstegn, i dette tilfellet et linjeskift. Dette leser en hel NMEA-setning (NMEA-setninger avsluttes med et linjeskifttegn). Så lenge data kan leses fra UART-serieporten, leses de og sendes til seriemonitoren via `printGPSData` funksjonen. Når det ikke er mer data å lese, `loop` venter i 1 sekund (1000 ms).

1. Bygg og last opp koden til Wio Terminal.

1. Når opplastingen er fullført, kan du følge med på GPS-dataene i seriemonitoren.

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

> 💁 Du finner denne koden i mappen [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 GPS-sensorprogrammet fungerer!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->