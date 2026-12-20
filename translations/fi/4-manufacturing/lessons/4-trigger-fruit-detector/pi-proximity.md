# Tunnista läheisyys – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi läheisyysanturin ja luet siitä etäisyystietoja.

## Laitteisto

Raspberry Pi tarvitsee läheisyysanturin.

Käytät [Groven lentoajan etäisyysanturia](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Anturi käyttää laseretäisyysmittausmoduulia etäisyyden tunnistamiseen. Anturin toimintaetäisyys on 10–2000 mm (1 cm – 2 m), ja se ilmoittaa etäisyydet tällä alueella melko tarkasti. Yli 1000 mm:n etäisyydet ilmoitetaan arvona 8109 mm.

Laseretäisyysmittari sijaitsee anturin takapuolella, vastakkaisella puolella kuin Grove-liitäntä.

Tämä on I<sup>2</sup>C-anturi.

### Liitä lentoajan anturi

Groven lentoajan anturin voi liittää Raspberry Pi -laitteeseen.

#### Tehtävä – liitä lentoajan anturi

Liitä lentoajan anturi.

![Groven lentoajan etäisyysanturi](../../../../../translated_images/fi/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Liitä Grove-kaapelin toinen pää lentoajan anturin liitäntään. Kaapeli sopii siihen vain yhdellä tavalla.

1. Kun Raspberry Pi:n virta on katkaistu, liitä Grove-kaapelin toinen pää johonkin I<sup>2</sup>C-liitännöistä, joissa on merkintä **I<sup>2</sup>C** Pi-laitteeseen kiinnitetyssä Grove Base -hatussa. Liitännät ovat alimmalla rivillä, GPI-nastoista vastakkaisessa päässä ja kamerakaapelin liitännän vieressä.

![Groven lentoajan etäisyysanturi liitettynä I²C-liitäntään](../../../../../translated_images/fi/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Ohjelmoi lentoajan anturi

Raspberry Pi voidaan nyt ohjelmoida käyttämään siihen liitettyä lentoajan anturia.

### Tehtävä – ohjelmoi lentoajan anturi

Ohjelmoi laite.

1. Käynnistä Pi ja odota, että se käynnistyy.

1. Avaa `fruit-quality-detector` koodi VS Codessa joko suoraan Pi-laitteella tai muodostamalla yhteys Remote SSH -laajennuksen avulla.

1. Asenna rpi-vl53l0x Pip -paketti. Tämä Python-paketti toimii VL53L0X-lentoajan etäisyysanturin kanssa. Asenna se tällä pip-komennolla

    ```sh
    pip install rpi-vl53l0x
    ```

1. Luo tähän projektiin uusi tiedosto nimeltä `distance-sensor.py`.

    > 💁 Helppo tapa simuloida useita IoT-laitteita on tehdä kullekin oma Python-tiedosto ja suorittaa ne sitten samanaikaisesti.

1. Lisää tähän tiedostoon seuraava koodi:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Tämä tuo käyttöön Groven I<sup>2</sup>C-väyläkirjaston sekä Grove-lentoajan etäisyysanturin varsinaiselle anturilaitteistolle tarkoitetun anturikirjaston.

1. Lisää tämän alle seuraava koodi anturin käyttämistä varten:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Tämä koodi määrittää etäisyysanturin Groven I<sup>2</sup>C-väylän avulla ja käynnistää sitten anturin.

1. Lisää lopuksi päättymätön silmukka, joka lukee etäisyyksiä:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Tämä koodi odottaa, että anturilta on luettavissa arvo, ja tulostaa sen sitten konsoliin.

1. Suorita tämä koodi.

    > 💁 Älä unohda, että tämän tiedoston nimi on `distance-sensor.py`! Suorita tämä Pythonilla, älä `app.py`.

1. Konsolissa näkyy etäisyysmittauksia. Aseta esineitä anturin lähelle, niin näet etäisyysmittauksen:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Etäisyysmittari sijaitsee anturin takapuolella, joten varmista, että käytät mittaamiseen oikeaa puolta.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/fi/time-of-flight-banana.079921ad8b1496e4.webp)

> Tämä koodi löytyy hakemistosta [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Läheisyysanturiohjelmasi toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->