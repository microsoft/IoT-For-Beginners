# Hallitse yövaloasi Internetin kautta – virtuaalinen IoT-laitteisto ja Raspberry Pi

IoT-laite on ohjelmoitava kommunikoimaan palvelimen *test.mosquitto.org* kanssa MQTT:n avulla, lähettämään telemetria-arvoja valoanturin lukemasta ja vastaanottamaan komentoja LED-valon ohjaamiseen.

Tässä oppitunnin osassa yhdistät Raspberry Pi -laitteesi tai virtuaalisen IoT-laitteesi MQTT-välittäjään.

## Asenna MQTT-asiakaspaketti

Jotta voit viestiä MQTT-välittäjän kanssa, sinun on asennettava MQTT-kirjaston pip-paketti joko Pi-laitteeseesi tai virtuaaliympäristöösi, jos käytät virtuaalista laitetta.

### Tehtävä

Asenna pip-paketti

1. Avaa yövaloprojekti VS Codessa.

1. Jos käytät virtuaalista IoT-laitetta, varmista, että pääte käyttää virtuaaliympäristöä. Jos käytät Raspberry Pi -laitetta, et käytä virtuaaliympäristöä.

1. Asenna MQTT:n pip-paketti suorittamalla seuraava komento:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Ohjelmoi laite

Laite on valmis ohjelmoitavaksi.

### Tehtävä

Kirjoita laitteen koodi.

1. Lisää seuraava import-lauseen rivi tiedoston `app.py` alkuun:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Paketti `paho.mqtt.client` mahdollistaa sovelluksesi viestinnän MQTT:n kautta.

1. Lisää seuraava koodi valoanturin ja LED-valon määritysten jälkeen:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Korvaa `<ID>` yksilöllisellä tunnisteella, jota käytetään tämän laitteen asiakasnimenä ja myöhemmin niiden aiheiden niminä, joihin tämä laite julkaisee viestejä ja joita se tilaa. Välittäjä *test.mosquitto.org* on julkinen, ja sitä käyttävät monet ihmiset, myös muut tätä tehtävää suorittavat opiskelijat. Yksilöllinen MQTT-asiakasnimi ja aiheiden nimet varmistavat, ettei koodisi ole ristiriidassa muiden koodien kanssa. Tarvitset tätä tunnistetta myös luodessasi palvelinkoodia myöhemmin tässä tehtävässä.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Luo MQTT-asiakasolio ja muodosta yhteys MQTT-välittäjään lisäämällä seuraava koodi juuri lisätyn koodin alle:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Tämä koodi luo asiakasolion Pahon version 2 callback-rajapinnan avulla, ja sen `client_id` arvoksi asetetaan yksilöllinen asiakasnimesi. Se muodostaa yhteyden julkiseen MQTT-välittäjään ja käynnistää taustasäikeessä toimivan käsittelysilmukan, joka kuuntelee viestejä kaikissa tilatuissa aiheissa. Paho 2 edellyttää Pythonin versiota 3.7 tai uudempaa; käytä parhaillaan tuettua Python-versiota.

1. Suorita koodi samalla tavalla kuin suoritit koodin tehtävän edellisessä osassa. Jos käytät virtuaalista IoT-laitetta, varmista, että CounterFit-sovellus on käynnissä ja että valoanturi ja LED-valo on luotu oikeisiin pinneihin.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Löydät tämän koodin kansiosta [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) tai kansiosta [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Laitteesi on nyt yhdistetty MQTT-välittäjään.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->