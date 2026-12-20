# ಸಾಮೀಪ್ಯವನ್ನು ಪತ್ತೆಹಚ್ಚಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Wio Terminalಗೆ ಸಾಮೀಪ್ಯ ಸಂವೇದಕವನ್ನು ಸೇರಿಸಿ, ಅದರಿಂದ ದೂರವನ್ನು ಓದುತ್ತೀರಿ.

## ಹಾರ್ಡ್‌ವೇರ್

Wio Terminalಗೆ ಸಾಮೀಪ್ಯ ಸಂವೇದಕದ ಅಗತ್ಯವಿದೆ.

ನೀವು ಬಳಸಲಿರುವ ಸಂವೇದಕ [Grove Time of Flight ದೂರ ಸಂವೇದಕ](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)ಆಗಿದೆ. ಈ ಸಂವೇದಕವು ದೂರವನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಲೇಸರ್ ರೇಂಜಿಂಗ್ ಮಾಡ್ಯೂಲ್ ಅನ್ನು ಬಳಸುತ್ತದೆ. ಇದರ ವ್ಯಾಪ್ತಿ 10mm ನಿಂದ 2000mm ವರೆಗೆ ಇರುತ್ತದೆ (1cm - 2m)ಮತ್ತು ಆ ವ್ಯಾಪ್ತಿಯಲ್ಲಿನ ಮೌಲ್ಯಗಳನ್ನು ಸಾಕಷ್ಟು ನಿಖರವಾಗಿ ವರದಿ ಮಾಡುತ್ತದೆ. 1000mm ಮೀರಿದ ದೂರಗಳನ್ನು 8109mm ಎಂದು ವರದಿ ಮಾಡುತ್ತದೆ.

ಲೇಸರ್ ರೇಂಜ್‌ಫೈಂಡರ್ ಸಂವೇದಕದ ಹಿಂಭಾಗದಲ್ಲಿದೆ; Grove ಸಾಕೆಟ್ ಇರುವ ಬದಿಗೆ ವಿರುದ್ಧವಾದ ಬದಿಯಲ್ಲಿ.

ಇದು I<sup>2</sup>C ಸಂವೇದಕವಾಗಿದೆ.

### Time of Flight ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ

Grove Time of Flight ಸಂವೇದಕವನ್ನು Wio Terminalಗೆ ಸಂಪರ್ಕಿಸಬಹುದು.

#### ಕಾರ್ಯ - Time of Flight ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ

Time of Flight ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ.

