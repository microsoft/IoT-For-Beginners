# Kontrolin ang iyong nightlight sa Internet - Virtual IoT Hardware at Raspberry Pi

Kailangang i-code ang IoT device upang makipag-ugnayan sa *test.mosquitto.org* gamit ang MQTT upang magpadala ng mga halaga ng telemetry mula sa sensor ng ilaw at tumanggap ng mga command para kontrolin ang LED.

Sa bahaging ito ng aralin, ikokonekta mo ang iyong Raspberry Pi o virtual na IoT device sa isang MQTT broker.

## I-install ang MQTT client package

Upang makipag-ugnayan sa MQTT broker, kailangan mong mag-install ng MQTT library pip package sa iyong Pi o sa virtual environment mo kung virtual na device ang ginagamit mo.

### Gawain

I-install ang pip package

1. Buksan ang proyektong nightlight sa VS Code.

1. Kung virtual na IoT device ang ginagamit mo, tiyaking tumatakbo ang virtual environment sa terminal. Kung Raspberry Pi ang ginagamit mo, hindi ka gagamit ng virtual environment.

1. Patakbuhin ang sumusunod na command upang i-install ang MQTT pip package:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## I-code ang device

Handa nang lagyan ng code ang device.

### Gawain

Isulat ang code ng device.

1. Idagdag ang sumusunod na import sa itaas ng `app.py` file:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Ang `paho.mqtt.client` library ay nagbibigay-daan sa iyong app na makipag-ugnayan gamit ang MQTT.

1. Idagdag ang sumusunod na code pagkatapos ng mga depinisyon ng sensor ng ilaw at LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Palitan ang `<ID>` ng natatanging ID na gagamiting pangalan ng client ng device na ito, at gagamitin din sa mga topic na ipa-publish at susubaybayan ng device na ito. Ang *test.mosquitto.org* broker ay pampubliko at ginagamit ng maraming tao, kabilang ang iba pang estudyanteng gumagawa ng takdang-araling ito. Tinitiyak ng pagkakaroon ng natatanging pangalan ng MQTT client at mga pangalan ng topic na hindi magkakasalungat ang iyong code at ang sa iba. Kakailanganin mo rin ang ID na ito kapag ginagawa mo na ang server code sa bandang huli ng takdang-araling ito.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Idagdag ang sumusunod na code sa ibaba ng bagong code na ito upang gumawa ng MQTT client object at kumonekta sa MQTT broker:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Gumagawa ang code na ito ng client object gamit ang callback API ng Paho bersyon 2, na ang `client_id` ay nakatakda sa natatanging pangalan ng iyong client. Kumokonekta ito sa pampublikong MQTT broker at nagsisimula ng processing loop na tumatakbo sa background thread at nakikinig sa mga mensahe sa anumang topic na sinusubaybayan. Nangangailangan ang Paho 2 ng Python 3.7 o mas bago; gumamit ng bersyon ng Python na kasalukuyang sinusuportahan.

1. Patakbuhin ang code sa paraang ginamit mo sa pagpapatakbo ng code sa naunang bahagi ng takdang-araling ito. Kung virtual na IoT device ang ginagamit mo, tiyaking tumatakbo ang CounterFit app at nagawa ang sensor ng ilaw at LED sa mga tamang pin.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) o sa folder na [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Matagumpay mong naikonekta ang iyong device sa isang MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->