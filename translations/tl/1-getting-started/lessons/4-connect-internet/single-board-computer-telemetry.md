# Kontrolin ang iyong nightlight sa Internet - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, magpapadala ka ng telemetry na may mga antas ng liwanag mula sa iyong Raspberry Pi o virtual IoT device papunta sa isang MQTT broker.

## Mag-publish ng telemetry

Ang susunod na hakbang ay gumawa ng JSON document na may telemetry at ipadala ito sa MQTT broker.

### Gawain

Mag-publish ng telemetry sa MQTT broker.

1. Buksan ang proyekto ng nightlight sa VS Code.

1. Kung gumagamit ka ng virtual IoT device, tiyaking tumatakbo ang virtual environment sa terminal. Kung Raspberry Pi ang ginagamit mo, hindi ka gagamit ng virtual environment.

1. Idagdag ang sumusunod na import sa itaas ng `app.py` file:

    ```python
    import json
    ```

    Ang `json` library ay ginagamit upang i-encode ang telemetry bilang JSON document.

1. Idagdag ang sumusunod pagkatapos ng `client_name` deklarasyon:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Ang `client_telemetry_topic` ay ang MQTT topic kung saan magpa-publish ang device ng mga antas ng liwanag.

1. Palitan ang laman ng `while True:` loop sa dulo ng file ng sumusunod:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Pinagsasama ng code na ito ang antas ng liwanag sa isang JSON document at ipinapadala ito sa MQTT broker. Pagkatapos, naghihintay ito upang mabawasan ang dalas ng pagpapadala ng mga mensahe.

1. Patakbuhin ang code sa paraang ginamit mo sa pagpapatakbo ng code sa naunang bahagi ng takdang-aralin. Kung gumagamit ka ng virtual IoT device, tiyaking tumatakbo ang CounterFit app at nalikha ang light sensor at LED sa mga tamang pin.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Makikita mo ang code na ito sa [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) na folder o sa [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) na folder.

😀 Matagumpay kang nakapagpadala ng telemetry mula sa iyong device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->