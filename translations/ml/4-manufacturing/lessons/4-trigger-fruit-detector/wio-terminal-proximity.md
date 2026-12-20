# സാമീപ്യം കണ്ടെത്തുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ Wio Terminal-ലേക്ക് ഒരു സാമീപ്യ സെൻസർ ചേർക്കുകയും അതിൽ നിന്ന് ദൂരം വായിക്കുകയും ചെയ്യും.

## ഹാർഡ്‌വെയർ

Wio Terminal-ന് ഒരു സാമീപ്യ സെൻസർ ആവശ്യമാണ്.

നിങ്ങൾ ഉപയോഗിക്കുന്ന സെൻസർ [Grove Time of Flight ദൂര സെൻസർ](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)ആണ്. ദൂരം കണ്ടെത്താൻ ഈ സെൻസർ ലേസർ റേഞ്ചിങ് മൊഡ്യൂൾ ഉപയോഗിക്കുന്നു. ഇതിന് 10mm മുതൽ 2000mm വരെയാണ് പരിധി (1cm - 2m), ആ പരിധിക്കുള്ളിലെ മൂല്യങ്ങൾ വളരെ കൃത്യമായി നൽകും. 1000mm-ൽ കൂടുതലുള്ള ദൂരങ്ങൾ 8109mm ആയി റിപ്പോർട്ട് ചെയ്യും.

ലേസർ റേഞ്ച്ഫൈൻഡർ സെൻസറിന്റെ പിൻവശത്താണ്, Grove സോക്കറ്റിന്റെ എതിർവശത്ത്.

ഇതൊരു I<sup>2</sup>C സെൻസറാണ്.

### Time of Flight സെൻസർ ബന്ധിപ്പിക്കുക

Grove Time of Flight സെൻസർ Wio Terminal-ലേക്ക് ബന്ധിപ്പിക്കാം.

#### ടാസ്‌ക് - Time of Flight സെൻസർ ബന്ധിപ്പിക്കുക

Time of Flight സെൻസർ ബന്ധിപ്പിക്കുക.

![ഒരു Grove Time of Flight സെൻസർ](../../../../../translated_images/ml/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove കേബിളിന്റെ ഒരറ്റം Time of Flight സെൻസറിലെ സോക്കറ്റിൽ ചേർക്കുക. ഇത് ഒരു ദിശയിൽ മാത്രമേ ചേർക്കാനാകൂ.

1. Wio Terminal കമ്പ്യൂട്ടറിൽ നിന്നോ മറ്റേതെങ്കിലും വൈദ്യുതിവിതരണത്തിൽ നിന്നോ വിച്ഛേദിച്ചിരിക്കുമ്പോൾ, Grove കേബിളിന്റെ മറ്റേ അറ്റം Wio Terminal-ന്റെ സ്ക്രീനിലേക്ക് നോക്കുമ്പോൾ ഇടതുവശത്തുള്ള Grove സോക്കറ്റിൽ ബന്ധിപ്പിക്കുക. പവർ ബട്ടണിനോട് ഏറ്റവും അടുത്തുള്ള സോക്കറ്റാണിത്. ഇത് ഡിജിറ്റലും I<sup>2</sup>C-യും സംയോജിപ്പിച്ച സോക്കറ്റാണ്.

![ഇടതുവശത്തെ സോക്കറ്റിൽ ബന്ധിപ്പിച്ച Grove Time of Flight സെൻസർ](../../../../../translated_images/ml/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. ഇപ്പോൾ Wio Terminal കമ്പ്യൂട്ടറുമായി ബന്ധിപ്പിക്കാം.

## Time of Flight സെൻസർ പ്രോഗ്രാം ചെയ്യുക

ഘടിപ്പിച്ചിരിക്കുന്ന Time of Flight സെൻസർ ഉപയോഗിക്കുന്നതിനായി ഇപ്പോൾ Wio Terminal പ്രോഗ്രാം ചെയ്യാം.

### ടാസ്‌ക് - Time of Flight സെൻസർ പ്രോഗ്രാം ചെയ്യുക

1. PlatformIO ഉപയോഗിച്ച് ഒരു പുതിയ Wio Terminal പ്രോജക്റ്റ് സൃഷ്ടിക്കുക. ഈ പ്രോജക്റ്റിന് പേര് നൽകുക `distance-sensor`. `setup` ഫംഗ്ഷനിൽ സീരിയൽ പോർട്ട് കോൺഫിഗർ ചെയ്യുന്നതിനുള്ള കോഡ് ചേർക്കുക.

1. Seeed Grove Time of Flight ദൂര സെൻസർ ലൈബ്രറിയുടെ ലൈബ്രറി ഡിപെൻഡൻസി പ്രോജക്റ്റിന്റെ `platformio.ini` ഫയലിൽ ചേർക്കുക:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. ൽ `main.cpp`നിലവിലുള്ള include നിർദ്ദേശങ്ങൾക്ക് താഴെ, Time of Flight സെൻസറുമായി ഇടപഴകാനുള്ള `Seeed_vl53l0x` ക്ലാസിന്റെ ഒരു ഇൻസ്റ്റൻസ് പ്രഖ്യാപിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. ന്റെ അവസാനത്തിൽ താഴെക്കൊടുത്തിരിക്കുന്നത് ചേർക്കുക `setup` സെൻസർ ആരംഭിക്കുന്നതിനുള്ള ഫംഗ്ഷൻ:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. ൽ `loop` ഫംഗ്ഷനിൽ, സെൻസറിൽ നിന്ന് ഒരു മൂല്യം വായിക്കുക:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    ഈ കോഡ് ഡാറ്റ വായിക്കാനുള്ള ഒരു ഡാറ്റാ ഘടന ആരംഭിക്കുന്നു, തുടർന്ന് അത് `PerformSingleRangingMeasurement` രീതിയിലേക്ക് കൈമാറുന്നു. ദൂരത്തിന്റെ അളവ് അതിൽ നിറയ്ക്കപ്പെടും.

1. ഇതിന് താഴെ, ദൂരത്തിന്റെ അളവ് എഴുതി, തുടർന്ന് 1 സെക്കൻഡ് കാത്തിരിക്കുക:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് അപ്‌ലോഡ് ചെയ്ത് പ്രവർത്തിപ്പിക്കുക. സീരിയൽ മോണിറ്ററിൽ ദൂരത്തിന്റെ അളവുകൾ കാണാം. സെൻസറിനടുത്ത് വസ്തുക്കൾ വെച്ചാൽ ദൂരത്തിന്റെ അളവ് കാണാനാകും:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    റേഞ്ച്ഫൈൻഡർ സെൻസറിന്റെ പിൻവശത്താണ്; അതിനാൽ ദൂരം അളക്കുമ്പോൾ ശരിയായ വശമാണ് ഉപയോഗിക്കുന്നതെന്ന് ഉറപ്പാക്കുക.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ml/time-of-flight-banana.079921ad8b1496e4.webp)

> ഈ കോഡ് [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) ഫോൾഡറിൽ കണ്ടെത്താം.

😀 നിങ്ങളുടെ സാമീപ്യ സെൻസർ പ്രോഗ്രാം വിജയകരമായി പൂർത്തിയായി!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->