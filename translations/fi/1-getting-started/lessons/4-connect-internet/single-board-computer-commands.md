# Hallitse yövaloasi Internetin kautta – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tässä oppitunnin osassa tilaat MQTT-välittäjältä Raspberry Pi -laitteellesi tai virtuaaliselle IoT-laitteellesi lähetettäviä komentoja.

## Komentoihin tilaaminen

Seuraavaksi tilataan MQTT-välittäjältä lähetettävät komennot ja vastataan niihin.

### Tehtävä

Tilaa komentoja.

1. Avaa yövaloprojekti VS Codessa.

1. Jos käytät virtuaalista IoT-laitetta, varmista, että pääte käyttää virtuaaliympäristöä. Jos käytät Raspberry Pi -laitetta, et käytä virtuaaliympäristöä.

1. Lisää seuraava koodi määrittelyjen jälkeen `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Aihe `server_command_topic` on MQTT-aihe, jota laite tilaa vastaanottaakseen LED-komentoja.

1. Lisää seuraava koodi juuri pääsilmukan yläpuolelle, rivin `mqtt_client.loop_start()` jälkeen:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Tämä koodi määrittelee funktion, `handle_command`, joka lukee viestin JSON-dokumenttina ja etsii `led_on` ominaisuuden arvon. Jos sen arvoksi asetetaan `True` LED syttyy, muussa tapauksessa se sammuu.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Suorita koodi samalla tavalla kuin suoritit tehtävän edellisen osan koodin. Jos käytät virtuaalista IoT-laitetta, varmista, että CounterFit-sovellus on käynnissä ja että valoanturi ja LED on luotu oikeisiin nastoihin.

1. Säädä fyysisen tai virtuaalisen laitteesi havaitsemia valotasoja. Vastaanotetut viestit ja lähetetyt komennot tulostetaan päätteeseen. LED syttyy ja sammuu valotason mukaan.

> 💁 Löydät tämän koodin kansiosta [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) tai kansiosta [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Olet onnistuneesti ohjelmoinut laitteesi vastaamaan MQTT-välittäjältä tuleviin komentoihin.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->