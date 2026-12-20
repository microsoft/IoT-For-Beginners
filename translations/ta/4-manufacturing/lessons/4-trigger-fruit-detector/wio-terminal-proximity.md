# அருகாமையைக் கண்டறிதல் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் Wio Terminal-இல் அருகாமை உணரியைச் சேர்த்து, அதிலிருந்து தூரத்தைப் படிப்பீர்கள்.

## வன்பொருள்

Wio Terminal-க்கு அருகாமை உணரி தேவை.

நீங்கள் பயன்படுத்தப்போகும் உணரி [Grove Time of Flight தூர உணரி](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)ஆகும். இந்த உணரி தூரத்தைக் கண்டறிய லேசர் தூரமளவீட்டுக் கருவியைப் பயன்படுத்துகிறது. இதன் வரம்பு 10mm முதல் 2000mm வரை (1cm - 2m)இருக்கும். அந்த வரம்பில் உள்ள மதிப்புகளை இது மிகத் துல்லியமாகப் பதிவு செய்யும்; 1000mm-க்கும் அதிகமான தூரங்களுக்கு 8109mm எனப் பதிவு செய்யும்.

லேசர் தூரமளவீட்டுக் கருவி உணரியின் பின்புறத்தில் உள்ளது; Grove இணைப்பி இருக்கும் பக்கத்திற்கு எதிர்ப்புறம்.

இது ஒரு I<sup>2</sup>C உணரி.

### Time of Flight உணரியை இணைக்கவும்

Grove Time of Flight உணரியை Wio Terminal-உடன் இணைக்கலாம்.

#### பணி - Time of Flight உணரியை இணைக்கவும்

Time of Flight உணரியை இணைக்கவும்.

![ஒரு Grove Time of Flight உணரி](../../../../../translated_images/ta/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove கேபிளின் ஒரு முனையை Time of Flight உணரியின் இணைப்பியில் செருகவும். அதை ஒரே திசையில்தான் செருக முடியும்.

1. Wio Terminal-ஐ உங்கள் கணினியிலிருந்தோ வேறு மின்சார மூலத்திலிருந்தோ துண்டித்த நிலையில், Grove கேபிளின் மறுமுனையைத் திரையைப் பார்க்கும்போது Wio Terminal-இன் இடது பக்கத்திலுள்ள Grove இணைப்பியில் இணைக்கவும். இது மின்விசைக்கு மிக அருகிலுள்ள இணைப்பி. இது டிஜிட்டல் மற்றும் I<sup>2</sup>C இணைப்பி ஆகிய இரண்டின் செயல்பாடுகளையும் கொண்டது.

![இடது பக்க இணைப்பியில் Grove Time of Flight உணரி இணைக்கப்பட்டுள்ளது](../../../../../translated_images/ta/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. இப்போது Wio Terminal-ஐ உங்கள் கணினியுடன் இணைக்கலாம்.

## Time of Flight உணரியை நிரலாக்கவும்

இணைக்கப்பட்டுள்ள Time of Flight உணரியைப் பயன்படுத்தும் வகையில் இப்போது Wio Terminal-ஐ நிரலாக்கலாம்.

### பணி - Time of Flight உணரியை நிரலாக்கவும்

1. PlatformIO-ஐப் பயன்படுத்தி புதிய Wio Terminal திட்டத்தை உருவாக்கவும். இந்தத் திட்டத்திற்குப் பெயரிடுங்கள் `distance-sensor`. சீரியல் போர்ட்டை அமைக்க `setup` செயல்பாட்டில் குறியீட்டைச் சேர்க்கவும்.

1. Seeed Grove Time of Flight தூர உணரிக்கான நூலகச் சார்பைத் திட்டத்தின் `platformio.ini` கோப்பில் சேர்க்கவும்:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. இல் `main.cpp`இருக்கும் include கட்டளைகளுக்குக் கீழே, Time of Flight உணரியுடன் தொடர்புகொள்ளும் `Seeed_vl53l0x` வகுப்பின் ஓர் எடுத்துக்காட்டை அறிவிக்கப் பின்வருவனவற்றைச் சேர்க்கவும்:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. உணரியைத் தொடக்கநிலைப்படுத்த, `setup` செயல்பாட்டின் முடிவில் பின்வருவனவற்றைச் சேர்க்கவும்:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. இல் `loop` செயல்பாட்டில், உணரியிலிருந்து ஒரு மதிப்பைப் படிக்கவும்:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    இந்தக் குறியீடு தரவைப் படிக்க ஒரு தரவுக் கட்டமைப்பைத் தொடக்கநிலைப்படுத்தி, பின்னர் அதை `PerformSingleRangingMeasurement` முறைக்கு அனுப்புகிறது; அங்கு அது தூர அளவீட்டால் நிரப்பப்படும்.

1. இதற்குக் கீழே, தூர அளவீட்டை வெளியிட்டு, பின்னர் 1 வினாடி தாமதிக்கவும்:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. இந்தக் குறியீட்டை உருவாக்கி, பதிவேற்றி இயக்கவும். சீரியல் மானிட்டரில் தூர அளவீடுகளைக் காணலாம். பொருட்களை உணரிக்கு அருகில் வைத்து, தூர அளவீட்டைப் பாருங்கள்:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    தூரமளவீட்டுக் கருவி உணரியின் பின்புறத்தில் உள்ளது; எனவே தூரத்தை அளவிடும்போது சரியான பக்கத்தைப் பயன்படுத்துவதை உறுதிசெய்யவும்.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ta/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 இந்தக் குறியீட்டை [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் அருகாமை உணரி நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->