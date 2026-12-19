# ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਆਪਣੀ ਨਾਈਟਲਾਈਟ ਨੂੰ ਕੰਟਰੋਲ ਕਰੋ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਅਤੇ Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Raspberry Pi ਜਾਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਤੋਂ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰਾਂ ਵਾਲੀ ਟੈਲੀਮੈਟਰੀ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਭੇਜੋਗੇ।

## ਟੈਲੀਮੈਟਰੀ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ

ਅਗਲਾ ਕਦਮ ਟੈਲੀਮੈਟਰੀ ਵਾਲਾ JSON ਦਸਤਾਵੇਜ਼ ਬਣਾਉਣਾ ਅਤੇ ਇਸਨੂੰ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਭੇਜਣਾ ਹੈ।

### ਕੰਮ

MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਟੈਲੀਮੈਟਰੀ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ।

1. VS Code ਵਿੱਚ ਨਾਈਟਲਾਈਟ ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਟਰਮੀਨਲ ਵਿੱਚ ਵਰਚੁਅਲ ਵਾਤਾਵਰਨ ਚੱਲ ਰਿਹਾ ਹੈ। ਜੇ ਤੁਸੀਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਵਰਚੁਅਲ ਵਾਤਾਵਰਨ ਨਹੀਂ ਵਰਤੋਗੇ।

1. ਹੇਠਾਂ ਦਿੱਤਾ import ਫ਼ਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ ਜੋੜੋ: `app.py` ਫ਼ਾਈਲ:

    ```python
    import json
    ```

    ਇਹ `json` ਲਾਇਬ੍ਰੇਰੀ ਟੈਲੀਮੈਟਰੀ ਨੂੰ JSON ਦਸਤਾਵੇਜ਼ ਵਜੋਂ ਏਨਕੋਡ ਕਰਨ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤਾ `client_name` ਐਲਾਨ ਤੋਂ ਬਾਅਦ ਜੋੜੋ:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    ਇਹ `client_telemetry_topic` ਉਹ MQTT ਵਿਸ਼ਾ ਹੈ ਜਿਸ 'ਤੇ ਡਿਵਾਈਸ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੇਗੀ।

1. ਫ਼ਾਈਲ ਦੇ ਅੰਤ ਵਿੱਚ ਮੌਜੂਦ `while True:` ਲੂਪ ਦੀ ਸਮੱਗਰੀ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ ਬਦਲੋ:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    ਇਹ ਕੋਡ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਨੂੰ JSON ਦਸਤਾਵੇਜ਼ ਵਿੱਚ ਪੈਕ ਕਰਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ MQTT ਬ੍ਰੋਕਰ ਨੂੰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ ਸੁਨੇਹੇ ਭੇਜਣ ਦੀ ਆਵ੍ਰਿਤੀ ਘਟਾਉਣ ਲਈ ਕੁਝ ਸਮੇਂ ਵਾਸਤੇ ਰੁਕਦਾ ਹੈ।

1. ਕੋਡ ਨੂੰ ਉਸੇ ਤਰ੍ਹਾਂ ਚਲਾਓ ਜਿਵੇਂ ਤੁਸੀਂ ਅਸਾਈਨਮੈਂਟ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਦਾ ਕੋਡ ਚਲਾਇਆ ਸੀ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ CounterFit ਐਪ ਚੱਲ ਰਹੀ ਹੈ ਅਤੇ ਲਾਈਟ ਸੈਂਸਰ ਤੇ LED ਸਹੀ ਪਿੰਨਾਂ 'ਤੇ ਬਣਾਏ ਗਏ ਹਨ।

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ਫੋਲਡਰ ਵਿੱਚ ਜਾਂ [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਤੋਂ ਟੈਲੀਮੈਟਰੀ ਸਫਲਤਾਪੂਰਵਕ ਭੇਜ ਦਿੱਤੀ ਹੈ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->