# Mittaa maaperän kosteutta – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi kapasitiivisen maankosteusanturin ja luet siitä arvoja.

## Virtuaalinen laitteisto

Virtuaalinen IoT-laite käyttää simuloitua Grove-kapasitiivista maankosteusanturia. Näin tämä harjoitus vastaa Raspberry Pi -laitteella ja fyysisellä Grove-kapasitiivisella maankosteusanturilla tehtävää harjoitusta.

Fyysisessä IoT-laitteessa maankosteusanturi olisi kapasitiivinen anturi, joka mittaa maaperän kosteutta tunnistamalla maaperän kapasitanssin. Maaperän kapasitanssi muuttuu kosteuden muuttuessa. Maaperän kosteuden kasvaessa jännite laskee.

Tämä on analoginen anturi, joten se käyttää simuloitua 10-bittistä ADC-muunninta arvon 1–1 023 ilmoittamiseen.

### Maankosteusanturin lisääminen CounterFitiin

Virtuaalisen maankosteusanturin käyttämistä varten sinun on lisättävä se CounterFit-sovellukseen.

#### Tehtävä – maankosteusanturin lisääminen CounterFitiin

Lisää maankosteusanturi CounterFit-sovellukseen.

1. Luo tietokoneellesi uusi Python-sovellus kansioon nimeltä `soil-moisture-sensor` jossa on yksi tiedosto nimeltä `app.py` sekä Python-virtuaaliympäristö, ja lisää CounterFitin pip-paketit.

    > ⚠️ Voit tarvittaessa tutustua [oppitunnin 1 ohjeisiin CounterFit Python -projektin luomisesta ja määrittämisestä](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Varmista, että CounterFit-verkkosovellus on käynnissä.

1. Luo maankosteusanturi:

    1. Valitse *Luo anturi* -ruudussa *Anturit* -paneelissa avattava *Anturin tyyppi* -ruutu ja valitse *Maankosteus*.

    1. Jätä *Yksiköt* arvoon *NoUnits*

    1. Varmista, että *nasta* on asetettu arvoon *0*

    1. Valitse **Lisää** -painiketta luodaksesi *maankosteus* -anturin nastaan 0

    ![Maankosteusanturin asetukset](../../../../../translated_images/fi/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Maankosteusanturi luodaan, ja se näkyy anturiluettelossa.

    ![Luotu maankosteusanturi](../../../../../translated_images/fi/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Maankosteusanturisovelluksen ohjelmointi

Maankosteusanturisovellus voidaan nyt ohjelmoida CounterFit-antureita käyttäen.

### Tehtävä – maankosteusanturisovelluksen ohjelmointi

Ohjelmoi maankosteusanturisovellus.

1. Varmista, että `soil-moisture-sensor` sovellus on avoinna VS Codessa

1. Avaa `app.py` tiedosto

1. Lisää seuraava koodi tiedoston `app.py` alkuun yhdistääksesi sovelluksen CounterFitiin:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisää seuraava koodi `app.py` tiedostoon tarvittavien kirjastojen tuomiseksi:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Lauseke `import time` tuo moduulin `time` jota käytetään myöhemmin tässä tehtävässä.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Lisää tämän alle seuraava koodi luodaksesi luokan `ADC` ilmentymän:

    ```python
    adc = ADC()
    ```

1. Lisää päättymätön silmukka, joka lukee arvoja tästä ADC-muuntimesta nastassa 0 ja kirjoittaa tuloksen konsoliin. Silmukka voi sitten odottaa 10 sekuntia lukukertojen välillä.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Muuta CounterFit-sovelluksessa maankosteusanturin arvoa, jonka sovellus lukee. Voit tehdä tämän kahdella tavalla:

    * Anna luku maankosteusanturin *Arvo* -ruutuun ja valitse sitten **Aseta** -painike. Anturin palauttama arvo on antamasi luku.

    * Valitse *Satunnainen* -valintaruutu ja anna *Minimi-* ja *maksimi* arvot. Valitse sitten **Aseta** -painike. Aina kun anturi lukee arvon, se lukee satunnaisen luvun väliltä *Minimi* ja *Maksimi*.

1. Suorita Python-sovellus. Näet maankosteusmittaukset konsolissa. Muuta *Arvo-* tai *Satunnainen* asetuksia nähdäksesi arvon muuttuvan.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Löydät tämän koodin [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) -kansiosta.

😀 Maankosteusanturiohjelmasi toimii onnistuneesti!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->