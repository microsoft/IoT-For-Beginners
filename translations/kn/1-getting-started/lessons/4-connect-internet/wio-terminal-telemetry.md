# ನಿಮ್ಮ ನೈಟ್‌ಲೈಟ್ ಅನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ನಿಯಂತ್ರಿಸಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Wio Terminal ನಿಂದ ಬೆಳಕಿನ ಮಟ್ಟಗಳ ಟೆಲಿಮೆಟ್ರಿಯನ್ನು MQTT ಬ್ರೋಕರ್‌ಗೆ ಕಳುಹಿಸುತ್ತೀರಿ.

## JSON Arduino ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಿ

MQTT ಮೂಲಕ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸುವ ಜನಪ್ರಿಯ ವಿಧಾನವೆಂದರೆ JSON ಬಳಸುವುದು. JSON ದಾಖಲೆಗಳನ್ನು ಓದುವುದು ಮತ್ತು ಬರೆಯುವುದನ್ನು ಸುಲಭಗೊಳಿಸುವ Arduino ಲೈಬ್ರರಿ ಇದೆ.

### ಕಾರ್ಯ

Arduino JSON ಲೈಬ್ರರಿಯನ್ನು ಸ್ಥಾಪಿಸಿ.

1. VS Code ನಲ್ಲಿ ನೈಟ್‌ಲೈಟ್ ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.

1. ಕೆಳಗಿನ ಸಾಲನ್ನು ಹೆಚ್ಚುವರಿಯಾಗಿ ಸೇರಿಸಿ `lib_deps` ಪಟ್ಟಿಗೆ `platformio.ini` ಫೈಲ್‌ನಲ್ಲಿ:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ಇದು [ArduinoJson](https://arduinojson.org)ಎಂಬ Arduino JSON ಲೈಬ್ರರಿಯನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ.

## ಟೆಲಿಮೆಟ್ರಿಯನ್ನು ಪ್ರಕಟಿಸಿ

ಮುಂದಿನ ಹಂತವೆಂದರೆ ಟೆಲಿಮೆಟ್ರಿಯೊಂದಿಗೆ JSON ದಾಖಲೆಯನ್ನು ರಚಿಸಿ, ಅದನ್ನು MQTT ಬ್ರೋಕರ್‌ಗೆ ಕಳುಹಿಸುವುದು.

### ಕಾರ್ಯ - ಟೆಲಿಮೆಟ್ರಿಯನ್ನು ಪ್ರಕಟಿಸಿ

MQTT ಬ್ರೋಕರ್‌ಗೆ ಟೆಲಿಮೆಟ್ರಿಯನ್ನು ಪ್ರಕಟಿಸಿ.

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `config.h` ಫೈಲ್‌ನ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ; ಇದು MQTT ಬ್ರೋಕರ್‌ಗಾಗಿ ಟೆಲಿಮೆಟ್ರಿ ವಿಷಯದ ಹೆಸರನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    ಇದು `CLIENT_TELEMETRY_TOPIC` ಸಾಧನವು ಬೆಳಕಿನ ಮಟ್ಟಗಳನ್ನು ಪ್ರಕಟಿಸುವ ವಿಷಯವಾಗಿದೆ.

1. ತೆರೆಯಿರಿ `main.cpp` ಫೈಲ್ ಅನ್ನು

1. ಕೆಳಗಿನ `#include` ಡೈರೆಕ್ಟಿವ್ ಅನ್ನು ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗಕ್ಕೆ ಸೇರಿಸಿ:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `loop` ಫಂಕ್ಷನ್‌ನೊಳಗೆ, ಇದಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಮೊದಲು ಸೇರಿಸಿ `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    ಈ ಕೋಡ್ ಬೆಳಕಿನ ಮಟ್ಟವನ್ನು ಓದುತ್ತದೆ ಮತ್ತು ಈ ಮಟ್ಟವನ್ನು ಒಳಗೊಂಡ JSON ದಾಖಲೆಯನ್ನು ArduinoJson ಬಳಸಿ ರಚಿಸುತ್ತದೆ. ನಂತರ ಇದನ್ನು ಸ್ಟ್ರಿಂಗ್‌ಗೆ ಸರಣೀಕರಿಸಿ, MQTT ಕ್ಲೈಂಟ್ ಟೆಲಿಮೆಟ್ರಿ MQTT ವಿಷಯದಲ್ಲಿ ಪ್ರಕಟಿಸುತ್ತದೆ.

1. ಕೋಡ್ ಅನ್ನು ನಿಮ್ಮ Wio Terminal ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, MQTT ಬ್ರೋಕರ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತಿರುವ ಬೆಳಕಿನ ಮಟ್ಟಗಳನ್ನು ನೋಡಲು Serial Monitor ಬಳಸಿ.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಸಾಧನದಿಂದ ಟೆಲಿಮೆಟ್ರಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಿದ್ದೀರಿ.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->