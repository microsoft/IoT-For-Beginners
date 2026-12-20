# သင်၏ IoT စက်မှ object detector ကို ခေါ်ယူခြင်း - Wio Terminal

သင်၏ object detector ကို ထုတ်ဝေပြီးသည်နှင့် IoT စက်မှ အသုံးပြုနိုင်ပါသည်။

## image classifier ပရောဂျက်ကို ကူးယူပါ

သင်၏ stock detector အများစုသည် ယခင်သင်ခန်းစာတစ်ခုတွင် ဖန်တီးခဲ့သော image classifier နှင့် တူညီပါသည်။

### လုပ်ငန်း - image classifier ပရောဂျက်ကို ကူးယူပါ

1. အောက်ပါအဆင့်များအတိုင်း ArduCam ကို သင်၏ Wio Terminal နှင့် ချိတ်ဆက်ပါ - [manufacturing ပရောဂျက်၏ သင်ခန်းစာ ၂](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    ကင်မရာကို နေရာတစ်ခုတည်းတွင် တပ်ဆင်ထားလိုပါက ကေဘယ်ကို ဘူး သို့မဟုတ် သံဘူးပေါ်မှ ချိတ်ထားခြင်း၊ သို့မဟုတ် ကင်မရာကို နှစ်ဖက်ကပ်တိပ်ဖြင့် ဘူးတစ်ခုတွင် ကပ်ထားခြင်းတို့ ပြုလုပ်နိုင်ပါသည်။

1. PlatformIO ကို အသုံးပြုပြီး Wio Terminal ပရောဂျက်အသစ်တစ်ခု ဖန်တီးပါ။ ဤပရောဂျက်ကို အမည်ပေးပါ `stock-counter`.

1. အောက်ပါအဆင့်များကို ပြန်လည်လုပ်ဆောင်ပါ - [manufacturing ပရောဂျက်၏ သင်ခန်းစာ ၂](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ကင်မရာမှ ပုံများကို ရယူရန်။

1. အောက်ပါအဆင့်များကို ပြန်လည်လုပ်ဆောင်ပါ - [manufacturing ပရောဂျက်၏ သင်ခန်းစာ ၂](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) image classifier ကို ခေါ်ယူရန်။ ဤကုဒ်အများစုကို အရာဝတ္ထုများကို ရှာဖွေသိရှိရန် ပြန်လည်အသုံးပြုပါမည်။

## ကုဒ်ကို classifier မှ image detector သို့ ပြောင်းလဲပါ

ပုံများကို ခွဲခြားသတ်မှတ်ရန် သင်အသုံးပြုခဲ့သော ကုဒ်သည် အရာဝတ္ထုများကို ရှာဖွေသိရှိရန် အသုံးပြုသည့် ကုဒ်နှင့် အလွန်ဆင်တူပါသည်။ အဓိကကွာခြားချက်မှာ Custom Vision မှ ရရှိထားသော ခေါ်ယူသည့် URL နှင့် ခေါ်ယူမှု၏ ရလဒ်များဖြစ်ပါသည်။

### လုပ်ငန်း - ကုဒ်ကို classifier မှ image detector သို့ ပြောင်းလဲပါ

1. အောက်ပါ include ညွှန်ကြားချက်ကို `main.cpp` ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ -

    ```cpp
    #include <vector>
    ```

1. အမည်ပြောင်းပါ `classifyImage` လုပ်ဆောင်ချက်ကို `detectStock`လုပ်ဆောင်ချက်အမည်နှင့် `buttonPressed` လုပ်ဆောင်ချက်အတွင်းရှိ ခေါ်ယူမှု နှစ်ခုစလုံးကို။

1. အပေါ်တွင် `detectStock` လုပ်ဆောင်ချက်တွင်၊ ဖြစ်နိုင်ခြေနည်းသော ရှာဖွေတွေ့ရှိမှုများကို စစ်ထုတ်ရန် threshold တစ်ခုကို ကြေညာပါ -

    ```cpp
    const float threshold = 0.3f;
    ```

    tag တစ်ခုစီအတွက် ရလဒ်တစ်ခုသာ ပြန်ပေးသော image classifier နှင့် မတူဘဲ၊ object detector သည် ရလဒ်များစွာကို ပြန်ပေးပါမည်။ ထို့ကြောင့် ဖြစ်နိုင်ခြေနည်းသော ရလဒ်များကို စစ်ထုတ်ရန် လိုအပ်ပါသည်။

1. အပေါ်တွင် `detectStock` လုပ်ဆောင်ချက်တွင်၊ ခန့်မှန်းရလဒ်များကို စီမံရန် လုပ်ဆောင်ချက်တစ်ခုကို ကြေညာပါ -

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

    ဤလုပ်ဆောင်ချက်သည် ခန့်မှန်းရလဒ်များစာရင်းကို ယူပြီး serial monitor တွင် ပြသပေးပါသည်။

1. ရှိ `detectStock` လုပ်ဆောင်ချက်တွင်၊ `for` ခန့်မှန်းရလဒ်များကို လှည့်ပတ်စစ်ဆေးသည့် loop ၏ အကြောင်းအရာကို အောက်ပါအတိုင်း အစားထိုးပါ -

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

    ဤသည် ခန့်မှန်းရလဒ်များကို လှည့်ပတ်စစ်ဆေးပြီး ဖြစ်နိုင်ခြေကို threshold နှင့် နှိုင်းယှဉ်ပါသည်။ threshold ထက် ဖြစ်နိုင်ခြေပိုများသော ခန့်မှန်းရလဒ်အားလုံးကို `list` ထဲသို့ ထည့်ပြီး `processPredictions` လုပ်ဆောင်ချက်သို့ ပေးပို့ပါသည်။

1. သင်၏ကုဒ်ကို အပ်လုဒ်လုပ်ပြီး လုပ်ဆောင်ပါ။ စင်ပေါ်ရှိ အရာဝတ္ထုများကို ကင်မရာဖြင့် ချိန်ပြီး C ခလုတ်ကို နှိပ်ပါ။ serial monitor တွင် အထွက်ကို တွေ့ရပါမည် -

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

    > 💁 သင့်ပုံများအတွက် သင့်လျော်သောတန်ဖိုးဖြစ်စေရန် `threshold` ကို ချိန်ညှိရန် လိုအပ်နိုင်ပါသည်။

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/my/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ဤကုဒ်ကို [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) ဖိုလ်ဒါတွင် တွေ့နိုင်ပါသည်။

😀 သင်၏ stock counter ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->