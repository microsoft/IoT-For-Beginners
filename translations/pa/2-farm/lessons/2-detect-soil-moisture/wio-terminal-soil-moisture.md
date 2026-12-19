# ਮਿੱਟੀ ਦੀ ਨਮੀ ਮਾਪੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਨਾਲ ਇੱਕ ਕੈਪੈਸਿਟਿਵ ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਜੋੜੋਗੇ ਅਤੇ ਇਸ ਤੋਂ ਮੁੱਲ ਪੜ੍ਹੋਗੇ।

## ਹਾਰਡਵੇਅਰ

Wio Terminal ਲਈ ਇੱਕ ਕੈਪੈਸਿਟਿਵ ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਦੀ ਲੋੜ ਹੈ।

ਤੁਸੀਂ ਜੋ ਸੈਂਸਰ ਵਰਤੋਗੇ, ਉਹ ਇੱਕ [ਕੈਪੈਸਿਟਿਵ ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)ਹੈ, ਜੋ ਮਿੱਟੀ ਦੀ ਕੈਪੈਸਿਟੈਂਸ ਦਾ ਪਤਾ ਲਗਾ ਕੇ ਉਸ ਦੀ ਨਮੀ ਮਾਪਦਾ ਹੈ। ਕੈਪੈਸਿਟੈਂਸ ਮਿੱਟੀ ਦੀ ਇੱਕ ਵਿਸ਼ੇਸ਼ਤਾ ਹੈ ਜੋ ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਦਲਣ ਨਾਲ ਬਦਲਦੀ ਹੈ। ਜਿਵੇਂ-ਜਿਵੇਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਵਧਦੀ ਹੈ, ਵੋਲਟੇਜ ਘਟਦਾ ਹੈ।

ਇਹ ਇੱਕ ਐਨਾਲੌਗ ਸੈਂਸਰ ਹੈ, ਇਸ ਲਈ ਇਹ Wio Terminal ਦੇ ਐਨਾਲੌਗ ਪਿੰਨਾਂ ਨਾਲ ਜੁੜਦਾ ਹੈ ਅਤੇ 0-1,023 ਤੱਕ ਦਾ ਮੁੱਲ ਬਣਾਉਣ ਲਈ ਬੋਰਡ ਉੱਤੇ ਮੌਜੂਦ ADC ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ।

### ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਜੋੜੋ

Grove ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਨੂੰ Wio Terminal ਦੇ ਸੰਰਚਨਾਯੋਗ ਐਨਾਲੌਗ/ਡਿਜ਼ਿਟਲ ਪੋਰਟ ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।

#### ਕੰਮ - ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਜੋੜੋ

ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਜੋੜੋ।

