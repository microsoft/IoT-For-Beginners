# Dhibiti taa yako ya usiku kupitia Intaneti - Vifaa pepe vya IoT na Raspberry Pi

Kifaa cha IoT kinahitaji kuandikiwa msimbo ili kiwasiliane na *test.mosquitto.org* kwa kutumia MQTT kutuma thamani za telemetry zenye usomaji wa kihisi cha mwanga, na kupokea amri za kudhibiti LED.

Katika sehemu hii ya somo, utaunganisha Raspberry Pi yako au kifaa pepe cha IoT na wakala wa MQTT.

## Sakinisha kifurushi cha mteja wa MQTT

Ili kuwasiliana na wakala wa MQTT, unahitaji kusakinisha kifurushi cha maktaba ya MQTT cha pip kwenye Pi yako, au katika mazingira pepe ikiwa unatumia kifaa pepe.

### Kazi

Sakinisha kifurushi cha pip

1. Fungua mradi wa taa ya usiku katika VS Code.

1. Ikiwa unatumia kifaa pepe cha IoT, hakikisha kwamba terminal inaendesha mazingira pepe. Ikiwa unatumia Raspberry Pi, hutatumia mazingira pepe.

1. Tekeleza amri ifuatayo ili kusakinisha kifurushi cha MQTT cha pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Andika msimbo wa kifaa

Kifaa kiko tayari kuandikiwa msimbo.

### Kazi

Andika msimbo wa kifaa.

1. Ongeza kauli ifuatayo ya import juu ya `app.py` faili:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Maktaba ya `paho.mqtt.client` huruhusu programu yako kuwasiliana kupitia MQTT.

1. Ongeza msimbo ufuatao baada ya ufafanuzi wa kihisi cha mwanga na LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Badilisha `<ID>` kwa kitambulisho cha kipekee kitakachotumika kama jina la mteja wa kifaa hiki, na baadaye kwa mada ambazo kifaa hiki huchapisha na kujisajili. Wakala wa *test.mosquitto.org* ni wa umma na hutumiwa na watu wengi, wakiwemo wanafunzi wengine wanaofanya kazi kwenye zoezi hili. Kutumia jina la kipekee la mteja wa MQTT na majina ya mada ya kipekee huhakikisha kwamba msimbo wako hautagongana na wa mtu mwingine. Utahitaji pia kitambulisho hiki unapounda msimbo wa seva baadaye katika zoezi hili.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Ongeza msimbo ufuatao chini ya msimbo huu mpya ili kuunda kifaa cha mteja wa MQTT na kuunganisha kwenye wakala wa MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Msimbo huu huunda kifaa cha mteja kwa kutumia API ya callback ya toleo la 2 la Paho, huku `client_id` ikiwa imewekwa kuwa jina lako la kipekee la mteja. Huunganisha kwenye wakala wa MQTT wa umma na kuanzisha mzunguko wa uchakataji unaoendeshwa kwenye uzi wa usuli, ukisikiliza ujumbe kwenye mada zozote ambazo umejisajili. Paho 2 inahitaji Python 3.7 au toleo jipya zaidi; tumia toleo la Python ambalo bado linaungwa mkono.

1. Endesha msimbo kwa njia ileile uliyotumia kuendesha msimbo wa sehemu iliyotangulia ya zoezi hili. Ikiwa unatumia kifaa pepe cha IoT, hakikisha kwamba programu ya CounterFit inaendeshwa na kwamba kihisi cha mwanga na LED vimeundwa kwenye pini sahihi.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Unaweza kupata msimbo huu katika folda ya [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) au katika folda ya [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Umefanikiwa kuunganisha kifaa chako kwenye wakala wa MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->