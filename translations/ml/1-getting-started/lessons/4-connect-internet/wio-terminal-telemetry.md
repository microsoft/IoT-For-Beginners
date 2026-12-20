# ഇന്റർനെറ്റിലൂടെ നിങ്ങളുടെ നൈറ്റ്‌ലൈറ്റ് നിയന്ത്രിക്കുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ Wio Terminal-ൽ നിന്നുള്ള പ്രകാശനിലകൾ ഉൾപ്പെടുന്ന ടെലിമെട്രി MQTT ബ്രോക്കറിലേക്ക് അയയ്ക്കും.

## JSON Arduino ലൈബ്രറികൾ ഇൻസ്റ്റാൾ ചെയ്യുക

MQTT വഴി സന്ദേശങ്ങൾ അയയ്ക്കുന്നതിനുള്ള ജനപ്രിയ മാർഗമാണ് JSON ഉപയോഗിക്കുന്നത്. JSON രേഖകൾ വായിക്കുന്നതും എഴുതുന്നതും എളുപ്പമാക്കുന്ന ഒരു Arduino ലൈബ്രറിയുണ്ട്.

### ചെയ്യേണ്ടത്

Arduino JSON ലൈബ്രറി ഇൻസ്റ്റാൾ ചെയ്യുക.

1. VS Code-ൽ നൈറ്റ്‌ലൈറ്റ് പ്രോജക്റ്റ് തുറക്കുക.

1. താഴെപ്പറയുന്നവ ഒരു അധിക വരിയായി ചേർക്കുക `lib_deps` ലിസ്റ്റിൽ `platformio.ini` ഫയലിൽ:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ഇത് ഇറക്കുമതി ചെയ്യുന്നത് [ArduinoJson](https://arduinojson.org)എന്ന Arduino JSON ലൈബ്രറിയെയാണ്.

## ടെലിമെട്രി പ്രസിദ്ധീകരിക്കുക

അടുത്ത ഘട്ടം, ടെലിമെട്രിയുള്ള ഒരു JSON രേഖ സൃഷ്ടിച്ച് അത് MQTT ബ്രോക്കറിലേക്ക് അയയ്ക്കുകയാണ്.

### ചെയ്യേണ്ടത് - ടെലിമെട്രി പ്രസിദ്ധീകരിക്കുക

MQTT ബ്രോക്കറിലേക്ക് ടെലിമെട്രി പ്രസിദ്ധീകരിക്കുക.

1. താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് `config.h` ഫയലിന്റെ അവസാനം ചേർത്ത്, MQTT ബ്രോക്കറിനുള്ള ടെലിമെട്രി വിഷയത്തിന്റെ പേര് നിർവചിക്കുക:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    ഈ `CLIENT_TELEMETRY_TOPIC` ഉപകരണം പ്രകാശനിലകൾ പ്രസിദ്ധീകരിക്കുന്ന വിഷയമാണ്.

1. തുറക്കുക `main.cpp` ഫയൽ

1. താഴെക്കൊടുത്തിരിക്കുന്ന `#include` നിർദ്ദേശം ഫയലിന്റെ തുടക്കത്തിൽ ചേർക്കുക:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് `loop` ഫംഗ്ഷനിൽ ചേർക്കുക; ഇതിന് തൊട്ടുമുമ്പ് `delay`:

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

    ഈ കോഡ് പ്രകാശനില വായിക്കുകയും, ഈ നില ഉൾക്കൊള്ളുന്ന ഒരു JSON രേഖ ArduinoJson ഉപയോഗിച്ച് സൃഷ്ടിക്കുകയും ചെയ്യുന്നു. തുടർന്ന് ഇത് ഒരു സ്ട്രിങ്ങാക്കി സീരിയലൈസ് ചെയ്ത് MQTT ക്ലയന്റ് ടെലിമെട്രി MQTT വിഷയത്തിൽ പ്രസിദ്ധീകരിക്കുന്നു.

1. കോഡ് നിങ്ങളുടെ Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്ത്, MQTT ബ്രോക്കറിലേക്ക് അയയ്ക്കുന്ന പ്രകാശനിലകൾ കാണാൻ Serial Monitor ഉപയോഗിക്കുക.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 ഈ കോഡ് നിങ്ങൾക്ക് [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) ഫോൾഡറിൽ കണ്ടെത്താം.

😀 നിങ്ങളുടെ ഉപകരണത്തിൽ നിന്ന് ടെലിമെട്രി വിജയകരമായി അയച്ചു.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->