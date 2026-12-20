# നിങ്ങളുടെ IoT ഉപകരണത്തിൽ നിന്ന് ഒബ്ജക്റ്റ് ഡിറ്റക്ടറിനെ വിളിക്കുക - Wio Terminal

നിങ്ങളുടെ ഒബ്ജക്റ്റ് ഡിറ്റക്ടർ പ്രസിദ്ധീകരിച്ചുകഴിഞ്ഞാൽ, അത് നിങ്ങളുടെ IoT ഉപകരണത്തിൽ നിന്ന് ഉപയോഗിക്കാം.

## ഇമേജ് ക്ലാസിഫയർ പ്രോജക്റ്റ് പകർത്തുക

നിങ്ങളുടെ സ്റ്റോക്ക് ഡിറ്റക്ടറിന്റെ ഭൂരിഭാഗവും മുമ്പത്തെ പാഠത്തിൽ സൃഷ്ടിച്ച ഇമേജ് ക്ലാസിഫയറിന് സമാനമാണ്.

### ടാസ്‌ക് - ഇമേജ് ക്ലാസിഫയർ പ്രോജക്റ്റ് പകർത്തുക

1. ഇതിലെ ഘട്ടങ്ങൾ പിന്തുടർന്ന് നിങ്ങളുടെ ArduCam-നെ Wio Terminal-ലേക്ക് ബന്ധിപ്പിക്കുക [നിർമാണ പ്രോജക്റ്റിന്റെ പാഠം 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    ക്യാമറയെ ഒരിടത്ത് ഉറപ്പിച്ചുവയ്ക്കുന്നതും പരിഗണിക്കാം. ഉദാഹരണത്തിന്, കേബിൾ ഒരു പെട്ടിയുടെയോ ക്യാനിന്റെയോ മുകളിലൂടെ തൂക്കിയിടുകയോ, ഇരുവശത്തും ഒട്ടിക്കുന്ന ടേപ്പ് ഉപയോഗിച്ച് ക്യാമറ പെട്ടിയിൽ ഉറപ്പിക്കുകയോ ചെയ്യാം.

1. PlatformIO ഉപയോഗിച്ച് പുതിയൊരു Wio Terminal പ്രോജക്റ്റ് സൃഷ്ടിക്കുക. ഈ പ്രോജക്റ്റിന് പേരിടുക `stock-counter`.

1. ഇതിലെ ഘട്ടങ്ങൾ പുനഃസൃഷ്ടിക്കുക [നിർമാണ പ്രോജക്റ്റിന്റെ പാഠം 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ക്യാമറയിൽ നിന്ന് ചിത്രങ്ങൾ പകർത്താൻ.

1. ഇതിലെ ഘട്ടങ്ങൾ പുനഃസൃഷ്ടിക്കുക [നിർമാണ പ്രോജക്റ്റിന്റെ പാഠം 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ഇമേജ് ക്ലാസിഫയറിനെ വിളിക്കാൻ. ഈ കോഡിന്റെ ഭൂരിഭാഗവും ഒബ്ജക്റ്റുകൾ കണ്ടെത്താൻ വീണ്ടും ഉപയോഗിക്കും.

## ക്ലാസിഫയറിൽ നിന്നുള്ള കോഡ് ഇമേജ് ഡിറ്റക്ടറാക്കി മാറ്റുക

ചിത്രങ്ങളെ വർഗ്ഗീകരിക്കാൻ ഉപയോഗിച്ച കോഡ്, ഒബ്ജക്റ്റുകൾ കണ്ടെത്താനുള്ള കോഡിനോട് വളരെ സാമ്യമുള്ളതാണ്. പ്രധാന വ്യത്യാസം Custom Vision-ൽ നിന്ന് ലഭിച്ച URL-ഉം, ആ കോൾ നൽകുന്ന ഫലങ്ങളുമാണ്.

### ടാസ്‌ക് - ക്ലാസിഫയറിൽ നിന്നുള്ള കോഡ് ഇമേജ് ഡിറ്റക്ടറാക്കി മാറ്റുക

1. ഇനിപ്പറയുന്ന include നിർദ്ദേശം ഫയലിന്റെ മുകളിൽ ചേർക്കുക `main.cpp` ഫയൽ:

    ```cpp
    #include <vector>
    ```

1. ഈ ഫംഗ്ഷന്റെ പേര് `classifyImage` ആയി മാറ്റുക `detectStock`, ഫംഗ്ഷന്റെ പേരും `buttonPressed` ഫംഗ്ഷനിലെ കോളും.

1. മുകളിൽ `detectStock` ഫംഗ്ഷന്, കുറഞ്ഞ സാധ്യതയുള്ള കണ്ടെത്തലുകൾ ഒഴിവാക്കാൻ ഒരു പരിധി നിർവചിക്കുക:

    ```cpp
    const float threshold = 0.3f;
    ```

    ഓരോ ടാഗിനും ഒരു ഫലം മാത്രം നൽകുന്ന ഇമേജ് ക്ലാസിഫയറിൽ നിന്ന് വ്യത്യസ്തമായി, ഒബ്ജക്റ്റ് ഡിറ്റക്ടർ ഒന്നിലധികം ഫലങ്ങൾ നൽകും. അതിനാൽ കുറഞ്ഞ സാധ്യതയുള്ളവ ഒഴിവാക്കണം.

1. മുകളിൽ `detectStock` ഫംഗ്ഷന്, പ്രവചനങ്ങൾ കൈകാര്യം ചെയ്യാൻ ഒരു ഫംഗ്ഷൻ നിർവചിക്കുക:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    ഇത് പ്രവചനങ്ങളുടെ ഒരു പട്ടിക സ്വീകരിച്ച് സീരിയൽ മോണിറ്ററിൽ പ്രദർശിപ്പിക്കുന്നു.

1. ഫംഗ്ഷനിൽ, `detectStock` ന്റെ ഉള്ളടക്കം മാറ്റി, `for` പ്രവചനങ്ങളിലൂടെ ആവർത്തിക്കുന്ന ലൂപ്പിൽ താഴെക്കൊടുത്തത് ചേർക്കുക:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    ഇത് പ്രവചനങ്ങളിലൂടെ ആവർത്തിച്ച്, സാധ്യതയെ പരിധിയുമായി താരതമ്യം ചെയ്യുന്നു. പരിധിയെക്കാൾ ഉയർന്ന സാധ്യതയുള്ള എല്ലാ പ്രവചനങ്ങളും ഒരു `list` ലേക്ക് ചേർത്ത് `processPredictions` ഫംഗ്ഷനിലേക്ക് കൈമാറുന്നു.

1. നിങ്ങളുടെ കോഡ് അപ്‌ലോഡ് ചെയ്ത് പ്രവർത്തിപ്പിക്കുക. ക്യാമറയെ ഒരു ഷെൽഫിലെ വസ്തുക്കൾക്ക് നേരെ ചൂണ്ടി C ബട്ടൺ അമർത്തുക. സീരിയൽ മോണിറ്ററിൽ ഔട്ട്പുട്ട് കാണാം:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 നിങ്ങൾ ക്രമീകരിക്കേണ്ടിവന്നേക്കാം `threshold` നിങ്ങളുടെ ചിത്രങ്ങൾക്ക് അനുയോജ്യമായ മൂല്യത്തിലേക്ക്.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ml/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ഈ കോഡ് ഇവിടെ കണ്ടെത്താം: [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) ഫോൾഡർ.

😀 നിങ്ങളുടെ സ്റ്റോക്ക് കൗണ്ടർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->