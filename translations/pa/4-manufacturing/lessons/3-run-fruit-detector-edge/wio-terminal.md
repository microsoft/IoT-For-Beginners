# IoT Edge ਆਧਾਰਿਤ ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਨਾਲ ਚਿੱਤਰ ਦੀ ਸ਼੍ਰੇਣੀ ਪਛਾਣੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ IoT Edge ਡਿਵਾਈਸ 'ਤੇ ਚੱਲ ਰਹੇ ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰੋਗੇ।

## IoT Edge ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰੋ

IoT ਡਿਵਾਈਸ ਨੂੰ IoT Edge ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਮੁੜ ਨਿਰਦੇਸ਼ਿਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ ਦਾ URL ਹੈ `http://<IP address or name>/image`, ਦੀ ਥਾਂ `<IP address or name>` IoT Edge ਚਲਾ ਰਹੇ ਕੰਪਿਊਟਰ ਦਾ IP ਪਤਾ ਜਾਂ ਹੋਸਟ ਨਾਮ ਵਰਤ ਕੇ।

### ਕੰਮ - IoT Edge ਵਰਗੀਕਰਤਾ ਦੀ ਵਰਤੋਂ ਕਰੋ

1. ਖੋਲ੍ਹੋ `fruit-quality-detector` ਐਪ ਪ੍ਰੋਜੈਕਟ, ਜੇਕਰ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਚਿੱਤਰ ਵਰਗੀਕਰਤਾ HTTPS ਦੀ ਬਜਾਏ HTTP ਦੀ ਵਰਤੋਂ ਕਰਦੇ ਹੋਏ REST API ਵਜੋਂ ਚੱਲ ਰਿਹਾ ਹੈ, ਇਸ ਲਈ ਕਾਲ ਲਈ ਅਜਿਹਾ WiFi ਕਲਾਇੰਟ ਵਰਤਣਾ ਲੋੜੀਂਦਾ ਹੈ ਜੋ ਸਿਰਫ਼ HTTP ਕਾਲਾਂ ਨਾਲ ਕੰਮ ਕਰਦਾ ਹੋਵੇ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਸਰਟੀਫਿਕੇਟ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਇਸਨੂੰ ਮਿਟਾਓ `CERTIFICATE` ਵਿੱਚੋਂ `config.h` ਫ਼ਾਈਲ।

1. ਵਿੱਚ ਭਵਿੱਖਬਾਣੀ URL `config.h` ਫ਼ਾਈਲ ਨੂੰ ਨਵੇਂ URL ਨਾਲ ਅੱਪਡੇਟ ਕਰਨ ਦੀ ਲੋੜ ਹੈ। ਤੁਸੀਂ `PREDICTION_KEY` ਨੂੰ ਵੀ ਮਿਟਾ ਸਕਦੇ ਹੋ, ਕਿਉਂਕਿ ਇਸਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    ਬਦਲੋ `<URL>` ਆਪਣੇ ਵਰਗੀਕਰਤਾ ਦੇ URL ਨਾਲ।

1. ਵਿੱਚ `main.cpp`, WiFi Client Secure ਲਈ ਸ਼ਾਮਲ ਕਰਨ ਵਾਲੇ ਨਿਰਦੇਸ਼ ਨੂੰ ਬਦਲ ਕੇ ਮਿਆਰੀ HTTP ਵਰਜਨ ਲਿਆਓ:

    ```cpp
    #include <WiFiClient.h>
    ```

1. ਦੀ ਘੋਸ਼ਣਾ ਨੂੰ ਬਦਲੋ `WiFiClient` ਤਾਂ ਜੋ ਇਹ HTTP ਵਰਜਨ ਹੋਵੇ:

    ```cpp
    WiFiClient client;
    ```

1. ਉਹ ਲਾਈਨ ਚੁਣੋ ਜੋ WiFi ਕਲਾਇੰਟ 'ਤੇ ਸਰਟੀਫਿਕੇਟ ਸੈੱਟ ਕਰਦੀ ਹੈ। ਇਹ ਲਾਈਨ ਹਟਾਓ `client.setCACert(CERTIFICATE);` ਵਿੱਚੋਂ `connectWiFi` ਫੰਕਸ਼ਨ।

1. ਵਿੱਚ `classifyImage` ਫੰਕਸ਼ਨ, ਹਟਾਓ `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` ਉਹ ਲਾਈਨ ਜੋ ਹੈਡਰ ਵਿੱਚ ਭਵਿੱਖਬਾਣੀ ਕੁੰਜੀ ਸੈੱਟ ਕਰਦੀ ਹੈ।

1. ਆਪਣਾ ਕੋਡ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਚਲਾਓ। ਕੈਮਰਾ ਕਿਸੇ ਫਲ ਵੱਲ ਕਰੋ ਅਤੇ C ਬਟਨ ਦਬਾਓ। ਤੁਹਾਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਨਤੀਜਾ ਦਿਖਾਈ ਦੇਵੇਗਾ:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) ਫੋਲਡਰ।

😀 ਤੁਹਾਡਾ ਫਲਾਂ ਦੀ ਗੁਣਵੱਤਾ ਵਰਗੀਕਰਣ ਪ੍ਰੋਗਰਾਮ ਸਫ਼ਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->