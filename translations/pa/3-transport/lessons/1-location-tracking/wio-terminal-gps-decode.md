# GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ Wio Terminal ਵੱਲੋਂ GPS ਸੈਂਸਰ ਤੋਂ ਪੜ੍ਹੇ NMEA ਸੁਨੇਹਿਆਂ ਨੂੰ ਡੀਕੋਡ ਕਰੋਗੇ ਅਤੇ ਅਕਸ਼ਾਂਸ਼ ਤੇ ਦੇਸ਼ਾਂਤਰ ਕੱਢੋਗੇ।

## GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰੋ

ਸੀਰੀਅਲ ਪੋਰਟ ਤੋਂ ਕੱਚਾ NMEA ਡਾਟਾ ਪੜ੍ਹ ਲੈਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ ਇੱਕ ਓਪਨ ਸੋਰਸ NMEA ਲਾਇਬ੍ਰੇਰੀ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਡੀਕੋਡ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕਾਰਜ - GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰੋ

GPS ਡਾਟਾ ਡੀਕੋਡ ਕਰਨ ਲਈ ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. ਖੋਲ੍ਹੋ `gps-sensor` ਐਪ ਪ੍ਰੋਜੈਕਟ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ

1. ਲਾਇਬ੍ਰੇਰੀ ਲਈ ਨਿਰਭਰਤਾ ਸ਼ਾਮਲ ਕਰੋ [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ਲਾਇਬ੍ਰੇਰੀ ਨੂੰ ਪ੍ਰੋਜੈਕਟ ਦੀ `platformio.ini` ਫਾਈਲ ਵਿੱਚ। ਇਸ ਲਾਇਬ੍ਰੇਰੀ ਵਿੱਚ NMEA ਡਾਟਾ ਡੀਕੋਡ ਕਰਨ ਲਈ ਕੋਡ ਹੈ।

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. ਵਿੱਚ `main.cpp`, TinyGPSPlus ਲਾਇਬ੍ਰੇਰੀ ਲਈ include ਨਿਰਦੇਸ਼ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. ਦੀ ਘੋਸ਼ਣਾ ਤੋਂ ਹੇਠਾਂ `Serial3`, NMEA ਵਾਕਾਂ ਨੂੰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਇੱਕ TinyGPSPlus ਆਬਜੈਕਟ ਘੋਸ਼ਿਤ ਕਰੋ:

    ```cpp
    TinyGPSPlus gps;
    ```

1. ਦੀ ਸਮੱਗਰੀ ਬਦਲੋ `printGPSData` ਫੰਕਸ਼ਨ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਅਨੁਸਾਰ:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    ਇਹ ਕੋਡ UART ਸੀਰੀਅਲ ਪੋਰਟ ਤੋਂ ਅਗਲਾ ਅੱਖਰ ਪੜ੍ਹ ਕੇ `gps` NMEA ਡੀਕੋਡਰ ਵਿੱਚ ਪਾਉਂਦਾ ਹੈ। ਹਰ ਅੱਖਰ ਤੋਂ ਬਾਅਦ, ਇਹ ਜਾਂਚੇਗਾ ਕਿ ਡੀਕੋਡਰ ਨੇ ਕੋਈ ਵੈਧ ਵਾਕ ਪੜ੍ਹਿਆ ਹੈ ਜਾਂ ਨਹੀਂ, ਫਿਰ ਇਹ ਜਾਂਚੇਗਾ ਕਿ ਇਸ ਨੇ ਕੋਈ ਵੈਧ ਸਥਾਨ ਪੜ੍ਹਿਆ ਹੈ ਜਾਂ ਨਹੀਂ। ਜੇ ਸਥਾਨ ਵੈਧ ਹੈ, ਤਾਂ ਇਹ ਉਸਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਭੇਜਦਾ ਹੈ, ਨਾਲ ਹੀ ਇਸ ਫਿਕਸ ਵਿੱਚ ਯੋਗਦਾਨ ਪਾਉਣ ਵਾਲੇ ਉਪਗ੍ਰਹਿਆਂ ਦੀ ਗਿਣਤੀ ਵੀ।

1. ਕੋਡ ਨੂੰ Wio Terminal ਉੱਤੇ ਬਣਾਓ ਅਤੇ ਅੱਪਲੋਡ ਕਰੋ।

1. ਅੱਪਲੋਡ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਤੁਸੀਂ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ GPS ਸਥਾਨ ਦਾ ਡਾਟਾ ਦੇਖ ਸਕਦੇ ਹੋ।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਡਾਟਾ ਡੀਕੋਡਿੰਗ ਵਾਲਾ ਤੁਹਾਡਾ GPS ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਸਫ਼ਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->