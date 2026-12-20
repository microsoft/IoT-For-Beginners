# Pag-publish ng temperatura - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, ipa-publish mo sa MQTT ang mga halaga ng temperatura na natukoy ng Raspberry Pi o Virtual IoT Device upang magamit ang mga ito sa ibang pagkakataon sa pagkalkula ng GDD.

## I-publish ang temperatura

Kapag nabasa na ang temperatura, maaari itong i-publish sa MQTT patungo sa ilang code ng 'server' na magbabasa ng mga halaga at mag-iimbak ng mga ito upang magamit sa pagkalkula ng GDD.

### Gawain - i-publish ang temperatura

Iprograma ang device upang i-publish ang datos ng temperatura.

1. Buksan ang `temperature-sensor` app project kung hindi pa ito nakabukas

1. Ulitin ang mga hakbang na ginawa mo sa aralin 4 upang kumonekta sa MQTT at magpadala ng telemetry. Gagamitin mo ang parehong pampublikong Mosquitto broker.

    Narito ang mga hakbang:

    - Idagdag ang MQTT pip package
    - Idagdag ang code para kumonekta sa MQTT broker
    - Idagdag ang code para mag-publish ng telemetry

    > ⚠️ Sumangguni sa [mga tagubilin sa pagkonekta sa MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) at sa [mga tagubilin sa pagpapadala ng telemetry](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) mula sa aralin 4 kung kinakailangan.

1. Tiyaking ang `client_name` ay nagpapakita ng pangalan ng proyektong ito:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Para sa telemetry, sa halip na magpadala ng halaga ng liwanag, ipadala ang halaga ng temperatura na nabasa mula sa DHT sensor sa isang property ng JSON document na tinatawag na `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Hindi kailangang basahin nang madalas ang halaga ng temperatura — hindi ito gaanong magbabago sa maikling panahon, kaya itakda ang `time.sleep` sa 10 minuto:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Ang `sleep` function ay kumukuha ng oras sa segundo, kaya upang mas madaling basahin ang halaga, ipinapasa ito bilang resulta ng isang kalkulasyon. May 60 segundo sa isang minuto, kaya 10 x (60 segundo sa isang minuto) ay nagbibigay ng 10 minutong pagitan.

1. Patakbuhin ang code sa paraang ginamit mo sa pagpapatakbo ng code mula sa naunang bahagi ng takdang-aralin. Kung gumagamit ka ng virtual IoT device, tiyaking tumatakbo ang CounterFit app at nagawa na ang mga humidity at temperature sensor sa mga tamang pin.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Makikita mo ang code na ito sa [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) folder o sa [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) folder.

😀 Matagumpay mong nai-publish ang temperatura bilang telemetry mula sa iyong device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->