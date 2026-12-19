# Dhibiti taa yako ya usiku kupitia Intaneti - Vifaa vya IoT pepe na Raspberry Pi

Kifaa cha IoT kinahitaji kupangwa ili kiwasiliane na *test.mosquitto.org* kwa kutumia MQTT kutuma thamani za telemetry zenye usomaji wa kitambuzi cha mwanga, na kupokea amri za kudhibiti LED.

Katika sehemu hii ya somo, utaunganisha Raspberry Pi yako au kifaa pepe cha IoT kwenye broker ya MQTT.

## Sakinisha kifurushi cha mteja wa MQTT

Ili kuwasiliana na broker ya MQTT, unahitaji kusakinisha kifurushi cha maktaba ya MQTT cha pip kwenye Pi yako, au katika mazingira pepe ikiwa unatumia kifaa pepe.

### Kazi

Sakinisha kifurushi cha pip

1. Fungua mradi wa taa ya usiku katika VS Code.

1. Ikiwa unatumia kifaa pepe cha IoT, hakikisha terminal inaendesha mazingira pepe. Ikiwa unatumia Raspberry Pi, hutatumia mazingira pepe.

1. Tekeleza amri ifuatayo ili kusakinisha kifurushi cha MQTT cha pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Panga msimbo wa kifaa

Kifaa kiko tayari kupangiwa msimbo.

### Kazi

Andika msimbo wa kifaa.

1. Ongeza import ifuatayo juu ya `app.py` faili:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Maktaba ya `paho.mqtt.client` huruhusu programu yako kuwasiliana kupitia MQTT.

1. Ongeza msimbo ufuatao baada ya ufafanuzi wa kitambuzi cha mwanga na LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Badilisha `<ID>` kwa kitambulisho cha kipekee kitakachotumika kama jina la mteja wa kifaa hiki, na baadaye kwa mada ambazo kifaa hiki huchapisha na kujisajili kupokea. Broker ya *test.mosquitto.org* ni ya umma na hutumiwa na watu wengi, wakiwemo wanafunzi wengine wanaofanya kazi ya zoezi hili. Kutumia jina la kipekee la mteja wa MQTT na majina ya mada ya kipekee huhakikisha kuwa msimbo wako hautagongana na wa mtu mwingine. Utahitaji pia kitambulisho hiki unapounda msimbo wa seva baadaye katika zoezi hili.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Ongeza msimbo ufuatao chini ya msimbo huu mpya ili kuunda kipengee cha mteja wa MQTT na kuunganisha kwenye broker ya MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Msimbo huu huunda kipengee cha mteja kwa kutumia API ya toleo la 2 la Paho ya callback, huku `client_id` ikiwa imewekwa kuwa jina la kipekee la mteja wako. Huunganisha kwenye broker ya MQTT ya umma na kuanzisha kitanzi cha uchakataji kinachoendesha katika thread ya usuli na kusikiliza ujumbe kwenye mada zozote ulizojisajili kupokea. Paho 2 inahitaji Python 3.7 au toleo jipya zaidi; tumia toleo la Python ambalo bado linatumika.

1. Tekeleza msimbo kwa njia ileile uliyotumia kutekeleza msimbo katika sehemu iliyotangulia ya zoezi hili. Ikiwa unatumia kifaa pepe cha IoT, hakikisha programu ya CounterFit inaendeshwa na kitambuzi cha mwanga pamoja na LED vimeundwa kwenye pini sahihi.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> Unaweza kupata msimbo huu katika folda ya [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) au folda ya [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Umefanikiwa kuunganisha kifaa chako kwenye broker ya MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->