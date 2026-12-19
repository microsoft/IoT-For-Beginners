# GPS தரவை டிகோடு செய்தல் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், Wio Terminal மூலம் GPS சென்சாரிலிருந்து வாசிக்கப்பட்ட NMEA செய்திகளை டிகோடு செய்து, அட்சரேகை மற்றும் தீர்க்கரேகையைப் பிரித்தெடுப்பீர்கள்.

## GPS தரவை டிகோடு செய்தல்

தொடர் துறையிலிருந்து மூல NMEA தரவு வாசிக்கப்பட்டதும், திறந்த மூல NMEA நூலகத்தைப் பயன்படுத்தி அதை டிகோடு செய்யலாம்.

### பணி - GPS தரவை டிகோடு செய்தல்

GPS தரவை டிகோடு செய்யும் வகையில் சாதனத்தை நிரலாக்குங்கள்.

1. திறக்கவும் `gps-sensor` ஏற்கெனவே திறக்கப்படவில்லை என்றால், app திட்டத்தை

1. இதற்கான நூலகச் சார்பைச் சேர்க்கவும் [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) நூலகத்தைத் திட்டத்தின் `platformio.ini` கோப்பில் சேர்க்கவும். இந்த நூலகத்தில் NMEA தரவை டிகோடு செய்வதற்கான குறியீடு உள்ளது.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. இல் `main.cpp`, TinyGPSPlus நூலகத்திற்கான include directive-ஐச் சேர்க்கவும்:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. இதன் அறிவிப்புக்குக் கீழே `Serial3`, NMEA வாக்கியங்களைச் செயலாக்க TinyGPSPlus பொருளை அறிவிக்கவும்:

    ```cpp
    TinyGPSPlus gps;
    ```

1. இதன் உள்ளடக்கத்தை மாற்றவும் `printGPSData` செயல்பாட்டை பின்வருமாறு அமைக்கவும்:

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

    இந்தக் குறியீடு UART தொடர் துறையிலிருந்து அடுத்த எழுத்தை `gps` NMEA டிகோடருக்குள் வாசிக்கிறது. ஒவ்வொரு எழுத்துக்குப் பிறகும், டிகோடர் சரியான வாக்கியத்தை வாசித்துள்ளதா எனச் சரிபார்த்து, பின்னர் சரியான இருப்பிடத்தை வாசித்துள்ளதா எனச் சரிபார்க்கும். இருப்பிடம் சரியானதாக இருந்தால், அந்த நிலையை உறுதிப்படுத்த உதவிய செயற்கைக்கோள்களின் எண்ணிக்கையுடன் சேர்த்து, அதைத் தொடர் கண்காணிப்பிக்கு அனுப்பும்.

1. குறியீட்டை உருவாக்கி Wio Terminal-இல் பதிவேற்றவும்.

1. பதிவேற்றியதும், தொடர் கண்காணிப்பியைப் பயன்படுத்தி GPS இருப்பிடத் தரவைக் கண்காணிக்கலாம்.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 இந்தக் குறியீட்டை [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) கோப்புறையில் காணலாம்.

😀 தரவு டிகோடிங்குடன் கூடிய உங்கள் GPS சென்சார் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->