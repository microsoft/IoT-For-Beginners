# Mittaa lämpötilaa – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi lämpötila-anturin.

## Virtuaalinen laitteisto

Virtuaalinen IoT-laite käyttää simuloitua Grove Digital Humidity and Temperature -anturia. Näin tämä harjoitus vastaa Raspberry Pi -laitteen käyttöä fyysisen Grove DHT11 -anturin kanssa.

Anturissa yhdistyvät **lämpötila-anturi** ja **kosteusanturi**, mutta tässä harjoituksessa olet kiinnostunut vain lämpötila-anturista. Fyysisessä IoT-laitteessa lämpötila-anturi olisi [termistori](https://wikipedia.org/wiki/Thermistor) joka mittaa lämpötilaa havaitsemalla vastuksen muutoksen lämpötilan muuttuessa. Lämpötila-anturit ovat yleensä digitaalisia antureita, jotka muuntavat mitatun vastuksen sisäisesti lämpötilaksi celsiusasteina (tai kelvineinä tai fahrenheitasteina).

### Lisää anturit CounterFitiin

Virtuaalisen kosteus- ja lämpötila-anturin käyttämistä varten sinun on lisättävä nämä kaksi anturia CounterFit-sovellukseen

#### Tehtävä – anturien lisääminen CounterFitiin

Lisää kosteus- ja lämpötila-anturit CounterFit-sovellukseen.

1. Luo tietokoneellesi uusi Python-sovellus kansioon nimeltä `temperature-sensor` jossa on yksi tiedosto nimeltä `app.py` ja Python-virtuaaliympäristö, ja lisää CounterFitin pip-paketit.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet CounterFit Python -projektin luomiseen ja määrittämiseen oppitunnilla 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Asenna lisäksi Pip-paketti, jolla asennetaan DHT11-anturille tarkoitettu CounterFit-shim. Varmista, että asennat sen päätteessä, jossa virtuaaliympäristö on aktivoitu.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Varmista, että CounterFit-verkkosovellus on käynnissä

1. Luo kosteusanturi:

    1. Kohdassa *Luo anturi* ruudussa *Anturit* ruudussa avaa *Anturin tyyppi* -ruutu ja valitse *Kosteus*.

    1. Jätä *Yksiköt* arvoon *Prosentti*

    1. Varmista, että *Pinni* arvoksi on asetettu *5*

    1. Valitse **Lisää** -painike kosteusanturin luomiseksi nastaan 5

    ![Kosteusanturin asetukset](../../../../../translated_images/fi/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Kosteusanturi luodaan, ja se näkyy anturiluettelossa.

    ![Luotu kosteusanturi](../../../../../translated_images/fi/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Luo lämpötila-anturi:

    1. Kohdassa *Luo anturi* ruudussa *Anturit* ruudussa avaa *Anturin tyyppi* -ruutu ja valitse *Lämpötila*.

    1. Jätä *Yksiköt* arvoon *Celsius*

    1. Varmista, että *Pinni* arvoksi on asetettu *6*

    1. Valitse **Lisää** -painike lämpötila-anturin luomiseksi nastaan 6

    ![Lämpötila-anturin asetukset](../../../../../translated_images/fi/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Lämpötila-anturi luodaan, ja se näkyy anturiluettelossa.

    ![Luotu lämpötila-anturi](../../../../../translated_images/fi/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Ohjelmoi lämpötila-antur sovellus

Lämpötila-anturisovellus voidaan nyt ohjelmoida CounterFit-antureilla.

### Tehtävä – lämpötila-anturisovelluksen ohjelmointi

Ohjelmoi lämpötila-anturisovellus.

1. Varmista, että `temperature-sensor` sovellus on avoinna VS Codessa

1. Avaa `app.py` tiedosto

1. Lisää seuraava koodi tiedoston alkuun `app.py` sovelluksen yhdistämiseksi CounterFitiin:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisää seuraava koodi `app.py` -tiedostoon tarvittavien kirjastojen tuomiseksi:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Tämä `from seeed_dht import DHT` lauseke tuo `DHT` anturiluokan, jolla käsitellään virtuaalista Grove-lämpötila-anturia käyttäen shim-moduulia `counterfit_shims_seeed_python_dht` -moduulista.

1. Lisää seuraava koodi yllä olevan koodin jälkeen luodaksesi ilmentymän luokasta, joka hallitsee virtuaalista kosteus- ja lämpötila-anturia:

    ```python
    sensor = DHT("11", 5)
    ```

    Tämä määrittää ilmentymän `DHT` -luokasta, joka hallitsee virtuaalista **d**igitaalista **k**osteus- ja **l**ämpötila-anturia. Ensimmäinen parametri kertoo koodille, että käytössä oleva anturi on virtuaalinen *DHT11* -anturi. Toinen parametri kertoo koodille, että anturi on kytketty porttiin `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Lisää yllä olevan koodin jälkeen ikuinen silmukka, joka lukee lämpötila-anturin arvoa ja tulostaa sen konsoliin:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Kutsu `sensor.read()` palauttaa kosteus- ja lämpötila-arvon sisältävän monikon. Tarvitset vain lämpötila-arvon, joten kosteus ohitetaan. Tämän jälkeen lämpötila-arvo tulostetaan konsoliin.

1. Lisää pieni kymmenen sekunnin viive tiedoston `loop` loppuun, sillä lämpötilaa ei tarvitse tarkistaa jatkuvasti. Viive vähentää laitteen virrankulutusta.

    ```python
    time.sleep(10)
    ```

1. Suorita Python-sovellus VS Coden terminaalissa, kun virtuaaliympäristö on aktivoitu, seuraavasti:

    ```sh
    python app.py
    ```

1. Muuta CounterFit-sovelluksessa lämpötila-anturin arvoa, jonka sovellus lukee. Voit tehdä tämän kahdella tavalla:

    * Syötä numero lämpötila-anturin *Arvo* -ruutuun ja valitse sitten **Aseta** -painike. Syöttämäsi numero on anturin palauttama arvo.

    * Valitse *Satunnainen* -valintaruutu ja anna *Minimi* ja *Maksimi* -arvo, valitse sitten **Aseta** -painike. Aina kun anturi lukee arvon, se lukee satunnaisluvun väliltä *Minimi* ja *Maksimi*.

    Asettamiesi arvojen pitäisi näkyä konsolissa. Muuta *Arvo* tai *Satunnainen* -asetuksia nähdäksesi arvon muuttuvan.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Tämä koodi löytyy [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) -kansiosta.

😀 Lämpötila-anturiohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->