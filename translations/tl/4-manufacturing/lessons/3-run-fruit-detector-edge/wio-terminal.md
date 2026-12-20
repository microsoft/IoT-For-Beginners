# Pag-classify ng larawan gamit ang image classifier na nakabatay sa IoT Edge - Wio Terminal

Sa bahaging ito ng aralin, gagamitin mo ang Image Classifier na tumatakbo sa IoT Edge device.

## Gamitin ang IoT Edge classifier

Maaaring i-redirect ang IoT device upang gamitin ang IoT Edge image classifier. Ang URL ng Image Classifier ay `http://<IP address or name>/image`, na papalitan ang `<IP address or name>` ng IP address o hostname ng computer na nagpapatakbo ng IoT Edge.

### Gawain - gamitin ang IoT Edge classifier

1. Buksan ang `fruit-quality-detector` proyekto ng app kung hindi pa ito nakabukas.

1. Tumatakbo ang image classifier bilang REST API gamit ang HTTP, hindi HTTPS, kaya kailangang gumamit ang tawag ng WiFi client na para lamang sa mga HTTP na tawag. Ibig sabihin, hindi kailangan ang certificate. Tanggalin ang `CERTIFICATE` mula sa `config.h` file.

1. Kailangang i-update ang prediction URL sa `config.h` file upang gamitin ang bagong URL. Maaari mo ring tanggalin ang `PREDICTION_KEY` dahil hindi ito kailangan.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Palitan ang `<URL>` ng URL ng iyong classifier.

1. Sa `main.cpp`, palitan ang include directive para sa WiFi Client Secure upang i-import ang karaniwang bersyon ng HTTP:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Palitan ang deklarasyon ng `WiFiClient` upang maging bersyong HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Piliin ang linyang nagtatakda ng certificate sa WiFi client. Alisin ang linyang `client.setCACert(CERTIFICATE);` mula sa `connectWiFi` function.

1. Sa `classifyImage` function, alisin ang `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` linyang nagtatakda ng prediction key sa header.

1. I-upload at patakbuhin ang iyong code. Itutok ang camera sa ilang prutas at pindutin ang C button. Makikita mo ang output sa serial monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Makikita mo ang code na ito sa [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) folder.

😀 Tagumpay ang iyong programang pang-classify ng kalidad ng prutas!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->