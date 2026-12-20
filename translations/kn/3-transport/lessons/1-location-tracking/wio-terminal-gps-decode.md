# GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, Wio Terminal GPS ಸಂವೇದಕದಿಂದ ಓದಿದ NMEA ಸಂದೇಶಗಳನ್ನು ನೀವು ಡಿಕೋಡ್ ಮಾಡಿ, ಅಕ್ಷಾಂಶ ಮತ್ತು ರೇಖಾಂಶವನ್ನು ಹೊರತೆಗೆಯುತ್ತೀರಿ.

## GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಿ

ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ನಿಂದ ಕಚ್ಚಾ NMEA ಡೇಟಾವನ್ನು ಓದಿದ ನಂತರ, ಓಪನ್ ಸೋರ್ಸ್ NMEA ಲೈಬ್ರರಿಯನ್ನು ಬಳಸಿ ಅದನ್ನು ಡಿಕೋಡ್ ಮಾಡಬಹುದು.

### ಕಾರ್ಯ - GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಿ

GPS ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡಲು ಸಾಧನವನ್ನು ಪ್ರೋಗ್ರಾಂ ಮಾಡಿ.

1. ತೆರೆಯಿರಿ `gps-sensor` ಅಪ್ಲಿಕೇಶನ್ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು, ಅದು ಈಗಾಗಲೇ ತೆರೆದಿಲ್ಲದಿದ್ದರೆ

1. ಗಾಗಿ ಲೈಬ್ರರಿ ಅವಲಂಬನೆಯನ್ನು ಸೇರಿಸಿ [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ಲೈಬ್ರರಿಯನ್ನು ಪ್ರಾಜೆಕ್ಟ್‌ನ `platformio.ini` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ. ಈ ಲೈಬ್ರರಿಯಲ್ಲಿ NMEA ಡೇಟಾವನ್ನು ಡಿಕೋಡ್ ಮಾಡುವ ಕೋಡ್ ಇದೆ.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. ನಲ್ಲಿ `main.cpp`, TinyGPSPlus ಲೈಬ್ರರಿಗಾಗಿ include ನಿರ್ದೇಶನವನ್ನು ಸೇರಿಸಿ:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. ಘೋಷಣೆಯ ಕೆಳಗೆ `Serial3`, NMEA ವಾಕ್ಯಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು TinyGPSPlus ಆಬ್ಜೆಕ್ಟ್ ಅನ್ನು ಘೋಷಿಸಿ:

    ```cpp
    TinyGPSPlus gps;
    ```

1. ಇದರ ವಿಷಯಗಳನ್ನು ಬದಲಾಯಿಸಿ `printGPSData` ಫಂಕ್ಷನ್ ಅನ್ನು ಈ ಕೆಳಗಿನಂತೆ ಮಾಡಿ:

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

    ಈ ಕೋಡ್ UART ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ನಿಂದ ಮುಂದಿನ ಅಕ್ಷರವನ್ನು ಓದಿ `gps` NMEA ಡಿಕೋಡರ್‌ಗೆ ಸೇರಿಸುತ್ತದೆ. ಪ್ರತಿ ಅಕ್ಷರದ ನಂತರ, ಡಿಕೋಡರ್ ಮಾನ್ಯವಾದ ವಾಕ್ಯವನ್ನು ಓದಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತದೆ; ನಂತರ ಅದು ಮಾನ್ಯವಾದ ಸ್ಥಳವನ್ನು ಓದಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಸ್ಥಳವು ಮಾನ್ಯವಾಗಿದ್ದರೆ, ಈ ಫಿಕ್ಸ್‌ಗೆ ಕೊಡುಗೆ ನೀಡಿದ ಉಪಗ್ರಹಗಳ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಅದನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ಗೆ ಕಳುಹಿಸುತ್ತದೆ.

1. ಕೋಡ್ ಅನ್ನು Wio Terminal ಗೆ ಬಿಲ್ಡ್ ಮಾಡಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.

1. ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ನಂತರ, ಸೀರಿಯಲ್ ಮಾನಿಟರ್ ಬಳಸಿ GPS ಸ್ಥಳದ ಡೇಟಾವನ್ನು ವೀಕ್ಷಿಸಬಹುದು.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ಡೇಟಾ ಡಿಕೋಡಿಂಗ್ ಹೊಂದಿರುವ ನಿಮ್ಮ GPS ಸಂವೇದಕ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->