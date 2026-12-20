# Valdykite savo naktinę lemputę internetu – virtuali IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje prenumeruosite komandas, siunčiamas iš MQTT tarpininko į Raspberry Pi arba virtualų IoT įrenginį.

## Prenumeruokite komandas

Kitas žingsnis – prenumeruoti iš MQTT tarpininko siunčiamas komandas ir į jas reaguoti.

### Užduotis

Prenumeruokite komandas.

1. Atidarykite naktinės lemputės projektą programoje VS Code.

1. Jei naudojate virtualų IoT įrenginį, įsitikinkite, kad terminale veikia virtualioji aplinka. Jei naudojate Raspberry Pi, virtualiosios aplinkos nenaudosite.

1. Pridėkite šį kodą po apibrėžimais `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Kintamasis `server_command_topic` yra MQTT tema, kurią įrenginys prenumeruos, kad gautų LED komandas.

1. Pridėkite šį kodą prieš pat pagrindinį ciklą, po eilutės `mqtt_client.loop_start()` eilutės:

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

    Šis kodas apibrėžia funkciją `handle_command`, kuri nuskaito pranešimą kaip JSON dokumentą ir ieško reikšmės `led_on` savybė. Jei ji nustatyta į `True` šviesos diodas įjungiamas, kitu atveju – išjungiamas.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Paleiskite kodą taip pat, kaip paleidote kodą ankstesnėje užduoties dalyje. Jei naudojate virtualų IoT įrenginį, įsitikinkite, kad veikia CounterFit programa, o šviesos jutiklis ir LED yra sukurti tinkamuose kontaktuose.

1. Keiskite fizinio arba virtualaus įrenginio aptinkamą apšvietimo lygį. Terminale bus rodomi gaunami pranešimai ir siunčiamos komandos. LED taip pat bus įjungiamas ir išjungiamas atsižvelgiant į apšvietimo lygį.

> 💁 Šį kodą rasite aplanke [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) arba aplanke [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) aplanke.

😀 Sėkmingai užprogramavote įrenginį reaguoti į MQTT tarpininko siunčiamas komandas.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->