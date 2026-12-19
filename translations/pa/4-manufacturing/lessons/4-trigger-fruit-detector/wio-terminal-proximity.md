# ਨੇੜਤਾ ਦਾ ਪਤਾ ਲਗਾਓ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਵਿੱਚ ਇੱਕ ਨੇੜਤਾ ਸੈਂਸਰ ਜੋੜੋਗੇ ਅਤੇ ਇਸ ਤੋਂ ਦੂਰੀ ਪੜ੍ਹੋਗੇ।

## ਹਾਰਡਵੇਅਰ

Wio Terminal ਲਈ ਇੱਕ ਨੇੜਤਾ ਸੈਂਸਰ ਦੀ ਲੋੜ ਹੈ।

ਤੁਸੀਂ ਜਿਸ ਸੈਂਸਰ ਦੀ ਵਰਤੋਂ ਕਰੋਗੇ, ਉਹ ਇੱਕ [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)ਹੈ। ਇਹ ਸੈਂਸਰ ਦੂਰੀ ਦਾ ਪਤਾ ਲਗਾਉਣ ਲਈ ਲੇਜ਼ਰ ਰੇਂਜਿੰਗ ਮੋਡੀਊਲ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਇਸ ਸੈਂਸਰ ਦੀ ਰੇਂਜ 10mm ਤੋਂ 2000mm ਤੱਕ ਹੈ (1cm - 2m), ਅਤੇ ਇਹ ਇਸ ਰੇਂਜ ਵਿੱਚ ਕਾਫ਼ੀ ਸਟੀਕਤਾ ਨਾਲ ਮੁੱਲ ਦੱਸੇਗਾ। 1000mm ਤੋਂ ਵੱਧ ਦੂਰੀਆਂ ਨੂੰ 8109mm ਵਜੋਂ ਦੱਸਿਆ ਜਾਵੇਗਾ।

ਲੇਜ਼ਰ ਰੇਂਜਫਾਈਂਡਰ ਸੈਂਸਰ ਦੇ ਪਿਛਲੇ ਪਾਸੇ ਹੈ, ਜੋ Grove ਸਾਕਟ ਦੇ ਉਲਟ ਪਾਸਾ ਹੈ।

ਇਹ ਇੱਕ I<sup>2</sup>C ਸੈਂਸਰ ਹੈ।

### time of flight ਸੈਂਸਰ ਨੂੰ ਕਨੈਕਟ ਕਰੋ

Grove time of flight ਸੈਂਸਰ ਨੂੰ Wio Terminal ਨਾਲ ਕਨੈਕਟ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

#### ਕੰਮ - time of flight ਸੈਂਸਰ ਕਨੈਕਟ ਕਰੋ

time of flight ਸੈਂਸਰ ਕਨੈਕਟ ਕਰੋ।

