# ಸಂವೇದಕವನ್ನು ಸೇರಿಸಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Wio Terminal‌ನಲ್ಲಿರುವ ಬೆಳಕಿನ ಸಂವೇದಕವನ್ನು ನೀವು ಬಳಸುತ್ತೀರಿ.

## ಹಾರ್ಡ್‌ವೇರ್

ಈ ಪಾಠದ ಸಂವೇದಕವು **ಬೆಳಕಿನ ಸಂವೇದಕ** ಇದು ಬಳಸುವ [ಫೋಟೋಡಯೋಡ್](https://wikipedia.org/wiki/Photodiode) ಬೆಳಕನ್ನು ವಿದ್ಯುತ್ ಸಂಕೇತವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ. ಇದು ಅನಲಾಗ್ ಸಂವೇದಕವಾಗಿದ್ದು, 0 ರಿಂದ 1,023ರವರೆಗಿನ ಪೂರ್ಣಾಂಕ ಮೌಲ್ಯವನ್ನು ಕಳುಹಿಸುತ್ತದೆ. ಈ ಮೌಲ್ಯವು ಬೆಳಕಿನ ಸಾಪೇಕ್ಷ ಪ್ರಮಾಣವನ್ನು ಸೂಚಿಸುತ್ತದೆ; ಆದರೆ [ಲಕ್ಸ್](https://wikipedia.org/wiki/Lux).

ಬೆಳಕಿನ ಸಂವೇದಕವು Wio Terminal‌ನಲ್ಲಿ ಅಂತರ್ನಿರ್ಮಿತವಾಗಿದೆ ಮತ್ತು ಹಿಂಭಾಗದಲ್ಲಿರುವ ಪಾರದರ್ಶಕ ಪ್ಲಾಸ್ಟಿಕ್ ಕಿಟಕಿಯ ಮೂಲಕ ಕಾಣಿಸುತ್ತದೆ.

![Wio Terminal‌ನ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಬೆಳಕಿನ ಸಂವೇದಕ](../../../../../translated_images/kn/wio-light-sensor.b1f529f3c95f5165.webp)

## ಬೆಳಕಿನ ಸಂವೇದಕವನ್ನು ಪ್ರೋಗ್ರಾಮ್ ಮಾಡಿ

ಅಂತರ್ನಿರ್ಮಿತ ಬೆಳಕಿನ ಸಂವೇದಕವನ್ನು ಬಳಸುವಂತೆ ಸಾಧನವನ್ನು ಈಗ ಪ್ರೋಗ್ರಾಮ್ ಮಾಡಬಹುದು.

### ಕಾರ್ಯ

ಸಾಧನವನ್ನು ಪ್ರೋಗ್ರಾಮ್ ಮಾಡಿ.

1. ಈ ನಿಯೋಜನೆಯ ಹಿಂದಿನ ಭಾಗದಲ್ಲಿ ನೀವು ರಚಿಸಿದ nightlight ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು VS Code‌ನಲ್ಲಿ ತೆರೆಯಿರಿ

1. ಕೆಳಗಿನ ಸಾಲನ್ನು `setup` ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    ಈ ಸಾಲು ಸಂವೇದಕ ಹಾರ್ಡ್‌ವೇರ್‌ನೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು ಬಳಸುವ ಪಿನ್‌ಗಳನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುತ್ತದೆ.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. ಇದರಲ್ಲಿನ `loop` ಫಂಕ್ಷನ್‌ನ ವಿಷಯವನ್ನು ಅಳಿಸಿ.

1. ಈಗ ಖಾಲಿಯಾಗಿರುವ `loop` ಫಂಕ್ಷನ್‌ಗೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    ಈ ಕೋಡ್ ಅನಲಾಗ್ ಮೌಲ್ಯವನ್ನು `WIO_LIGHT` ಪಿನ್‌ನಿಂದ ಓದುತ್ತದೆ. ಇದು ಅಂತರ್ನಿರ್ಮಿತ ಬೆಳಕಿನ ಸಂವೇದಕದಿಂದ 0 ರಿಂದ 1,023ರವರೆಗಿನ ಮೌಲ್ಯವನ್ನು ಓದುತ್ತದೆ. ನಂತರ ಈ ಮೌಲ್ಯವನ್ನು ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ; ಈ ಕೋಡ್ ಚಾಲನೆಯಲ್ಲಿರುವಾಗ ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ನೀವು ಅದನ್ನು ಓದಬಹುದು. `Serial.print` ಕೊನೆಯಲ್ಲಿ ಹೊಸ ಸಾಲನ್ನು ಸೇರಿಸದೆ ಪಠ್ಯವನ್ನು ಬರೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದು ಸಾಲೂ `Light value:` ಇಂದ ಆರಂಭವಾಗಿ ನಿಜವಾದ ಬೆಳಕಿನ ಮೌಲ್ಯದಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.

1. ಒಂದು ಸೆಕೆಂಡಿನಷ್ಟು ಸಣ್ಣ ವಿರಾಮವನ್ನು ಸೇರಿಸಿ (1,000ms) ಕೊನೆಯಲ್ಲಿ `loop` ಬೆಳಕಿನ ಮಟ್ಟವನ್ನು ನಿರಂತರವಾಗಿ ಪರಿಶೀಲಿಸುವ ಅಗತ್ಯವಿಲ್ಲ. ವಿರಾಮವು ಸಾಧನದ ವಿದ್ಯುತ್ ಬಳಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.

    ```cpp
    delay(1000);
    ```

1. Wio Terminal ಅನ್ನು ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಮರುಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಹಿಂದಿನಂತೆ ಹೊಸ ಕೋಡ್ ಅನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.

1. ಸೀರಿಯಲ್ ಮಾನಿಟರ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ. ಬೆಳಕಿನ ಮೌಲ್ಯಗಳು ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ. Wio Terminal‌ನ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಬೆಳಕಿನ ಸಂವೇದಕವನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆದಾಗ, ಮೌಲ್ಯಗಳು ಬದಲಾಗುತ್ತವೆ.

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

> ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ನೈಟ್‌ಲೈಟ್ ಪ್ರೋಗ್ರಾಂಗೆ ಸಂವೇದಕವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಿದ್ದೀರಿ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->