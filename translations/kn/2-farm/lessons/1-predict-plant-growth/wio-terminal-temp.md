# ತಾಪಮಾನವನ್ನು ಅಳೆಯಿರಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Wio Terminal‌ಗೆ ತಾಪಮಾನ ಸಂವೇದಕವನ್ನು ಸೇರಿಸಿ, ಅದರಿಂದ ತಾಪಮಾನದ ಮೌಲ್ಯಗಳನ್ನು ಓದುತ್ತೀರಿ.

## ಹಾರ್ಡ್‌ವೇರ್

Wio Terminal‌ಗೆ ತಾಪಮಾನ ಸಂವೇದಕದ ಅಗತ್ಯವಿದೆ.

ನೀವು ಬಳಸುವ ಸಂವೇದಕ [DHT11 ಆರ್ದ್ರತೆ ಮತ್ತು ತಾಪಮಾನ ಸಂವೇದಕ](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)ಆಗಿದ್ದು, ಒಂದೇ ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ 2 ಸಂವೇದಕಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ. ಇದು ಸಾಕಷ್ಟು ಜನಪ್ರಿಯವಾಗಿದ್ದು, ವಾಣಿಜ್ಯಿಕವಾಗಿ ಲಭ್ಯವಿರುವ ಹಲವು ಸಂವೇದಕಗಳು ತಾಪಮಾನ, ಆರ್ದ್ರತೆ ಮತ್ತು ಕೆಲವೊಮ್ಮೆ ವಾತಾವರಣದ ಒತ್ತಡವನ್ನೂ ಒಟ್ಟುಗೂಡಿಸುತ್ತವೆ. ತಾಪಮಾನ ಸಂವೇದಕದ ಘಟಕವು ಋಣಾತ್ಮಕ ತಾಪಮಾನ ಗುಣಾಂಕದ (NTC) ಥರ್ಮಿಸ್ಟರ್ ಆಗಿದೆ; ತಾಪಮಾನ ಹೆಚ್ಚಾದಂತೆ ಇದರ ಪ್ರತಿರೋಧ ಕಡಿಮೆಯಾಗುತ್ತದೆ.

ಇದು ಡಿಜಿಟಲ್ ಸಂವೇದಕವಾಗಿರುವುದರಿಂದ, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್ ಓದಬಹುದಾದ ತಾಪಮಾನ ಮತ್ತು ಆರ್ದ್ರತೆಯ ಮಾಹಿತಿಯನ್ನು ಒಳಗೊಂಡ ಡಿಜಿಟಲ್ ಸಂಕೇತವನ್ನು ಸೃಷ್ಟಿಸಲು ಇದರಲ್ಲೇ ADC ಅಳವಡಿಸಲಾಗಿದೆ.

### ತಾಪಮಾನ ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ

Grove ತಾಪಮಾನ ಸಂವೇದಕವನ್ನು Wio Terminal‌ನ ಡಿಜಿಟಲ್ ಪೋರ್ಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಬಹುದು.

#### ಕಾರ್ಯ - ತಾಪಮಾನ ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ

ತಾಪಮಾನ ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ.

![Grove ತಾಪಮಾನ ಸಂವೇದಕ](../../../../../translated_images/kn/grove-dht11.07f8eafceee17004.webp)

1. Grove ಕೇಬಲ್‌ನ ಒಂದು ತುದಿಯನ್ನು ಆರ್ದ್ರತೆ ಮತ್ತು ತಾಪಮಾನ ಸಂವೇದಕದ ಸಾಕೆಟ್‌ಗೆ ಜೋಡಿಸಿ. ಇದನ್ನು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಮಾತ್ರ ಜೋಡಿಸಲು ಸಾಧ್ಯ.

