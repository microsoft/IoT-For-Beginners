# Rakenna yövalo – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Piihin LEDin ja käytät sitä yövalon tekemiseen.

## Laitteisto

Yövalo tarvitsee nyt toimilaitteen.

Toimilaite on **LED**, eli [valodiodi](https://wikipedia.org/wiki/Light-emitting_diode) joka säteilee valoa, kun sen läpi kulkee virtaa. Tämä on digitaalinen toimilaite, jolla on kaksi tilaa: päällä ja pois päältä. Arvon 1 lähettäminen sytyttää LEDin, ja arvon 0 lähettäminen sammuttaa sen. LED on ulkoinen Grove-toimilaite, ja se on liitettävä Raspberry Piin Grove Base Hatiin.

Yövalon logiikka pseudokoodina:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LEDin liittäminen

Grove-LED toimitetaan moduulina, jossa on valikoima LEDejä, joten voit valita värin.

#### Tehtävä – liitä LED

Liitä LED.

![Grove-LED](../../../../../translated_images/fi/grove-led.6c853be93f473cf2.webp)

1. Valitse suosikki-LEDisi ja aseta sen jalat LED-moduulin kahteen reikään.

    LEDit ovat valodiodeja, ja diodit ovat elektronisia laitteita, joissa virta voi kulkea vain yhteen suuntaan. Siksi LED on liitettävä oikein päin, muuten se ei toimi.

    LEDin toinen jalka on positiivinen napa ja toinen negatiivinen napa. LED ei ole täysin pyöreä, vaan hieman litteämpi toiselta sivultaan. Litteämpi puoli on negatiivinen napa. Kun liität LEDin moduuliin, varmista, että pyöristetyn puolen vieressä oleva napa liitetään liitäntään, jossa on merkintä **+** moduulin ulkoreunassa, ja litteämpi puoli liitetään moduulin keskiosaa lähempänä olevaan liitäntään.

1. LED-moduulissa on kirkkauden säätönuppi. Säädä kirkkaus aluksi täysille kiertämällä nuppia vastapäivään niin pitkälle kuin se menee pienellä ristipääruuvimeisselillä.

1. Liitä Grove-kaapelin toinen pää LED-moduulin liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Raspberry Pi on sammutettuna, liitä Grove-kaapelin toinen pää digitaaliseen liitäntään, jossa on merkintä **D5** Piihin kiinnitetyssä Grove Base Hatissa. Tämä on toinen liitäntä vasemmalta GPIO-nastojen vieressä olevassa liitäntärivissä.

![Grove-LED liitettynä D5-liitäntään](../../../../../translated_images/fi/pi-led.97f1d474981dc35d.webp)

## Yövalon ohjelmointi

Nyt yövalo voidaan ohjelmoida Grove-valoanturin ja Grove-LEDin avulla.

### Tehtävä – ohjelmoi yövalo

Ohjelmoi yövalo.

1. Käynnistä Pi ja odota, että se käynnistyy

1. Avaa tämän tehtävän aiemmassa osassa luomasi yövaloprojekti VS Codessa joko suoraan Piissä tai muodostamalla yhteys Remote SSH -laajennuksella.

1. Lisää seuraava koodi tiedostoon `app.py` tuodaksesi tarvittavan kirjaston. Tämä tulee lisätä tiedoston alkuun muiden `import` rivien alapuolelle.

    ```python
    from grove.grove_led import GroveLed
    ```

    Lause `from grove.grove_led import GroveLed` tuo `GroveLed` Grove Python -kirjastoista. Tämä kirjasto sisältää koodia Grove-LEDin ohjaamiseen.

1. Lisää seuraava koodi `light_sensor` määrityksen jälkeen luodaksesi LEDiä ohjaavan luokan ilmentymän:

    ```python
    led = GroveLed(5)
    ```

    Rivi `led = GroveLed(5)` luo ilmentymän `GroveLed` luokasta, joka yhdistetään nastaan **D5** – digitaaliseen Grove-nastaan, johon LED on liitetty.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Lisää tarkistus `while` silmukan sisään ja ennen `time.sleep` tarkistaaksesi valotasot ja kytkeäksesi LEDin päälle tai pois päältä:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Tämä koodi tarkistaa `light` arvon. Jos se on alle 300, se kutsuu luokan `on` metodia `GroveLed` joka lähettää LEDille digitaalisen arvon 1 ja sytyttää sen. Jos valoarvo on vähintään 300, se kutsuu `off` metodia ja lähettää LEDille digitaalisen arvon 0, jolloin se sammuu.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Suorita Python-sovelluksesi ajamalla seuraava komento VS Coden terminaalissa:

    ```sh
    python3 app.py
    ```

    Valoarvot tulostuvat konsoliin.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Peitä valoanturi ja paljasta se. Huomaa, että LED syttyy, kun valotaso on 300 tai vähemmän, ja sammuu, kun valotaso on yli 300.

    > 💁 Jos LED ei syty, varmista, että se on liitetty oikein päin ja että säätönuppi on käännetty täysille.

![Piihin liitetty LED syttyy ja sammuu valotason muuttuessa](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Löydät tämän koodin [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) kansiosta.

😀 Yövalo-ohjelmasi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->