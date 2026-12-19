# GPS-andmete dekodeerimine – Wio Terminal

Selles õppetunni osas dekodeerid Wio Terminali abil GPS-andurist loetud NMEA-sõnumid ning eraldad laius- ja pikkuskraadi.

## GPS-andmete dekodeerimine

Kui töötlemata NMEA-andmed on jadapordist loetud, saab need dekodeerida avatud lähtekoodiga NMEA-teegi abil.

### Ülesanne – GPS-andmete dekodeerimine

Programmeerige seade GPS-andmeid dekodeerima.

1. Ava `gps-sensor` rakenduse projekt, kui see pole juba avatud

1. Lisa teegi [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) sõltuvus projekti `platformio.ini` faili. Selles teegis on NMEA-andmete dekodeerimiseks vajalik kood.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Failis `main.cpp`, lisa TinyGPSPlus-teegi kaasamisdirektiiv:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Muutuja `Serial3`deklaratsiooni järele lisa NMEA-lausete töötlemiseks TinyGPSPlus-objekt:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Muuda `printGPSData` funktsiooni sisu järgmiseks:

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

    See kood loeb UART-jadapordist järgmise märgi `gps` NMEA-dekoodrisse. Pärast iga märki kontrollib see, kas dekooder on lugenud kehtiva lause, ja seejärel, kas see on lugenud kehtiva asukoha. Kui asukoht on kehtiv, saadab see selle jadamonitorile koos satelliitide arvuga, mis asukohamäärangus osalesid.

1. Koosta kood ja laadi see Wio Terminali üles.

1. Pärast üleslaadimist saad GPS-i asukohaandmeid jälgida jadamonitori abil.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Selle koodi leiad [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) kaustast.

😀 GPS-anduri programm koos andmete dekodeerimisega töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->