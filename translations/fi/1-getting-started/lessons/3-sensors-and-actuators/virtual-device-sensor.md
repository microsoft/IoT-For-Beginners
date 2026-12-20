# Rakenna yövalo – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi valoanturin.

## Virtuaalinen laitteisto

Yövalo tarvitsee yhden anturin, joka luodaan CounterFit-sovelluksessa.

Anturi on **valoanturi**. Fyysisessä IoT-laitteessa se olisi [fotodiodi](https://wikipedia.org/wiki/Photodiode) joka muuntaa valon sähköiseksi signaaliksi. Valoanturit ovat analogisia antureita, jotka lähettävät kokonaislukuarvon, joka ilmaisee valon suhteellisen määrän. Arvoa ei muunneta mihinkään vakiomittayksikköön, kuten [luksit](https://wikipedia.org/wiki/Lux).

### Anturien lisääminen CounterFitiin

Virtuaalisen valoanturin käyttämiseksi se on lisättävä CounterFit-sovellukseen

#### Tehtävä – anturien lisääminen CounterFitiin

Lisää valoanturi CounterFit-sovellukseen.

1. Varmista, että CounterFit-verkkosovellus on käynnissä tehtävän edellisestä osasta. Jos se ei ole, käynnistä se.

1. Luo valoanturi:

    1. Kirjoita *Create sensor* -ruudussa *Sensors* -ruudun avattavaan *Sensor type* -valikkoon ja valitse *Light*.

    1. Jätä *Units* asetukseksi *NoUnits*

    1. Varmista, että *Pin* -asetuksena on *0*

    1. Valitse **Add** -painike, niin valoanturi luodaan nastaan 0

    ![Valoanturin asetukset](../../../../../translated_images/fi/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Valoanturi luodaan, ja se näkyy anturiluettelossa.

    ![Luotu valoanturi](../../../../../translated_images/fi/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Valoanturin ohjelmointi

Laite voidaan nyt ohjelmoida käyttämään sisäänrakennettua valoanturia.

### Tehtävä – valoanturin ohjelmointi

Ohjelmoi laite.

1. Avaa VS Codessa yövaloprojekti, jonka loit tehtävän edellisessä osassa. Sulje pääte ja luo se uudelleen, jotta voit tarvittaessa varmistaa, että se käyttää virtuaaliympäristöä.

1. Avaa `app.py` tiedosto

1. Lisää seuraava koodi `app.py` tiedoston alkuun muiden `import` lauseiden kanssa tarvittavien kirjastojen tuomiseksi:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Tämä `import time` -lause tuo Pythonin `time` moduulin, jota käytetään myöhemmin tässä tehtävässä.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Lisää seuraava koodi tiedoston loppuun luodaksesi luokkien esiintymät, jotka hallitsevat valoanturia:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Rivi `light_sensor = GroveLightSensor(0)` luo esiintymän `GroveLightSensor` -luokasta, joka yhdistää nastaan **0** – CounterFit Groven nastaan, johon valoanturi on liitetty.

1. Lisää yllä olevan koodin jälkeen ikuinen silmukka, joka lukee valoanturin arvoa ja tulostaa sen konsoliin:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Tämä lukee nykyisen valotason luokan `light` ominaisuuden avulla. Se kuuluu `GroveLightSensor` -luokkaan. Ominaisuus lukee analogisen arvon nastasta. Arvo tulostetaan sitten konsoliin.

1. Lisää yhden sekunnin lyhyt tauko `while` -silmukan loppuun, sillä valotasoja ei tarvitse tarkistaa jatkuvasti. Tauko vähentää laitteen virrankulutusta.

    ```python
    time.sleep(1)
    ```

1. Suorita Python-sovellus VS Coden päätteessä seuraavalla komennolla:

    ```sh
    python3 app.py
    ```

    Valoarvot tulostuvat konsoliin. Aluksi arvo on 0.

1. Muuta CounterFit-sovelluksessa sovelluksen luettavaksi tulevaa valoanturin arvoa. Voit tehdä sen kahdella tavalla:

    * Kirjoita numero valoanturin *Value* -ruutuun ja valitse sitten **Set** -painike. Anturi palauttaa kirjoittamasi numeron.

    * Valitse *Random* -valintaruutu ja kirjoita *Min* - ja *Max* -arvo. Valitse sitten **Set** -painike. Aina kun anturi lukee arvon, se lukee satunnaisen luvun väliltä *Min* ja *Max*.

    Asettamasi arvot tulostuvat konsoliin. Muuta *Value* - tai *Random* -asetuksia, jotta arvo muuttuu.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Löydät tämän koodin kansiosta [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Yövalo-ohjelmasi toimi onnistuneesti!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->