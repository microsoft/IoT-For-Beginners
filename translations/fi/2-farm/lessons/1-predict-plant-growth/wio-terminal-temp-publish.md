# Lämpötilan julkaiseminen – Wio Terminal

Tässä oppitunnin osassa julkaiset Wio Terminalin havaitsemat lämpötila-arvot MQTT:n kautta, jotta niitä voidaan myöhemmin käyttää GDD:n laskemiseen.

## Lämpötilan julkaiseminen

Kun lämpötila on luettu, sen voi julkaista MQTT:n kautta jollekin ”palvelinkoodille”, joka lukee arvot ja tallentaa ne valmiiksi GDD-laskentaa varten. Mikrokontrollerit eivät lähtökohtaisesti hae aikaa internetistä eivätkä seuraa aikaa reaaliaikakellon avulla. Laite on ohjelmoitava tekemään niin, jos siinä on tarvittava laitteisto.

Tämän oppitunnin yksinkertaistamiseksi aikaa ei lähetetä anturitietojen mukana, vaan palvelinkoodi voi lisätä sen myöhemmin vastaanottaessaan viestit.

### Tehtävä

Ohjelmoi laite julkaisemaan lämpötilatiedot.

1. Avaa `temperature-sensor` Wio Terminal -projekti

1. Toista oppitunnin 4 vaiheet, joilla yhdistit laitteen MQTT:hen ja lähetit telemetriatietoja. Käytät samaa julkista Mosquitto-välittäjää.

    Toimi näin:

    - Lisää Seeed WiFi- ja MQTT-kirjastot `.ini` tiedostoon
    - Lisää asetustiedosto ja WiFi-yhteyden muodostamiseen tarvittava koodi
    - Lisää MQTT-välittäjään yhdistämiseen tarvittava koodi
    - Lisää telemetriatietojen julkaisemiseen tarvittava koodi

    > ⚠️ Katso tarvittaessa [MQTT:hen yhdistämistä koskevat ohjeet](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) ja [telemetriatietojen lähettämistä koskevat ohjeet](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) oppitunnilta 4.

1. Varmista, että `CLIENT_NAME` -tiedoston `config.h` otsikkotiedosto vastaa tätä projektia:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Lähetä telemetriatietona valoarvon sijaan DHT-anturista luettu lämpötila-arvo JSON-asiakirjan ominaisuudessa, jonka nimi on `temperature` muuttamalla `loop` funktiota tiedostossa `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Lämpötila-arvoa ei tarvitse lukea kovin usein – se ei muutu paljon lyhyessä ajassa. Aseta siis `delay` tiedoston `loop` funktiossa arvoksi 10 minuuttia:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` -funktio ottaa ajan millisekunteina, joten arvon lukemisen helpottamiseksi se annetaan laskutoimituksen tuloksena. Sekunnissa on 1 000 ms ja minuutissa 60 s, joten 10 x (60 s minuutissa) x (1 000 ms sekunnissa) antaa 10 minuutin viiveen.

1. Lataa tämä Wio Terminaliin ja tarkista sarjamonitorista, että lämpötila lähetetään MQTT-välittäjälle.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Tämä koodi löytyy kansiosta [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Olet onnistuneesti julkaissut lämpötilan laitteeltasi telemetriatietona.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->