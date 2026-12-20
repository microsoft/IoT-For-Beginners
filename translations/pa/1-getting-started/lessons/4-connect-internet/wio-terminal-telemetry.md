# ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਆਪਣੀ ਨਾਈਟਲਾਈਟ ਨੂੰ ਕੰਟਰੋਲ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਤੋਂ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰਾਂ ਵਾਲੀ ਟੈਲੀਮੈਟਰੀ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਭੇਜੋਗੇ।

## JSON Arduino ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰੋ

MQTT ਰਾਹੀਂ ਸੁਨੇਹੇ ਭੇਜਣ ਦਾ ਇੱਕ ਪ੍ਰਸਿੱਧ ਤਰੀਕਾ JSON ਦੀ ਵਰਤੋਂ ਕਰਨਾ ਹੈ। JSON ਲਈ ਇੱਕ Arduino ਲਾਇਬ੍ਰੇਰੀ ਹੈ ਜੋ JSON ਦਸਤਾਵੇਜ਼ਾਂ ਨੂੰ ਪੜ੍ਹਨਾ ਅਤੇ ਲਿਖਣਾ ਆਸਾਨ ਬਣਾਉਂਦੀ ਹੈ।

### ਕੰਮ

Arduino JSON ਲਾਇਬ੍ਰੇਰੀ ਇੰਸਟਾਲ ਕਰੋ।

1. VS Code ਵਿੱਚ ਨਾਈਟਲਾਈਟ ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਈਨ ਨੂੰ `lib_deps` ਸੂਚੀ ਵਿੱਚ ਵਾਧੂ ਲਾਈਨ ਵਜੋਂ `platformio.ini` ਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ਇਹ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ [ArduinoJson](https://arduinojson.org), ਜੋ JSON ਲਈ ਇੱਕ Arduino ਲਾਇਬ੍ਰੇਰੀ ਹੈ।

## ਟੈਲੀਮੈਟਰੀ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ

ਅਗਲਾ ਕਦਮ ਟੈਲੀਮੈਟਰੀ ਵਾਲਾ JSON ਦਸਤਾਵੇਜ਼ ਬਣਾਉਣਾ ਅਤੇ ਇਸਨੂੰ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਭੇਜਣਾ ਹੈ।

### ਕੰਮ - ਟੈਲੀਮੈਟਰੀ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ

MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਟੈਲੀਮੈਟਰੀ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `config.h` ਫਾਈਲ ਦੇ ਅੰਤ ਵਿੱਚ ਜੋੜੋ, ਤਾਂ ਜੋ MQTT ਬ੍ਰੋਕਰ ਲਈ ਟੈਲੀਮੈਟਰੀ ਵਿਸ਼ੇ ਦਾ ਨਾਮ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤਾ ਜਾ ਸਕੇ:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    ਇਹ `CLIENT_TELEMETRY_TOPIC` ਉਹ ਵਿਸ਼ਾ ਹੈ ਜਿਸ 'ਤੇ ਡਿਵਾਈਸ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੇਗੀ।

1. ਖੋਲ੍ਹੋ `main.cpp` ਫਾਈਲ

1. ਹੇਠਾਂ ਦਿੱਤਾ `#include` ਡਾਇਰੈਕਟਿਵ ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ ਜੋੜੋ:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `loop` ਫੰਕਸ਼ਨ ਦੇ ਅੰਦਰ, ਇਸ ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ `delay`:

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

    ਇਹ ਕੋਡ ਰੌਸ਼ਨੀ ਦਾ ਪੱਧਰ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ ArduinoJson ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇਸ ਪੱਧਰ ਵਾਲਾ JSON ਦਸਤਾਵੇਜ਼ ਬਣਾਉਂਦਾ ਹੈ। ਫਿਰ ਇਸਨੂੰ ਇੱਕ ਸਤਰ ਵਿੱਚ ਸੀਰੀਅਲਾਈਜ਼ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ MQTT ਕਲਾਇੰਟ ਵੱਲੋਂ ਟੈਲੀਮੈਟਰੀ MQTT ਵਿਸ਼ੇ 'ਤੇ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

1. ਕੋਡ ਆਪਣੇ Wio Terminal 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਭੇਜੇ ਜਾ ਰਹੇ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਦੇਖਣ ਲਈ Serial Monitor ਦੀ ਵਰਤੋਂ ਕਰੋ।

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਤੋਂ ਟੈਲੀਮੈਟਰੀ ਸਫਲਤਾਪੂਰਵਕ ਭੇਜ ਦਿੱਤੀ ਹੈ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->