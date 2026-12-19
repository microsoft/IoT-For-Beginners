# Dekodiranje GPS podataka – Wio Terminal

U ovom ćete dijelu lekcije dekodirati NMEA poruke koje Wio Terminal očitava s GPS senzora te izdvojiti zemljopisnu širinu i dužinu.

## Dekodiranje GPS podataka

Nakon što se sirovi NMEA podaci očitaju sa serijskog priključka, mogu se dekodirati pomoću NMEA biblioteke otvorenog koda.

### Zadatak – dekodiranje GPS podataka

Programirajte uređaj za dekodiranje GPS podataka.

1. Otvorite `gps-sensor` projekt aplikacije ako već nije otvoren

1. Dodajte ovisnost o biblioteci za [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) biblioteku u datoteku projekta `platformio.ini` . Ova biblioteka sadrži kod za dekodiranje NMEA podataka.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. U `main.cpp`, dodajte direktivu include za biblioteku TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Ispod deklaracije `Serial3`, deklarirajte objekt TinyGPSPlus za obradu NMEA rečenica:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Promijenite sadržaj `printGPSData` funkcije na sljedeći način:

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

    Ovaj kod čita sljedeći znak sa serijskog priključka UART u `gps` NMEA dekoder. Nakon svakog znaka provjerit će je li dekoder očitao valjanu rečenicu, a zatim i je li očitao valjanu lokaciju. Ako je lokacija valjana, šalje je na serijski monitor zajedno s brojem satelita koji su pridonijeli tom određivanju položaja.

1. Izgradite i prenesite kod na Wio Terminal.

1. Nakon prijenosa možete nadzirati podatke o GPS lokaciji pomoću serijskog monitora.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) mapi.

😀 Uspješno ste izradili program za GPS senzor s dekodiranjem podataka!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->