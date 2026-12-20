# GPS duomenų dekodavimas – Wio Terminal

Šioje pamokos dalyje Wio Terminal dekoduos iš GPS jutiklio nuskaitytus NMEA pranešimus ir iš jų išgaus platumą bei ilgumą.

## GPS duomenų dekodavimas

Nuskaičius neapdorotus NMEA duomenis iš nuosekliojo prievado, juos galima dekoduoti naudojant atvirojo kodo NMEA biblioteką.

### Užduotis – dekoduoti GPS duomenis

Užprogramuokite įrenginį dekoduoti GPS duomenis.

1. Atverkite `gps-sensor` programos projektą, jei jis dar neatidarytas

1. Pridėkite bibliotekos [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) bibliotekos priklausomybę prie projekto `platformio.ini` failo. Šioje bibliotekoje yra NMEA duomenų dekodavimo kodas.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Faile `main.cpp`, pridėkite TinyGPSPlus bibliotekos įtraukimo direktyvą:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Po `Serial3`, deklaruokite TinyGPSPlus objektą, kuris apdoros NMEA sakinius:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Pakeiskite funkcijos `printGPSData` turinį taip:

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

    Šis kodas nuskaito kitą simbolį iš UART nuosekliojo prievado į `gps` NMEA dekoderį. Po kiekvieno simbolio patikrinama, ar dekoderis perskaitė taisyklingą sakinį, o tada – ar perskaitė galiojančius vietos duomenis. Jei vietos duomenys galioja, jie siunčiami į nuosekliojo prievado monitorių kartu su palydovų, padėjusių nustatyti buvimo vietą, skaičiumi.

1. Sukompiliuokite kodą ir įkelkite jį į Wio Terminal.

1. Įkėlę kodą, GPS vietos duomenis galite stebėti naudodami nuosekliojo prievado monitorių.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Šį kodą rasite [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) aplanke.

😀 GPS jutiklio programa su duomenų dekodavimu sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->