# Rakenna yövalo – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliin LEDin ja käytät sitä yövalon rakentamiseen.

## Laitteisto

Yövalo tarvitsee nyt toimilaitteen.

Toimilaite on **LED**, eli [valodiodi](https://wikipedia.org/wiki/Light-emitting_diode) joka säteilee valoa, kun sen läpi kulkee sähkövirta. Tämä on digitaalinen toimilaite, jolla on kaksi tilaa: päällä ja pois päältä. Arvon 1 lähettäminen sytyttää LEDin, ja arvon 0 lähettäminen sammuttaa sen. Tämä on ulkoinen Grove-toimilaite, joka on kytkettävä Wio Terminaliin.

Yövalon logiikka pseudokoodina:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LEDin kytkeminen

Grove-LED toimitetaan moduulina, jossa on valikoima LED-valoja, joten voit valita värin.

#### Tehtävä – LEDin kytkeminen

Kytke LED.

![Grove-LED](../../../../../translated_images/fi/grove-led.6c853be93f473cf2.webp)

1. Valitse mieleisesi LED ja työnnä sen jalat LED-moduulin kahteen reikään.

    LEDit ovat valodiodeja, ja diodit ovat elektronisia komponentteja, jotka johtavat sähkövirtaa vain yhteen suuntaan. Siksi LED on kytkettävä oikein päin, muuten se ei toimi.

    LEDin toinen jalka on positiivinen napa ja toinen negatiivinen napa. LED ei ole täysin pyöreä, vaan on hieman litteämpi toiselta sivultaan. Litteämpi sivu on negatiivinen napa. Kun kytket LEDin moduuliin, varmista, että pyöreämmän sivun puoleinen jalka kytketään liitäntään, joka on merkitty **+** ja sijaitsee moduulin ulkoreunalla. Litteämpi puoli kytketään moduulin keskiosaa lähempänä olevaan liitäntään.

1. LED-moduulissa on kirkkaudensäätönuppi. Säädä kirkkaus aluksi täysille kiertämällä nuppia vastapäivään niin pitkälle kuin se menee pienellä ristipääruuvimeisselillä.

1. Työnnä Grove-kaapelin toinen pää LED-moduulin liitäntään. Se sopii siihen vain yhdellä tavalla.

1. Kun Wio Terminalia ei ole kytketty tietokoneeseen tai muuhun virtalähteeseen, kytke Grove-kaapelin toinen pää Wio Terminalin oikeanpuoleiseen Grove-liitäntään, kun katsot näyttöä. Tämä on virtapainikkeesta kauimpana oleva liitäntä.

    > 💁 Oikeanpuoleista Grove-liitäntää voidaan käyttää analogisten tai digitaalisten antureiden ja toimilaitteiden kanssa. Vasemmanpuoleinen liitäntä on tarkoitettu vain I<sup>2</sup>C-antureille ja -toimilaitteille sekä digitaalisille antureille ja toimilaitteille. I<sup>2</sup>C:tä käsitellään myöhemmässä oppitunnissa.

![Grove-LED kytkettynä oikeanpuoleiseen liitäntään](../../../../../translated_images/fi/wio-led.265a1897e72d7f21.webp)

## Yövalon ohjelmointi

Yövalo voidaan nyt ohjelmoida sisäänrakennetun valoanturin ja Grove-LEDin avulla.

### Tehtävä – yövalon ohjelmointi

Ohjelmoi yövalo.

1. Avaa VS Codessa yövaloprojekti, jonka loit tämän tehtävän edellisessä osassa

1. Lisää seuraava rivi `setup` funktion loppuun:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Tällä rivillä määritetään nasta, jota käytetään LEDin kanssa viestimiseen Grove-portin kautta.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Lisää seuraava koodi välittömästi ennen `delay` loop-funktion kohtaa:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Tämä koodi tarkistaa `light` arvon. Jos se on alle 300, koodi lähettää arvon `HIGH` digitaaliseen nastaan. Tämä `D0` on arvo 1, joka sytyttää LEDin. Jos valoarvo on vähintään 300, nastaan lähetetään arvo `HIGH` 0, jolloin LED sammuu. `LOW` 0, joka lähetetään nastaan ja sammuttaa LEDin.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Kytke Wio Terminal uudelleen tietokoneeseen ja lataa uusi koodi kuten aiemmin.

1. Yhdistä sarjamonitori. Valoarvot tulostuvat päätteeseen.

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

1. Peitä valoanturi ja poista peite. Huomaa, että LED syttyy, kun valotaso on enintään 300, ja sammuu, kun valotaso on yli 300.

![Wio Terminaliin kytketty LED syttyy ja sammuu valotason muuttuessa](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Löydät tämän koodin kansiosta [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) kansiosta.

😀 Yövalo-ohjelmasi toimi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->