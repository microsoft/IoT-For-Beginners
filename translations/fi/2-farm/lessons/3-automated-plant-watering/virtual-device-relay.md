# Releen ohjaaminen – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi maankosteusanturin lisäksi releen ja ohjaat sitä maankosteustason perusteella.

## Virtuaalinen laitteisto

Virtuaalisessa IoT-laitteessa käytetään simuloitua Grove-relettä. Näin tämä harjoitus toimii samalla tavalla kuin Raspberry Pi, johon on liitetty fyysinen Grove-rele.

Fyysisessä IoT-laitteessa rele olisi normaalisti avoin rele (eli lähtöpiiri on avoin tai irtikytketty, kun releelle ei lähetetä signaalia). Tällainen rele kestää lähtöpiirejä, joiden jännite on enintään 250 V ja virta enintään 10 A.

### Releen lisääminen CounterFitiin

Virtuaalisen releen käyttämiseksi se on lisättävä CounterFit-sovellukseen

#### Tehtävä

Lisää rele CounterFit-sovellukseen.

1. Avaa `soil-moisture-sensor` edellisen oppitunnin projekti VS Codessa, jos se ei ole jo avoinna. Lisäät tähän projektiin uusia osia.

1. Varmista, että CounterFit-verkkosovellus on käynnissä

1. Luo rele:

    1. Valitse *Luo toimilaite* -ruudussa *Toimilaitteet* -paneelissa alasvetovalikosta *Toimilaitteen tyyppi* -ruutu ja valitse *Rele*.

    1. Aseta *nasta* arvoksi *5*

    1. Valitse **Lisää** -painike, niin luot releen nastaan 5

    ![Releen asetukset](../../../../../translated_images/fi/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Rele luodaan ja se näkyy toimilaiteluettelossa.

    ![Luotu rele](../../../../../translated_images/fi/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Releen ohjelmointi

Maankosteusanturille tarkoitettu sovellus voidaan nyt ohjelmoida käyttämään virtuaalista relettä.

### Tehtävä

Ohjelmoi virtuaalilaite.

1. Avaa `soil-moisture-sensor` edellisen oppitunnin projekti VS Codessa, jos se ei ole jo avoinna. Lisäät tähän projektiin uusia osia.

1. Lisää seuraava koodi `app.py` tiedostoon nykyisten tuontien alle:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Tämä lauseke tuo käyttöön `GroveRelay` Grove Python -shim-kirjastoista, jotta virtuaalista Grove-relettä voidaan ohjata.

1. Lisää seuraava koodi `ADC` -luokan määrittelyn alle luodaksesi `GroveRelay` ilmentymän:

    ```python
    relay = GroveRelay(5)
    ```

    Tämä luo releen nastan **5**, avulla. Kyseessä on nasta, johon liitit releen.

1. Testaa releen toiminta lisäämällä seuraava koodi `while True:` silmukkaan:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koodi kytkee releen päälle, odottaa 0,5 sekuntia ja kytkee sitten releen pois päältä.

1. Suorita Python-sovellus. Rele kytkeytyy päälle ja pois päältä 10 sekunnin välein, ja päälle- ja poiskytkennän välillä on puolen sekunnin viive. CounterFit-sovelluksessa näet virtuaalisen releen sulkeutuvan ja avautuvan releen kytkeytyessä päälle ja pois päältä.

    ![Virtuaalinen rele kytkeytyy päälle ja pois päältä](../../../../../images/virtual-relay-turn-on-off.gif)

## Releen ohjaaminen maankosteuden perusteella

Nyt kun rele toimii, sitä voidaan ohjata maankosteuslukemien perusteella.

### Tehtävä

Ohjaa relettä.

1. Poista kolme riviä koodia, jotka lisäsit releen testaamista varten. Korvaa ne seuraavalla koodilla:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Tämä koodi tarkistaa maankosteusanturin mittaaman kosteustason. Jos arvo on yli 450, rele kytketään päälle. Jos arvo laskee alle 450:n, rele kytketään pois päältä.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Suorita Python-sovellus. Rele kytkeytyy päälle tai pois päältä maankosteustason mukaan. Muuta *Arvo* - tai *Satunnainen* -asetuksia maankosteusanturissa, niin näet arvon muuttuvan.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Löydät tämän koodin [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) -kansiosta.

😀 Virtuaalinen maankosteusanturi relettä ohjaavine ohjelmineen toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->