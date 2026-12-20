# Kontrolin ang iyong ilaw-panggabi sa Internet - Wio Terminal

Sa bahaging ito ng aralin, magpapadala ka ng telemetry na may mga antas ng liwanag mula sa iyong Wio Terminal papunta sa MQTT broker.

## I-install ang mga library ng JSON para sa Arduino

Isang popular na paraan ng pagpapadala ng mga mensahe gamit ang MQTT ay ang paggamit ng JSON. May library ng Arduino para sa JSON na nagpapadali sa pagbasa at pagsulat ng mga dokumentong JSON.

### Gawain

I-install ang library ng Arduino JSON.

1. Buksan ang proyekto ng ilaw-panggabi sa VS Code.

1. Idagdag ang sumusunod bilang karagdagang linya sa `lib_deps` listahan sa `platformio.ini` file:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ini-import nito ang [ArduinoJson](https://arduinojson.org), isang library ng Arduino JSON.

## Mag-publish ng telemetry

Ang susunod na hakbang ay gumawa ng dokumentong JSON na may telemetry at ipadala ito sa MQTT broker.

### Gawain - mag-publish ng telemetry

Mag-publish ng telemetry sa MQTT broker.

1. Idagdag ang sumusunod na code sa dulo ng `config.h` file upang tukuyin ang pangalan ng paksa ng telemetry para sa MQTT broker:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Ang `CLIENT_TELEMETRY_TOPIC` ang paksang paglalagyan ng device ng mga antas ng liwanag.

1. Buksan ang `main.cpp` file

1. Idagdag ang sumusunod na `#include` direktiba sa itaas ng file:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Idagdag ang sumusunod na code sa loob ng `loop` function, bago mismo ang `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Binabasa ng code na ito ang antas ng liwanag at gumagawa ng dokumentong JSON gamit ang ArduinoJson na naglalaman ng antas na ito. Pagkatapos, isine-serialize ito bilang string at ipinapadala ng MQTT client sa paksa ng telemetry sa MQTT.

1. I-upload ang code sa iyong Wio Terminal, at gamitin ang Serial Monitor upang makita ang mga antas ng liwanag na ipinapadala sa MQTT broker.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Makikita mo ang code na ito sa [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) na folder.

😀 Matagumpay kang nakapagpadala ng telemetry mula sa iyong device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->