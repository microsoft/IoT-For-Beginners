# Dekoding av GPS-data – Wio Terminal

I denne delen av leksjonen skal du dekode NMEA-meldingene som Wio Terminal leser fra GPS-sensoren, og hente ut breddegrad og lengdegrad.

## Dekod GPS-data

Når rå NMEA-data er lest fra serieporten, kan de dekodes ved hjelp av et NMEA-bibliotek med åpen kildekode.

### Oppgave – dekod GPS-data

Programmer enheten til å dekode GPS-dataene.

1. Åpne `gps-sensor` app-prosjektet hvis det ikke allerede er åpent

1. Legg til en biblioteksavhengighet for [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) -biblioteket i prosjektets `platformio.ini` fil. Dette biblioteket inneholder kode for å dekode NMEA-data.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. I `main.cpp`, legg til en include-direktiv for TinyGPSPlus-biblioteket:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Under erklæringen av `Serial3`, erklær et TinyGPSPlus-objekt for å behandle NMEA-setningene:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Endre innholdet i `printGPSData` funksjonen til følgende:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Denne koden leser neste tegn fra UART-serieporten inn i `gps` NMEA-dekoderen. Etter hvert tegn kontrollerer den om dekoderen har lest en gyldig setning, og deretter om den har lest en gyldig posisjon. Hvis posisjonen er gyldig, sendes den til seriellmonitoren sammen med antallet satellitter som bidro til denne posisjonsbestemmelsen.

1. Bygg og last opp koden til Wio Terminal.

1. Når koden er lastet opp, kan du overvåke GPS-posisjonsdataene ved hjelp av seriellmonitoren.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Du finner denne koden i [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) mappen.

😀 Programmet for GPS-sensoren med datadekoding fungerte som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->