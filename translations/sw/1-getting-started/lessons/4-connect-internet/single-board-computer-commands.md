# Dhibiti taa yako ya usiku kupitia Intaneti - Vifaa pepe vya IoT na Raspberry Pi

Katika sehemu hii ya somo, utajisajili kupokea amri zinazotumwa kutoka kwa wakala wa MQTT kwenda kwenye Raspberry Pi yako au kifaa chako pepe cha IoT.

## Jisajili kupokea amri

Hatua inayofuata ni kujisajili kupokea amri zinazotumwa kutoka kwa wakala wa MQTT na kuzijibu.

### Kazi

Jisajili kupokea amri.

1. Fungua mradi wa taa ya usiku katika VS Code.

1. Ikiwa unatumia kifaa pepe cha IoT, hakikisha kwamba terminal inaendesha mazingira pepe. Ikiwa unatumia Raspberry Pi, hutatumia mazingira pepe.

1. Ongeza msimbo ufuatao baada ya ufafanuzi wa `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Kigezo `server_command_topic` ndicho mada ya MQTT ambayo kifaa kitajisajili kupokea amri za LED.

1. Ongeza msimbo ufuatao juu kidogo ya kitanzi kikuu, baada ya `mqtt_client.loop_start()` mstari:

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

    Msimbo huu unafafanua chaguo la kukokotoa, `handle_command`ambalo husoma ujumbe kama hati ya JSON na kutafuta thamani ya `led_on` sifa. Ikiwa imewekwa kuwa `True` taa ya LED huwashwa, la sivyo huzimwa.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Endesha msimbo kwa njia ileile uliyotumia kuendesha msimbo kutoka sehemu iliyotangulia ya kazi. Ikiwa unatumia kifaa pepe cha IoT, hakikisha kwamba programu ya CounterFit inaendeshwa na kwamba kihisi mwanga na LED vimeundwa kwenye pini sahihi.

1. Rekebisha viwango vya mwanga vinavyotambuliwa na kifaa chako halisi au pepe. Ujumbe unaopokelewa na amri zinazotumwa vitaandikwa kwenye terminal. LED pia itawashwa na kuzimwa kulingana na kiwango cha mwanga.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) au folda ya [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Umefanikiwa kupanga kifaa chako kujibu amri kutoka kwa wakala wa MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->