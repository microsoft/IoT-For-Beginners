# သင်၏ IoT စက်မှ object detector ကို ခေါ်သုံးခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

သင်၏ object detector ကို ထုတ်ဝေပြီးနောက်၊ ၎င်းကို သင်၏ IoT စက်မှ အသုံးပြုနိုင်သည်။

## image classifier ပရောဂျက်ကို ကူးယူပါ

သင်၏ stock detector အများစုသည် ယခင်သင်ခန်းစာတွင် သင်ဖန်တီးခဲ့သော image classifier နှင့် တူညီသည်။

### လုပ်ငန်းတာဝန် - image classifier ပရောဂျက်ကို ကူးယူပါ

1. အမည်ပေးထားသော ဖိုလ်ဒါတစ်ခု ဖန်တီးပါ `stock-counter` virtual IoT device ကို အသုံးပြုနေပါက သင့်ကွန်ပျူတာပေါ်တွင်၊ သို့မဟုတ် Raspberry Pi ပေါ်တွင် ဖန်တီးပါ။ virtual IoT device ကို အသုံးပြုနေပါက virtual environment တစ်ခုကို စနစ်တကျ ပြင်ဆင်ထားကြောင်း သေချာပါစေ။

1. ကင်မရာ ဟာ့ဒ်ဝဲကို တပ်ဆင်ပါ။

    * Raspberry Pi ကို အသုံးပြုနေပါက PiCamera ကို တပ်ဆင်ရန် လိုအပ်ပါမည်။ ဥပမာ၊ ကေဘယ်ကြိုးကို သေတ္တာ သို့မဟုတ် သံဘူးတစ်ခုပေါ်မှ တွဲလောင်းချထားခြင်း၊ သို့မဟုတ် နှစ်ဖက်ကပ်တိပ်ဖြင့် ကင်မရာကို သေတ္တာတစ်ခုတွင် ကပ်ထားခြင်းဖြင့် ကင်မရာကို နေရာတစ်ခုတည်းတွင် တပ်ဆင်ထားလိုပေမည်။
    * virtual IoT device ကို အသုံးပြုနေပါက CounterFit နှင့် CounterFit PyCamera shim ကို ထည့်သွင်းရန် လိုအပ်ပါမည်။ ပုံငြိမ်များကို အသုံးပြုမည်ဆိုပါက သင်၏ object detector မမြင်ဖူးသေးသော ပုံအချို့ကို ရိုက်ယူပါ။ ဝက်ဘ်ကင်မရာကို အသုံးပြုမည်ဆိုပါက၊ သင်စစ်ဆေးမည့် ကုန်ပစ္စည်းများကို မြင်နိုင်သည့်ပုံစံဖြင့် နေရာချထားကြောင်း သေချာပါစေ။

1. မှ ထပ်မံလုပ်ဆောင်ပါ [ထုတ်လုပ်မှု ပရောဂျက်၏ သင်ခန်းစာ ၂](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ကင်မရာမှ ပုံများကို ရိုက်ယူရန်။

1. မှ ထပ်မံလုပ်ဆောင်ပါ [ထုတ်လုပ်မှု ပရောဂျက်၏ သင်ခန်းစာ ၂](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) image classifier ကို ခေါ်သုံးရန်။ ဤကုဒ်အများစုကို အရာဝတ္ထုများ ရှာဖွေသတ်မှတ်ရန် ပြန်လည်အသုံးပြုမည်ဖြစ်သည်။

## ကုဒ်ကို classifier မှ image detector သို့ ပြောင်းလဲပါ

ပုံများကို အမျိုးအစားခွဲရန် သင်အသုံးပြုခဲ့သော ကုဒ်သည် အရာဝတ္ထုများကို ရှာဖွေသတ်မှတ်သည့် ကုဒ်နှင့် အလွန်ဆင်တူသည်။ အဓိကကွာခြားချက်မှာ Custom Vision SDK တွင် ခေါ်သုံးသည့် method နှင့် ထိုခေါ်ဆိုမှုမှ ရရှိသော ရလဒ်များဖြစ်သည်။

### လုပ်ငန်းတာဝန် - ကုဒ်ကို classifier မှ image detector သို့ ပြောင်းလဲပါ

1. ပုံကို အမျိုးအစားခွဲပြီး ခန့်မှန်းချက်များကို လုပ်ဆောင်ပေးသည့် ကုဒ်သုံးကြောင်းကို ဖျက်ပါ-

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ဤကုဒ်သုံးကြောင်းကို ဖယ်ရှားပါ။

1. ပုံထဲရှိ အရာဝတ္ထုများကို ရှာဖွေရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ဤကုဒ်သည် `detect_image` method ကို predictor ပေါ်တွင် ခေါ်ပြီး object detector ကို လုပ်ဆောင်စေသည်။ ထို့နောက် သတ်မှတ်ထားသော threshold ထက် မြင့်သော ဖြစ်နိုင်ခြေရှိသည့် ခန့်မှန်းချက်အားလုံးကို စုစည်းကာ console တွင် ပုံနှိပ်ဖော်ပြသည်။

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. ဤကုဒ်ကို လုပ်ဆောင်ပါက ပုံတစ်ပုံကို ရိုက်ယူပြီး object detector သို့ ပို့ကာ ရှာဖွေတွေ့ရှိသော အရာဝတ္ထုများကို ဖော်ပြပါမည်။ virtual IoT device ကို အသုံးပြုနေပါက CounterFit တွင် သင့်လျော်သောပုံတစ်ပုံကို သတ်မှတ်ထားကြောင်း၊ သို့မဟုတ် ဝက်ဘ်ကင်မရာကို ရွေးချယ်ထားကြောင်း သေချာပါစေ။ Raspberry Pi ကို အသုံးပြုနေပါက သင့်ကင်မရာသည် စင်ပေါ်ရှိ အရာဝတ္ထုများဘက်သို့ ဦးတည်နေကြောင်း သေချာပါစေ။

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 သင်သည် `threshold` ကို သင့်ပုံများနှင့် သင့်လျော်သောတန်ဖိုးသို့ ချိန်ညှိရန် လိုအပ်နိုင်သည်။

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/my/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 ဤကုဒ်ကို [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) သို့မဟုတ် [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 သင်၏ ကုန်ပစ္စည်းရေတွက်သည့် ပရိုဂရမ် အောင်မြင်သွားပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->