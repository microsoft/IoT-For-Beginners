# ਤਾਪਮਾਨ ਮਾਪੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਵਿੱਚ ਤਾਪਮਾਨ ਸੈਂਸਰ ਜੋੜੋਗੇ ਅਤੇ ਇਸ ਤੋਂ ਤਾਪਮਾਨ ਦੇ ਮੁੱਲ ਪੜ੍ਹੋਗੇ।

## ਹਾਰਡਵੇਅਰ

Wio Terminal ਲਈ ਤਾਪਮਾਨ ਸੈਂਸਰ ਦੀ ਲੋੜ ਹੈ।

ਤੁਸੀਂ ਜੋ ਸੈਂਸਰ ਵਰਤੋਗੇ, ਉਹ ਹੈ [DHT11 ਨਮੀ ਅਤੇ ਤਾਪਮਾਨ ਸੈਂਸਰ](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ਜਿਸ ਵਿੱਚ ਇੱਕੋ ਪੈਕੇਜ ਵਿੱਚ 2 ਸੈਂਸਰ ਹਨ। ਇਹ ਕਾਫ਼ੀ ਮਸ਼ਹੂਰ ਹੈ; ਕਈ ਵਪਾਰਕ ਤੌਰ 'ਤੇ ਉਪਲਬਧ ਸੈਂਸਰ ਤਾਪਮਾਨ, ਨਮੀ ਅਤੇ ਕਈ ਵਾਰ ਵਾਯੂਮੰਡਲੀ ਦਬਾਅ ਵੀ ਮਾਪਦੇ ਹਨ। ਤਾਪਮਾਨ ਸੈਂਸਰ ਦਾ ਹਿੱਸਾ ਇੱਕ ਨਕਾਰਾਤਮਕ ਤਾਪਮਾਨ ਗੁਣਾਂਕ ਵਾਲਾ (NTC) ਥਰਮਿਸਟਰ ਹੈ—ਅਜਿਹਾ ਥਰਮਿਸਟਰ ਜਿਸਦਾ ਤਾਪਮਾਨ ਵਧਣ ਨਾਲ ਰੋਧ ਘਟਦਾ ਹੈ।

ਇਹ ਇੱਕ ਡਿਜ਼ਿਟਲ ਸੈਂਸਰ ਹੈ, ਇਸ ਲਈ ਇਸ ਵਿੱਚ ਤਾਪਮਾਨ ਅਤੇ ਨਮੀ ਦੇ ਡੇਟਾ ਵਾਲਾ ਡਿਜ਼ਿਟਲ ਸਿਗਨਲ ਬਣਾਉਣ ਲਈ ਅੰਦਰੂਨੀ ADC ਹੈ, ਜਿਸ ਨੂੰ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਪੜ੍ਹ ਸਕਦਾ ਹੈ।

### ਤਾਪਮਾਨ ਸੈਂਸਰ ਜੋੜੋ

Grove ਤਾਪਮਾਨ ਸੈਂਸਰ ਨੂੰ Wio Terminal ਦੇ ਡਿਜ਼ਿਟਲ ਪੋਰਟ ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।

#### ਕੰਮ - ਤਾਪਮਾਨ ਸੈਂਸਰ ਜੋੜੋ

ਤਾਪਮਾਨ ਸੈਂਸਰ ਜੋੜੋ।

![ਇੱਕ Grove ਤਾਪਮਾਨ ਸੈਂਸਰ](../../../../../translated_images/pa/grove-dht11.07f8eafceee17004.webp)

1. Grove ਕੇਬਲ ਦਾ ਇੱਕ ਸਿਰਾ ਨਮੀ ਅਤੇ ਤਾਪਮਾਨ ਸੈਂਸਰ ਦੇ ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ। ਇਹ ਸਿਰਫ਼ ਇੱਕ ਹੀ ਦਿਸ਼ਾ ਵਿੱਚ ਲੱਗੇਗਾ।

1. Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਜਾਂ ਕਿਸੇ ਹੋਰ ਬਿਜਲੀ ਸਰੋਤ ਤੋਂ ਡਿਸਕਨੈਕਟ ਕਰਕੇ, Grove ਕੇਬਲ ਦਾ ਦੂਜਾ ਸਿਰਾ Wio Terminal ਦੇ ਸੱਜੇ ਪਾਸੇ ਵਾਲੇ Grove ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ, ਜਦੋਂ ਤੁਸੀਂ ਸਕ੍ਰੀਨ ਵੱਲ ਦੇਖ ਰਹੇ ਹੋਵੋ। ਇਹ ਸਾਕਟ ਪਾਵਰ ਬਟਨ ਤੋਂ ਸਭ ਤੋਂ ਦੂਰ ਹੈ।

![Grove ਤਾਪਮਾਨ ਸੈਂਸਰ ਸੱਜੇ ਪਾਸੇ ਵਾਲੇ ਸਾਕਟ ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ](../../../../../translated_images/pa/wio-temperature-sensor.2934928f38c7f79a.webp)

## ਤਾਪਮਾਨ ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ Wio Terminal ਨੂੰ ਜੁੜੇ ਹੋਏ ਤਾਪਮਾਨ ਸੈਂਸਰ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - ਤਾਪਮਾਨ ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਬਿਲਕੁਲ ਨਵਾਂ Wio Terminal ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ। ਇਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ `temperature-sensor`ਰੱਖੋ। `setup` ਸੀਰੀਅਲ ਪੋਰਟ ਕੌਂਫਿਗਰ ਕਰਨ ਲਈ ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ।

    > ⚠️ ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਤੁਸੀਂ [ਪ੍ਰੋਜੈਕਟ 1, ਪਾਠ 1 ਵਿੱਚ PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖ ਸਕਦੇ ਹੋ](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Seeed Grove ਨਮੀ ਅਤੇ ਤਾਪਮਾਨ ਸੈਂਸਰ ਲਾਇਬ੍ਰੇਰੀ ਲਈ ਲਾਇਬ੍ਰੇਰੀ ਨਿਰਭਰਤਾ ਪ੍ਰੋਜੈਕਟ ਦੀ `platformio.ini` ਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਤੁਸੀਂ [ਪ੍ਰੋਜੈਕਟ 1, ਪਾਠ 4 ਵਿੱਚ PlatformIO ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਲਾਇਬ੍ਰੇਰੀਆਂ ਸ਼ਾਮਲ ਕਰਨ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖ ਸਕਦੇ ਹੋ](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. ਹੇਠ ਲਿਖੇ `#include` ਡਾਇਰੈਕਟਿਵ ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ, ਮੌਜੂਦਾ ਡਾਇਰੈਕਟਿਵਾਂ ਦੇ ਹੇਠਾਂ ਸ਼ਾਮਲ ਕਰੋ `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    ਇਹ ਸੈਂਸਰ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ ਲੋੜੀਂਦੀਆਂ ਫਾਈਲਾਂ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ। `DHT.h` ਹੈਡਰ ਫਾਈਲ ਵਿੱਚ ਸੈਂਸਰ ਦਾ ਕੋਡ ਹੈ, ਅਤੇ `SPI.h` ਹੈਡਰ ਸ਼ਾਮਲ ਕਰਨ ਨਾਲ ਐਪ ਕੰਪਾਇਲ ਹੋਣ ਵੇਲੇ ਸੈਂਸਰ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ ਲੋੜੀਂਦਾ ਕੋਡ ਲਿੰਕ ਹੋ ਜਾਂਦਾ ਹੈ।

1. ਫੰਕਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ`setup` DHT ਸੈਂਸਰ ਘੋਸ਼ਿਤ ਕਰੋ:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    ਇਹ `DHT` ਕਲਾਸ ਦੀ ਇੱਕ ਇੰਸਟੈਂਸ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ **ਡਿ**ਜਿਟਲ **ਨ**ਮੀ ਅਤੇ **ਤ**ਾਪਮਾਨ `D0`ਸੈਂਸਰ ਨੂੰ ਸੰਭਾਲਦੀ ਹੈ। ਇਹ ਪੋਰਟ *ਨਾਲ ਜੁੜਿਆ ਹੈ* , ਜੋ Wio Terminal ਦੇ ਸੱਜੇ ਪਾਸੇ ਵਾਲਾ Grove ਸਾਕਟ ਹੈ। ਦੂਜਾ ਪੈਰਾਮੀਟਰ ਕੋਡ ਨੂੰ ਦੱਸਦਾ ਹੈ ਕਿ ਵਰਤਿਆ ਜਾ ਰਿਹਾ ਸੈਂਸਰ

1. ਫੰਕਸ਼ਨ ਵਿੱਚ `setup` ਸੀਰੀਅਲ ਕਨੈਕਸ਼ਨ ਸੈੱਟ ਕਰਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ `setup` ਆਖਰੀ `delay`ਤੋਂ ਬਾਅਦ, DHT ਸੈਂਸਰ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਕਾਲ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    dht.begin();
    ```

1. ਫੰਕਸ਼ਨ ਵਿੱਚ `loop` ਸੈਂਸਰ ਨੂੰ ਕਾਲ ਕਰਨ ਅਤੇ ਤਾਪਮਾਨ ਨੂੰ ਸੀਰੀਅਲ ਪੋਰਟ 'ਤੇ ਪ੍ਰਿੰਟ ਕਰਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    ਇਹ ਕੋਡ 2 ਫਲੋਟਾਂ ਦੀ ਇੱਕ ਖਾਲੀ ਐਰੇ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ `readTempAndHumidity` ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਭੇਜਦਾ ਹੈ `DHT` ਇੰਸਟੈਂਸ। ਇਹ ਕਾਲ ਐਰੇ ਵਿੱਚ 2 ਮੁੱਲ ਭਰਦੀ ਹੈ—ਨਮੀ ਐਰੇ ਦੇ 0ਵੇਂ ਆਈਟਮ ਵਿੱਚ ਜਾਂਦੀ ਹੈ (ਯਾਦ ਰੱਖੋ ਕਿ C++ ਵਿੱਚ ਐਰੇ 0 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ 0ਵਾਂ ਆਈਟਮ ਐਰੇ ਦਾ 'ਪਹਿਲਾ' ਆਈਟਮ ਹੁੰਦਾ ਹੈ)ਅਤੇ ਤਾਪਮਾਨ 1ਵੇਂ ਆਈਟਮ ਵਿੱਚ ਜਾਂਦਾ ਹੈ।

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. ਕੋਡ ਬਣਾਓ ਅਤੇ ਇਸਨੂੰ Wio Terminal 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ।

    > ⚠️ ਤੁਸੀਂ [ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਪ੍ਰੋਜੈਕਟ 1, ਪਾਠ 1 ਵਿੱਚ PlatformIO ਪ੍ਰੋਜੈਕਟ ਬਣਾਉਣ ਦੀਆਂ ਹਦਾਇਤਾਂ ਵੇਖ ਸਕਦੇ ਹੋ](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. ਅੱਪਲੋਡ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਤਾਪਮਾਨ ਦੇਖ ਸਕਦੇ ਹੋ:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਤਾਪਮਾਨ ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->