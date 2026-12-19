# Yövalon ohjaaminen Internetin kautta – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa lähetät valotason telemetriatietoja Raspberry Pi -laitteestasi tai virtuaalisesta IoT-laitteestasi MQTT-välittäjälle.

## Telemetriatietojen julkaiseminen

Seuraavaksi luodaan JSON-dokumentti, joka sisältää telemetriatiedot, ja lähetetään se MQTT-välittäjälle.

### Tehtävä

Julkaise telemetriatiedot MQTT-välittäjälle.

1. Avaa yövaloprojekti VS Codessa.

1. Jos käytät virtuaalista IoT-laitetta, varmista, että pääte käyttää virtuaaliympäristöä. Jos käytät Raspberry Pi -laitetta, et käytä virtuaaliympäristöä.

1. Lisää seuraava tuonti tiedoston alkuun `app.py` :

    ```python
    import json
    ```

    Pythonin `json` -kirjastoa käytetään telemetriatietojen koodaamiseen JSON-dokumentiksi.

1. Lisää seuraava kohdan `client_name` määrittelyn jälkeen:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    on MQTT-aihe, johon laite julkaisee valotasotiedot. `client_telemetry_topic` on MQTT-aihe, johon laite julkaisee valotasotiedot.

1. Korvaa tiedoston lopussa olevan `while True:` silmukan sisältö seuraavalla:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Tämä koodi pakkaa valotason JSON-dokumentiksi ja julkaisee sen MQTT-välittäjälle. Sen jälkeen se siirtyy lepotilaan, jotta viestejä lähetetään harvemmin.

1. Suorita koodi samalla tavalla kuin suoritit tehtävän edellisen osan koodin. Jos käytät virtuaalista IoT-laitetta, varmista, että CounterFit-sovellus on käynnissä ja että valoanturi ja LED on luotu oikeisiin pinneihin.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Löydät tämän koodin kansiosta [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) tai kansiosta [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Olet onnistuneesti lähettänyt telemetriatietoja laitteestasi.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->