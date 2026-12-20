# ਤਾਪਮਾਨ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ Wio Terminal ਵੱਲੋਂ ਪੜ੍ਹੇ ਤਾਪਮਾਨ ਦੇ ਮੁੱਲ MQTT ਰਾਹੀਂ ਭੇਜੋਗੇ, ਤਾਂ ਜੋ ਬਾਅਦ ਵਿੱਚ ਉਹਨਾਂ ਦੀ ਵਰਤੋਂ GDD ਦੀ ਗਣਨਾ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾ ਸਕੇ।

## ਤਾਪਮਾਨ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ

ਤਾਪਮਾਨ ਪੜ੍ਹ ਲੈਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ MQTT ਰਾਹੀਂ ਕੁਝ ‘ਸਰਵਰ’ ਕੋਡ ਨੂੰ ਭੇਜਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਜੋ ਮੁੱਲ ਪੜ੍ਹੇਗਾ ਅਤੇ ਉਹਨਾਂ ਨੂੰ GDD ਦੀ ਗਣਨਾ ਲਈ ਵਰਤਣ ਵਾਸਤੇ ਸੰਭਾਲ ਕੇ ਰੱਖੇਗਾ। ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਇੰਟਰਨੈੱਟ ਤੋਂ ਸਮਾਂ ਨਹੀਂ ਪੜ੍ਹਦੇ ਅਤੇ ਨਾ ਹੀ ਉਹਨਾਂ ਵਿੱਚ ਪਹਿਲਾਂ ਤੋਂ ਰੀਅਲ-ਟਾਈਮ ਕਲਾਕ ਰਾਹੀਂ ਸਮੇਂ ਦਾ ਹਿਸਾਬ ਰੱਖਣ ਦੀ ਸਹੂਲਤ ਹੁੰਦੀ ਹੈ। ਇਸ ਲਈ ਡਿਵਾਈਸ ਨੂੰ ਇਹ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕਰਨਾ ਪੈਂਦਾ ਹੈ, ਬਸ਼ਰਤੇ ਇਸ ਵਿੱਚ ਲੋੜੀਂਦਾ ਹਾਰਡਵੇਅਰ ਹੋਵੇ।

ਇਸ ਪਾਠ ਨੂੰ ਸੌਖਾ ਬਣਾਉਣ ਲਈ, ਸੈਂਸਰ ਡਾਟੇ ਦੇ ਨਾਲ ਸਮਾਂ ਨਹੀਂ ਭੇਜਿਆ ਜਾਵੇਗਾ। ਇਸ ਦੀ ਬਜਾਏ, ਸੁਨੇਹੇ ਮਿਲਣ ਉੱਤੇ ਸਰਵਰ ਕੋਡ ਇਸਨੂੰ ਬਾਅਦ ਵਿੱਚ ਜੋੜ ਸਕਦਾ ਹੈ।

### ਕਾਰਜ

ਤਾਪਮਾਨ ਡਾਟਾ ਭੇਜਣ ਲਈ ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. ਖੋਲ੍ਹੋ `temperature-sensor` Wio Terminal ਪ੍ਰੋਜੈਕਟ

1. MQTT ਨਾਲ ਜੁੜਨ ਅਤੇ ਟੈਲੀਮੈਟਰੀ ਭੇਜਣ ਲਈ ਪਾਠ 4 ਵਿੱਚ ਕੀਤੇ ਕਦਮ ਦੁਹਰਾਓ। ਤੁਸੀਂ ਉਹੀ ਜਨਤਕ Mosquitto ਬ੍ਰੋਕਰ ਵਰਤੋਗੇ।

    ਇਸ ਲਈ ਕਦਮ ਇਹ ਹਨ:

    - Seeed WiFi ਅਤੇ MQTT ਲਾਇਬ੍ਰੇਰੀਆਂ ਸ਼ਾਮਲ ਕਰੋ `.ini` ਫ਼ਾਈਲ ਵਿੱਚ
    - WiFi ਨਾਲ ਜੁੜਨ ਲਈ ਕੌਂਫਿਗ ਫ਼ਾਈਲ ਅਤੇ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ
    - MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਜੁੜਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ
    - ਟੈਲੀਮੈਟਰੀ ਭੇਜਣ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ

    > ⚠️ ਲੋੜ ਪੈਣ 'ਤੇ ਪਾਠ 4 ਵਿੱਚ ਦਿੱਤੀਆਂ [MQTT ਨਾਲ ਜੁੜਨ ਦੀਆਂ ਹਦਾਇਤਾਂ](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) ਅਤੇ [ਟੈਲੀਮੈਟਰੀ ਭੇਜਣ ਦੀਆਂ ਹਦਾਇਤਾਂ](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) ਵੇਖੋ।

