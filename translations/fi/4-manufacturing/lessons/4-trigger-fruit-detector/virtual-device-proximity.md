# Läheisyyden tunnistaminen – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi läheisyysanturin ja luet sen mittaaman etäisyyden.

## Laitteisto

Virtuaalinen IoT-laite käyttää simuloitua etäisyysanturia.

Fyysisessä IoT-laitteessa käyttäisit etäisyyden tunnistamiseen laseretäisyysmittausmoduulilla varustettua anturia.

### Etäisyysanturin lisääminen CounterFitiin

Virtuaalisen etäisyysanturin käyttämistä varten sinun on lisättävä sellainen CounterFit-sovellukseen

#### Tehtävä – etäisyysanturin lisääminen CounterFitiin

Lisää etäisyysanturi CounterFit-sovellukseen.

1. Avaa `fruit-quality-detector` -koodi VS Codessa ja varmista, että virtuaaliympäristö on aktivoitu.

1. Asenna ylimääräinen Pip-paketti CounterFit-sovittimen asentamiseksi. Sovitin voi käyttää etäisyysantureita simuloimalla [rpi-vl53l0x Pip -paketti](https://pypi.org/project/rpi-vl53l0x/), Python-paketti, joka käyttää [VL53L0X-lentoaikaetäisyysanturia](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Varmista, että asennat tämän pääteikkunasta, jossa virtuaaliympäristö on aktivoitu.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Varmista, että CounterFit-verkkosovellus on käynnissä

1. Luo etäisyysanturi:

    1. Avaa *Luo anturi* -ruutu *Anturit* -paneelissa, avaa *Anturin tyyppi* -ruudun pudotusvalikko ja valitse *Etäisyys*.

    1. Jätä *Yksiköt* arvoon `Millimeter`

    1. Tämä anturi on I<sup>2</sup>C-anturi, joten aseta osoitteeksi `0x29`. Jos käyttäisit fyysistä VL53L0X-anturia, sen osoite olisi kiinteästi asetettu tähän arvoon.

    1. Valitse **Lisää** -painike luodaksesi etäisyysanturin

    ![Etäisyysanturin asetukset](../../../../../translated_images/fi/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Etäisyysanturi luodaan, ja se ilmestyy anturiluetteloon.

    ![Luotu etäisyysanturi](../../../../../translated_images/fi/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Etäisyysanturin ohjelmointi

Virtuaalinen IoT-laite voidaan nyt ohjelmoida käyttämään simuloitua etäisyysanturia.

### Tehtävä – lentoaika-anturin ohjelmointi

1. Luo uusi tiedosto `fruit-quality-detector` projektiin nimeltä `distance-sensor.py`.

    > 💁 Helppo tapa simuloida useita IoT-laitteita on tehdä kullekin oma Python-tiedosto ja suorittaa ne sitten samanaikaisesti.

1. Muodosta yhteys CounterFitiin seuraavalla koodilla:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisää seuraava koodi tämän alle:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Tämä tuo VL53L0X-lentoaikaetäisyysanturin anturikirjaston sovittimen käyttöön.

1. Lisää tämän alle seuraava koodi anturin käyttämiseksi:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Tämä koodi määrittää etäisyysanturin ja käynnistää sen.

1. Lisää lopuksi loputon silmukka etäisyyksien lukemista varten:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Tämä koodi odottaa, että anturilta on luettavissa arvo, ja tulostaa sen sitten konsoliin.

1. Suorita tämä koodi.

    > 💁 Älä unohda, että tämän tiedoston nimi on `distance-sensor.py`! Suorita se Pythonilla, älä `app.py`.

1. Konsoliin ilmestyy etäisyysmittauksia. Muuta CounterFitin arvoa nähdäksesi, miten mittaustulos muuttuu, tai käytä satunnaisia arvoja.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> Löydät tämän koodin kansiosta [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) kansion sisältä.

😀 Läheisyysanturiohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->