![ਇੱਕ Grove time of flight ਸੈਂਸਰ](../../../../../translated_images/pa/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove ਕੇਬਲ ਦਾ ਇੱਕ ਸਿਰਾ time of flight ਸੈਂਸਰ ਦੇ ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ। ਇਹ ਸਿਰਫ਼ ਇੱਕ ਹੀ ਦਿਸ਼ਾ ਵਿੱਚ ਲੱਗੇਗਾ।

1. Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਜਾਂ ਕਿਸੇ ਹੋਰ ਪਾਵਰ ਸਪਲਾਈ ਤੋਂ ਡਿਸਕਨੈਕਟ ਕਰਕੇ, Grove ਕੇਬਲ ਦਾ ਦੂਜਾ ਸਿਰਾ Wio Terminal ਦੇ ਖੱਬੇ ਪਾਸੇ ਵਾਲੇ Grove ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ, ਜਦੋਂ ਤੁਸੀਂ ਸਕ੍ਰੀਨ ਵੱਲ ਦੇਖ ਰਹੇ ਹੋਵੋ। ਇਹ ਪਾਵਰ ਬਟਨ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਵਾਲਾ ਸਾਕਟ ਹੈ। ਇਹ ਇੱਕ ਸੰਯੁਕਤ ਡਿਜ਼ੀਟਲ ਅਤੇ I<sup>2</sup>C ਸਾਕਟ ਹੈ।

![ਖੱਬੇ ਪਾਸੇ ਵਾਲੇ ਸਾਕਟ ਨਾਲ ਕਨੈਕਟ ਕੀਤਾ Grove time of flight ਸੈਂਸਰ](../../../../../translated_images/pa/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. ਹੁਣ ਤੁਸੀਂ Wio Terminal ਨੂੰ ਆਪਣੇ ਕੰਪਿਊਟਰ ਨਾਲ ਕਨੈਕਟ ਕਰ ਸਕਦੇ ਹੋ।

## time of flight ਸੈਂਸਰ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ Wio Terminal ਨੂੰ ਜੁੜੇ ਹੋਏ time of flight ਸੈਂਸਰ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - time of flight ਸੈਂਸਰ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

1. PlatformIO ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਬਿਲਕੁਲ ਨਵਾਂ Wio Terminal ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ। ਇਸ ਪ੍ਰੋਜੈਕਟ ਦਾ ਨਾਮ ਰੱਖੋ `distance-sensor`। `setup` ਸੀਰੀਅਲ ਪੋਰਟ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰਨ ਲਈ ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੋਡ ਜੋੜੋ।

1. Seeed Grove time of flight distance sensor ਲਾਇਬ੍ਰੇਰੀ ਲਈ ਇੱਕ ਲਾਇਬ੍ਰੇਰੀ ਡਿਪੈਂਡੈਂਸੀ ਪ੍ਰੋਜੈਕਟ ਦੀ `platformio.ini` ਫਾਈਲ ਵਿੱਚ ਜੋੜੋ:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. ਵਿੱਚ `main.cpp`ਮੌਜੂਦਾ include ਡਾਇਰੈਕਟਿਵਾਂ ਤੋਂ ਹੇਠਾਂ ਇਹ ਜੋੜੋ, ਤਾਂ ਜੋ `Seeed_vl53l0x` ਕਲਾਸ ਦੀ ਇੱਕ ਇੰਸਟੈਂਸ ਘੋਸ਼ਿਤ ਕੀਤੀ ਜਾ ਸਕੇ ਅਤੇ time of flight ਸੈਂਸਰ ਨਾਲ ਸੰਚਾਰ ਕੀਤਾ ਜਾ ਸਕੇ:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. ਸੈਂਸਰ ਨੂੰ ਸ਼ੁਰੂ ਕਰਨ ਲਈ `setup` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਇਹ ਜੋੜੋ:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. ਵਿੱਚ `loop` ਫੰਕਸ਼ਨ ਵਿੱਚ, ਸੈਂਸਰ ਤੋਂ ਇੱਕ ਮੁੱਲ ਪੜ੍ਹੋ:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    ਇਹ ਕੋਡ ਡਾਟਾ ਪੜ੍ਹਨ ਲਈ ਇੱਕ ਡਾਟਾ ਢਾਂਚਾ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ, ਫਿਰ ਇਸਨੂੰ `PerformSingleRangingMeasurement` ਵਿਧੀ ਵਿੱਚ ਭੇਜਦਾ ਹੈ, ਜਿੱਥੇ ਇਸ ਵਿੱਚ ਦੂਰੀ ਦਾ ਮਾਪ ਭਰਿਆ ਜਾਵੇਗਾ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਦੂਰੀ ਦਾ ਮਾਪ ਲਿਖੋ, ਫਿਰ 1 ਸਕਿੰਟ ਦੀ ਦੇਰੀ ਕਰੋ:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. ਇਸ ਕੋਡ ਨੂੰ ਬਣਾਓ, ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਚਲਾਓ। ਤੁਸੀਂ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਦੂਰੀ ਦੇ ਮਾਪ ਦੇਖ ਸਕੋਗੇ। ਸੈਂਸਰ ਦੇ ਨੇੜੇ ਵਸਤੂਆਂ ਰੱਖੋ ਅਤੇ ਤੁਹਾਨੂੰ ਦੂਰੀ ਦਾ ਮਾਪ ਦਿਖਾਈ ਦੇਵੇਗਾ:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    ਰੇਂਜਫਾਈਂਡਰ ਸੈਂਸਰ ਦੇ ਪਿਛਲੇ ਪਾਸੇ ਹੈ, ਇਸ ਲਈ ਦੂਰੀ ਮਾਪਣ ਵੇਲੇ ਸਹੀ ਪਾਸੇ ਦੀ ਵਰਤੋਂ ਕਰਨਾ ਯਕੀਨੀ ਬਣਾਓ।

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pa/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਨੇੜਤਾ ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->