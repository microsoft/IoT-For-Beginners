# നിങ്ങളുടെ IoT ഉപകരണത്തിൽ നിന്ന് സ്റ്റോക്ക് എണ്ണുക - Wio Terminal

പ്രവചനങ്ങളും അവയുടെ ബൗണ്ടിംഗ് ബോക്സുകളും ചേർത്ത് ഒരു ചിത്രത്തിലെ സ്റ്റോക്ക് എണ്ണാം.

## സ്റ്റോക്ക് എണ്ണുക

![ഓരോ കാനിനും ചുറ്റും ബൗണ്ടിംഗ് ബോക്സുകളുള്ള 4 തക്കാളി പേസ്റ്റ് കാനുകൾ](../../../../../translated_images/ml/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

മുകളിൽ കാണിച്ചിരിക്കുന്ന ചിത്രത്തിൽ, ബൗണ്ടിംഗ് ബോക്സുകൾക്കിടയിൽ ചെറിയൊരു ഓവർലാപ്പുണ്ട്. ഈ ഓവർലാപ്പ് വളരെ വലുതായിരുന്നെങ്കിൽ, ബൗണ്ടിംഗ് ബോക്സുകൾ ഒരേ ഒബ്ജക്റ്റിനെ സൂചിപ്പിച്ചേക്കാം. ഒബ്ജക്റ്റുകൾ ശരിയായി എണ്ണാൻ, കാര്യമായ ഓവർലാപ്പുള്ള ബോക്സുകൾ അവഗണിക്കണം.

### ടാസ്‌ക് - ഓവർലാപ്പ് അവഗണിച്ച് സ്റ്റോക്ക് എണ്ണുക

1. നിങ്ങളുടെ `stock-counter` പ്രോജക്റ്റ് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ തുറക്കുക.

1. ഈ `processPredictions` ഫംഗ്ഷന് മുകളിൽ, താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    ബൗണ്ടിംഗ് ബോക്സുകൾ ഒരേ ഒബ്ജക്റ്റായി കണക്കാക്കുന്നതിന് മുമ്പ് അനുവദനീയമായ ഓവർലാപ്പിന്റെ ശതമാനം ഇത് നിർവചിക്കുന്നു. 0.20 എന്നത് 20% ഓവർലാപ്പാണ്.

1. ഇതിന് താഴെയും `processPredictions` ഫംഗ്ഷന് മുകളിലും, രണ്ട് ദീർഘചതുരങ്ങൾക്കിടയിലെ ഓവർലാപ്പ് കണക്കാക്കാൻ താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    ഈ കോഡ് ഒരു `Point` ചിത്രത്തിലെ പോയിന്റുകൾ സൂക്ഷിക്കാൻ struct-ഉം, മുകളിൽ ഇടത്തും താഴെ വലത്തുമുള്ള കോർഡിനേറ്റുകൾ ഉപയോഗിച്ച് ഒരു ദീർഘചതുരം നിർവചിക്കാൻ `Rect` struct-ഉം നിർവചിക്കുന്നു. തുടർന്ന് മുകളിൽ ഇടത്തും താഴെ വലത്തുമുള്ള കോർഡിനേറ്റുകൾ ഉപയോഗിച്ച് ദീർഘചതുരത്തിന്റെ വിസ്തീർണം കണക്കാക്കുന്ന ഒരു `area` ഫംഗ്ഷൻ നിർവചിക്കുന്നു.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. ഈ `overlappingArea` ഫംഗ്ഷന് താഴെ, ഒരു ബൗണ്ടിംഗ് ബോക്സിനെ `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    ആയി മാറ്റുന്നതിനുള്ള ഫംഗ്ഷൻ പ്രഖ്യാപിക്കുക. ഇത് ഒബ്ജക്റ്റ് ഡിറ്റക്ടറിൽ നിന്നുള്ള ഒരു പ്രവചനം സ്വീകരിച്ച് ബൗണ്ടിംഗ് ബോക്സ് വേർതിരിച്ചെടുക്കുകയും അതിലെ മൂല്യങ്ങൾ ഉപയോഗിച്ച് ഒരു ദീർഘചതുരം നിർവചിക്കുകയും ചെയ്യുന്നു. ഇടത്തേ വശത്തോട് വീതി കൂട്ടിയാണ് വലത്തേ വശം കണക്കാക്കുന്നത്. മുകളിലെ സ്ഥാനത്തോട് ഉയരം കൂട്ടിയാണ് താഴത്തെ സ്ഥാനം കണക്കാക്കുന്നത്.

1. പ്രവചനങ്ങൾ പരസ്പരം താരതമ്യം ചെയ്യണം. രണ്ട് പ്രവചനങ്ങൾക്കിടയിലെ ഓവർലാപ്പ് ത്രെഷോൾഡിനേക്കാൾ കൂടുതലാണെങ്കിൽ, അവയിലൊന്ന് നീക്കം ചെയ്യണം. ഓവർലാപ്പ് ത്രെഷോൾഡ് ഒരു ശതമാനമായതിനാൽ, അത് ഏറ്റവും ചെറിയ ബൗണ്ടിംഗ് ബോക്സിന്റെ വലുപ്പം കൊണ്ട് ഗുണിക്കണം. അങ്ങനെ, ഓവർലാപ്പ് മുഴുവൻ ചിത്രത്തിന്റെ നൽകിയ ശതമാനത്തേക്കാൾ കൂടുതലാണോ എന്നല്ല, ബൗണ്ടിംഗ് ബോക്സിന്റെ നൽകിയ ശതമാനത്തേക്കാൾ കൂടുതലാണോ എന്ന് പരിശോധിക്കാം. ഇതിലെ ഉള്ളടക്കം നീക്കം ചെയ്തുകൊണ്ട് ആരംഭിക്കുക: `processPredictions` ഫംഗ്ഷൻ.

1. ശൂന്യമായ `processPredictions` ഫംഗ്ഷനിൽ താഴെ കൊടുത്തിരിക്കുന്നത് ചേർക്കുക:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    ഓവർലാപ്പില്ലാത്ത പ്രവചനങ്ങൾ സൂക്ഷിക്കാൻ ഈ കോഡ് ഒരു വെക്റ്റർ പ്രഖ്യാപിക്കുന്നു. തുടർന്ന് ഇത് എല്ലാ പ്രവചനങ്ങളിലൂടെയും ലൂപ്പ് ചെയ്ത്, ബൗണ്ടിംഗ് ബോക്സിൽ നിന്ന് `Rect` സൃഷ്ടിക്കുന്നു.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ഇതിനുശേഷം, അംഗീകരിച്ച പ്രവചനങ്ങളുടെ വിവരങ്ങൾ സീരിയൽ മോണിറ്ററിലേക്ക് അയയ്ക്കാൻ താഴെ കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    അംഗീകരിച്ച പ്രവചനങ്ങളിലൂടെ ഈ കോഡ് ലൂപ്പ് ചെയ്ത് അവയുടെ വിവരങ്ങൾ സീരിയൽ മോണിറ്ററിൽ പ്രിന്റ് ചെയ്യുന്നു.

1. ഇതിന് താഴെ, എണ്ണിയ ഇനങ്ങളുടെ എണ്ണം സീരിയൽ മോണിറ്ററിൽ പ്രിന്റ് ചെയ്യാൻ കോഡ് ചേർക്കുക:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    സ്റ്റോക്ക് നില കുറവാണെങ്കിൽ മുന്നറിയിപ്പ് നൽകാൻ ഇത് ഒരു IoT സേവനത്തിലേക്ക് അയയ്ക്കാം.

1. നിങ്ങളുടെ കോഡ് അപ്‌ലോഡ് ചെയ്ത് പ്രവർത്തിപ്പിക്കുക. ഒരു ഷെൽഫിലുള്ള വസ്തുക്കളിലേക്ക് ക്യാമറ ചൂണ്ടി C ബട്ടൺ അമർത്തുക. പ്രവചനങ്ങൾ അവഗണിക്കപ്പെടുന്നത് കാണാൻ `overlap_threshold` മൂല്യം ക്രമീകരിച്ചുനോക്കുക.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകും: [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ സ്റ്റോക്ക് കൗണ്ടർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->