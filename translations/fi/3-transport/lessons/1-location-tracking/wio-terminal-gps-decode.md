# GPS-tietojen dekoodaus – Wio Terminal

Tässä oppitunnin osassa dekoodaat Wio Terminalin GPS-anturista lukemat NMEA-viestit ja poimit niistä leveys- ja pituusasteet.

## GPS-tietojen dekoodaus

Kun raaka NMEA-data on luettu sarjaportista, se voidaan dekoodata avoimen lähdekoodin NMEA-kirjaston avulla.

### Tehtävä – GPS-tietojen dekoodaus

Ohjelmoi laite dekoodaamaan GPS-tiedot.

1. Avaa `gps-sensor` sovellusprojekti, jos se ei ole jo avoinna

1. Lisää [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) -kirjastolle riippuvuus projektin `platformio.ini` tiedostoon. Tämä kirjasto sisältää NMEA-datan dekoodauskoodin.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Lisää tiedostoon `main.cpp`, TinyGPSPlus-kirjaston include-direktiivi:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Määrittelyn `Serial3`alle määritä TinyGPSPlus-olio NMEA-lauseiden käsittelyä varten:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Muuta funktion `printGPSData` sisältö seuraavaksi:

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

    Tämä koodi lukee seuraavan merkin UART-sarjaportista `gps` NMEA-dekooderiin. Jokaisen merkin jälkeen se tarkistaa, onko dekooderi lukenut kelvollisen lauseen, ja sen jälkeen, onko se lukenut kelvollisen sijainnin. Jos sijainti on kelvollinen, se lähettää sen sarjamonitoriin sekä tähän sijaintimääritykseen käytettyjen satelliittien määrän.

1. Käännä koodi ja lataa se Wio Terminaliin.

1. Kun koodi on ladattu, voit seurata GPS-sijaintitietoja sarjamonitorista.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Löydät tämän koodin kansiosta [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 GPS-anturiohjelmasi onnistui tietojen dekoodauksessa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->