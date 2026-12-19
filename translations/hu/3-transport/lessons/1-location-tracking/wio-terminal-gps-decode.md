# GPS-adatok dekódolása – Wio Terminal

A lecke ezen részében dekódolod a Wio Terminal által a GPS-érzékelőtől beolvasott NMEA-üzeneteket, és kinyered belőlük a szélességi és hosszúsági koordinátákat.

## GPS-adatok dekódolása

Miután a nyers NMEA-adatokat beolvastad a soros portról, egy nyílt forráskódú NMEA-könyvtár segítségével dekódolhatod őket.

### Feladat – GPS-adatok dekódolása

Programozd be az eszközt a GPS-adatok dekódolására.

1. Nyisd meg a `gps-sensor` alkalmazásprojektet, ha még nincs megnyitva

1. Adj hozzá egy könyvtárfüggőséget a [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) könyvtárhoz a projekt `platformio.ini` fájljában. Ez a könyvtár az NMEA-adatok dekódolásához szükséges kódot tartalmazza.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. A `main.cpp`fájlban adj hozzá egy include direktívát a TinyGPSPlus könyvtárhoz:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. A(z) `Serial3`deklarációja alatt deklarálj egy TinyGPSPlus objektumot az NMEA-mondatok feldolgozásához:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Módosítsd a(z) `printGPSData` függvény tartalmát a következőre:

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

    Ez a kód beolvassa a következő karaktert az UART soros portról a `gps` NMEA-dekóderbe. Minden karakter után ellenőrzi, hogy a dekóder beolvasott-e egy érvényes mondatot, majd azt is, hogy beolvasott-e egy érvényes helyadatot. Ha a helyadat érvényes, elküldi a soros monitorra azoknak a műholdaknak a számával együtt, amelyek hozzájárultak a pozíció meghatározásához.

1. Fordítsd le, majd töltsd fel a kódot a Wio Terminalra.

1. A feltöltés után a soros monitorral megfigyelheted a GPS helyadatait.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Ezt a kódot a [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) mappában találod.

😀 Sikeresen elkészítetted a GPS-érzékelő adatdekódoló programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->