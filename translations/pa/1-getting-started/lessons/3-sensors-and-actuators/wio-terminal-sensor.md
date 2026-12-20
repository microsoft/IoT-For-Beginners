# ਇੱਕ ਸੈਂਸਰ ਜੋੜੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਉੱਤੇ ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ ਦੀ ਵਰਤੋਂ ਕਰੋਗੇ।

## ਹਾਰਡਵੇਅਰ

ਇਸ ਪਾਠ ਲਈ ਸੈਂਸਰ ਇੱਕ **ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ** ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ, ਜੋ [ਫੋਟੋਡਾਇਓਡ](https://wikipedia.org/wiki/Photodiode) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪ੍ਰਕਾਸ਼ ਨੂੰ ਬਿਜਲਈ ਸੰਕੇਤ ਵਿੱਚ ਬਦਲਦਾ ਹੈ। ਇਹ ਇੱਕ ਐਨਾਲੌਗ ਸੰਵੇਦਕ ਹੈ, ਜੋ 0 ਤੋਂ 1,023 ਤੱਕ ਦਾ ਪੂਰਨ ਅੰਕ ਮੁੱਲ ਭੇਜਦਾ ਹੈ। ਇਹ ਮੁੱਲ ਪ੍ਰਕਾਸ਼ ਦੀ ਸਾਪੇਖ ਮਾਤਰਾ ਦਰਸਾਉਂਦਾ ਹੈ ਅਤੇ ਮਾਪ ਦੀ ਕਿਸੇ ਵੀ ਮਿਆਰੀ ਇਕਾਈ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ, ਜਿਵੇਂ ਕਿ [lux](https://wikipedia.org/wiki/Lux).

ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ Wio Terminal ਵਿੱਚ ਹੀ ਬਣਿਆ ਹੋਇਆ ਹੈ ਅਤੇ ਪਿਛਲੇ ਪਾਸੇ ਦਿੱਤੀ ਪਾਰਦਰਸ਼ੀ ਪਲਾਸਟਿਕ ਦੀ ਖਿੜਕੀ ਰਾਹੀਂ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ।

![Wio Terminal ਦੇ ਪਿਛਲੇ ਪਾਸੇ ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ](../../../../../translated_images/pa/wio-light-sensor.b1f529f3c95f5165.webp)

## ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ ਡਿਵਾਈਸ ਨੂੰ ਇਸ ਵਿੱਚ ਬਣੇ ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ

ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. ਇਸ ਅਸਾਈਨਮੈਂਟ ਦੇ ਪਿਛਲੇ ਭਾਗ ਵਿੱਚ ਬਣਾਇਆ nightlight ਪ੍ਰੋਜੈਕਟ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ

1. ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਈਨ `setup` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    ਇਹ ਲਾਈਨ ਸੰਵੇਦਕ ਹਾਰਡਵੇਅਰ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਪਿੰਨਾਂ ਦੀ ਸੰਰਚਨਾ ਕਰਦੀ ਹੈ।

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. ਇਸ ਦੀ ਸਮੱਗਰੀ ਮਿਟਾਓ `loop` ਫੰਕਸ਼ਨ।

1. ਹੁਣ ਖਾਲੀ ਹੋਏ `loop` ਫੰਕਸ਼ਨ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ।

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    ਇਹ ਕੋਡ ਇੱਕ ਐਨਾਲੌਗ ਮੁੱਲ ਪੜ੍ਹਦਾ ਹੈ `WIO_LIGHT` ਪਿੰਨ ਤੋਂ। ਇਹ ਬੋਰਡ ਉੱਤੇ ਲੱਗੇ ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ ਤੋਂ 0 ਤੋਂ 1,023 ਤੱਕ ਦਾ ਮੁੱਲ ਪੜ੍ਹਦਾ ਹੈ। ਫਿਰ ਇਹ ਮੁੱਲ ਸੀਰੀਅਲ ਪੋਰਟ ਨੂੰ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਜੋ ਇਹ ਕੋਡ ਚੱਲਦੇ ਸਮੇਂ ਤੁਸੀਂ ਇਸਨੂੰ Serial Monitor ਵਿੱਚ ਪੜ੍ਹ ਸਕੋ। `Serial.print` ਬਿਨਾਂ ਅੰਤ ਵਿੱਚ ਨਵੀਂ ਲਾਈਨ ਜੋੜੇ ਲਿਖਦਾ ਹੈ, ਇਸ ਲਈ ਹਰ ਲਾਈਨ ਦੀ ਸ਼ੁਰੂਆਤ `Light value:` ਨਾਲ ਹੋਵੇਗੀ ਅਤੇ ਅੰਤ ਵਿੱਚ ਅਸਲ ਪ੍ਰਕਾਸ਼ ਮੁੱਲ ਹੋਵੇਗਾ।

1. ਇੱਕ ਸਕਿੰਟ ਦੀ ਛੋਟੀ ਦੇਰੀ ਜੋੜੋ (1,000ms) ਦੇ ਅੰਤ ਵਿੱਚ `loop` ਕਿਉਂਕਿ ਪ੍ਰਕਾਸ਼ ਦੇ ਪੱਧਰਾਂ ਦੀ ਲਗਾਤਾਰ ਜਾਂਚ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਦੇਰੀ ਨਾਲ ਡਿਵਾਈਸ ਦੀ ਬਿਜਲੀ ਦੀ ਖਪਤ ਘੱਟ ਹੁੰਦੀ ਹੈ।

    ```cpp
    delay(1000);
    ```

1. Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਨਾਲ ਮੁੜ ਜੋੜੋ ਅਤੇ ਪਹਿਲਾਂ ਵਾਂਗ ਨਵਾਂ ਕੋਡ ਅੱਪਲੋਡ ਕਰੋ।

1. Serial Monitor ਖੋਲ੍ਹੋ। ਪ੍ਰਕਾਸ਼ ਦੇ ਮੁੱਲ ਟਰਮੀਨਲ ਵਿੱਚ ਦਿਖਾਈ ਦੇਣਗੇ। Wio Terminal ਦੇ ਪਿਛਲੇ ਪਾਸੇ ਪ੍ਰਕਾਸ਼ ਸੰਵੇਦਕ ਨੂੰ ਢੱਕੋ ਅਤੇ ਖੋਲ੍ਹੋ, ਤਾਂ ਮੁੱਲ ਬਦਲ ਜਾਣਗੇ।

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇਸ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡੇ nightlight ਪ੍ਰੋਗਰਾਮ ਵਿੱਚ ਸੈਂਸਰ ਜੋੜਨਾ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->