1. Wio Terminal ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್ ಅಥವಾ ಬೇರೆ ವಿದ್ಯುತ್ ಪೂರೈಕೆಯಿಂದ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ, ಪರದೆಯನ್ನು ನೋಡುವಾಗ ಬಲಭಾಗದಲ್ಲಿರುವ Grove ಸಾಕೆಟ್‌ಗೆ Grove ಕೇಬಲ್‌ನ ಇನ್ನೊಂದು ತುದಿಯನ್ನು ಜೋಡಿಸಿ. ಇದು ಪವರ್ ಬಟನ್‌ನಿಂದ ಅತ್ಯಂತ ದೂರದಲ್ಲಿರುವ ಸಾಕೆಟ್.

![Grove ತಾಪಮಾನ ಸಂವೇದಕವನ್ನು ಬಲಭಾಗದ ಸಾಕೆಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ](../../../../../translated_images/kn/wio-temperature-sensor.2934928f38c7f79a.webp)

## ತಾಪಮಾನ ಸಂವೇದಕಕ್ಕೆ ಪ್ರೋಗ್ರಾಂ ಬರೆಯಿರಿ

ಈಗ ಜೋಡಿಸಿರುವ ತಾಪಮಾನ ಸಂವೇದಕವನ್ನು ಬಳಸುವಂತೆ Wio Terminal‌ಗೆ ಪ್ರೋಗ್ರಾಂ ಬರೆಯಬಹುದು.

### ಕಾರ್ಯ: ತಾಪಮಾನ ಸಂವೇದಕಕ್ಕೆ ಪ್ರೋಗ್ರಾಂ ಬರೆಯಿರಿ

ಸಾಧನಕ್ಕೆ ಪ್ರೋಗ್ರಾಂ ಬರೆಯಿರಿ.

