# Yövalon rakentaminen – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi LEDin ja käytät sitä yövalon rakentamiseen.

## Virtuaalinen laitteisto

Yövalo tarvitsee yhden toimilaitteen, joka luodaan CounterFit-sovelluksessa.

Toimilaite on **LED**. Fyysisessä IoT-laitteessa se olisi [valodiodi](https://wikipedia.org/wiki/Light-emitting_diode) , joka säteilee valoa, kun sen läpi kulkee sähkövirta. Tämä on digitaalinen toimilaite, jolla on kaksi tilaa: päällä ja pois päältä. Arvon 1 lähettäminen sytyttää LEDin ja arvon 0 lähettäminen sammuttaa sen.

Yövalon logiikka pseudokoodina:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Toimilaitteen lisääminen CounterFitiin

Virtuaalisen LEDin käyttämiseksi se täytyy lisätä CounterFit-sovellukseen.

#### Tehtävä – toimilaitteen lisääminen CounterFitiin

Lisää LED CounterFit-sovellukseen.

1. Varmista, että tämän tehtävän edellisen osan CounterFit-verkkosovellus on käynnissä. Jos se ei ole, käynnistä se ja lisää valoanturi uudelleen.

1. Luo LED:

    1. Valitse *Luo toimilaite* -ruudussa avattava *Toimilaite* -paneelin *Toimilaitteen tyyppi* -valikko ja valitse *LED*.

    1. Aseta *Nasta* arvoksi *5*

    1. Valitse **Lisää** -painike, niin LED luodaan nastaan 5

    ![LEDin asetukset](../../../../../translated_images/fi/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED luodaan, ja se näkyy toimilaitteiden luettelossa.

    ![Luotu LED](../../../../../translated_images/fi/counterfit-led.c0ab02de6d256ad8.webp)

    Kun LED on luotu, voit vaihtaa sen väriä *Väri* -valitsimella. Valitse **Aseta** -painike vaihtaaksesi värin sen valittuasi.

### Yövalon ohjelmointi

Yövalo voidaan nyt ohjelmoida käyttämällä CounterFitin valoanturia ja LEDiä.

#### Tehtävä – yövalon ohjelmointi

Ohjelmoi yövalo.

1. Avaa VS Codessa yövaloprojekti, jonka loit tämän tehtävän edellisessä osassa. Sulje pääte ja avaa se uudelleen varmistaaksesi tarvittaessa, että se käyttää virtuaaliympäristöä.

1. Avaa `app.py` tiedosto

1. Lisää seuraava koodi `app.py` tiedostoon tarvittavan kirjaston tuomiseksi. Lisää se tiedoston alkuun, muiden `import` rivien alapuolelle.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Lause `from counterfit_shims_grove.grove_led import GroveLed` tuo `GroveLed` CounterFitin Grove-yhteensopivuuskirjastoista. Tämä kirjasto sisältää koodin CounterFit-sovelluksessa luodun LEDin käyttämiseen.

1. Lisää seuraava koodi `light_sensor` määrityksen jälkeen luodaksesi LEDiä hallitsevan luokan ilmentymän:

    ```python
    led = GroveLed(5)
    ```

    Rivi `led = GroveLed(5)` luo ilmentymän `GroveLed` luokasta ja yhdistää sen nastaan **5** – CounterFit Groven nastaan, johon LED on kytketty.

1. Lisää tarkistus `while` silmukan sisään ja ennen `time.sleep` -kohtaa, jotta voit tarkistaa valon tason ja sytyttää tai sammuttaa LEDin:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Tämä koodi tarkistaa `light` arvon. Jos se on alle 300, kutsutaan `on` -metodia luokasta `GroveLed` -luokka, joka lähettää LEDille digitaalisen arvon 1 ja sytyttää sen. Jos valon arvo on vähintään 300, kutsutaan `off` -metodia, joka lähettää LEDille digitaalisen arvon 0 ja sammuttaa sen.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Suorita Python-sovellus VS Coden päätteessä seuraavalla komennolla:

    ```sh
    python3 app.py
    ```

    Valon arvot tulostetaan konsoliin.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Muuta *Arvo-* tai *Satunnainen-* asetuksia vaihdellaksesi valon tasoa 300:n ylä- ja alapuolella. LED syttyy ja sammuu.

![LED syttyy ja sammuu CounterFit-sovelluksessa valon tason muuttuessa](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Tämä koodi löytyy kansiosta [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) -kansio.

😀 Yövalo-ohjelmasi toimi onnistuneesti!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->