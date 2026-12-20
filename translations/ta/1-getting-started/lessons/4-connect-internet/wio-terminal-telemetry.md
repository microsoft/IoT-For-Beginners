# உங்கள் இரவு விளக்கை இணையம் வழியாகக் கட்டுப்படுத்துங்கள் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் Wio Terminal-இலிருந்து ஒளி அளவுகளைக் கொண்ட டெலிமெட்ரியை MQTT தரகருக்கு அனுப்புவீர்கள்.

## JSON Arduino நூலகங்களை நிறுவுதல்

MQTT வழியாகச் செய்திகளை அனுப்புவதற்கான பிரபலமான வழி JSON-ஐப் பயன்படுத்துவதாகும். JSON ஆவணங்களை எளிதாகப் படிக்கவும் எழுதவும் உதவும் Arduino நூலகம் ஒன்று உள்ளது.

### பணி

Arduino JSON நூலகத்தை நிறுவவும்.

1. VS Code-இல் nightlight திட்டத்தைத் திறக்கவும்.

1. பின்வருவதை கூடுதல் வரியாகச் சேர்க்கவும் `lib_deps` பட்டியலில் `platformio.ini` கோப்பில்:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    இது [ArduinoJson](https://arduinojson.org)என்ற Arduino JSON நூலகத்தை இறக்குமதி செய்கிறது.

## டெலிமெட்ரியை வெளியிடுதல்

அடுத்த படியாக, டெலிமெட்ரியுடன் ஒரு JSON ஆவணத்தை உருவாக்கி MQTT தரகருக்கு அனுப்ப வேண்டும்.

### பணி - டெலிமெட்ரியை வெளியிடுதல்

MQTT தரகருக்கு டெலிமெட்ரியை வெளியிடவும்.

1. பின்வரும் குறியீட்டை `config.h` கோப்பின் இறுதியில் சேர்த்து, MQTT தரகருக்கான டெலிமெட்ரி தலைப்பின் பெயரை வரையறுக்கவும்:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    இந்த `CLIENT_TELEMETRY_TOPIC` என்பது, சாதனம் ஒளி அளவுகளை வெளியிடும் தலைப்பு.

1. கோப்பைத் திறக்கவும் `main.cpp` கோப்பு

1. பின்வரும் `#include` வழிமுறையை கோப்பின் தொடக்கத்தில் சேர்க்கவும்:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. பின்வரும் குறியீட்டை `loop` செயல்பாட்டினுள், `delay`:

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

    இந்தக் குறியீடு ஒளி அளவைப் படித்து, அந்த அளவைக் கொண்ட JSON ஆவணத்தை ArduinoJson-ஐப் பயன்படுத்தி உருவாக்குகிறது. பின்னர் இது ஒரு சரமாக வரிசைப்படுத்தப்பட்டு, MQTT கிளையண்டால் டெலிமெட்ரி MQTT தலைப்பில் வெளியிடப்படுகிறது.

1. குறியீட்டை உங்கள் Wio Terminal-இல் பதிவேற்றி, MQTT தரகருக்கு அனுப்பப்படும் ஒளி அளவுகளைக் காண Serial Monitor-ஐப் பயன்படுத்தவும்.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 இந்தக் குறியீட்டை [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் சாதனத்திலிருந்து டெலிமெட்ரியை வெற்றிகரமாக அனுப்பியுள்ளீர்கள்.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->