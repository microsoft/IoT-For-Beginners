# ပုံတစ်ပုံကို အမျိုးအစားခွဲခြားခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

ဤသင်ခန်းစာ၏ ဤအပိုင်းတွင် ကင်မရာဖြင့် ရိုက်ကူးထားသောပုံကို အမျိုးအစားခွဲခြားရန် Custom Vision ဝန်ဆောင်မှုသို့ ပေးပို့ပါမည်။

## ပုံများကို Custom Vision သို့ ပေးပို့ခြင်း

ပုံများကို အမျိုးအစားခွဲခြားရန် အသုံးပြုနိုင်သော Python SDK တစ်ခုကို Custom Vision ဝန်ဆောင်မှုက ပံ့ပိုးပေးထားသည်။

### လုပ်ဆောင်ရန် - ပုံများကို Custom Vision သို့ ပေးပို့ခြင်း

1. ဖိုလ်ဒါ `fruit-quality-detector` ကို VS Code တွင် ဖွင့်ပါ။ Virtual IoT စက်ကို အသုံးပြုနေပါက terminal တွင် virtual environment ကို လုပ်ဆောင်နေကြောင်း သေချာပါစေ။

1. ပုံများကို Custom Vision သို့ ပေးပို့ရန် Python SDK ကို Pip package အဖြစ် ရရှိနိုင်သည်။ အောက်ပါ command ဖြင့် ထည့်သွင်းပါ-

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. အောက်ပါ import ကြေညာချက်များကို `app.py` ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ-

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    ဤအရာက Custom Vision libraries မှ module အချို့ကို ယူဆောင်လာသည်။ ၎င်းတို့ထဲမှ တစ်ခုသည် prediction key ဖြင့် အထောက်အထားစစ်ဆေးရန်ဖြစ်ပြီး၊ နောက်တစ်ခုမှာ Custom Vision ကို ခေါ်ဆိုနိုင်သည့် prediction client class ကို ပံ့ပိုးပေးရန်ဖြစ်သည်။

1. ဖိုင်၏ အဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    ကို `<prediction_url>` ဤသင်ခန်းစာအစောပိုင်းရှိ *Prediction URL* ဒိုင်ယာလော့ခ်မှ သင်ကူးယူထားသော URL ဖြင့် အစားထိုးပါ။ `<prediction key>` တူညီသောဒိုင်ယာလော့ခ်မှ သင်ကူးယူထားသော prediction key ဖြင့် အစားထိုးပါ။

1. အစောပိုင်းတွင် ဤသင်ခန်းစာ၌ ပေးထားသော *Prediction URL* ဒိုင်ယာလော့ခ်မှ ရရှိသည့် prediction URL ကို REST endpoint သို့ တိုက်ရိုက်ခေါ်ဆိုရာတွင် အသုံးပြုရန် ရည်ရွယ်ထားသည်။ Python SDK သည် URL ၏ အစိတ်အပိုင်းများကို မတူညီသောနေရာများတွင် အသုံးပြုသည်။ လိုအပ်သော အစိတ်အပိုင်းများအဖြစ် ဤ URL ကို ခွဲထုတ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    ဤကုဒ်သည် URL ကို ခွဲထုတ်ပြီး `https://<location>.api.cognitive.microsoft.com`၏ endpoint၊ project ID နှင့် ထုတ်ဝေထားသော iteration ၏ အမည်ကို ရယူသည်။

1. အောက်ပါကုဒ်ဖြင့် ခန့်မှန်းချက်ပြုလုပ်ရန် predictor object တစ်ခုကို ဖန်တီးပါ-

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    အောက်ပါ `prediction_credentials` သည် prediction key ကို ထုပ်ပိုးပေးသည်။ ထို့နောက် ၎င်းတို့ကို endpoint ကို ညွှန်ပြသော prediction client object တစ်ခု ဖန်တီးရန် အသုံးပြုသည်။

1. အောက်ပါကုဒ်ဖြင့် ပုံကို custom vision သို့ ပေးပို့ပါ-

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    ဤအရာက ပုံကို အစသို့ ပြန်ရစ်ပြီးနောက် prediction client သို့ ပေးပို့သည်။

1. နောက်ဆုံးတွင် အောက်ပါကုဒ်ဖြင့် ရလဒ်များကို ပြသပါ-

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ဤအရာက ပြန်ရရှိလာသော ခန့်မှန်းချက်အားလုံးကို တစ်ခုချင်း လှည့်ပတ်စစ်ဆေးပြီး terminal တွင် ပြသမည်ဖြစ်သည်။ ပြန်ရရှိသော ဖြစ်နိုင်ခြေတန်ဖိုးများသည် 0 မှ 1 အထိရှိသည့် floating point ကိန်းဂဏန်းများဖြစ်သည်။ 0 သည် tag နှင့် ကိုက်ညီနိုင်ခြေ 0% ဖြစ်ပြီး 1 သည် 100% ဖြစ်သည်။

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. ကင်မရာကို သစ်သီးအချို့၊ သင့်လျော်သောပုံအစုတစ်ခု သို့မဟုတ် Virtual IoT hardware ကို အသုံးပြုပါက ဝက်ဘ်ကင်မရာတွင် မြင်ရသောသစ်သီးများဘက်သို့ ဦးတည်ထားပြီး သင့်ကုဒ်ကို လုပ်ဆောင်ပါ။ Console တွင် အောက်ပါရလဒ်ကို မြင်ရပါမည်-

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    ရိုက်ကူးထားသောပုံနှင့် Custom Vision ရှိ **Predictions** တဘ်တွင် ဤတန်ဖိုးများကို မြင်ရပါမည်။

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/my/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> ဤကုဒ်ကို [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) သို့မဟုတ် [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

😀 သင့်သစ်သီးအရည်အသွေး အမျိုးအစားခွဲခြားသည့် ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->