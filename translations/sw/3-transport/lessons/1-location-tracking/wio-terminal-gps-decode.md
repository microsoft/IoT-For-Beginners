# Kusimbua data ya GPS - Wio Terminal

Katika sehemu hii ya somo, utasimbua ujumbe wa NMEA uliosomwa kutoka kwenye kihisi cha GPS na Wio Terminal, na kutoa latitudo na longitudo.

## Kusimbua data ya GPS

Baada ya data ghafi ya NMEA kusomwa kutoka kwenye mlango wa seriali, inaweza kusimbuliwa kwa kutumia maktaba huria ya NMEA.

### Kazi - kusimbua data ya GPS

Panga kifaa kisimbue data ya GPS.

1. Fungua mradi wa `gps-sensor` wa programu ikiwa bado haujaufungua

1. Ongeza utegemezi wa maktaba ya [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) kwenye `platformio.ini` faili la mradi. Maktaba hii ina msimbo wa kusimbua data ya NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Katika `main.cpp`, ongeza agizo la include kwa maktaba ya TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Chini ya tamko la `Serial3`, tangaza kitu cha TinyGPSPlus ili kuchakata sentensi za NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Badilisha yaliyomo kwenye `printGPSData` kazi kuwa yafuatayo:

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

    Msimbo huu husoma herufi inayofuata kutoka kwenye mlango wa seriali wa UART hadi kwenye `gps` kisimbuaji cha NMEA. Baada ya kila herufi, hukagua ikiwa kisimbuaji kimesoma sentensi halali, kisha hukagua ikiwa kimesoma eneo halali. Ikiwa eneo ni halali, hulituma kwenye kifuatiliaji cha seriali, pamoja na idadi ya satelaiti zilizochangia kupata eneo hili.

1. Jenga msimbo na uupakie kwenye Wio Terminal.

1. Baada ya kuupakia, unaweza kufuatilia data ya eneo la GPS ukitumia kifuatiliaji cha seriali.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) folda.

😀 Programu yako ya kihisi cha GPS yenye usimbuaji wa data imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->