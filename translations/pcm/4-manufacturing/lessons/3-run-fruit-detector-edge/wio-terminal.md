# Classify image wit image classifier wey dey use IoT Edge - Wio Terminal

For dis part of di lesson, you go use Image Classifier wey dey run for di IoT Edge device.

## Use di IoT Edge classifier

You fit redirect di IoT device make e use di IoT Edge image classifier. URL for di Image Classifier na `http://<IP address or name>/image`, make e replace `<IP address or name>` wit di IP address or host name of di computer wey dey run IoT Edge.

### Task - use di IoT Edge classifier

1. Open di `fruit-quality-detector` app project if e neva open.

1. Di image classifier dey run as REST API wey dey use HTTP, no be HTTPS, so di call need to use WiFi client wey dey work only wit HTTP calls. Dis mean say di certificate no dey needed. Delete di `CERTIFICATE` from di `config.h` file.

1. Di prediction URL wey dey inside di `config.h` file need make dem update am to di new URL. You fit also delete di `PREDICTION_KEY` because dem no need am.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Replace `<URL>` am wit di URL for your classifier.

1. For `main.cpp`, change di include directive for WiFi Client Secure make e import di standard HTTP version:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Change di declaration for `WiFiClient` make e be di HTTP version:

    ```cpp
    WiFiClient client;
    ```

1. Select di line wey dey set di certificate for di WiFi client. Remove di line `client.setCACert(CERTIFICATE);` from di `connectWiFi` function.

1. For di `classifyImage` function, remove di `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` line wey dey set di prediction key for di header.

1. Upload and run your code. Point di camera to some fruit and press di C button. You go see di output for di serial monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 You fit find dis code for di [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) folder.

😀 Your program wey dey classify fruit quality don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->