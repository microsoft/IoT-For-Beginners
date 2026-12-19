# Lämpötilan julkaiseminen – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa julkaiset Raspberry Pi:n tai virtuaalisen IoT-laitteen mittaamat lämpötila-arvot MQTT:n kautta, jotta niitä voidaan käyttää myöhemmin GDD:n laskemiseen.

## Lämpötilan julkaiseminen

Kun lämpötila on luettu, se voidaan julkaista MQTT:n kautta jollekin palvelinkoodille, joka lukee arvot ja tallentaa ne GDD-laskentaa varten.

### Tehtävä – julkaise lämpötila

Ohjelmoi laite julkaisemaan lämpötilatiedot.

1. Avaa `temperature-sensor` sovellusprojekti, jos se ei ole jo avoinna

1. Toista oppitunnin 4 vaiheet, joilla muodostit yhteyden MQTT:hen ja lähetit telemetriatietoja. Käytät samaa julkista Mosquitto-välityspalvelinta.

    Toimi näin:

    - Lisää MQTT pip -paketti
    - Lisää koodi MQTT-välityspalvelimeen yhdistämistä varten
    - Lisää telemetriatietojen julkaisukoodi

    > ⚠️ Katso tarvittaessa [MQTT-yhteyden muodostamisohjeet](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) ja [telemetriatietojen lähettämisohjeet](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) oppitunnilta 4.

1. Varmista, että `client_name` vastaa tämän projektin nimeä:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Lähetä telemetriatiedoissa valoarvon sijaan DHT-anturista luettu lämpötila-arvo JSON-asiakirjan ominaisuudessa nimeltä `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Lämpötilaa ei tarvitse lukea kovin usein – se ei muutu paljon lyhyessä ajassa, joten aseta `time.sleep` arvoksi 10 minuuttia:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` funktio ottaa ajan sekunteina, joten arvon lukemisen helpottamiseksi se annetaan laskutoimituksen tuloksena. Minuutissa on 60 sekuntia, joten 10 × (60 sekuntia minuutissa) antaa 10 minuutin viiveen.

1. Suorita koodi samalla tavalla kuin suoritit tehtävän edellisen osan koodin. Jos käytät virtuaalista IoT-laitetta, varmista, että CounterFit-sovellus on käynnissä ja että kosteus- ja lämpötila-anturit on luotu oikeisiin pinneihin.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Löydät tämän koodin kansiosta [code-publish-temperature/virtuaalinen laite](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) tai kansiosta [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Lämpötila on nyt julkaistu onnistuneesti telemetriatietona laitteestasi.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->