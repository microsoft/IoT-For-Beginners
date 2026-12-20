# GPS-tietojen lukeminen – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliin GPS-anturin ja luet siitä arvoja.

## Laitteisto

Wio Terminal tarvitsee GPS-anturin.

Käyttämäsi anturi on [Grove GPS Air530 -anturi](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Tämä anturi voi muodostaa yhteyden useisiin GPS-järjestelmiin, mikä mahdollistaa nopean ja tarkan paikannuksen. Anturissa on kaksi osaa: anturin elektroniikka ja ulkoinen antenni, joka on yhdistetty siihen ohuella johdolla satelliittien lähettämien radioaaltojen vastaanottamiseksi.

Tämä on UART-anturi, joten se lähettää GPS-tietoja UARTin kautta.

### GPS-anturin liittäminen

Grove GPS -anturin voi liittää Wio Terminaliin.

#### Tehtävä – GPS-anturin liittäminen

Liitä GPS-anturi.

![Grove GPS -anturi](../../../../../translated_images/fi/grove-gps-sensor.247943bf69b03f0d.webp)

1. Liitä Grove-kaapelin toinen pää GPS-anturin liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Wio Terminal ei ole liitettynä tietokoneeseen tai muuhun virtalähteeseen, liitä Grove-kaapelin toinen pää Wio Terminalin vasemmanpuoleiseen Grove-liitäntään, kun katsot näyttöä. Tämä on virtapainiketta lähinnä oleva liitäntä.

    ![Grove GPS -anturi liitettynä vasemmanpuoleiseen liitäntään](../../../../../translated_images/fi/wio-gps-sensor.19fd52b81ce58095.webp)

1. Aseta GPS-anturi niin, että siihen liitetyllä antennilla on esteetön näkymä taivaalle – mieluiten avoimen ikkunan viereen tai ulos. Signaali on selkeämpi, kun antennin ja taivaan välissä ei ole esteitä.

1. Voit nyt liittää Wio Terminalin tietokoneeseesi.

1. GPS-anturissa on kaksi merkkivaloa: sininen LED vilkkuu, kun tietoja lähetetään, ja vihreä LED vilkkuu sekunnin välein, kun satelliiteista vastaanotetaan tietoja. Varmista, että sininen LED vilkkuu, kun käynnistät Wio Terminalin. Vihreä LED alkaa vilkkua muutaman minuutin kuluttua. Jos näin ei tapahdu, antennin paikkaa on ehkä muutettava.

## GPS-anturin ohjelmointi

Wio Terminal voidaan nyt ohjelmoida käyttämään siihen liitettyä GPS-anturia.

### Tehtävä – GPS-anturin ohjelmointi

Ohjelmoi laite.

1. Luo PlatformIO:lla uusi Wio Terminal -projekti. Anna projektille nimeksi `gps-sensor`. Lisää koodia `setup` -funktioon sarjaportin määrittämiseksi.

1. Lisää seuraava include-direktiivi `main.cpp` tiedoston alkuun. Se tuo mukaan otsikkotiedoston, jossa on funktioita vasemmanpuoleisen Grove-portin määrittämiseen UARTia varten.

    ```cpp
    #include <wiring_private.h>
    ```

1. Lisää tämän alle seuraava koodirivi UART-portin sarjaporttiyhteyden määrittämiseksi:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Lisää koodia, joka ohjaa jotkin sisäiset signaalinkäsittelijät tähän sarjaporttiin. Lisää seuraava koodi `Serial3` määrityksen alle:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Määritä UART-sarjaportti seuraavalla koodilla `setup` -funktion sisällä siinä kohdassa, jossa `Serial` portti määritetään:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Lisää tämän koodin alle `setup` -funktioon seuraava koodi Grove-nastan liittämiseksi sarjaporttiin:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Lisää seuraava funktio ennen `loop` -funktiota GPS-tietojen lähettämiseksi sarjamonitoriin:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Lisää `loop` -funktioon seuraava koodi UART-sarjaportista lukemista ja tulosteen näyttämistä sarjamonitorissa varten:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Tämä koodi lukee UART-sarjaportista. `readStringUntil` -funktio lukee merkkiin asti, joka päättää lukemisen; tässä tapauksessa se on rivinvaihto. Näin luetaan kokonainen NMEA-lause (NMEA-lauseet päätetään rivinvaihtomerkillä). Niin kauan kuin UART-sarjaportista voidaan lukea tietoja, ne luetaan ja lähetetään sarjamonitoriin `printGPSData` -funktion kautta. Kun uusia tietoja ei enää voida lukea, `loop` viivyttää yhden sekunnin ajan (1 000 ms).

1. Käännä koodi ja lataa se Wio Terminaliin.

1. Kun koodi on ladattu, voit tarkastella GPS-tietoja sarjamonitorissa.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Löydät tämän koodin [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) -kansiosta.

😀 GPS-anturin ohjelma toimi onnistuneesti!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->