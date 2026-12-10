# Ohjaa yövaloa Internetin kautta – virtuaalinen IoT-laitteisto ja Raspberry Pi

IoT-laite on ohjelmoitava viestimään palvelimen *test.mosquitto.org* kanssa MQTT:n avulla: se lähettää telemetria-arvoja valotunnistimen lukemasta ja vastaanottaa komentoja LEDin ohjaamiseen.

Tässä oppitunnin osassa yhdistät Raspberry Pi -laitteesi tai virtuaalisen IoT-laitteesi MQTT-välittäjään.

## Asenna MQTT-asiakasohjelman paketti

Jotta voit viestiä MQTT-välittäjän kanssa, sinun on asennettava MQTT-kirjaston pip-paketti joko Raspberry Pi -laitteeseesi tai virtuaaliympäristöösi, jos käytät virtuaalista laitetta.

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

1. Lisää seuraava import-lauseke tiedoston `app.py` :

    ```python
    import paho.mqtt.client as mqtt
    ```

    Moduuli `paho.mqtt.client` mahdollistaa sovelluksesi viestimisen MQTT:n kautta.

1. Lisää seuraava koodi valotunnistimen ja LEDin määritysten jälkeen:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Korvaa `<ID>` yksilöllisellä tunnuksella, jota käytetään tämän laitteen asiakasnimenä ja myöhemmin laitteen julkaisujen ja tilausten aiheissa. Välittäjä *test.mosquitto.org* on julkinen, ja sitä käyttävät monet ihmiset, myös muut tätä tehtävää suorittavat opiskelijat. Yksilöllinen MQTT-asiakasnimi ja aiheiden nimet varmistavat, ettei koodisi ole ristiriidassa muiden koodin kanssa. Tarvitset tätä tunnusta myös luodessasi palvelinkoodia myöhemmin tässä tehtävässä.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Lisää tämän uuden koodin alle seuraava koodi, joka luo MQTT-asiakasolion ja yhdistää sen MQTT-välittäjään:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Tämä koodi luo asiakasolion käyttäen Pahon version 2 callback-rajapintaa, jolloin `client_id` asetukseksi määritetään yksilöllinen asiakasnimesi. Se yhdistää asiakkaan julkiseen MQTT-välittäjään ja käynnistää taustasäikeessä toimivan käsittelysilmukan, joka kuuntelee viestejä kaikissa aiheissa, joihin on tilattu. Paho 2 vaatii Python 3.7:n tai uudemman version; käytä tällä hetkellä tuettua Python-versiota.

1. Suorita koodi samalla tavalla kuin edellisen tehtävän osan koodi. Jos käytät virtuaalista IoT-laitetta, varmista, että CounterFit-sovellus on käynnissä ja että valotunnistin ja LED on luotu oikeisiin pinneihin.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Löydät tämän koodin kansiosta [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) tai kansiosta [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) -kansiosta.

😀 Laitteesi on nyt yhdistetty MQTT-välittäjään.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->