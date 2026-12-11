# Mittaa maaperän kosteus – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi kapasitiivisen maaperän kosteusanturin ja luet siitä arvoja.

## Laitteisto

Raspberry Pi tarvitsee kapasitiivisen maaperän kosteusanturin.

Käyttämäsi anturi on [kapasitiivinen maaperän kosteusanturi](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), joka mittaa maaperän kosteutta tunnistamalla maaperän kapasitanssin. Kapasitanssi muuttuu maaperän kosteuden muuttuessa. Kun maaperän kosteus kasvaa, jännite laskee.

Tämä on analoginen anturi, joten se käyttää analogista nastaa ja Pi:n Grove Base Hat -kortin 10-bittistä ADC:tä jännitteen muuntamiseen digitaaliseksi signaaliksi väliltä 1–1 023. Signaali lähetetään sitten Pi:n GPIO-nastojen kautta I<sup>2</sup>C-väylän kautta.

### Yhdistä maaperän kosteusanturi

Grove-maaperän kosteusanturin voi yhdistää Raspberry Pi -laitteeseen.

#### Tehtävä – yhdistä maaperän kosteusanturi

Yhdistä maaperän kosteusanturi.

![Grove-maaperän kosteusanturi](../../../../../translated_images/fi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Liitä Grove-kaapelin toinen pää maaperän kosteusanturin liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Raspberry Pi:n virta on katkaistu, liitä Grove-kaapelin toinen pää analogiseen liitäntään, jossa on merkintä **A0** Pi-laitteeseen kiinnitetyssä Grove Base Hat -kortissa. Tämä liitäntä on oikealta katsottuna toinen GPIO-nastojen vieressä olevassa liitäntärivissä.

![Grove-maaperän kosteusanturi yhdistettynä A0-liitäntään](../../../../../translated_images/fi/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Työnnä maaperän kosteusanturi maahan. Siinä on ylärajaa osoittava viiva – valkoinen viiva anturin poikki. Työnnä anturi maahan enintään tähän viivaan asti.

![Grove-maaperän kosteusanturi maassa](../../../../../translated_images/fi/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Ohjelmoi maaperän kosteusanturi

Raspberry Pi voidaan nyt ohjelmoida käyttämään siihen yhdistettyä maaperän kosteusanturia.

### Tehtävä – ohjelmoi maaperän kosteusanturi

Ohjelmoi laite.

1. Käynnistä Pi ja odota, että se käynnistyy

1. Käynnistä VS Code joko suoraan Pi:ssä tai muodosta yhteys Remote SSH -laajennuksella.

    > ⚠️ Voit tarvittaessa tutustua [ohjeisiin VS Coden asentamisesta ja käynnistämisestä nightlight-oppitunnilla 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Luo terminaalissa uusi kansio `pi` käyttäjän kotihakemistoon nimeltä `soil-moisture-sensor`. Luo tähän kansioon tiedosto nimeltä `app.py`.

1. Avaa tämä kansio VS Codessa

1. Lisää seuraava koodi `app.py` tiedostoon tarvittavien kirjastojen tuomiseksi:

    ```python
    import time
    from grove.adc import ADC
    ```

    Lause `import time` tuo `time` moduulin, jota käytetään myöhemmin tässä tehtävässä.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Lisää tämän alle seuraava koodi ja luo ilmentymä luokasta `ADC` :

    ```python
    adc = ADC()
    ```

1. Lisää ääretön silmukka, joka lukee tämän ADC:n A0-nastasta ja kirjoittaa tuloksen konsoliin. Silmukka voi sitten odottaa 10 sekuntia lukukertojen välillä.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Suorita Python-sovellus. Maaperän kosteusmittaukset tulostuvat konsoliin. Lisää maahan vettä tai irrota anturi maasta ja tarkkaile, miten arvo muuttuu.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Yllä olevasta esimerkkitulosteesta näet, että jännite laskee, kun vettä lisätään.

> 💁 Löydät tämän koodin kansiosta [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Maaperän kosteusanturiohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->