# ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਆਪਣੀ ਨਾਈਟਲਾਈਟ ਨੂੰ ਕੰਟਰੋਲ ਕਰੋ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਅਤੇ Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ MQTT ਬ੍ਰੋਕਰ ਤੋਂ ਆਪਣੇ Raspberry Pi ਜਾਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਨੂੰ ਭੇਜੇ ਗਏ ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲਵੋਗੇ।

## ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲਵੋ

ਅਗਲਾ ਕਦਮ MQTT ਬ੍ਰੋਕਰ ਤੋਂ ਭੇਜੀਆਂ ਗਈਆਂ ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲੈਣਾ ਅਤੇ ਉਨ੍ਹਾਂ ਦਾ ਜਵਾਬ ਦੇਣਾ ਹੈ।

### ਕੰਮ

ਕਮਾਂਡਾਂ ਦੀ ਗਾਹਕੀ ਲਵੋ।

1. VS Code ਵਿੱਚ ਨਾਈਟਲਾਈਟ ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਟਰਮੀਨਲ ਵਿੱਚ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਚੱਲ ਰਿਹਾ ਹੈ। ਜੇ ਤੁਸੀਂ Raspberry Pi ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਨਹੀਂ ਵਰਤੋਗੇ।

1. ਦੀ ਪਰਿਭਾਸ਼ਾ ਤੋਂ ਬਾਅਦ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ: `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    ਇਹ `server_command_topic` ਉਹ MQTT ਵਿਸ਼ਾ ਹੈ ਜਿਸ ਦੀ ਡਿਵਾਈਸ LED ਕਮਾਂਡਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਗਾਹਕੀ ਲਵੇਗੀ।

1. ਮੁੱਖ ਲੂਪ ਤੋਂ ਬਿਲਕੁਲ ਉੱਪਰ, ਇਸ ਤੋਂ ਬਾਅਦ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `mqtt_client.loop_start()` ਲਾਈਨ:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    ਇਹ ਕੋਡ ਇੱਕ ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, `handle_command`, ਜੋ ਇੱਕ ਸੁਨੇਹੇ ਨੂੰ JSON ਦਸਤਾਵੇਜ਼ ਵਜੋਂ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ `led_on` ਪ੍ਰਾਪਰਟੀ ਦਾ ਮੁੱਲ ਲੱਭਦਾ ਹੈ। ਜੇ ਇਸਦਾ ਮੁੱਲ `True` ਹੋਵੇ, ਤਾਂ LED ਚਾਲੂ ਹੋ ਜਾਂਦੀ ਹੈ, ਨਹੀਂ ਤਾਂ ਇਹ ਬੰਦ ਹੋ ਜਾਂਦੀ ਹੈ।

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. ਕੋਡ ਨੂੰ ਉਸੇ ਤਰ੍ਹਾਂ ਚਲਾਓ ਜਿਵੇਂ ਤੁਸੀਂ ਅਸਾਈਨਮੈਂਟ ਦੇ ਪਿਛਲੇ ਹਿੱਸੇ ਵਾਲਾ ਕੋਡ ਚਲਾਇਆ ਸੀ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ CounterFit ਐਪ ਚੱਲ ਰਹੀ ਹੈ ਅਤੇ ਲਾਈਟ ਸੈਂਸਰ ਅਤੇ LED ਸਹੀ ਪਿੰਨਾਂ ਉੱਤੇ ਬਣਾਏ ਗਏ ਹਨ।

1. ਆਪਣੇ ਭੌਤਿਕ ਜਾਂ ਵਰਚੁਅਲ ਡਿਵਾਈਸ ਵੱਲੋਂ ਪਛਾਣੇ ਗਏ ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਬਦਲੋ। ਪ੍ਰਾਪਤ ਹੋ ਰਹੇ ਸੁਨੇਹੇ ਅਤੇ ਭੇਜੀਆਂ ਜਾ ਰਹੀਆਂ ਕਮਾਂਡਾਂ ਟਰਮੀਨਲ ਵਿੱਚ ਲਿਖੀਆਂ ਜਾਣਗੀਆਂ। ਰੌਸ਼ਨੀ ਦੇ ਪੱਧਰ ਦੇ ਆਧਾਰ 'ਤੇ LED ਵੀ ਚਾਲੂ ਅਤੇ ਬੰਦ ਹੋਵੇਗੀ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [ਕੋਡ-ਕਮਾਂਡਾਂ/ਵਰਚੁਅਲ-ਡਿਵਾਈਸ](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ਫੋਲਡਰ ਵਿੱਚ ਜਾਂ [ਕੋਡ-ਕਮਾਂਡਾਂ/ਪੀ](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਨੂੰ MQTT ਬ੍ਰੋਕਰ ਤੋਂ ਆਉਣ ਵਾਲੀਆਂ ਕਮਾਂਡਾਂ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ ਸਫਲਤਾਪੂਰਵਕ ਕੋਡ ਕਰ ਲਿਆ ਹੈ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->