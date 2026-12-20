# GPS-gegevens decoderen - Wio Terminal

In dit deel van de les decodeer je de NMEA-berichten die de Wio Terminal van de GPS-sensor leest, en haal je de breedte- en lengtegraad eruit.

## GPS-gegevens decoderen

Zodra de ruwe NMEA-gegevens van de seriële poort zijn gelezen, kunnen ze worden gedecodeerd met een open-source NMEA-bibliotheek.

### Opdracht - GPS-gegevens decoderen

Programmeer het apparaat om de GPS-gegevens te decoderen.

1. Open het `gps-sensor` app-project als het nog niet geopend is

1. Voeg een bibliotheekafhankelijkheid toe voor de [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) -bibliotheek aan het project `platformio.ini` bestand. Deze bibliotheek bevat code voor het decoderen van NMEA-gegevens.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Voeg in `main.cpp`een include-instructie toe voor de TinyGPSPlus-bibliotheek:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Declareer onder de declaratie van `Serial3`een TinyGPSPlus-object om de NMEA-zinnen te verwerken:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Wijzig de inhoud van de `printGPSData` functie in het volgende:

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

    Deze code leest het volgende teken van de UART-seriële poort in de `gps` NMEA-decoder. Na elk teken controleert de code of de decoder een geldige zin heeft gelezen en vervolgens of er een geldige locatie is gelezen. Als de locatie geldig is, wordt deze naar de seriële monitor gestuurd, samen met het aantal satellieten dat aan deze positiebepaling heeft bijgedragen.

1. Bouw de code en upload deze naar de Wio Terminal.

1. Na het uploaden kun je de GPS-locatiegegevens bekijken met de seriële monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Je vindt deze code in de map [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Het programma voor je GPS-sensor met gegevensdecodering werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->