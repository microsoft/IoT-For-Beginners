# Dhibiti taa yako ya usiku kupitia Intaneti - Vifaa pepe vya IoT na Raspberry Pi

Katika sehemu hii ya somo, utatuma telemetria yenye viwango vya mwanga kutoka kwa Raspberry Pi yako au kifaa pepe cha IoT hadi kwa broker ya MQTT.

## Chapisha telemetria

Hatua inayofuata ni kuunda hati ya JSON yenye telemetria na kuituma kwa broker ya MQTT.

### Jukumu

Chapisha telemetria kwa broker ya MQTT.

1. Fungua mradi wa taa ya usiku katika VS Code.

1. Ikiwa unatumia kifaa pepe cha IoT, hakikisha kwamba terminali inaendesha mazingira pepe. Ikiwa unatumia Raspberry Pi, hutatumia mazingira pepe.

1. Ongeza uagizaji ufuatao mwanzoni mwa `app.py` faili:

    ```python
    import json
    ```

    Maktaba ya `json` hutumika kusimba telemetria kama hati ya JSON.

1. Ongeza yafuatayo baada ya tamko la `client_name` :

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Mada ya MQTT ya `client_telemetry_topic` ndiyo kifaa kitakachotumia kuchapisha viwango vya mwanga.

1. Badilisha yaliyomo kwenye `while True:` kitanzi kilicho mwishoni mwa faili kwa yafuatayo:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Msimbo huu huweka kiwango cha mwanga katika hati ya JSON na kuichapisha kwa broker ya MQTT. Kisha husitisha kwa muda ili kupunguza marudio ya kutuma ujumbe.

1. Endesha msimbo kwa njia ileile uliyotumia kuendesha msimbo wa sehemu iliyotangulia ya zoezi. Ikiwa unatumia kifaa pepe cha IoT, hakikisha kwamba programu ya CounterFit inaendeshwa na kwamba kitambuzi cha mwanga na LED vimeundwa kwenye pini sahihi.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) au katika folda ya [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Umefanikiwa kutuma telemetria kutoka kwenye kifaa chako.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->