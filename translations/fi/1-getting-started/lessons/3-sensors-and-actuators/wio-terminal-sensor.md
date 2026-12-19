# Anturin lisääminen – Wio Terminal

Tässä oppitunnin osassa käytät Wio Terminalin valoanturia.

## Laitteisto

Tämän oppitunnin anturi on **valoanturi** joka käyttää [fotodiodia](https://wikipedia.org/wiki/Photodiode) valon muuntamiseen sähköiseksi signaaliksi. Tämä on analoginen anturi, joka lähettää kokonaislukuarvon väliltä 0–1 023 ilmaisemaan valon suhteellista määrää. Arvo ei vastaa mitään vakiomittaista yksikköä, kuten [lukseja](https://wikipedia.org/wiki/Lux).

Valoanturi on sisäänrakennettu Wio Terminaliin, ja se näkyy laitteen takana olevan kirkkaan muovi-ikkunan läpi.

![Valoanturi Wio Terminalin takana](../../../../../translated_images/fi/wio-light-sensor.b1f529f3c95f5165.webp)

## Valoanturin ohjelmointi

Laite voidaan nyt ohjelmoida käyttämään sisäänrakennettua valoanturia.

### Tehtävä

Ohjelmoi laite.

1. Avaa VS Codessa yövaloprojekti, jonka loit tämän tehtävän edellisessä osassa

1. Lisää seuraava rivi seuraavan `setup` funktion loppuun:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Tämä rivi määrittää anturilaitteiston kanssa viestimiseen käytettävät pinnit.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Poista `loop` funktion sisältö.

1. Lisää seuraava koodi nyt tyhjään `loop` funktioon.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Tämä koodi lukee analogisen arvon `WIO_LIGHT` nastasta. Näin luetaan sisäisestä valoanturista arvo väliltä 0–1 023. Arvo lähetetään sitten sarjaporttiin, joten voit lukea sen Serial Monitorissa koodin ollessa käynnissä. `Serial.print` kirjoittaa tekstin lisäämättä loppuun rivinvaihtoa, joten jokainen rivi alkaa merkkijonolla `Light value:` ja päättyy varsinaiseen valoarvoon.

1. Lisää pieni yhden sekunnin viive (1 000 ms) funktion loppuun `loop` koska valaistustasoa ei tarvitse tarkistaa jatkuvasti. Viive vähentää laitteen virrankulutusta.

    ```cpp
    delay(1000);
    ```

1. Yhdistä Wio Terminal uudelleen tietokoneeseesi ja lataa uusi koodi kuten aiemmin.

1. Avaa Serial Monitor. Valoarvot tulostuvat päätteeseen. Peitä Wio Terminalin takana oleva valoanturi ja paljasta se jälleen, niin arvot muuttuvat.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> Löydät tämän koodin kansiosta [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) kansio.

😀 Anturin lisääminen yövalo-ohjelmaan onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->