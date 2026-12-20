# Afkod GPS-data – Wio Terminal

I denne del af lektionen afkoder du NMEA-meddelelserne, som Wio Terminal læser fra GPS-sensoren, og udtrækker breddegrad og længdegrad.

## Afkod GPS-data

Når de rå NMEA-data er blevet læst fra den serielle port, kan de afkodes ved hjælp af et open source-NMEA-bibliotek.

### Opgave – afkod GPS-data

Programmér enheden til at afkode GPS-dataene.

1. Åbn `gps-sensor` app-projektet, hvis det ikke allerede er åbent

1. Tilføj en biblioteksafhængighed for [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) -biblioteket til projekternes `platformio.ini` fil. Dette bibliotek indeholder kode til afkodning af NMEA-data.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. I `main.cpp`, tilføj et include-direktiv for TinyGPSPlus-biblioteket:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Under deklarationen af `Serial3`, deklarér et TinyGPSPlus-objekt til at behandle NMEA-sætningerne:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Ændr indholdet af `printGPSData` -funktionen til følgende:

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

    Denne kode læser det næste tegn fra UART-serielporten ind i `gps` NMEA-dekoderen. Efter hvert tegn kontrollerer den, om dekoderen har læst en gyldig sætning, og derefter om den har læst en gyldig position. Hvis positionen er gyldig, sender den den til den serielle monitor sammen med antallet af satellitter, der bidrog til denne positionsbestemmelse.

1. Byg og upload koden til Wio Terminal.

1. Når koden er uploadet, kan du overvåge GPS-positionsdataene ved hjælp af den serielle monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Du kan finde denne kode i mappen [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

Dit GPS-sensorprogram med dataafkodning fungerer!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->