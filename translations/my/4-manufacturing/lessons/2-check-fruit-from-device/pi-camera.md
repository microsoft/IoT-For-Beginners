# ပုံတစ်ပုံ ရိုက်ကူးခြင်း - Raspberry Pi

ဤသင်ခန်းစာ၏ ဤအပိုင်းတွင် သင်သည် Raspberry Pi သို့ ကင်မရာအာရုံခံကိရိယာတစ်ခု ထည့်သွင်းပြီး ၎င်းမှ ပုံများကို ဖတ်ရှုမည်။

## ဟာ့ဒ်ဝဲ

Raspberry Pi အတွက် ကင်မရာတစ်လုံး လိုအပ်သည်။

သင်အသုံးပြုမည့် ကင်မရာမှာ [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)ဖြစ်သည်။ ဤကင်မရာကို Raspberry Pi နှင့် အသုံးပြုရန် ဒီဇိုင်းထုတ်ထားပြီး Pi ပေါ်ရှိ သီးသန့် connector မှတစ်ဆင့် ချိတ်ဆက်သည်။

> 💁 ဤကင်မရာသည် [Mobile Industry Processor Interface Alliance မှ သတ်မှတ်ထားသော protocol တစ်ခုဖြစ်သည့် Camera Serial Interface](https://wikipedia.org/wiki/Camera_Serial_Interface)ကို အသုံးပြုသည်။ ၎င်းသည် ပုံများပို့ရန်အတွက် သီးသန့် protocol တစ်ခုဖြစ်သည်

## ကင်မရာကို ချိတ်ဆက်ခြင်း

Ribbon cable ကို အသုံးပြု၍ ကင်မရာကို Raspberry Pi သို့ ချိတ်ဆက်နိုင်သည်။

### လုပ်ငန်းတာဝန် - ကင်မရာကို ချိတ်ဆက်ခြင်း

![Raspberry Pi ကင်မရာတစ်လုံး](../../../../../translated_images/my/pi-camera-module.4278753c31bd6e75.webp)

1. Pi ကို ပိတ်ပါ။

1. ကင်မရာနှင့်အတူ ပါလာသော ribbon cable ကို ကင်မရာသို့ ချိတ်ဆက်ပါ။ ထိုသို့လုပ်ရန် အောက်ခံရှိ အနက်ရောင်ပလတ်စတစ်ကလစ်ကို ညင်သာစွာ ဆွဲ၍ အနည်းငယ်ဖွင့်ပြီး cable ကို socket အတွင်းသို့ ထည့်ပါ။ အပြာရောင်ဘက်ကို lens နှင့် ဆန့်ကျင်ဘက်သို့ မျက်နှာမူစေပြီး သတ္တုပင်တံများကို lens ဘက်သို့ မျက်နှာမူစေပါ။ အဆုံးအထိ ထည့်ပြီးသွားလျှင် အနက်ရောင်ပလတ်စတစ်ကလစ်ကို နေရာတကျ ပြန်ဖိပါ။

    ကလစ်ကို မည်သို့ဖွင့်ပြီး cable ကို ထည့်ရမည်ကို ပြသထားသော လှုပ်ရှားပုံကို [Raspberry Pi Camera module စတင်အသုံးပြုခြင်းဆိုင်ရာ စာရွက်စာတမ်း](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Camera module ထဲသို့ ထည့်ထားသော ribbon cable](../../../../../translated_images/my/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Pi မှ Grove Base Hat ကို ဖြုတ်ပါ။

1. Ribbon cable ကို Grove Base Hat ရှိ ကင်မရာအပေါက်မှတစ်ဆင့် ဖြတ်သွင်းပါ။ cable ၏ အပြာရောင်ဘက်သည် **A0**, **A1** စသည်ဖြင့် အမည်တပ်ထားသော analog port များဘက်သို့ မျက်နှာမူနေကြောင်း သေချာပါစေ။

    ![Grove Base Hat မှတစ်ဆင့် ဖြတ်သွင်းထားသော ribbon cable](../../../../../translated_images/my/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Ribbon cable ကို Pi ရှိ ကင်မရာ port ထဲသို့ ထည့်ပါ။ တစ်ဖန် အနက်ရောင်ပလတ်စတစ်ကလစ်ကို အပေါ်သို့ ဆွဲဖွင့်ပြီး cable ကို ထည့်ကာ ကလစ်ကို ပြန်ဖိပါ။ Cable ၏ အပြာရောင်ဘက်သည် USB နှင့် ethernet port များဘက်သို့ မျက်နှာမူနေသင့်သည်။

    ![Pi ရှိ ကင်မရာ socket သို့ ချိတ်ဆက်ထားသော ribbon cable](../../../../../translated_images/my/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat ကို ပြန်တပ်ပါ။

## ကင်မရာကို ပရိုဂရမ်ရေးခြင်း

ယခုအခါ Raspberry Pi တွင် ကင်မရာကို အသုံးပြုရန် [PiCamera](https://pypi.org/project/picamera/) Python library ကို အသုံးပြုပြီး ပရိုဂရမ်ရေးနိုင်သည်။

### လုပ်ငန်းတာဝန် - legacy camera mode ကို ဖွင့်ခြင်း

ကံမကောင်းစွာဖြင့် Raspberry Pi OS Bullseye ကို ထုတ်ဝေပြီးနောက် OS နှင့်အတူ ပါလာသော ကင်မရာဆော့ဖ်ဝဲ ပြောင်းလဲသွားသဖြင့် မူလသတ်မှတ်ချက်အရ PiCamera အလုပ်မလုပ်တော့ပါ။ PiCamera2 ဟုခေါ်သော အစားထိုးဗားရှင်းကို ပြုလုပ်နေဆဲဖြစ်သော်လည်း ယခုအချိန်တွင် အသုံးပြုရန် အဆင်သင့်မဖြစ်သေးပါ။

လောလောဆယ် PiCamera အလုပ်လုပ်နိုင်စေရန် Pi ကို legacy camera mode သို့ ပြောင်းနိုင်သည်။ ကင်မရာ socket ကိုလည်း မူလသတ်မှတ်ချက်အရ ပိတ်ထားသော်လည်း legacy camera software ကို ဖွင့်လိုက်သည်နှင့် socket ကို အလိုအလျောက် ဖွင့်ပေးသည်။

1. Pi ကို ဖွင့်ပြီး စတင်တက်လာသည်အထိ စောင့်ပါ။

1. Pi ပေါ်တွင် တိုက်ရိုက်ဖြစ်စေ၊ Remote SSH extension မှတစ်ဆင့် ချိတ်ဆက်၍ဖြစ်စေ VS Code ကို ဖွင့်ပါ။

1. သင်၏ terminal မှ အောက်ပါ command များကို လုပ်ဆောင်ပါ။

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    ဤလုပ်ဆောင်ချက်သည် legacy camera software ကို ဖွင့်ပေးမည့် setting ကို ပြောင်းလဲပြီး၊ ထို setting အကျိုးသက်ရောက်စေရန် Pi ကို ပြန်လည်စတင်မည်။

1. Pi ပြန်လည်စတင်သည်အထိ စောင့်ပြီးနောက် VS Code ကို ပြန်ဖွင့်ပါ။

### လုပ်ငန်းတာဝန် - ကင်မရာကို ပရိုဂရမ်ရေးခြင်း

စက်ပစ္စည်းအတွက် ပရိုဂရမ်ရေးပါ။

1. Terminal မှ `pi` အသုံးပြုသူ၏ home directory တွင် အမည် `fruit-quality-detector`ဟုခေါ်သော folder အသစ်တစ်ခု ဖန်တီးပါ။ ထို folder ထဲတွင် အမည် `app.py`.

1. ဤ folder ကို VS Code တွင် ဖွင့်ပါ။

1. ကင်မရာနှင့် အပြန်အလှန်လုပ်ဆောင်ရန် PiCamera Python library ကို အသုံးပြုနိုင်သည်။ ၎င်းအတွက် Pip package ကို အောက်ပါ command ဖြင့် ထည့်သွင်းပါ။

    ```sh
    pip3 install picamera
    ```

1. အောက်ပါ code ကို သင်၏ `app.py` ဖိုင်ထဲသို့ ထည့်ပါ။

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    ဤ code သည် လိုအပ်သော library အချို့ကို import လုပ်သည်။ ၎င်းတို့ထဲတွင် `PiCamera` library လည်း ပါဝင်သည်။

1. ကင်မရာကို စတင်ပြင်ဆင်ရန် အောက်ပါ code ကို ၎င်းအောက်တွင် ထည့်ပါ။

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    ဤ code သည် PiCamera object တစ်ခုကို ဖန်တီးပြီး resolution ကို 640x480 ဟု သတ်မှတ်သည်။ ပိုမိုမြင့်မားသော resolution များကိုလည်း ပံ့ပိုးထားသော်လည်း (3280x2464 အထိ)image classifier သည် ပိုမိုသေးငယ်သော ပုံများဖြင့် လုပ်ဆောင်သည် (227x227) ဖြစ်သောကြောင့် ပိုကြီးသောပုံများကို ရိုက်ကူးပြီး ပို့ရန် မလိုအပ်ပါ။

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/my/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    ကင်မရာ စတင်ရန် စက္ကန့်အနည်းငယ် ကြာသောကြောင့် `time.sleep(2)`

1. ပုံကို binary data အဖြစ် ရိုက်ကူးရန် အောက်ပါ code ကို ၎င်းအောက်တွင် ထည့်ပါ။

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    ဤ code သည် binary data သိမ်းဆည်းရန် `BytesIO` object တစ်ခုကို ဖန်တီးသည်။ ပုံကို ကင်မရာမှ JPEG ဖိုင်အဖြစ် ဖတ်ယူပြီး ဤ object ထဲတွင် သိမ်းဆည်းသည်။ လိုအပ်ပါက နောက်ထပ် data များကို အဆုံးတွင် ရေးနိုင်ရန်၊ ဤ object တွင် data အတွင်းရှိ လက်ရှိနေရာကို သိရှိစေသည့် position indicator တစ်ခု ပါရှိသည်။ ထို့ကြောင့် `image.seek(0)` စာကြောင်းသည် နောက်ပိုင်းတွင် data အားလုံးကို ဖတ်ရှုနိုင်ရန် position ကို အစသို့ ပြန်ရွှေ့ပေးသည်။

1. ဤအောက်တွင် ပုံကို ဖိုင်တစ်ခုထဲ သိမ်းရန် အောက်ပါ code ကို ထည့်ပါ။

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    ဤ code သည် အမည် `image.jpg` ရှိသော ဖိုင်ကို ရေးသားရန်အတွက် ဖွင့်ပြီးနောက် `BytesIO` object ထဲမှ data အားလုံးကို ဖတ်ယူကာ ဖိုင်ထဲသို့ ရေးသားသည်။

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. ကင်မရာကို အရာဝတ္ထုတစ်ခုဆီ ဦးတည်ပြီး ဤ code ကို လုပ်ဆောင်ပါ။

1. ပုံတစ်ပုံကို ရိုက်ကူးပြီး လက်ရှိ folder ထဲတွင် `image.jpg` အဖြစ် သိမ်းဆည်းမည်။ ဤဖိုင်ကို VS Code explorer တွင် တွေ့ရမည်။ ပုံကို ကြည့်ရန် ဖိုင်ကို ရွေးပါ။ လှည့်ရန်လိုအပ်ပါက `camera.rotation = 0` စာကြောင်းကို လိုအပ်သလို ပြင်ဆင်ပြီး နောက်ထပ်ပုံတစ်ပုံ ရိုက်ပါ။

> 💁 ဤ code ကို [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) folder ထဲတွင် တွေ့နိုင်သည်။

😀 သင့်ကင်မရာပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->