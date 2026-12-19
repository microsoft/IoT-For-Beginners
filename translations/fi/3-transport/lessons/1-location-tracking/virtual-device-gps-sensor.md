# GPS-tietojen lukeminen – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi GPS-anturin ja luet siitä arvoja.

## Virtuaalinen laitteisto

Virtuaalinen IoT-laite käyttää simuloitua GPS-anturia, johon pääsee UART-yhteyden kautta sarjaportin välityksellä.

Fyysisessä GPS-anturissa on antenni, joka vastaanottaa GPS-satelliittien radioaaltoja ja muuntaa GPS-signaalit GPS-tiedoiksi. Virtuaalinen versio simuloi tätä siten, että voit asettaa leveys- ja pituusasteen, lähettää raakoja NMEA-lauseita tai ladata GPX-tiedoston, joka sisältää useita peräkkäin palautettavia sijainteja.

> 🎓 NMEA-lauseita käsitellään myöhemmin tässä oppitunnissa

### Anturin lisääminen CounterFitiin

Virtuaalisen GPS-anturin käyttämistä varten sinun on lisättävä sellainen CounterFit-sovellukseen

#### Tehtävä – anturin lisääminen CounterFitiin

Lisää GPS-anturi CounterFit-sovellukseen.

1. Luo tietokoneellesi uusi Python-sovellus kansioon nimeltä `gps-sensor` ja lisää siihen yksi tiedosto nimeltä `app.py` sekä Python-virtuaaliympäristö. Lisää myös CounterFitin pip-paketit.

    > ⚠️ Voit tarvittaessa katsoa [oppitunnin 1 ohjeet CounterFit Python -projektin luomiseen ja määrittämiseen](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Asenna lisäksi Pip-paketti, jolla asennetaan CounterFit-shim, joka pystyy viestimään UART-pohjaisten anturien kanssa sarjayhteyden kautta. Varmista, että asennat sen päätteessä, jossa virtuaaliympäristö on aktivoitu.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Varmista, että CounterFit-verkkosovellus on käynnissä

1. Luo GPS-anturi:

    1. Valitse *Create sensor* -ruudussa *Sensors* -paneelista avattava *Sensor type* -ruutu ja valitse *UART GPS*.

    1. Jätä *Port* arvoon */dev/ttyAMA0*

    1. Valitse **Add** -painike luodaksesi GPS-anturin porttiin `/dev/ttyAMA0`

    ![GPS-anturin asetukset](../../../../../translated_images/fi/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS-anturi luodaan, ja se näkyy anturiluettelossa.

    ![Luotu GPS-anturi](../../../../../translated_images/fi/counterfit-gps-sensor.3fbb15af0a536756.webp)

## GPS-anturin ohjelmointi

Virtuaalinen IoT-laite voidaan nyt ohjelmoida käyttämään virtuaalista GPS-anturia.

### Tehtävä – GPS-anturin ohjelmointi

Ohjelmoi GPS-anturisovellus.

1. Varmista, että `gps-sensor` sovellus on avoinna VS Codessa

1. Avaa `app.py` tiedosto

1. Lisää seuraava koodi tiedoston `app.py` yläosaan, jotta sovellus yhdistyy CounterFitiin:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisää tämän alle seuraava koodi tarvittavien kirjastojen tuomiseksi, mukaan lukien CounterFitin sarjaportin kirjasto:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Tämä koodi tuo `serial` -moduulin `counterfit_shims_serial` Pip-paketista. Sen jälkeen se yhdistää `/dev/ttyAMA0` sarjaporttiin – tämä on sen sarjaportin osoite, jota virtuaalinen GPS-anturi käyttää UART-porttinaan.

1. Lisää tämän alle seuraava koodi, joka lukee sarjaporttia ja tulostaa arvot konsoliin:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Määritellään funktio nimeltä `print_gps_data` joka tulostaa sille välitetyn rivin konsoliin.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Suorita tämä koodi eri päätteessä kuin se, jossa CounterFit-sovellus on käynnissä, jotta CounterFit-sovellus pysyy käynnissä.

1. Muuta GPS-anturin arvoa CounterFit-sovelluksessa. Voit tehdä tämän jollakin seuraavista tavoista:

    * Aseta **Source** arvoksi `Lat/Lon`, ja määritä tarkasti leveysaste, pituusaste sekä GPS-paikannukseen käytettyjen satelliittien määrä. Tämä arvo lähetetään vain kerran, joten valitse **Repeat** -ruutu, jotta tiedot toistuvat sekunnin välein.

      ![GPS-anturi, jossa on valittuna leveys- ja pituusaste](../../../../../translated_images/fi/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Aseta **Source** arvoksi `NMEA` ja lisää tekstiruutuun NMEA-lauseita. Kaikki nämä arvot lähetetään siten, että ennen kunkin uuden GGA-paikannus (sijainnin) lausetta odotetaan yksi sekunti.

      ![GPS-anturi, johon on asetettu NMEA-lauseita](../../../../../translated_images/fi/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Voit käyttää tällaista työkalua kuin [nmeagen.org](https://www.nmeagen.org) näiden lauseiden luomiseen piirtämällä kartalle. Nämä arvot lähetetään vain kerran, joten valitse **Repeat** -ruutu, jotta tiedot toistuvat sekunnin kuluttua siitä, kun ne on lähetetty kokonaan.

    * Aseta **Source** arvoksi GPX-tiedosto ja lataa GPX-tiedosto, joka sisältää reittipisteitä. Voit ladata GPX-tiedostoja monilta suosituilta kartta- ja retkeilysivustoilta, kuten [AllTrails](https://www.alltrails.com/). Näissä tiedostoissa on useita GPS-sijainteja reittinä, ja GPS-anturi palauttaa kunkin uuden sijainnin yhden sekunnin välein.

      ![GPS-anturi, johon on asetettu GPX-tiedosto](../../../../../translated_images/fi/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Nämä arvot lähetetään vain kerran, joten valitse **Repeat** -ruutu, jotta tiedot toistuvat sekunnin kuluttua siitä, kun ne on lähetetty kokonaan.

    Kun olet määrittänyt GPS-asetukset, valitse **Set** -painike tallentaaksesi nämä arvot anturiin.

1. Näet GPS-anturin raakamuotoisen tulosteen, esimerkiksi seuraavanlaisen:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Löydät tämän koodin kansiosta [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 GPS-anturiohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->