1. PlatformIO ಬಳಸಿ ಹೊಚ್ಚ ಹೊಸ Wio Terminal ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ. ಈ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಹೆಸರಿಡಿ `temperature-sensor`ನಲ್ಲಿ ಕೋಡ್ ಸೇರಿಸಿ. `setup` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಸರಣಿ ಪೋರ್ಟ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ.

    > ⚠️ ಅಗತ್ಯವಿದ್ದರೆ, [ಪ್ರಾಜೆಕ್ಟ್ 1, ಪಾಠ 1ರಲ್ಲಿ PlatformIO ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸುವ ಸೂಚನೆಗಳನ್ನು ನೋಡಿ](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Seeed Grove ಆರ್ದ್ರತೆ ಮತ್ತು ತಾಪಮಾನ ಸಂವೇದಕ ಲೈಬ್ರರಿಗಾಗಿ ಲೈಬ್ರರಿ ಅವಲಂಬನೆಯನ್ನು ಪ್ರಾಜೆಕ್ಟ್‌ನ `platformio.ini` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ ಅಗತ್ಯವಿದ್ದರೆ, [ಪ್ರಾಜೆಕ್ಟ್ 1, ಪಾಠ 4ರಲ್ಲಿ PlatformIO ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಲೈಬ್ರರಿಗಳನ್ನು ಸೇರಿಸುವ ಸೂಚನೆಗಳನ್ನು ನೋಡಿ](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. ಕೆಳಗಿನ `#include` ನಿರ್ದೇಶನಗಳನ್ನು ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ, ಈಗಾಗಲೇ ಇರುವ ನಿರ್ದೇಶನಗಳ ಕೆಳಗೆ ಸೇರಿಸಿ `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    ಇದು ಸಂವೇದಕದೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು ಬೇಕಾದ ಫೈಲ್‌ಗಳನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ. `DHT.h` ಹೆಡರ್ ಫೈಲ್‌ನಲ್ಲಿ ಸಂವೇದಕಕ್ಕಾಗಿಯೇ ಇರುವ ಕೋಡ್ ಇದೆ; `SPI.h` ಹೆಡರ್ ಸೇರಿಸುವುದರಿಂದ, ಆ್ಯಪ್ ಕಂಪೈಲ್ ಮಾಡುವಾಗ ಸಂವೇದಕದೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು ಬೇಕಾದ ಕೋಡ್ ಲಿಂಕ್ ಆಗುತ್ತದೆ.

1. ಗೆ ಮೊದಲು`setup` ಫಂಕ್ಷನ್, DHT ಸಂವೇದಕವನ್ನು ಘೋಷಿಸಿ:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    ಇದು `DHT` ವರ್ಗದ ಒಂದು ನಿದರ್ಶನವನ್ನು ಘೋಷಿಸುತ್ತದೆ; ಈ ವರ್ಗವು **ಡಿಜಿಟಲ್**ಅನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ **ಆರ್ದ್ರತೆ**ಮತ್ತು **ತಾಪಮಾನ**ಸಂವೇದಕ. ಇದನ್ನು ಪೋರ್ಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ `D0`; ಅಂದರೆ, Wio Terminal‌ನ ಬಲಭಾಗದ Grove ಸಾಕೆಟ್‌ಗೆ. ಬಳಸುತ್ತಿರುವ ಸಂವೇದಕವು *DHT11* ಸಂವೇದಕ ಎಂದು ಎರಡನೇ ಪ್ಯಾರಾಮೀಟರ್ ಕೋಡ್‌ಗೆ ತಿಳಿಸುತ್ತದೆ - ನೀವು ಬಳಸುತ್ತಿರುವ ಲೈಬ್ರರಿಯು ಈ ಸಂವೇದಕದ ಇತರ ರೂಪಾಂತರಗಳಿಗೂ ಬೆಂಬಲ ನೀಡುತ್ತದೆ.

1. ನಲ್ಲಿ `setup` ಫಂಕ್ಷನ್, ಸರಣಿ ಸಂಪರ್ಕವನ್ನು ಹೊಂದಿಸಲು ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. ನ `setup` ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ, ಕೊನೆಯ `delay`ನಂತರ, DHT ಸಂವೇದಕವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಕರೆ ಸೇರಿಸಿ:

    ```cpp
    dht.begin();
    ```

1. ನಲ್ಲಿ `loop` ಫಂಕ್ಷನ್, ಸಂವೇದಕಕ್ಕೆ ಕರೆ ಮಾಡಿ ತಾಪಮಾನವನ್ನು ಸರಣಿ ಪೋರ್ಟ್‌ಗೆ ಮುದ್ರಿಸುವ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ 2 ಫ್ಲೋಟ್‌ಗಳ ಖಾಲಿ ಅರೇಯನ್ನು ಘೋಷಿಸುತ್ತದೆ ಮತ್ತು ಅದನ್ನು `readTempAndHumidity` ಗೆ ಕರೆಯುವಾಗ `DHT` ನಿದರ್ಶನದೊಂದಿಗೆ ಒದಗಿಸುತ್ತದೆ. ಈ ಕರೆಯು ಅರೇಯನ್ನು 2 ಮೌಲ್ಯಗಳಿಂದ ತುಂಬುತ್ತದೆ - ಆರ್ದ್ರತೆಯು ಅರೇಯ 0ನೇ ಅಂಶದಲ್ಲಿ ಇರುತ್ತದೆ (C++ನಲ್ಲಿ ಅರೇಗಳು 0ರಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತವೆ ಎಂಬುದನ್ನು ನೆನಪಿಡಿ; ಆದ್ದರಿಂದ 0ನೇ ಅಂಶವೇ ಅರೇಯ 'ಮೊದಲ' ಅಂಶ); ಮತ್ತು ತಾಪಮಾನವು 1ನೇ ಅಂಶದಲ್ಲಿ ಇರುತ್ತದೆ.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. ಕೋಡ್ ಅನ್ನು ನಿರ್ಮಿಸಿ, Wio Terminal‌ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.

    > ⚠️ ಅಗತ್ಯವಿದ್ದರೆ, [ಪ್ರಾಜೆಕ್ಟ್ 1, ಪಾಠ 1ರಲ್ಲಿ PlatformIO ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸುವ ಸೂಚನೆಗಳನ್ನು ನೋಡಿ](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ನಂತರ, ಸರಣಿ ಮಾನಿಟರ್ ಬಳಸಿ ತಾಪಮಾನವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಬಹುದು:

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

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ತಾಪಮಾನ ಸಂವೇದಕದ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->