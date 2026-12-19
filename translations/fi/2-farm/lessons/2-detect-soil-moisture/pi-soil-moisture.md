# Mittaa maankosteutta – Raspberry Pi

Tässä oppitunnin osassa liität Raspberry Pi -laitteeseesi kapasitiivisen maankosteusanturin ja luet sen mittausarvoja.

## Laitteisto

Raspberry Pi tarvitsee kapasitiivisen maankosteusanturin.

Käyttämäsi anturi on [kapasitiivinen maankosteusanturi](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), joka mittaa maankosteutta havaitsemalla maaperän kapasitanssin. Kapasitanssi muuttuu maaperän kosteuden muuttuessa. Kun maaperän kosteus lisääntyy, jännite pienenee.

Tämä on analoginen anturi, joten se käyttää analogista nastaa. Pi:n Grove Base Hatissa oleva 10-bittinen ADC muuntaa jännitteen digitaaliseksi signaaliksi väliltä 1–1 023. Signaali lähetetään sitten I<sup>2</sup>C:n kautta Pi:n GPIO-nastojen avulla.

### Yhdistä maankosteusanturi

Grove-maankosteusanturin voi yhdistää Raspberry Pi -laitteeseen.

#### Tehtävä – yhdistä maankosteusanturi

Yhdistä maankosteusanturi.

![Grove-maankosteusanturi](../../../../../translated_images/fi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Työnnä Grove-kaapelin toinen pää maankosteusanturin liitäntään. Kaapelin voi työntää paikalleen vain yhdellä tavalla.

1. Kun Raspberry Pi on sammutettuna, yhdistä Grove-kaapelin toinen pää Pi:hin kiinnitetyn Grove Base Hatin analogiseen liitäntään, jonka merkintä on **A0** . Tämä liitäntä on GPIO-nastojen vieressä olevan liitäntärivin toiseksi oikeanpuoleisin.

![Grove-maankosteusanturi yhdistettynä A0-liitäntään](../../../../../translated_images/fi/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Työnnä maankosteusanturi maaperään. Anturissa on ylärajan osoittava valkoinen viiva. Työnnä anturi maaperään tätä viivaa myöten, mutta älä sen yli.

![Grove-maankosteusanturi maaperässä](../../../../../translated_images/fi/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Ohjelmoi maankosteusanturi

Nyt Raspberry Pi voidaan ohjelmoida käyttämään siihen yhdistettyä maankosteusanturia.

### Tehtävä – ohjelmoi maankosteusanturi

Ohjelmoi laite.

1. Käynnistä Pi ja odota, että se käynnistyy

1. Käynnistä VS Code suoraan Pi:ssä tai yhdistä laitteeseen Remote SSH -laajennuksen avulla.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet VS Coden määrittämiseen ja käynnistämiseen nightlight-oppitunnilla 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Luo päätteessä uusi kansio hakemistoon `pi` käyttäjän kotihakemistoon nimeltä `soil-moisture-sensor`. Luo tähän kansioon tiedosto nimeltä `app.py`.

1. Avaa tämä kansio VS Codessa

1. Lisää seuraava koodi tiedostoon `app.py` tarvittavien kirjastojen tuomiseksi:

    ```python
    import time
    from grove.adc import ADC
    ```

    Pythonin `import time` -lause tuo `time` -moduulin, jota käytetään myöhemmin tässä tehtävässä.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Lisää tämän alle seuraava koodi luodaksesi ilmentymän luokasta `ADC` :

    ```python
    adc = ADC()
    ```

1. Lisää ääretön silmukka, joka lukee tämän ADC:n A0-nastasta ja tulostaa tuloksen konsoliin. Silmukka voi sitten odottaa 10 sekuntia ennen seuraavaa lukemista.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Suorita Python-sovellus. Maankosteuden mittausarvot tulostuvat konsoliin. Lisää maaperään vettä tai irrota anturi maaperästä ja tarkkaile, miten arvo muuttuu.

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

> 💁 Löydät tämän koodin kansiosta [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) -kansio.

😀 Maankosteusanturiohjelmasi toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->