![ਇੱਕ Grove ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ](../../../../../translated_images/pa/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove ਕੇਬਲ ਦਾ ਇੱਕ ਸਿਰਾ ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਦੇ ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ। ਇਹ ਸਿਰਫ਼ ਇੱਕ ਹੀ ਦਿਸ਼ਾ ਵਿੱਚ ਲੱਗੇਗੀ।

1. Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਜਾਂ ਕਿਸੇ ਹੋਰ ਬਿਜਲੀ ਸਰੋਤ ਤੋਂ ਡਿਸਕਨੈਕਟ ਕਰਕੇ, Grove ਕੇਬਲ ਦਾ ਦੂਜਾ ਸਿਰਾ Wio Terminal ਦੇ ਸੱਜੇ ਪਾਸੇ ਵਾਲੇ Grove ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ, ਜਦੋਂ ਤੁਸੀਂ ਸਕ੍ਰੀਨ ਵੱਲ ਦੇਖ ਰਹੇ ਹੋਵੋ। ਇਹ ਸਾਕਟ ਪਾਵਰ ਬਟਨ ਤੋਂ ਸਭ ਤੋਂ ਦੂਰ ਹੈ।

![ਸੱਜੇ ਪਾਸੇ ਵਾਲੇ ਸਾਕਟ ਨਾਲ ਜੁੜਿਆ Grove ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ](../../../../../translated_images/pa/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚ ਲਗਾਓ। ਇਸ ਉੱਤੇ 'ਸਭ ਤੋਂ ਉੱਚੀ ਸਥਿਤੀ ਦੀ ਲਾਈਨ' ਹੈ—ਸੈਂਸਰ ਉੱਤੇ ਇੱਕ ਚਿੱਟੀ ਲਾਈਨ। ਸੈਂਸਰ ਨੂੰ ਇਸ ਲਾਈਨ ਤੱਕ ਲਗਾਓ, ਪਰ ਇਸ ਤੋਂ ਅੱਗੇ ਨਹੀਂ।

![ਮਿੱਟੀ ਵਿੱਚ ਲੱਗਿਆ Grove ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ](../../../../../translated_images/pa/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. ਹੁਣ ਤੁਸੀਂ Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਨਾਲ ਜੋੜ ਸਕਦੇ ਹੋ।

## ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ Wio Terminal ਨੂੰ ਜੁੜੇ ਹੋਏ ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਬਿਲਕੁਲ ਨਵਾਂ Wio Terminal ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ। ਇਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ ਰੱਖੋ `soil-moisture-sensor`. `setup` ਸੀਰੀਅਲ ਪੋਰਟ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰਨ ਲਈ ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ।

    > ⚠️ ਤੁਸੀਂ ਹਵਾਲਾ ਲੈ ਸਕਦੇ ਹੋ [ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਪ੍ਰੋਜੈਕਟ 1, ਪਾਠ 1 ਵਿੱਚ PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਲਈ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਤੋਂ](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. ਇਸ ਸੈਂਸਰ ਲਈ ਕੋਈ ਲਾਇਬ੍ਰੇਰੀ ਨਹੀਂ ਹੈ। ਇਸ ਦੀ ਬਜਾਏ, ਤੁਸੀਂ ਬਿਲਟ-ਇਨ Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) ਫੰਕਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਐਨਾਲੌਗ ਪਿੰਨ ਤੋਂ ਪੜ੍ਹ ਸਕਦੇ ਹੋ। ਸ਼ੁਰੂਆਤ ਵਿੱਚ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜ ਕੇ ਐਨਾਲੌਗ ਪਿੰਨ ਨੂੰ ਇਨਪੁੱਟ ਵਜੋਂ ਕੌਂਫਿਗਰ ਕਰੋ, ਤਾਂ ਜੋ ਇਸ ਤੋਂ ਮੁੱਲ ਪੜ੍ਹੇ ਜਾ ਸਕਣ। `setup` ਫੰਕਸ਼ਨ ਵਿੱਚ।

    ```cpp
    pinMode(A0, INPUT);
    ```

    ਇਹ `A0` ਪਿੰਨ, ਜੋੜੇ ਹੋਏ ਐਨਾਲੌਗ/ਡਿਜ਼ਿਟਲ ਪਿੰਨ ਨੂੰ ਇਨਪੁੱਟ ਪਿੰਨ ਵਜੋਂ ਸੈੱਟ ਕਰਦਾ ਹੈ, ਜਿਸ ਤੋਂ ਵੋਲਟੇਜ ਪੜ੍ਹਿਆ ਜਾ ਸਕਦਾ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `loop` ਇਸ ਪਿੰਨ ਤੋਂ ਵੋਲਟੇਜ ਪੜ੍ਹਨ ਲਈ ਫੰਕਸ਼ਨ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. ਇਸ ਕੋਡ ਦੇ ਹੇਠਾਂ, ਸੀਰੀਅਲ ਪੋਰਟ ਉੱਤੇ ਮੁੱਲ ਪ੍ਰਿੰਟ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. ਅੰਤ ਵਿੱਚ, 10 ਸਕਿੰਟਾਂ ਦੀ ਦੇਰੀ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    delay(10000);
    ```

1. ਕੋਡ ਨੂੰ ਬਿਲਡ ਕਰਕੇ Wio Terminal ਉੱਤੇ ਅੱਪਲੋਡ ਕਰੋ।

    > ⚠️ ਤੁਸੀਂ ਹਵਾਲਾ ਲੈ ਸਕਦੇ ਹੋ [ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਪ੍ਰੋਜੈਕਟ 1, ਪਾਠ 1 ਵਿੱਚ PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਲਈ ਦਿੱਤੀਆਂ ਹਦਾਇਤਾਂ ਤੋਂ](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. ਅੱਪਲੋਡ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀ ਨਿਗਰਾਨੀ ਕਰ ਸਕਦੇ ਹੋ। ਮਿੱਟੀ ਵਿੱਚ ਕੁਝ ਪਾਣੀ ਪਾਓ ਜਾਂ ਸੈਂਸਰ ਨੂੰ ਮਿੱਟੀ ਵਿੱਚੋਂ ਕੱਢੋ ਅਤੇ ਮੁੱਲ ਵਿੱਚ ਆਉਣ ਵਾਲਾ ਬਦਲਾਅ ਦੇਖੋ।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    ਉੱਪਰ ਦਿੱਤੇ ਉਦਾਹਰਨ ਆਉਟਪੁੱਟ ਵਿੱਚ, ਤੁਸੀਂ ਦੇਖ ਸਕਦੇ ਹੋ ਕਿ ਪਾਣੀ ਪਾਉਣ ਨਾਲ ਵੋਲਟੇਜ ਘਟਦਾ ਹੈ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਮਿੱਟੀ ਨਮੀ ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->