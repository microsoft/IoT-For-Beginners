# Lämpötilan mittaaminen – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi lämpötila-anturin.

## Laitteisto

Käyttämäsi anturi on [DHT11-kosteus- ja lämpötila-anturi](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), jossa yhdistyvät kaksi anturia samassa kotelossa. Tämä on melko yleinen ratkaisu: monissa kaupallisesti saatavilla olevissa antureissa yhdistyvät lämpötila, kosteus ja joskus myös ilmanpaine. Lämpötila-anturin osa on negatiivisen lämpötilakertoimen (NTC) termistori, eli termistori, jonka resistanssi pienenee lämpötilan noustessa.

Tämä on digitaalinen anturi, joten siinä on sisäinen ADC, joka muodostaa digitaalisen signaalin, joka sisältää lämpötila- ja kosteustiedot, joita mikro-ohjain voi lukea.

### Lämpötila-anturin kytkeminen

Grove-lämpötila-anturi voidaan kytkeä Raspberry Pi -laitteeseen.

#### Tehtävä

Kytke lämpötila-anturi

![Grove-lämpötila-anturi](../../../../../translated_images/fi/grove-dht11.07f8eafceee17004.webp)

1. Liitä Grove-kaapelin toinen pää kosteus- ja lämpötila-anturin liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Raspberry Pi:n virta on katkaistu, liitä Grove-kaapelin toinen pää digitaaliseen liitäntään, jossa on merkintä **D5** Pi-laitteeseen kiinnitetyssä Grove Base Hat -kortissa. Tämä liitäntä on vasemmalta katsottuna toinen GPIO-pinnien vieressä olevassa liitäntärivissä.

![Grove-lämpötila-anturi kytkettynä liitäntään A0](../../../../../translated_images/fi/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Lämpötila-anturin ohjelmointi

Laite voidaan nyt ohjelmoida käyttämään siihen liitettyä lämpötila-anturia.

### Tehtävä

Ohjelmoi laite.

1. Käynnistä Pi ja odota sen käynnistymistä

1. Käynnistä VS Code joko suoraan Pi-laitteessa tai muodosta yhteys Remote SSH -laajennuksen kautta.

    > ⚠️ Voit tarvittaessa katsoa [oppitunnin 1 ohjeista, miten VS Code määritetään ja käynnistetään](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Luo päätteessä uusi kansio `pi` käyttäjän kotihakemistoon nimeltä `temperature-sensor`. Luo tähän kansioon tiedosto nimeltä `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Avaa tämä kansio VS Codessa

1. Lämpötila- ja kosteusanturin käyttö edellyttää ylimääräisen Pip-paketin asentamista. Suorita VS Coden päätteessä seuraava komento asentaaksesi tämän Pip-paketin Pi-laitteeseen:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Lisää seuraava koodi `app.py` tiedostoon tarvittavien kirjastojen tuomiseksi:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Pythonin `from seeed_dht import DHT` -lause tuo `DHT` Grove-lämpötila-anturin kanssa käytettävän anturiluokan `seeed_dht` moduulista.

1. Lisää seuraava koodi yllä olevan koodin jälkeen luodaksesi olion luokasta, joka hallitsee lämpötila-anturia:

    ```python
    sensor = DHT("11", 5)
    ```

    Tämä määrittää ilmentymän `DHT` luokasta, joka hallitsee **D**igital **H**umidity and **T**emperature-anturia. Ensimmäinen parametri kertoo koodille, että käytössä oleva anturi on *DHT11* -anturi – käyttämäsi kirjasto tukee tämän anturin muitakin versioita. Toinen parametri kertoo koodille, että anturi on kytketty digitaaliseen liitäntään `D5` Grove Base Hat -kortissa.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Lisää yllä olevan koodin jälkeen ikuinen silmukka, joka lukee lämpötila-anturin arvon ja tulostaa sen konsoliin:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Kutsu `sensor.read()` palauttaa kosteuden ja lämpötilan sisältävän tuplen. Tarvitset vain lämpötila-arvon, joten kosteus jätetään huomiotta. Tämän jälkeen lämpötila-arvo tulostetaan konsoliin.

1. Lisää `loop` -koodin loppuun lyhyt, kymmenen sekunnin tauko, sillä lämpötilaa ei tarvitse tarkistaa jatkuvasti. Tauko vähentää laitteen virrankulutusta.

    ```python
    time.sleep(10)
    ```

1. Suorita VS Coden päätteessä seuraava komento Python-sovelluksesi käynnistämiseksi:

    ```sh
    python3 app.py
    ```

    Konsoliin pitäisi tulostua lämpötila-arvoja. Kokeile lämmittää anturia esimerkiksi painamalla peukaloa sitä vasten tai käyttämällä tuuletinta ja katso, miten arvot muuttuvat:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Löydät tämän koodin [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) -kansiosta.

😀 Lämpötila-anturiohjelmasi toimii!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->