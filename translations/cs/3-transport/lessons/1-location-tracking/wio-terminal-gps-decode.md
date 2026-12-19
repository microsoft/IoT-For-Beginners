# Dekódování dat GPS – Wio Terminal

V této části lekce dekódujete zprávy NMEA načtené ze senzoru GPS zařízením Wio Terminal a získáte z nich zeměpisnou šířku a délku.

## Dekódování dat GPS

Po načtení nezpracovaných dat NMEA ze sériového portu je lze dekódovat pomocí open source knihovny NMEA.

### Úkol – dekódování dat GPS

Naprogramujte zařízení tak, aby dekódovalo data GPS.

1. Otevřete `gps-sensor` projekt aplikace, pokud ještě není otevřený

1. Přidejte závislost na knihovně [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) do `platformio.ini` souboru projektu. Tato knihovna obsahuje kód pro dekódování dat NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. V souboru `main.cpp`, přidejte direktivu include pro knihovnu TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Pod deklarací `Serial3`deklarujte objekt TinyGPSPlus, který bude zpracovávat věty NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Změňte obsah funkce `printGPSData` následujícím způsobem:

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

    Tento kód načte další znak ze sériového portu UART do proměnné `gps` dekodéru NMEA. Po každém znaku zkontroluje, zda dekodér načetl platnou větu, a poté zda načetl platnou polohu. Pokud je poloha platná, odešle ji do sériového monitoru spolu s počtem satelitů, které přispěly k určení polohy.

1. Sestavte kód a nahrajte ho do zařízení Wio Terminal.

1. Po nahrání můžete data o poloze GPS sledovat pomocí sériového monitoru.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Tento kód najdete v [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) složce.

😀 Program senzoru GPS s dekódováním dat byl úspěšný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->