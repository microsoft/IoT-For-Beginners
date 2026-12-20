# IoT Edge အခြေပြု ရုပ်ပုံအမျိုးအစားခွဲခြားစက်ကို အသုံးပြု၍ ရုပ်ပုံတစ်ပုံကို အမျိုးအစားခွဲခြားခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

ဤသင်ခန်းစာအပိုင်းတွင် IoT Edge စက်ပေါ်တွင် လည်ပတ်နေသော Image Classifier ကို အသုံးပြုပါမည်။

## IoT Edge အမျိုးအစားခွဲခြားစက်ကို အသုံးပြုပါ

IoT စက်ကို IoT Edge ရုပ်ပုံအမျိုးအစားခွဲခြားစက်ကို အသုံးပြုရန် ပြန်လည်ညွှန်ပြနိုင်သည်။ Image Classifier ၏ URL သည် `http://<IP address or name>/image`ကို အစားထိုး၍ `<IP address or name>` IoT Edge လည်ပတ်နေသော ကွန်ပျူတာ၏ IP လိပ်စာ သို့မဟုတ် host name ဖြင့်

Custom Vision အတွက် Python library သည် cloud ပေါ်တွင် လက်ခံထားသော မော်ဒယ်များနှင့်သာ အလုပ်လုပ်ပြီး IoT Edge ပေါ်တွင် လက်ခံထားသော မော်ဒယ်များနှင့် အလုပ်မလုပ်ပါ။ ထို့ကြောင့် အမျိုးအစားခွဲခြားစက်ကို ခေါ်ဆိုရန် REST API ကို အသုံးပြုရပါမည်။

### လုပ်ငန်းတာဝန် - IoT Edge အမျိုးအစားခွဲခြားစက်ကို အသုံးပြုပါ

1. ကို ဖွင့်ပါ `fruit-quality-detector` ပရောဂျက်ကို VS Code တွင် မဖွင့်ရသေးပါက ဖွင့်ပါ။ virtual IoT စက်ကို အသုံးပြုနေပါက virtual environment ကို အသက်သွင်းထားကြောင်း သေချာပါစေ။

1. ကို ဖွင့်ပြီး `app.py` ဖိုင်ကိုဖွင့်ပြီး `azure.cognitiveservices.vision.customvision.prediction` နှင့် `msrest.authentication`.

1. ဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါ import ကို ထည့်ပါ-

    ```python
    import requests
    ```

1. ပုံကို ဖိုင်တစ်ခုအဖြစ် သိမ်းပြီးနောက်ရှိ ကုဒ်အားလုံးကို ဖျက်ပါ၊ `image_file.write(image.read())` မှစ၍ ဖိုင်၏အဆုံးအထိ။

1. ဖိုင်၏အဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    ကို အစားထိုးပါ `<URL>` သင့်အမျိုးအစားခွဲခြားစက်အတွက် URL ဖြင့်။

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. ကင်မရာကို သစ်သီးအချို့ သို့မဟုတ် သင့်လျော်သော ရုပ်ပုံအစုံသို့ ချိန်ထားပြီး သင့်ကုဒ်ကို လုပ်ဆောင်ပါ။ virtual IoT hardware ကို အသုံးပြုနေပါက webcam တွင် သစ်သီးမြင်ရအောင် ချိန်ထားပါ။ ကွန်ဆိုးလ်တွင် အောက်ပါရလဒ်ကို မြင်ရပါမည်-

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 ဤကုဒ်ကို [ကုဒ်-အမျိုးအစားခွဲခြားရန်/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) သို့မဟုတ် [ကုဒ်-အမျိုးအစားခွဲခြားရန်/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) ဖိုလ်ဒါတွင် တွေ့နိုင်ပါသည်။

😀 သင့်သစ်သီးအရည်အသွေး အမျိုးအစားခွဲခြားသည့် ပရိုဂရမ် အောင်မြင်စွာ လုပ်ဆောင်နိုင်ခဲ့ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->