# Decodarea datelor GPS - Wio Terminal

În această parte a lecției, veți decodifica mesajele NMEA citite de Wio Terminal de la senzorul GPS și veți extrage latitudinea și longitudinea.

## Decodarea datelor GPS

După ce datele NMEA brute au fost citite de la portul serial, acestea pot fi decodificate folosind o bibliotecă NMEA open source.

### Sarcină - decodarea datelor GPS

Programați dispozitivul să decodeze datele GPS.

1. Deschideți `gps-sensor` proiectul aplicației dacă nu este deja deschis

1. Adăugați o dependență de bibliotecă pentru [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) în fișierul proiectului `platformio.ini` Această bibliotecă conține cod pentru decodarea datelor NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. În `main.cpp`, adăugați o directivă de includere pentru biblioteca TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Sub declarația lui `Serial3`, declarați un obiect TinyGPSPlus pentru a procesa propozițiile NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Modificați conținutul funcției `printGPSData` după cum urmează:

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

    Acest cod citește următorul caracter de la portul serial UART și îl introduce în `gps` decodorul NMEA. După fiecare caracter, verifică dacă decodorul a citit o propoziție validă, apoi verifică dacă a citit o locație validă. Dacă locația este validă, o trimite la monitorul serial, împreună cu numărul de sateliți care au contribuit la determinarea acesteia.

1. Compilați și încărcați codul pe Wio Terminal.

1. După încărcare, puteți monitoriza datele despre locația GPS folosind monitorul serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Puteți găsi acest cod în [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) folder.

😀 Programul senzorului GPS, cu decodarea datelor, a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->