![ಒಂದು Grove Time of Flight ಸಂವೇದಕ](../../../../../translated_images/kn/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove ಕೇಬಲ್‌ನ ಒಂದು ತುದಿಯನ್ನು Time of Flight ಸಂವೇದಕದ ಸಾಕೆಟ್‌ಗೆ ಸೇರಿಸಿ. ಅದು ಒಂದು ದಿಕ್ಕಿನಲ್ಲಿ ಮಾತ್ರ ಸರಿಯಾಗಿ ಹೊಂದುತ್ತದೆ.

1. Wio Terminal ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್ ಅಥವಾ ಇತರ ವಿದ್ಯುತ್ ಮೂಲದಿಂದ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ, Grove ಕೇಬಲ್‌ನ ಇನ್ನೊಂದು ತುದಿಯನ್ನು ಪರದೆಯನ್ನು ನೋಡುತ್ತಿರುವಾಗ Wio Terminalನ ಎಡಭಾಗದಲ್ಲಿರುವ Grove ಸಾಕೆಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ. ಇದು ಪವರ್ ಬಟನ್‌ಗೆ ಅತ್ಯಂತ ಹತ್ತಿರದ ಸಾಕೆಟ್. ಇದು ಸಂಯುಕ್ತ ಡಿಜಿಟಲ್ ಮತ್ತು I<sup>2</sup>C ಸಾಕೆಟ್ ಆಗಿದೆ.

![Grove Time of Flight ಸಂವೇದಕವನ್ನು ಎಡಭಾಗದ ಸಾಕೆಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ](../../../../../translated_images/kn/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. ಈಗ ನೀವು Wio Terminal ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಸಂಪರ್ಕಿಸಬಹುದು.

## Time of Flight ಸಂವೇದಕವನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಿ

ಜೋಡಿಸಲಾದ Time of Flight ಸಂವೇದಕವನ್ನು ಬಳಸಲು ಈಗ Wio Terminal ಅನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಬಹುದು.

### ಕಾರ್ಯ - Time of Flight ಸಂವೇದಕವನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಿ

1. PlatformIO ಬಳಸಿ ಸಂಪೂರ್ಣ ಹೊಸ Wio Terminal ಪ್ರಾಜೆಕ್ಟ್ ರಚಿಸಿ. ಈ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ `distance-sensor`. ಎಂದು ಹೆಸರಿಸಿ. ಕೋಡ್ ಅನ್ನು `setup` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಸೇರಿಸಿ, ಸರಣಿ ಪೋರ್ಟ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಲು.

1. Seeed Grove Time of Flight ದೂರ ಸಂವೇದಕ ಲೈಬ್ರರಿಗಾಗಿ ಲೈಬ್ರರಿ ಅವಲಂಬನೆಯನ್ನು ಪ್ರಾಜೆಕ್ಟ್‌ನ `platformio.ini` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. ನಲ್ಲಿ `main.cpp`, ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ include ನಿರ್ದೇಶನಗಳ ಕೆಳಗೆ, ಇದರ ಒಂದು ಇನ್‌ಸ್ಟೆನ್ಸ್ ಘೋಷಿಸಲು ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ `Seeed_vl53l0x` ವರ್ಗವನ್ನು ಬಳಸಿ Time of Flight ಸಂವೇದಕದೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಿ:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. ಇದರ ಕೆಳಭಾಗಕ್ಕೆ ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ `setup` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಸಂವೇದಕವನ್ನು ಪ್ರಾರಂಭಿಸಲು:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. ನಲ್ಲಿ `loop` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಸಂವೇದಕದಿಂದ ಒಂದು ಮೌಲ್ಯವನ್ನು ಓದಿ:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    ಈ ಕೋಡ್ ಡೇಟಾವನ್ನು ಓದಲು ಡೇಟಾ ರಚನೆಯನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತದೆ; ನಂತರ ಅದನ್ನು `PerformSingleRangingMeasurement` ವಿಧಾನಕ್ಕೆ ರವಾನಿಸುತ್ತದೆ. ಅಲ್ಲಿ ಅದು ದೂರದ ಅಳತೆಯಿಂದ ತುಂಬಲ್ಪಡುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, ದೂರದ ಅಳತೆಯನ್ನು ಬರೆಯಿರಿ; ನಂತರ 1 ಸೆಕೆಂಡ್ ವಿರಾಮ ನೀಡಿ:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು ನಿರ್ಮಿಸಿ, ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ರನ್ ಮಾಡಿ. ಸರಣಿ ಮಾನಿಟರ್‌ನಲ್ಲಿ ದೂರದ ಅಳತೆಗಳನ್ನು ನೋಡಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ. ಸಂವೇದಕದ ಹತ್ತಿರ ವಸ್ತುಗಳನ್ನು ಇರಿಸಿದರೆ, ದೂರದ ಅಳತೆ ಕಾಣಿಸುತ್ತದೆ:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    ರೇಂಜ್‌ಫೈಂಡರ್ ಸಂವೇದಕದ ಹಿಂಭಾಗದಲ್ಲಿದೆ. ಆದ್ದರಿಂದ ದೂರವನ್ನು ಅಳೆಯುವಾಗ ಸರಿಯಾದ ಬದಿಯನ್ನು ಬಳಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/kn/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಸಾಮೀಪ್ಯ ಸಂವೇದಕದ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->