1. ਯਕੀਨੀ ਬਣਾਓ ਕਿ `CLIENT_NAME` ਵਿੱਚ `config.h` ਹੈਡਰ ਫ਼ਾਈਲ ਇਸ ਪ੍ਰੋਜੈਕਟ ਅਨੁਸਾਰ ਹੋਵੇ:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. ਟੈਲੀਮੈਟਰੀ ਲਈ, ਰੌਸ਼ਨੀ ਦਾ ਮੁੱਲ ਭੇਜਣ ਦੀ ਬਜਾਏ, DHT ਸੈਂਸਰ ਤੋਂ ਪੜ੍ਹਿਆ ਤਾਪਮਾਨ ਮੁੱਲ JSON ਦਸਤਾਵੇਜ਼ ਦੀ ਇੱਕ ਪ੍ਰਾਪਰਟੀ ਵਿੱਚ ਭੇਜੋ, ਜਿਸਦਾ ਨਾਮ `temperature` ਨੂੰ ਬਦਲ ਕੇ `loop` ਫੰਕਸ਼ਨ ਵਿੱਚ `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. ਤਾਪਮਾਨ ਦਾ ਮੁੱਲ ਬਹੁਤ ਵਾਰ ਪੜ੍ਹਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ—ਥੋੜ੍ਹੇ ਸਮੇਂ ਵਿੱਚ ਇਸ ਵਿੱਚ ਬਹੁਤਾ ਬਦਲਾਅ ਨਹੀਂ ਹੋਵੇਗਾ। ਇਸ ਲਈ `delay` ਵਿੱਚ `loop` ਫੰਕਸ਼ਨ ਨੂੰ 10 ਮਿੰਟਾਂ ਲਈ ਸੈੱਟ ਕਰੋ:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` ਫੰਕਸ਼ਨ ਸਮਾਂ ਮਿਲੀਸਕਿੰਟਾਂ ਵਿੱਚ ਲੈਂਦਾ ਹੈ, ਇਸ ਲਈ ਮੁੱਲ ਨੂੰ ਪੜ੍ਹਨਾ ਸੌਖਾ ਬਣਾਉਣ ਵਾਸਤੇ ਇਸਨੂੰ ਇੱਕ ਗਣਨਾ ਦੇ ਨਤੀਜੇ ਵਜੋਂ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਇੱਕ ਸਕਿੰਟ ਵਿੱਚ 1,000ms ਅਤੇ ਇੱਕ ਮਿੰਟ ਵਿੱਚ 60s ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ 10 x (ਇੱਕ ਮਿੰਟ ਵਿੱਚ 60s) x (ਇੱਕ ਸਕਿੰਟ ਵਿੱਚ 1000ms) ਨਾਲ 10 ਮਿੰਟਾਂ ਦੀ ਦੇਰੀ ਬਣਦੀ ਹੈ।

1. ਇਸਨੂੰ ਆਪਣੇ Wio Terminal ਉੱਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਭੇਜੇ ਜਾ ਰਹੇ ਤਾਪਮਾਨ ਨੂੰ ਦੇਖਣ ਲਈ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਰਤੋ।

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

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਸੀਂ ਆਪਣੀ ਡਿਵਾਈਸ ਤੋਂ ਤਾਪਮਾਨ ਨੂੰ ਟੈਲੀਮੈਟਰੀ ਵਜੋਂ ਸਫਲਤਾਪੂਰਵਕ ਭੇਜ ਦਿੱਤਾ ਹੈ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->