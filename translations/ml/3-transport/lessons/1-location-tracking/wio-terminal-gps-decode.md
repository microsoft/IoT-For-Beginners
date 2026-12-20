# GPS ഡാറ്റ ഡീകോഡ് ചെയ്യുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, Wio Terminal GPS സെൻസറിൽ നിന്ന് വായിച്ച NMEA സന്ദേശങ്ങൾ ഡീകോഡ് ചെയ്ത് അക്ഷാംശവും രേഖാംശവും വേർതിരിച്ചെടുക്കും.

## GPS ഡാറ്റ ഡീകോഡ് ചെയ്യുക

സീരിയൽ പോർട്ടിൽ നിന്ന് അസംസ്കൃത NMEA ഡാറ്റ വായിച്ചുകഴിഞ്ഞാൽ, ഒരു ഓപ്പൺ സോഴ്‌സ് NMEA ലൈബ്രറി ഉപയോഗിച്ച് അത് ഡീകോഡ് ചെയ്യാം.

### ടാസ്‌ക് - GPS ഡാറ്റ ഡീകോഡ് ചെയ്യുക

GPS ഡാറ്റ ഡീകോഡ് ചെയ്യാൻ ഉപകരണം പ്രോഗ്രാം ചെയ്യുക.

1. തുറക്കുക `gps-sensor` ആപ്പ് പ്രോജക്റ്റ്, അത് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ

1. ഒരു ലൈബ്രറി ഡിപെൻഡൻസി ചേർക്കുക [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ലൈബ്രറിയെ പ്രോജക്റ്റിന്റെ `platformio.ini` ഫയലിലേക്ക്. ഈ ലൈബ്രറിയിൽ NMEA ഡാറ്റ ഡീകോഡ് ചെയ്യാനുള്ള കോഡ് ഉണ്ട്.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. ൽ `main.cpp`, TinyGPSPlus ലൈബ്രറിക്കായി ഒരു include നിർദ്ദേശം ചേർക്കുക:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. ന്റെ പ്രഖ്യാപനത്തിന് താഴെ `Serial3`, NMEA വാക്യങ്ങൾ പ്രോസസ്സ് ചെയ്യാൻ ഒരു TinyGPSPlus ഒബ്ജക്റ്റ് പ്രഖ്യാപിക്കുക:

    ```cpp
    TinyGPSPlus gps;
    ```

1. ഫംഗ്ഷനായ `printGPSData` യുടെ ഉള്ളടക്കം ഇങ്ങനെ മാറ്റുക:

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

    ഈ കോഡ് UART സീരിയൽ പോർട്ടിൽ നിന്ന് അടുത്ത അക്ഷരം വായിച്ച് `gps` NMEA ഡീകോഡറിലേക്ക് നൽകുന്നു. ഓരോ അക്ഷരത്തിനുശേഷവും, ഡീകോഡർ സാധുവായ ഒരു വാക്യം വായിച്ചിട്ടുണ്ടോ എന്ന് പരിശോധിക്കും; തുടർന്ന് സാധുവായ ഒരു ലൊക്കേഷൻ വായിച്ചിട്ടുണ്ടോ എന്നും പരിശോധിക്കും. ലൊക്കേഷൻ സാധുവാണെങ്കിൽ, ഈ ഫിക്സിന് സംഭാവന നൽകിയ ഉപഗ്രഹങ്ങളുടെ എണ്ണത്തോടൊപ്പം അത് സീരിയൽ മോണിറ്ററിലേക്ക് അയയ്ക്കും.

1. കോഡ് ബിൽഡ് ചെയ്ത് Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്യുക.

1. അപ്‌ലോഡ് ചെയ്തുകഴിഞ്ഞാൽ, സീരിയൽ മോണിറ്റർ ഉപയോഗിച്ച് GPS ലൊക്കേഷൻ ഡാറ്റ നിരീക്ഷിക്കാം.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ഈ കോഡ് കണ്ടെത്താനാകുന്നത് [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) ഫോൾഡറിലാണ്.

😀 ഡാറ്റ ഡീകോഡിംഗോടുകൂടിയ നിങ്ങളുടെ GPS സെൻസർ പ്രോഗ്രാം വിജയിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->