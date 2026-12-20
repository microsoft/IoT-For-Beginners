# I-publish ang temperatura - Wio Terminal

Sa bahaging ito ng aralin, ipa-publish mo sa MQTT ang mga halaga ng temperatura na natukoy ng Wio Terminal para magamit ang mga ito sa pagkalkula ng GDD sa susunod.

## I-publish ang temperatura

Kapag nabasa na ang temperatura, maaari itong i-publish sa MQTT papunta sa ilang code ng 'server' na babasa sa mga halaga at mag-iimbak sa mga ito upang magamit sa pagkalkula ng GDD. Hindi awtomatikong kumukuha ng oras mula sa Internet ang mga microcontroller o sumusubaybay sa oras gamit ang real-time clock; kailangang i-program ang device para gawin ito, kung mayroon itong kinakailangang hardware.

Para pasimplehin ang mga bagay-bagay sa araling ito, hindi isasama ang oras sa datos ng sensor; sa halip, maaari itong idagdag ng code ng server sa susunod, kapag natanggap nito ang mga mensahe.

### Gawain

I-program ang device para i-publish ang datos ng temperatura.

1. Buksan ang `temperature-sensor` proyekto ng Wio Terminal

1. Ulitin ang mga hakbang na ginawa mo sa aralin 4 para kumonekta sa MQTT at magpadala ng telemetry. Gagamitin mo ang parehong pampublikong Mosquitto broker.

    Ang mga hakbang para rito ay:

    - Idagdag ang mga library ng Seeed WiFi at MQTT sa `.ini` file
    - Idagdag ang config file at ang code para kumonekta sa WiFi
    - Idagdag ang code para kumonekta sa MQTT broker
    - Idagdag ang code para mag-publish ng telemetry

    > ⚠️ Sumangguni sa [mga tagubilin sa pagkonekta sa MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) at sa [mga tagubilin sa pagpapadala ng telemetry](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) mula sa aralin 4 kung kinakailangan.

1. Tiyaking ang `CLIENT_NAME` sa `config.h` header file ay tumutukoy sa proyektong ito:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Para sa telemetry, sa halip na magpadala ng halaga ng liwanag, ipadala ang halaga ng temperatura na nabasa mula sa DHT sensor sa isang property ng JSON document na tinatawag na `temperature` sa pamamagitan ng pagpapalit sa `loop` function sa `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Hindi kailangang basahin nang madalas ang halaga ng temperatura—hindi ito gaanong magbabago sa maikling panahon, kaya itakda ang `delay` sa `loop` function sa 10 minuto:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Ang `delay` function ay tumatanggap ng oras sa millisecond, kaya para mas madaling basahin ang halaga, ipinapasa ito bilang resulta ng isang kalkulasyon. May 1,000ms sa isang segundo at 60s sa isang minuto, kaya 10 x (60s sa isang minuto) x (1000ms sa isang segundo) ang katumbas ay pagkaantala na 10 minuto.

1. I-upload ito sa iyong Wio Terminal, at gamitin ang serial monitor para makita ang temperaturang ipinapadala sa MQTT broker.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Matagumpay mong na-publish ang temperatura bilang telemetry mula sa iyong device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->