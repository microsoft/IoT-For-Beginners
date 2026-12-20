# သင့် IoT စက်မှ ကုန်ပစ္စည်းလက်ကျန်ကို ရေတွက်ပါ - Wio Terminal

ခန့်မှန်းချက်များနှင့် ၎င်းတို့၏ bounding box များကို ပေါင်းစပ်အသုံးပြု၍ ပုံတစ်ပုံထဲရှိ ကုန်ပစ္စည်းလက်ကျန်ကို ရေတွက်နိုင်သည်။

## ကုန်ပစ္စည်းလက်ကျန်ကို ရေတွက်ခြင်း

![ဗူးတစ်ဗူးစီကို ဝန်းရံထားသော bounding box များပါသည့် ခရမ်းချဉ်သီးဆော့စ်ဗူး ၄ ဗူး](../../../../../translated_images/my/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

အထက်တွင်ပြထားသောပုံတွင် bounding box များသည် အနည်းငယ် ထပ်နေသည်။ ဤထပ်နေမှုသည် ပိုမိုများပြားပါက bounding box များသည် တူညီသောအရာဝတ္ထုကို ညွှန်ပြနေနိုင်သည်။ အရာဝတ္ထုများကို မှန်ကန်စွာ ရေတွက်ရန် သိသာထင်ရှားစွာ ထပ်နေသော box များကို လျစ်လျူရှုရန် လိုအပ်သည်။

### လုပ်ဆောင်ရန် - ထပ်နေမှုကို လျစ်လျူရှုပြီး ကုန်ပစ္စည်းလက်ကျန်ကို ရေတွက်ပါ

1. သင့်ရဲ့ `stock-counter` ပရောဂျက်ကို ဖွင့်ထားပြီးသားမဟုတ်ပါက ဖွင့်ပါ။

1. အပေါ်ရှိ `processPredictions` function မတိုင်မီ အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    ဤကုဒ်သည် bounding box များကို တူညီသောအရာဝတ္ထုဟု သတ်မှတ်မည့်အချိန်တွင် ခွင့်ပြုထားသော ထပ်နေမှုရာခိုင်နှုန်းကို သတ်မှတ်သည်။ 0.20 ဆိုသည်မှာ 20% ထပ်နေမှုကို သတ်မှတ်ခြင်းဖြစ်သည်။

1. ဤအောက်တွင်၊ `processPredictions` function မတိုင်မီ စတုဂံနှစ်ခုကြား ထပ်နေမှုကို တွက်ချက်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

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

    ဤကုဒ်တွင် `Point` ပုံပေါ်ရှိ အမှတ်များကို သိမ်းဆည်းရန် struct တစ်ခုနှင့် `Rect` အပေါ်ဘယ်ဘက်နှင့် အောက်ညာဘက် ကိုဩဒိနိတ်များကို အသုံးပြု၍ စတုဂံတစ်ခု သတ်မှတ်ရန် struct တစ်ခုကို သတ်မှတ်ထားသည်။ ထို့နောက် အပေါ်ဘယ်ဘက်နှင့် အောက်ညာဘက် ကိုဩဒိနိတ်များမှ စတုဂံတစ်ခု၏ ဧရိယာကို တွက်ချက်သည့် `area` function ကို သတ်မှတ်ထားသည်။

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. အောက်ရှိ `overlappingArea` function နောက်တွင် bounding box တစ်ခုကို `Rect`:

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

    အဖြစ် ပြောင်းပေးမည့် function တစ်ခုကို ကြေညာပါ။

1. ခန့်မှန်းချက်များကို အချင်းချင်း နှိုင်းယှဉ်ရန် လိုအပ်ပြီး ခန့်မှန်းချက် ၂ ခုတွင် သတ်မှတ်ထားသည့် ပမာဏထက် ပိုမိုထပ်နေပါက ၎င်းတို့ထဲမှ တစ်ခုကို ဖျက်ပစ်ရန် လိုအပ်သည်။ ထပ်နေမှုသတ်မှတ်ချက်သည် ရာခိုင်နှုန်းဖြစ်သောကြောင့် bounding box အသေးဆုံး၏ အရွယ်အစားနှင့် မြှောက်ပြီး၊ ထပ်နေမှုသည် ပုံတစ်ပုံလုံး၏ ပေးထားသော ရာခိုင်နှုန်းမဟုတ်ဘဲ bounding box ၏ ပေးထားသော ရာခိုင်နှုန်းထက် ကျော်လွန်ကြောင်း စစ်ဆေးရန် လိုအပ်သည်။ `processPredictions` function ၏ အတွင်းပိုင်းရှိ အကြောင်းအရာများကို ဖျက်ခြင်းဖြင့် စတင်ပါ။

1. ဗလာဖြစ်နေသော `processPredictions` function ထဲသို့ အောက်ပါအတိုင်း ထည့်ပါ။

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

    ဤကုဒ်သည် ထပ်မနေသော ခန့်မှန်းချက်များကို သိမ်းဆည်းရန် vector တစ်ခုကို ကြေညာထားသည်။ ထို့နောက် ခန့်မှန်းချက်အားလုံးကို လှည့်ပတ်ပြီး bounding box မှ `Rect` တစ်ခုကို ဖန်တီးသည်။

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ထို့နောက် အောင်မြင်သော ခန့်မှန်းချက်များ၏ အသေးစိတ်အချက်အလက်များကို serial monitor သို့ ပို့ရန် အောက်ပါကုဒ်ကို ထည့်ပါ။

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

    ဤကုဒ်သည် အောင်မြင်သော ခန့်မှန်းချက်များကို လှည့်ပတ်ပြီး ၎င်းတို့၏ အသေးစိတ်အချက်အလက်များကို serial monitor တွင် ရိုက်ထုတ်သည်။

1. ဤအောက်တွင် ရေတွက်ထားသော ပစ္စည်းအရေအတွက်ကို serial monitor တွင် ရိုက်ထုတ်ရန် ကုဒ်ထည့်ပါ။

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    ထို့နောက် ကုန်ပစ္စည်းလက်ကျန်နည်းနေပါက သတိပေးရန် ဤအချက်အလက်ကို IoT ဝန်ဆောင်မှုတစ်ခုသို့ ပို့နိုင်သည်။

1. သင့်ကုဒ်ကို အပ်လုဒ်လုပ်ပြီး လုပ်ဆောင်ပါ။ ကင်မရာကို စင်ပေါ်ရှိ အရာဝတ္ထုများဘက်သို့ ချိန်ပြီး C ခလုတ်ကို နှိပ်ပါ။ `overlap_threshold` တန်ဖိုးကို ချိန်ညှိကြည့်ကာ ခန့်မှန်းချက်များကို လျစ်လျူရှုထားသည်ကို ကြည့်ပါ။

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

> 💁 ဤကုဒ်ကို [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ဖိုင်တွဲတွင် တွေ့နိုင်သည်။

😀 သင့်ကုန်ပစ္စည်းလက်ကျန် ရေတွက်ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->