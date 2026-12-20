# Dekodiranje podatkov GPS – Wio Terminal

V tem delu lekcije boste dekodirali sporočila NMEA, ki jih Wio Terminal prebere s senzorja GPS, ter iz njih pridobili zemljepisno širino in dolžino.

## Dekodiranje podatkov GPS

Ko so neobdelani podatki NMEA prebrani iz serijskih vrat, jih lahko dekodirate z odprtokodno knjižnico NMEA.

### Naloga – dekodiranje podatkov GPS

Programirajte napravo za dekodiranje podatkov GPS.

1. Odprite `gps-sensor` projekt aplikacije, če še ni odprt

1. Dodajte odvisnost knjižnice [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) v projektno `platformio.ini` datoteko. Ta knjižnica vsebuje kodo za dekodiranje podatkov NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. V `main.cpp`, dodajte direktivo include za knjižnico TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Pod deklaracijo `Serial3`, deklarirajte objekt TinyGPSPlus za obdelavo stavkov NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Spremenite vsebino `printGPSData` funkcije, kot sledi:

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

    Ta koda prebere naslednji znak iz serijskih vrat UART v dekoder `gps` NMEA. Po vsakem znaku preveri, ali je dekoder prebral veljaven stavek, nato pa še, ali je prebral veljavno lokacijo. Če je lokacija veljavna, jo pošlje na serijski monitor skupaj s številom satelitov, ki so prispevali k tej meritvi.

1. Zgradite kodo in jo naložite v Wio Terminal.

1. Po nalaganju lahko podatke o lokaciji GPS spremljate s serijskim monitorjem.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 To kodo najdete v [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) mapi.

😀 Vaš program za senzor GPS z dekodiranjem podatkov je bil uspešen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->