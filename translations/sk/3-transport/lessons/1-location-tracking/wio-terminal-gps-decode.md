# Dekódovanie údajov GPS – Wio Terminal

V tejto časti lekcie dekódujete správy NMEA načítané zo snímača GPS zariadením Wio Terminal a získate zemepisnú šírku a dĺžku.

## Dekódovanie údajov GPS

Po načítaní nespracovaných údajov NMEA zo sériového portu ich možno dekódovať pomocou knižnice NMEA s otvoreným zdrojovým kódom.

### Úloha – dekódovanie údajov GPS

Naprogramujte zariadenie na dekódovanie údajov GPS.

1. Otvorte `gps-sensor` projekt aplikácie, ak ešte nie je otvorený

1. Pridajte závislosť od knižnice [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) do súboru projektu `platformio.ini` súboru. Táto knižnica obsahuje kód na dekódovanie údajov NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. V `main.cpp`, pridajte direktívu include pre knižnicu TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Pod deklaráciou `Serial3`, deklarujte objekt TinyGPSPlus na spracovanie viet NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Zmeňte obsah `printGPSData` funkcie na nasledujúci:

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

    Tento kód načíta ďalší znak zo sériového portu UART do `gps` dekodéra NMEA. Po každom znaku skontroluje, či dekodér načítal platnú vetu, a potom overí, či načítal platnú polohu. Ak je poloha platná, odošle ju do sériového monitora spolu s počtom satelitov, ktoré prispeli k určeniu tejto polohy.

1. Zostavte a nahrajte kód do zariadenia Wio Terminal.

1. Po nahratí môžete údaje o polohe GPS sledovať pomocou sériového monitora.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Tento kód nájdete v priečinku [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Program snímača GPS s dekódovaním údajov úspešne fungoval.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->