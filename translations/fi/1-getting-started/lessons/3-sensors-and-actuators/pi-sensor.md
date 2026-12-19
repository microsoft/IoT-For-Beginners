# Yövalon rakentaminen – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi valoanturin.

## Laitteisto

Tässä oppitunnissa käytettävä anturi on **valoanturi** joka käyttää [fotodiodia](https://wikipedia.org/wiki/Photodiode) valon muuntamiseen sähköiseksi signaaliksi. Tämä on analoginen anturi, joka lähettää kokonaislukuarvon 0–1 000 ilmaistakseen valon suhteellisen määrän. Arvo ei vastaa mitään vakiomittayksikköä, kuten [luksia](https://wikipedia.org/wiki/Lux).

Valoanturi on ulkoinen Grove-anturi, ja se on kytkettävä Raspberry Pi -laitteen Grove Base HAT -korttiin.

### Valoanturin kytkeminen

Valotason havaitsemiseen käytettävä Grove-valoanturi on kytkettävä Raspberry Pi -laitteeseen.

#### Tehtävä – valoanturin kytkeminen

Kytke valoanturi

![Grove-valoanturi](../../../../../translated_images/fi/grove-light-sensor.b8127b7c434e632d.webp)

1. Työnnä Grove-kaapelin toinen pää valoanturimoduulin liitäntään. Kaapelin voi asettaa vain yhdellä tavalla.

1. Kun Raspberry Pi on sammutettu, kytke Grove-kaapelin toinen pää analogiseen liitäntään, jossa on merkintä **A0** Pi-laitteeseen kiinnitetyssä Grove Base HAT -kortissa. Tämä liitäntä on oikealta katsottuna toinen GPIO-pinnien vieressä olevassa liitäntärivissä.

![Grove-valoanturi kytkettynä A0-liitäntään](../../../../../translated_images/fi/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Valoanturin ohjelmointi

Laite voidaan nyt ohjelmoida Grove-valoanturia käyttäen.

### Tehtävä – valoanturin ohjelmointi

Ohjelmoi laite.

1. Käynnistä Pi ja odota, että se käynnistyy

1. Avaa tämän tehtävän edellisessä osassa luomasi yövaloprojekti VS Codessa. Voit käyttää VS Codea suoraan Pi-laitteessa tai muodostaa siihen yhteyden Remote SSH -laajennuksella.

1. Avaa `app.py` tiedosto ja poista siitä kaikki koodi

1. Lisää seuraava koodi `app.py` tiedostoon, jotta voit tuoda tarvittavat kirjastot:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Lauseke `import time` tuo `time` -moduulin, jota käytetään myöhemmin tässä tehtävässä.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Lisää seuraava koodi yllä olevan koodin jälkeen luodaksesi valoanturia hallitsevan luokan ilmentymän:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Rivillä `light_sensor = GroveLightSensor(0)` luodaan luokan `GroveLightSensor` ilmentymä, joka yhdistetään pinniin **A0** – analogiseen Grove-pinniin, johon valoanturi on kytketty.

1. Lisää yllä olevan koodin jälkeen päättymätön silmukka, joka lukee valoanturin arvon ja tulostaa sen konsoliin:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Tämä lukee nykyisen valotason asteikolla 0–1 023 käyttäen luokan `light` -ominaisuutta `GroveLightSensor` -luokasta. Tämä ominaisuus lukee analogisen arvon pinnistä. Arvo tulostetaan sitten konsoliin.

1. Lisää yhden sekunnin mittainen lyhyt tauko kohdan `loop` loppuun, sillä valotasoja ei tarvitse tarkistaa jatkuvasti. Tauko vähentää laitteen virrankulutusta.

    ```python
    time.sleep(1)
    ```

1. Suorita Python-sovellus VS Coden terminaalissa seuraavalla komennolla:

    ```sh
    python3 app.py
    ```

    Valoarvot tulostuvat konsoliin. Peitä valoanturi ja ota peite pois, niin arvot muuttuvat:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Löydät tämän koodin kansiosta [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Onnistuit lisäämään anturin yövalo-ohjelmaasi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->