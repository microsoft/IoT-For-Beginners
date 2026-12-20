# edge ပေါ်တွင် သင့်အသီးရှာဖွေစနစ်ကို run ပါ

![ဤသင်ခန်းစာ၏ sketchnote အကျဉ်းချုပ်](../../../../../translated_images/my/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote ရေးဆွဲသူ [Nitya Narasimhan](https://github.com/nitya)။ ပိုကြီးသောပုံကိုကြည့်ရန် ပုံကိုနှိပ်ပါ။

ဤဗီဒီယိုတွင် ဤသင်ခန်းစာ၌ လေ့လာမည့် IoT စက်များပေါ်တွင် ရုပ်ပုံအမျိုးအစားခွဲခြားစနစ်များကို မည်သို့အသုံးပြုရကြောင်း အကျဉ်းချုပ်ဖော်ပြထားသည်။

[![Azure IoT Edge ပေါ်ရှိ Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## သင်ခန်းစာမတိုင်မီ ဉာဏ်စမ်းမေးခွန်း

[သင်ခန်းစာမတိုင်မီ ဉာဏ်စမ်းမေးခွန်း](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## နိဒါန်း

ယခင်သင်ခန်းစာတွင် သင့်ရုပ်ပုံအမျိုးအစားခွဲခြားစနစ်ကို အသုံးပြု၍ မှည့်သောအသီးနှင့် မမှည့်သေးသောအသီးတို့ကို ခွဲခြားခဲ့ပြီး၊ IoT စက်ရှိကင်မရာဖြင့် ရိုက်ကူးထားသောပုံကို အင်တာနက်မှတစ်ဆင့် cloud ဝန်ဆောင်မှုသို့ ပေးပို့ခဲ့သည်။ ဤတောင်းဆိုမှုများသည် အချိန်ယူပြီး ငွေကုန်ကျစေသည့်အပြင် သင်အသုံးပြုနေသော ရုပ်ပုံဒေတာအမျိုးအစားပေါ်မူတည်၍ ကိုယ်ရေးလုံခြုံမှုဆိုင်ရာ သက်ရောက်မှုများလည်း ရှိနိုင်သည်။

ဤသင်ခန်းစာတွင် စက်သင်ယူမှု (ML) မော်ဒယ်များကို cloud ထဲတွင်မဟုတ်ဘဲ သင့်ကိုယ်ပိုင်ကွန်ရက်ပေါ်ရှိ IoT စက်များတွင် edge ပေါ်၌ မည်သို့အသုံးပြုရကြောင်း လေ့လာမည်။ edge computing နှင့် cloud computing တို့၏ အကျိုးကျေးဇူးများ၊ အားနည်းချက်များ၊ သင့် AI မော်ဒယ်ကို edge ပေါ်သို့ မည်သို့တင်ပို့ရကြောင်းနှင့် IoT စက်မှ ၎င်းကို မည်သို့အသုံးပြုရကြောင်းကို လေ့လာမည်။

ဤသင်ခန်းစာတွင် အောက်ပါတို့ကို လေ့လာမည်-

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge စက်တစ်ခု မှတ်ပုံတင်ခြင်း](#register-an-iot-edge-device)
* [IoT Edge စက်တစ်ခု တပ်ဆင်ပြင်ဆင်ခြင်း](#set-up-an-iot-edge-device)
* [သင့်မော်ဒယ်ကို ထုတ်ယူခြင်း](#export-your-model)
* [သင့်ကွန်တိန်နာကို တင်ပို့ရန် ပြင်ဆင်ခြင်း](#prepare-your-container-for-deployment)
* [သင့်ကွန်တိန်နာကို တင်ပို့ခြင်း](#deploy-your-container)
* [သင့် IoT Edge စက်ကို အသုံးပြုခြင်း](#use-your-iot-edge-device)

## Edge computing

Edge computing ဆိုသည်မှာ IoT ဒေတာကို ထိုဒေတာထုတ်လုပ်သည့်နေရာနှင့် အနီးဆုံးတွင် ကွန်ပျူတာများဖြင့် လုပ်ဆောင်စေခြင်းဖြစ်သည်။ ဤလုပ်ဆောင်မှုကို cloud ထဲတွင်လုပ်ဆောင်မည့်အစား cloud ၏ edge ဖြစ်သော သင့်အတွင်းပိုင်းကွန်ရက်သို့ ရွှေ့ပြောင်းလုပ်ဆောင်ခြင်းဖြစ်သည်။

![cloud ရှိ အင်တာနက်ဝန်ဆောင်မှုများနှင့် ပြည်တွင်းကွန်ရက်ရှိ IoT စက်များကို ပြထားသော ဗိသုကာပုံ](../../../../../translated_images/my/cloud-without-edge.b4da641f6022c95e.webp)

ယခင်သင်ခန်းစာများတွင် စက်များက ဒေတာများကို စုဆောင်းပြီး ခွဲခြမ်းစိတ်ဖြာရန်၊ cloud ပေါ်ရှိ serverless လုပ်ဆောင်ချက်များ သို့မဟုတ် AI မော်ဒယ်များကို အသုံးပြုရန် cloud သို့ ပေးပို့ခဲ့သည်။

![ပြည်တွင်းကွန်ရက်ရှိ IoT စက်များသည် edge စက်များနှင့် ချိတ်ဆက်ပြီး၊ ထို edge စက်များက cloud နှင့် ချိတ်ဆက်ထားပုံကို ပြသသော ဗိသုကာပုံ](../../../../../translated_images/my/cloud-with-edge.1e26462c62c126fe.webp)

Edge computing ဆိုသည်မှာ cloud ဝန်ဆောင်မှုအချို့ကို cloud ထဲမှ ရွှေ့ကာ IoT စက်များနှင့် ကွန်ရက်တူညီသော ကွန်ပျူတာများပေါ်တွင် လုပ်ဆောင်စေပြီး လိုအပ်သည့်အခါမှသာ cloud နှင့် ဆက်သွယ်ခြင်းဖြစ်သည်။ ဥပမာအားဖြင့် အသီးမှည့်မမှည့်ကို ခွဲခြမ်းစိတ်ဖြာရန် edge စက်များပေါ်တွင် AI မော်ဒယ်များကို အသုံးပြုနိုင်ပြီး၊ မှည့်သောအသီးနှင့် မမှည့်သောအသီး အရေအတွက်ကဲ့သို့သော ခွဲခြမ်းစိတ်ဖြာမှုရလဒ်များကိုသာ cloud သို့ ပေးပို့နိုင်သည်။

✅ ယခုအချိန်အထိ သင်တည်ဆောက်ခဲ့သော IoT အက်ပ်များကို စဉ်းစားကြည့်ပါ။ ၎င်းတို့၏ မည်သည့်အစိတ်အပိုင်းများကို edge သို့ ရွှေ့နိုင်သနည်း။

### အားသာချက်များ

Edge computing ၏ အားသာချက်များမှာ-

1. **မြန်ဆန်မှု** - လုပ်ဆောင်ချက်များကို အင်တာနက်မှတစ်ဆင့် တောင်းဆိုမှုများပြုလုပ်မည့်အစား စက်နှင့်ကွန်ရက်တူညီသောနေရာတွင် လုပ်ဆောင်သောကြောင့် အချိန်အရေးကြီးသည့်ဒေတာများအတွက် edge computing သည် အထူးသင့်လျော်သည်။ အတွင်းပိုင်းကွန်ရက်များသည် အင်တာနက်ချိတ်ဆက်မှုများထက် သိသိသာသာပိုမြန်နိုင်ပြီး ဒေတာသွားလာရသည့်အကွာအဝေးလည်း များစွာတိုတောင်းသောကြောင့် ပိုမိုမြန်ဆန်စေသည်။

    > 💁 အင်တာနက်ချိတ်ဆက်မှုများတွင် အလင်းအမြန်နှုန်းဖြင့် ဒေတာပို့ဆောင်နိုင်သည့် optical cable များကို အသုံးပြုသော်လည်း cloud ဝန်ဆောင်မှုပေးသူများထံ ကမ္ဘာတစ်ဝန်းသို့ ဒေတာရောက်ရှိရန် အချိန်ယူနိုင်သည်။ ဥပမာ၊ ဥရောပမှ အမေရိကန်ရှိ cloud ဝန်ဆောင်မှုများသို့ ဒေတာပေးပို့ပါက အတ္တလန္တိတ်သမုဒ္ဒရာကို ဖြတ်ကျော်ရန် optical cable ထဲတွင် အနည်းဆုံး 28ms ကြာသည်။ ဒေတာကို အတ္တလန္တိတ်ဖြတ်ကျော်ကေဘယ်သို့ ပို့ဆောင်ရန်၊ လျှပ်စစ်အချက်ပြမှုကို အလင်းအချက်ပြမှုအဖြစ် ပြောင်းလဲပြီး တစ်ဖက်တွင် ပြန်လည်ပြောင်းလဲရန်၊ ထို့နောက် optical cable မှ cloud ဝန်ဆောင်မှုပေးသူထံ ပို့ရန် ကြာချိန်များကို ထည့်မတွက်ထားသေးပါ။

    Edge computing သည် ကွန်ရက်အသွားအလာကိုလည်း လျှော့ချပေးသောကြောင့် အင်တာနက်ချိတ်ဆက်မှုအတွက် ရရှိနိုင်သော ကန့်သတ်ထားသည့် bandwidth ပေါ်တွင် ကွန်ရက်ပိတ်ဆို့မှုကြောင့် သင့်ဒေတာနှေးကွေးသွားနိုင်သည့် အန္တရာယ်ကို လျှော့ချပေးသည်။

1. **အဝေးမှအသုံးပြုနိုင်မှု** - ချိတ်ဆက်မှုအကန့်အသတ်ရှိသည့်အခါ၊ လုံးဝမရှိသည့်အခါ သို့မဟုတ် ချိတ်ဆက်မှုကို အမြဲအသုံးပြုရန် ကုန်ကျစရိတ်များလွန်းသည့်အခါ edge computing ကို အသုံးပြုနိုင်သည်။ ဥပမာအားဖြင့် အခြေခံအဆောက်အအုံ အကန့်အသတ်ရှိသော လူသားချင်းစာနာထောက်ထားမှုဆိုင်ရာ ဘေးအန္တရာယ်ဒေသများတွင် အလုပ်လုပ်သည့်အခါ သို့မဟုတ် ဖွံ့ဖြိုးဆဲနိုင်ငံများတွင် ဖြစ်သည်။

1. **ကုန်ကျစရိတ်သက်သာခြင်း** - edge စက်ပေါ်တွင် ဒေတာစုဆောင်းခြင်း၊ သိမ်းဆည်းခြင်း၊ ခွဲခြမ်းစိတ်ဖြာခြင်းနှင့် လုပ်ဆောင်ချက်များကို စတင်စေခြင်းတို့ကို ပြုလုပ်ခြင်းဖြင့် cloud ဝန်ဆောင်မှုအသုံးပြုမှုကို လျှော့ချကာ IoT အက်ပ်၏ စုစုပေါင်းကုန်ကျစရိတ်ကို လျှော့ချနိုင်သည်။ မကြာသေးမီက NVIDIA ၏ [Jetson Nano ကဲ့သို့သော GPU အခြေပြု hardware ကို အသုံးပြု၍ AI လုပ်ငန်းတာဝန်များကို လုပ်ဆောင်နိုင်သည့် AI accelerator board များအပါအဝင် edge computing အတွက် ရည်ရွယ်ထုတ်လုပ်ထားသော စက်များ ပိုမိုများပြားလာသည်](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)ကဲ့သို့သော စက်များသည် အမေရိကန်ဒေါ်လာ$100.

1. **ကိုယ်ရေးလုံခြုံမှုနှင့် လုံခြုံရေး** - edge computing ဖြင့် ဒေတာသည် သင့်ကွန်ရက်အတွင်းတွင်သာရှိပြီး cloud သို့ တင်ပို့မည်မဟုတ်ပါ။ အထူးသဖြင့် အရေးကြီးပြီး ပုဂ္ဂိုလ်တစ်ဦးကို ခွဲခြားသတ်မှတ်နိုင်သော အချက်အလက်များအတွက် ဤနည်းလမ်းကို ပိုမိုနှစ်သက်လေ့ရှိသည်။ အကြောင်းမှာ ဒေတာကို ခွဲခြမ်းစိတ်ဖြာပြီးနောက် သိမ်းဆည်းထားရန်မလိုသောကြောင့် ဒေတာပေါက်ကြားမှုအန္တရာယ်ကို သိသိသာသာ လျှော့ချပေးနိုင်သည်။ ဥပမာများမှာ ဆေးဘက်ဆိုင်ရာဒေတာနှင့် လုံခြုံရေးကင်မရာမှတ်တမ်းများဖြစ်သည်။

1. **လုံခြုံမှုအားနည်းသော စက်များကို ကိုင်တွယ်ခြင်း** - သိရှိထားသော လုံခြုံရေးအားနည်းချက်များရှိပြီး သင့်ကွန်ရက် သို့မဟုတ် အင်တာနက်သို့ တိုက်ရိုက်ချိတ်ဆက်လိုခြင်းမရှိသော စက်များရှိပါက ၎င်းတို့ကို gateway IoT Edge စက်နှင့် သီးခြားကွန်ရက်တစ်ခုတွင် ချိတ်ဆက်နိုင်သည်။ ထို့နောက် ဤ edge စက်ကို ပိုမိုကျယ်ပြန့်သော သင့်ကွန်ရက် သို့မဟုတ် အင်တာနက်နှင့်လည်း ချိတ်ဆက်နိုင်ပြီး ဒေတာအသွားအလာကို အပြန်အလှန် စီမံခန့်ခွဲနိုင်သည်။

1. **အချင်းချင်း မကိုက်ညီသော စက်များကို ပံ့ပိုးနိုင်ခြင်း** - HTTP ချိတ်ဆက်မှုများဖြင့်သာ ချိတ်ဆက်နိုင်သော စက်များ သို့မဟုတ် Bluetooth ဖြင့်သာ ချိတ်ဆက်နိုင်သော စက်များကဲ့သို့ IoT Hub သို့ မချိတ်ဆက်နိုင်သော စက်များရှိပါက IoT edge စက်ကို gateway စက်အဖြစ် အသုံးပြု၍ မက်ဆေ့ချ်များကို IoT Hub သို့ ဆက်လက်ပို့ပေးနိုင်သည်။

✅ ထပ်မံလေ့လာပါ- Edge computing ၏ အခြားမည်သည့်အားသာချက်များ ရှိနိုင်သနည်း။

### အားနည်းချက်များ

Edge computing တွင် cloud ကို ပိုမိုနှစ်သက်ဖွယ်ရွေးချယ်မှုဖြစ်စေနိုင်သော အားနည်းချက်များလည်း ရှိသည်-

1. **ချဲ့ထွင်နိုင်မှုနှင့် လိုက်လျောညီထွေရှိမှု** - cloud computing သည် ဆာဗာများနှင့် အခြားအရင်းအမြစ်များကို ထပ်တိုးခြင်း သို့မဟုတ် လျှော့ချခြင်းဖြင့် ကွန်ရက်နှင့် ဒေတာလိုအပ်ချက်များကို အချိန်နှင့်တစ်ပြေးညီ လိုက်လျောညီထွေပြောင်းလဲနိုင်သည်။ edge ကွန်ပျူတာများ ပိုမိုထည့်သွင်းရန် စက်များကို ကိုယ်တိုင်ထပ်တိုးရမည်။

1. **ယုံကြည်စိတ်ချရမှုနှင့် ခံနိုင်ရည်ရှိမှု** - cloud computing သည် ထပ်မံအရန်ထားရှိခြင်းနှင့် ဘေးအန္တရာယ်မှ ပြန်လည်ထူထောင်ခြင်းအတွက် များသောအားဖြင့် နေရာအများအပြားတွင် ဆာဗာများစွာ ပံ့ပိုးပေးသည်။ edge ပေါ်တွင် ထိုအဆင့်တူ အရန်စနစ်ထားရှိရန် ရင်းနှီးမြှုပ်နှံမှုများစွာနှင့် ပြင်ဆင်သတ်မှတ်မှုအလုပ်များစွာ လိုအပ်သည်။

1. **ထိန်းသိမ်းပြုပြင်ခြင်း** - cloud ဝန်ဆောင်မှုပေးသူများသည် စနစ်ထိန်းသိမ်းမှုနှင့် အပ်ဒိတ်များကို ဆောင်ရွက်ပေးသည်။

✅ ထပ်မံလေ့လာပါ- Edge computing ၏ အခြားမည်သည့်အားနည်းချက်များ ရှိနိုင်သနည်း။

အားနည်းချက်များသည် cloud အသုံးပြုခြင်း၏ အားသာချက်များနှင့် ဆန့်ကျင်ဘက်သဘောမျိုးဖြစ်သည်။ cloud ဝန်ဆောင်မှုပေးသူများ၏ ကျွမ်းကျင်မှုနှင့် အရင်းအမြစ်အတိုင်းအတာကို အားကိုးမည့်အစား ဤစက်များကို ကိုယ်တိုင်တည်ဆောက်ပြီး စီမံခန့်ခွဲရမည်။

Edge computing ၏ သဘောသဘာဝကြောင့် အန္တရာယ်အချို့ကို လျှော့ချနိုင်သည်။ ဥပမာ၊ စက်ရုံတစ်ရုံတွင် စက်ယန္တရားများထံမှ ဒေတာစုဆောင်းသည့် edge စက်တစ်လုံးရှိပါက ဘေးအန္တရာယ်မှ ပြန်လည်ထူထောင်ရေးအခြေအနေအချို့အတွက် စဉ်းစားရန်မလိုပါ။ စက်ရုံ၏ လျှပ်စစ်ဓာတ်အား ပြတ်တောက်သွားပါက edge စက်အတွက် အရန်စက်တစ်လုံး မလိုအပ်ပါ၊ အကြောင်းမှာ edge စက်က လုပ်ဆောင်ပေးနေသော ဒေတာကို ထုတ်ပေးသည့် စက်ယန္တရားများလည်း လျှပ်စစ်မရတော့မည်ဖြစ်သောကြောင့် ဖြစ်သည်။

IoT စနစ်များအတွက် စနစ်၏လိုအပ်ချက်များ၊ ဖောက်သည်များနှင့် ထိန်းသိမ်းသူများအပေါ် မူတည်၍ ဝန်ဆောင်မှုတစ်ခုစီ၏ အားသာချက်ကို အသုံးချကာ cloud နှင့် edge computing ကို ရောနှောအသုံးပြုလေ့ရှိသည်။

## Azure IoT Edge

![Azure IoT Edge လိုဂို](../../../../../translated_images/my/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge သည် cloud မှ လုပ်ငန်းတာဝန်များကို edge သို့ ရွှေ့ပြောင်းနိုင်ရန် ကူညီပေးသည့် ဝန်ဆောင်မှုတစ်ခုဖြစ်သည်။ စက်တစ်လုံးကို edge စက်အဖြစ် တပ်ဆင်ပြင်ဆင်ပြီး cloud မှတစ်ဆင့် ထို edge စက်သို့ ကုဒ်များ တင်ပို့နိုင်သည်။ ဤနည်းဖြင့် cloud နှင့် edge တို့၏ စွမ်းဆောင်ရည်များကို ပေါင်းစပ်အသုံးပြုနိုင်သည်။

> 🎓 *လုပ်ငန်းတာဝန်များ* ဆိုသည်မှာ AI မော်ဒယ်များ၊ အက်ပ်များ သို့မဟုတ် serverless လုပ်ဆောင်ချက်များကဲ့သို့ အလုပ်တစ်ခုခုလုပ်ဆောင်သော ဝန်ဆောင်မှုမှန်သမျှကို ခေါ်ဆိုသည့် အသုံးအနှုန်းဖြစ်သည်။

ဥပမာအားဖြင့် cloud ပေါ်တွင် ရုပ်ပုံအမျိုးအစားခွဲခြားစနစ်တစ်ခုကို လေ့ကျင့်ပြီးနောက် cloud မှတစ်ဆင့် edge စက်တစ်ခုသို့ တင်ပို့နိုင်သည်။ ထို့နောက် သင့် IoT စက်က ရုပ်ပုံများကို အင်တာနက်မှတစ်ဆင့် ပေးပို့မည့်အစား ခွဲခြားစိတ်ဖြာရန် edge စက်သို့ ပေးပို့မည်ဖြစ်သည်။ မော်ဒယ်၏ ဗားရှင်းအသစ်ကို တင်ပို့ရန်လိုအပ်ပါက cloud ပေါ်တွင် လေ့ကျင့်ပြီး IoT Edge ကို အသုံးပြုကာ edge စက်ရှိ မော်ဒယ်ကို ဗားရှင်းအသစ်သို့ အပ်ဒိတ်လုပ်နိုင်သည်။

> 🎓 IoT Edge သို့ တင်ပို့ထားသော ဆော့ဖ်ဝဲကို *မော်ဂျူးများ*. ဟု ခေါ်သည်။ မူလသတ်မှတ်ချက်အရ IoT Edge သည် `edgeAgent` ကဲ့သို့သော IoT Hub နှင့် ဆက်သွယ်သည့် မော်ဂျူးများကို လုပ်ဆောင်သည် `edgeHub` မော်ဂျူးများ။ ရုပ်ပုံအမျိုးအစားခွဲခြားစနစ်တစ်ခုကို တင်ပို့သောအခါ ၎င်းကို ထပ်ဆောင်းမော်ဂျူးတစ်ခုအဖြစ် တင်ပို့သည်။

IoT Edge ကို IoT Hub တွင် ထည့်သွင်းတည်ဆောက်ထားသောကြောင့် IoT စက်များကို စီမံခန့်ခွဲရာတွင် အသုံးပြုသည့် ဝန်ဆောင်မှုတစ်ခုတည်းနှင့် တူညီသော လုံခြုံရေးအဆင့်ကို အသုံးပြုပြီး edge စက်များကို စီမံခန့်ခွဲနိုင်သည်။

IoT Edge သည် *ကွန်တိန်နာများ* မှ ကုဒ်များကို လုပ်ဆောင်သည်။ ၎င်းတို့သည် သင့်ကွန်ပျူတာရှိ အခြားအက်ပ်များနှင့် သီးခြားခွဲထားကာ လုပ်ဆောင်သည့် ကိုယ်ပိုင်အက်ပ်များဖြစ်သည်။ ကွန်တိန်နာတစ်ခုကို လုပ်ဆောင်သောအခါ ၎င်းသည် သင့်ကွန်ပျူတာအတွင်းတွင် လုပ်ဆောင်နေသော သီးခြားကွန်ပျူတာတစ်လုံးကဲ့သို့ ဖြစ်ပြီး ကိုယ်ပိုင်ဆော့ဖ်ဝဲ၊ ဝန်ဆောင်မှုများနှင့် အက်ပ်များကို လုပ်ဆောင်သည်။ ဖိုင်တွဲတစ်ခုကဲ့သို့ အရာများကို ကွန်တိန်နာနှင့် မျှဝေရန် သင်ရွေးချယ်မထားပါက ကွန်တိန်နာများသည် သင့်ကွန်ပျူတာရှိ အရာများကို အများအားဖြင့် ဝင်ရောက်အသုံးပြု၍မရပါ။ ထို့နောက် ကွန်တိန်နာသည် ချိတ်ဆက်နိုင်သည့် သို့မဟုတ် သင့်ကွန်ရက်သို့ ဖွင့်ပေးနိုင်သည့် အပေါက်မှတစ်ဆင့် ဝန်ဆောင်မှုများကို ပေးဆောင်သည်။

![ဝဘ်တောင်းဆိုမှုတစ်ခုကို ကွန်တိန်နာသို့ ပြန်ညွှန်းထားပုံ](../../../../../translated_images/my/container-web-browser.4ee81dd4f0d8838c.webp)

ဥပမာအားဖြင့် မူလ HTTP အပေါက်ဖြစ်သည့် အပေါက် 80 တွင် လုပ်ဆောင်နေသော ဝဘ်ဆိုက်တစ်ခုပါဝင်သည့် ကွန်တိန်နာတစ်ခုကို အသုံးပြုနိုင်ပြီး၊ ထို့နောက် ၎င်းကို သင့်ကွန်ပျူတာ၏ အပေါက် 80 မှလည်း ဖွင့်ပေးနိုင်သည်။

✅ ထပ်မံလေ့လာပါ- ကွန်တိန်နာများနှင့် Docker သို့မဟုတ် Moby ကဲ့သို့သော ဝန်ဆောင်မှုများအကြောင်း ဖတ်ရှုလေ့လာပါ။

Custom Vision ကို အသုံးပြု၍ ရုပ်ပုံအမျိုးအစားခွဲခြားစနစ်များကို ဒေါင်းလုဒ်လုပ်ကာ ကွန်တိန်နာများအဖြစ် တင်ပို့နိုင်သည်။ ၎င်းတို့ကို စက်တစ်လုံးပေါ်တွင် တိုက်ရိုက်လုပ်ဆောင်စေနိုင်သလို IoT Edge မှတစ်ဆင့်လည်း တင်ပို့နိုင်သည်။ ကွန်တိန်နာတစ်ခုတွင် လုပ်ဆောင်ပြီးသောအခါ cloud ဗားရှင်းကဲ့သို့ REST API ကို အသုံးပြု၍ ဝင်ရောက်နိုင်သော်လည်း endpoint သည် ကွန်တိန်နာလုပ်ဆောင်နေသော Edge စက်ကို ညွှန်ပြမည်ဖြစ်သည်။

## IoT Edge စက်တစ်ခု မှတ်ပုံတင်ခြင်း

IoT Edge စက်ကို အသုံးပြုရန် ၎င်းကို IoT Hub တွင် မှတ်ပုံတင်ထားရမည်။

### လုပ်ငန်းတာဝန် - IoT Edge စက်တစ်ခု မှတ်ပုံတင်ခြင်း

1. အောက်ပါတို့တွင် IoT Hub တစ်ခု ဖန်တီးပါ- `fruit-quality-detector` အရင်းအမြစ်အုပ်စု။ ၎င်းကို `fruit-quality-detector`.

1. ကို အခြေခံ၍ ထူးခြားသောအမည်တစ်ခုပေးပါ `fruit-quality-detector-edge` အမည်ရှိသော IoT Edge စက်တစ်ခုကို သင့် IoT Hub တွင် မှတ်ပုံတင်ပါ။ ၎င်းကိုလုပ်ဆောင်ရန် အမိန့်သည် edge မဟုတ်သော စက်တစ်ခုကို မှတ်ပုံတင်ရာတွင် အသုံးပြုသည့်အမိန့်နှင့် ဆင်တူသော်လည်း `--edge-enabled` အလံကို ထည့်သွင်းပေးရမည်။

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    အောက်ပါတို့ကို `<hub_name>` သင့် IoT Hub ၏အမည်ဖြင့် အစားထိုးပါ။

1. အောက်ပါအမိန့်ကို အသုံးပြု၍ သင့်စက်အတွက် ချိတ်ဆက်မှုစာကြောင်းကို ရယူပါ-

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    အောက်ပါတို့ကို `<hub_name>` သင့် IoT Hub ၏အမည်ဖြင့် အစားထိုးပါ။

    Take a copy of the connection string that is shown in the output.

## IoT Edge စက်တစ်ခု တပ်ဆင်ပြင်ဆင်ခြင်း

သင့် IoT Hub တွင် edge စက်မှတ်ပုံတင်ခြင်းကို ဖန်တီးပြီးသည်နှင့် edge စက်ကို တပ်ဆင်ပြင်ဆင်နိုင်သည်။

### လုပ်ငန်းတာဝန် - IoT Edge Runtime ကို တပ်ဆင်ပြီး စတင်ပါ

**IoT Edge runtime သည် Linux ကွန်တိန်နာများကိုသာ လုပ်ဆောင်နိုင်သည်.** ၎င်းကို Linux ပေါ်တွင် သို့မဟုတ် Linux Virtual Machine များအသုံးပြု၍ Windows ပေါ်တွင် လုပ်ဆောင်နိုင်သည်။

* သင့် IoT စက်အဖြစ် Raspberry Pi ကို အသုံးပြုနေပါက ၎င်းသည် ပံ့ပိုးပေးထားသော Linux ဗားရှင်းကို လုပ်ဆောင်နိုင်ပြီး IoT Edge runtime ကို လက်ခံလုပ်ဆောင်နိုင်သည်။ အောက်ပါလမ်းညွှန်ကို လိုက်နာပါ- [Microsoft docs ရှိ Linux အတွက် Azure IoT Edge ကို တပ်ဆင်ရန် လမ်းညွှန်](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge ကို တပ်ဆင်ပြီး ချိတ်ဆက်မှုစာကြောင်းကို သတ်မှတ်ရန်။

    > 💁 Raspberry Pi OS သည် Debian Linux ၏ မူကွဲတစ်ခုဖြစ်ကြောင်း သတိရပါ။

* Raspberry Pi ကို အသုံးမပြုသော်လည်း Linux ကွန်ပျူတာတစ်လုံးရှိပါက IoT Edge runtime ကို လုပ်ဆောင်နိုင်သည်။ အောက်ပါလမ်းညွှန်ကို လိုက်နာပါ- [Microsoft docs ရှိ Linux အတွက် Azure IoT Edge ကို တပ်ဆင်ရန် လမ်းညွှန်](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge ကို တပ်ဆင်ပြီး ချိတ်ဆက်မှုစာကြောင်းကို သတ်မှတ်ရန်။

* Windows ကို အသုံးပြုနေပါက အောက်ပါလမ်းညွှန်အတိုင်း လုပ်ဆောင်ပြီး Linux Virtual Machine တွင် IoT Edge runtime ကို တပ်ဆင်နိုင်သည်- [Microsoft docs ရှိ Windows စက်တစ်ခုသို့ သင်၏ပထမဆုံး IoT Edge မော်ဂျူးကို တင်ပို့ရန် အမြန်စတင်လမ်းညွှန်၏ IoT Edge runtime ကို တပ်ဆင်ပြီး စတင်ရန် အပိုင်း](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)။ *မော်ဂျူးတစ်ခုကို တင်ပို့ပါ* အပိုင်းသို့ ရောက်သည့်အခါ ရပ်နိုင်သည်။

* macOS ကို အသုံးပြုနေပါက cloud ပေါ်တွင် virtual machine တစ်ခု (VM) ကို ဖန်တီးပြီး သင့် IoT Edge စက်အဖြစ် အသုံးပြုနိုင်သည်။ ၎င်းတို့သည် cloud ပေါ်တွင် ဖန်တီးနိုင်ပြီး အင်တာနက်မှတစ်ဆင့် ဝင်ရောက်အသုံးပြုနိုင်သော ကွန်ပျူတာများဖြစ်သည်။ IoT Edge တပ်ဆင်ထားသော Linux VM တစ်ခုကို ဖန်တီးနိုင်သည်။ အောက်ပါလမ်းညွှန်ကို လိုက်နာပါ- [IoT Edge လုပ်ဆောင်နေသော virtual machine တစ်ခု ဖန်တီးရန် လမ်းညွှန်](vm-iotedge.md) ဤသို့လုပ်ဆောင်ရန် ညွှန်ကြားချက်များကို ကြည့်ပါ။

## သင့်မော်ဒယ်ကို ထုတ်ယူခြင်း

အမျိုးအစားခွဲခြားစနစ်ကို edge ပေါ်တွင် လုပ်ဆောင်ရန် Custom Vision မှ ထုတ်ယူရမည်။ Custom Vision သည် မော်ဒယ်အမျိုးအစားနှစ်မျိုးဖြစ်သည့် စံမော်ဒယ်များနှင့် compact မော်ဒယ်များကို ဖန်တီးပေးနိုင်သည်။ compact မော်ဒယ်များသည် မော်ဒယ်အရွယ်အစားကို လျှော့ချရန် နည်းလမ်းအမျိုးမျိုးကို အသုံးပြုသောကြောင့် IoT စက်များတွင် ဒေါင်းလုဒ်လုပ်ပြီး တင်ပို့နိုင်လောက်အောင် သေးငယ်သည်။

ရုပ်ပုံအမျိုးအစားခွဲခြားစနစ်ကို ဖန်တီးစဉ်တွင် *Food* ဒိုမိန်းကို အသုံးပြုခဲ့သည်။ ၎င်းသည် အစားအစာပုံများပေါ်တွင် လေ့ကျင့်ရန် အကောင်းဆုံးပြုလုပ်ထားသော မော်ဒယ်ဗားရှင်းဖြစ်သည်။ Custom Vision တွင် သင့်ပရောဂျက်၏ ဒိုမိန်းကို ပြောင်းလဲပြီး လေ့ကျင့်ရေးဒေတာကို အသုံးပြုကာ ဒိုမိန်းအသစ်ဖြင့် မော်ဒယ်အသစ်တစ်ခုကို လေ့ကျင့်နိုင်သည်။ Custom Vision က ပံ့ပိုးပေးသော ဒိုမိန်းအားလုံးကို စံမော်ဒယ်များနှင့် compact မော်ဒယ်များအဖြစ် ရရှိနိုင်သည်။

### လုပ်ငန်းတာဝန် - Food (compact) ဒိုမိန်းကို အသုံးပြု၍ သင့်မော်ဒယ်ကို လေ့ကျင့်ပါ

1. အောက်ပါနေရာတွင် Custom Vision ပေါ်တယ်ကို ဖွင့်ပါ- [CustomVision.ai](https://customvision.ai) ထိုနေရာတွင် ဖွင့်မထားသေးပါက ဝင်ရောက်ပါ။ ထို့နောက် သင့် `fruit-quality-detector` ပရောဂျက်ကို ဖွင့်ပါ။

1. ကို ရွေးပါ **Settings** ခလုတ်ကို (⚙ အိုင်ကွန်ဖြစ်သည်)

1. အောက်ပါ *Domains* စာရင်းတွင် *Food (compact ကို ရွေးပါ)*

1. အောက်တွင် *Export Capabilities*, သေချာစစ်ဆေးပါ *Basic platforms (Tensorflow, CoreML, ONNX, ...)* ကို ရွေးချယ်ထားကြောင်း။

1. Settings စာမျက်နှာ၏အောက်ခြေတွင် **Save Changes**.

1. ခလုတ်ကိုရွေးပြီး **Train** ခလုတ်ကိုနှိပ်ကာ *Quick training*.

### လုပ်ဆောင်စရာ - သင့်မော်ဒယ်ကို ထုတ်ယူပါ

မော်ဒယ်ကို လေ့ကျင့်ပြီးသည့်အခါ ၎င်းကို container အဖြစ် ထုတ်ယူရန် လိုအပ်သည်။

1. ကို ရွေးချယ်ပါ **Performance** တက်ဘ်ကို ရွေးပြီး compact domain ကို အသုံးပြု၍ လေ့ကျင့်ထားသော နောက်ဆုံး iteration ကို ရှာပါ။

1. ကို ရွေးချယ်ပါ **Export** ခလုတ်ကို အပေါ်ဘက်တွင် နှိပ်ပါ။

1. ကို ရွေးချယ်ပါ **DockerFile**, ထို့နောက် သင့် edge device နှင့် ကိုက်ညီသော ဗားရှင်းကို ရွေးပါ-

    * Linux ကွန်ပျူတာ၊ Windows ကွန်ပျူတာ သို့မဟုတ် Virtual Machine တွင် IoT Edge ကို အသုံးပြုနေပါက *Linux* ဗားရှင်းကို ရွေးပါ။
    * Raspberry Pi တွင် IoT Edge ကို အသုံးပြုနေပါက *ARM (Raspberry Pi 3)* ဗားရှင်းကို ရွေးပါ။

    > 🎓 Container များကို စီမံခန့်ခွဲရန် Docker သည် လူသုံးအများဆုံး ကိရိယာများထဲမှ တစ်ခုဖြစ်ပြီး DockerFile ဆိုသည်မှာ container ကို စနစ်ထည့်သွင်းနည်းဆိုင်ရာ ညွှန်ကြားချက်များ စုစည်းထားခြင်းဖြစ်သည်။

1. ကို ရွေးချယ်ပါ **Export** Custom Vision က သက်ဆိုင်ရာဖိုင်များကို ဖန်တီးစေရန်၊ ထို့နောက် **Download** ကို ရွေးချယ်ပြီး ၎င်းတို့ကို zip ဖိုင်အဖြစ် ဒေါင်းလုဒ်လုပ်ပါ။

1. ဖိုင်များကို သင့်ကွန်ပျူတာတွင် သိမ်းဆည်းပြီး ဖိုလ်ဒါကို unzip လုပ်ပါ။

## သင့် container ကို deployment အတွက် ပြင်ဆင်ပါ

![Container များကို တည်ဆောက်ပြီး container registry သို့ ပို့ကာ IoT Edge ကို အသုံးပြု၍ ထို registry မှ edge device သို့ ဖြန့်ချိသည်](../../../../../translated_images/my/container-edge-flow.c246050dd60ceefd.webp)

မော်ဒယ်ကို ဒေါင်းလုဒ်လုပ်ပြီးသည်နှင့် ၎င်းကို container အဖြစ် တည်ဆောက်ပြီး container registry သို့ ပို့ရန် လိုအပ်သည်။ Container registry ဆိုသည်မှာ container များကို သိမ်းဆည်းနိုင်သည့် အွန်လိုင်းတည်နေရာဖြစ်သည်။ ထို့နောက် IoT Edge သည် registry မှ container ကို ဒေါင်းလုဒ်လုပ်ကာ သင့်စက်သို့ ပို့ပေးနိုင်သည်။

![Azure Container Registry လိုဂို](../../../../../translated_images/my/azure-container-registry-logo.09494206991d4b29.webp)

ဤသင်ခန်းစာတွင် အသုံးပြုမည့် container registry သည် Azure Container Registry ဖြစ်သည်။ ၎င်းသည် အခမဲ့ဝန်ဆောင်မှု မဟုတ်သောကြောင့် ကုန်ကျစရိတ်သက်သာစေရန် [သင့်ပရောဂျက်ကို ရှင်းလင်းဖျက်သိမ်းပါ](../../../clean-up.md) ပြီးဆုံးသည့်အခါ။

> 💁 Azure Container Registry အသုံးပြုမှု ကုန်ကျစရိတ်ကို [Azure Container Registry ဈေးနှုန်းစာမျက်နှာ](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### လုပ်ဆောင်စရာ - Docker ကို ထည့်သွင်းပါ

classifier ကို တည်ဆောက်ဖြန့်ချိရန် [Docker](https://www.docker.com/).

IoT Edge ကို ထည့်သွင်းထားသည့် စက်မဟုတ်သော အခြားစက်တစ်လုံးမှ သင့် container ကို တည်ဆောက်ရန် စီစဉ်ထားပါကသာ ဤအဆင့်ကို လုပ်ဆောင်ရန် လိုပါမည်။ IoT Edge ကို ထည့်သွင်းစဉ် Docker ကိုလည်း ထည့်သွင်းပေးထားသည်။

1. သင့် IoT Edge စက်နှင့် မတူသော စက်တစ်လုံးတွင် Docker container ကို တည်ဆောက်ပါက [Docker ထည့်သွင်းခြင်း စာမျက်နှာ](https://www.docker.com/products/docker-desktop) ရှိ Docker ထည့်သွင်းနည်း ညွှန်ကြားချက်များကို လိုက်နာ၍ Docker Desktop သို့မဟုတ် Docker engine ကို ထည့်သွင်းပါ။ ထည့်သွင်းပြီးနောက် ၎င်းကို အလုပ်လုပ်နေကြောင်း သေချာပါစေ။

### လုပ်ဆောင်စရာ - container registry ရင်းမြစ်တစ်ခု ဖန်တီးပါ

1. Azure Container Registry ရင်းမြစ်တစ်ခု ဖန်တီးရန် သင့် Terminal သို့မဟုတ် command prompt မှ အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    အစားထိုးပါ `<Container registry name>` သင့် container registry အတွက် အက္ခရာနှင့် ဂဏန်းများသာပါသော ထူးခြားသည့်အမည်တစ်ခုဖြင့်။ ၎င်းအမည်ကို `fruitqualitydetector`နှင့် ဆက်စပ်၍ သတ်မှတ်ပါ။ ဤအမည်သည် container registry ကို ဝင်ရောက်ရန် URL ၏ အစိတ်အပိုင်းဖြစ်လာသဖြင့် တစ်ကမ္ဘာလုံးတွင် ထူးခြားနေရမည်။

1. အောက်ပါ command ဖြင့် Azure Container Registry သို့ ဝင်ရောက်ပါ-

    ```sh
    az acr login --name <Container registry name>
    ```

    အစားထိုးပါ `<Container registry name>` သင့် container registry အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

1. အောက်ပါ command ဖြင့် container registry ကို admin mode သို့ပြောင်းကာ စကားဝှက်တစ်ခု ဖန်တီးနိုင်အောင် လုပ်ပါ-

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    အစားထိုးပါ `<Container registry name>` သင့် container registry အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

1. အောက်ပါ command ဖြင့် သင့် container registry အတွက် စကားဝှက်များ ဖန်တီးပါ-

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    အစားထိုးပါ `<Container registry name>` သင့် container registry အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

    Take a copy of the value of `PASSWORD`, as you will need this later.

### လုပ်ဆောင်စရာ - သင့် container ကို တည်ဆောက်ပါ

Custom Vision မှ သင်ဒေါင်းလုဒ်လုပ်ထားသည်မှာ container ကို မည်သို့တည်ဆောက်ရမည်ကို ညွှန်ကြားထားသော DockerFile နှင့်အတူ၊ သင့် custom vision မော်ဒယ်ကို ထည့်သွင်းအသုံးပြုရန် container အတွင်း အလုပ်လုပ်မည့် application code နှင့် ၎င်းကို ခေါ်ယူရန် REST API တို့ဖြစ်သည်။ Docker ကို အသုံးပြု၍ DockerFile မှ tag သတ်မှတ်ထားသော container တစ်ခုကို တည်ဆောက်ပြီး သင့် container registry သို့ ပို့နိုင်သည်။

> 🎓 Container များတွင် အမည်နှင့် ဗားရှင်းကို သတ်မှတ်ပေးသည့် tag တစ်ခု ရှိသည်။ Container တစ်ခုကို အပ်ဒိတ်လုပ်ရန် လိုအပ်သည့်အခါ တူညီသော tag ဖြင့် ဗားရှင်းအသစ်တစ်ခုကို တည်ဆောက်နိုင်သည်။

1. Terminal သို့မဟုတ် command prompt ကိုဖွင့်ပြီး Custom Vision မှ ဒေါင်းလုဒ်လုပ်ထားသော unzip လုပ်ပြီးသား မော်ဒယ်ဖိုလ်ဒါသို့ သွားပါ။

1. image ကို တည်ဆောက်ပြီး tag သတ်မှတ်ရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    အစားထိုးပါ `<platform>` ဤ container အလုပ်လုပ်မည့် platform ဖြင့်။ Raspberry Pi တွင် IoT Edge ကို အသုံးပြုနေပါက ဤနေရာတွင် `linux/armhf`ကို သတ်မှတ်ပါ၊ မဟုတ်ပါက `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### လုပ်ဆောင်စရာ - သင့် container ကို container registry သို့ ပို့ပါ

1. သင့် container ကို container registry သို့ ပို့ရန် အောက်ပါ command ကို အသုံးပြုပါ-

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    အစားထိုးပါ `<Container registry name>` သင့် container registry အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. ပို့ခြင်း အောင်မြင်ကြောင်း စစ်ဆေးရန် အောက်ပါ command ဖြင့် သင့် registry ရှိ container များကို စာရင်းပြုစုနိုင်သည်-

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    အစားထိုးပါ `<Container registry name>` သင့် container registry အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    ရလဒ်တွင် သင့် classifier ကို စာရင်းပြုစုထားသည်ကို တွေ့ရပါမည်။

## သင့် container ကို ဖြန့်ချိပါ

ယခုအခါ သင့် container ကို IoT Edge စက်သို့ ဖြန့်ချိနိုင်ပါပြီ။ ဖြန့်ချိရန် deployment manifest တစ်ခု သတ်မှတ်ရမည်။ ၎င်းမှာ edge စက်သို့ ဖြန့်ချိမည့် module များကို စာရင်းပြုစုထားသော JSON စာရွက်စာတမ်းဖြစ်သည်။

### လုပ်ဆောင်စရာ - deployment manifest ကို ဖန်တီးပါ

1. အမည်ဖြင့် ဖိုင်အသစ်တစ်ခု ဖန်တီးပါ `deployment.json` သင့်ကွန်ပျူတာရှိ တစ်နေရာရာတွင်။

1. ဤဖိုင်ထဲသို့ အောက်ပါအကြောင်းအရာကို ထည့်ပါ-

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 ဤဖိုင်ကို [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. သင့် deployment manifest ပါဝင်သော ဖိုလ်ဒါမှ အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    အစားထိုးပါ `<hub_name>` သင့် IoT Hub ၏ အမည်ဖြင့်။

    The image classifier module will be deployed to your edge device.

### လုပ်ဆောင်စရာ - classifier အလုပ်လုပ်နေကြောင်း အတည်ပြုပါ

1. IoT Edge စက်သို့ ချိတ်ဆက်ပါ-

    * IoT Edge ကို အလုပ်လုပ်စေရန် Raspberry Pi ကို အသုံးပြုနေပါက Terminal မှဖြစ်စေ၊ VS Code ရှိ အဝေးထိန်း SSH session မှဖြစ်စေ ssh ကို အသုံးပြု၍ ချိတ်ဆက်ပါ။
    * Windows ပေါ်ရှိ Linux container တစ်ခုတွင် IoT Edge ကို အသုံးပြုနေပါက [ဖွဲ့စည်းမှု အောင်မြင်ကြောင်း အတည်ပြုရန် လမ်းညွှန်](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) ရှိ အဆင့်များကို လိုက်နာ၍ IoT Edge စက်သို့ ချိတ်ဆက်ပါ။
    * Virtual Machine တစ်ခုတွင် IoT Edge ကို အသုံးပြုနေပါက `adminUsername` နှင့် `password` VM ဖန်တီးစဉ် သတ်မှတ်ခဲ့သော အရာကို အသုံးပြုပြီး IP လိပ်စာ သို့မဟုတ် DNS အမည်ဖြင့် စက်ထဲသို့ SSH ဝင်နိုင်သည်-

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        သို့မဟုတ်-

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        တောင်းဆိုလာသည့်အခါ သင့်စကားဝှက်ကို ရိုက်ထည့်ပါ

1. ချိတ်ဆက်ပြီးသည်နှင့် IoT Edge module များစာရင်းကို ရယူရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    iotedge list
    ```

    > 💁 ဤ command ကို `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. အမိန့်ဖြင့် လုပ်ဆောင်ရန် လိုအပ်နိုင်သည်

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 ဤ command ကို `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### လုပ်ဆောင်စရာ - image classifier ကို စမ်းသပ်ပါ

1. IoT Edge agent အလုပ်လုပ်နေသော ကွန်ပျူတာ၏ IP လိပ်စာ သို့မဟုတ် host name ကို အသုံးပြု၍ CURL ဖြင့် image classifier ကို စမ်းသပ်နိုင်သည်။ IP လိပ်စာကို ရှာပါ-

    * IoT Edge အလုပ်လုပ်နေသော စက်တစ်လုံးတည်းပေါ်တွင် ရှိနေပါက `localhost` ကို host name အဖြစ် အသုံးပြုနိုင်သည်။
    * VM ကို အသုံးပြုနေပါက VM ၏ IP လိပ်စာ သို့မဟုတ် DNS အမည်ကို အသုံးပြုနိုင်သည်။
    * အခြားအခြေအနေများတွင် IoT Edge အလုပ်လုပ်နေသော စက်၏ IP လိပ်စာကို ရယူနိုင်သည်-
      * Windows 10 တွင် [သင့် IP လိပ်စာကို ရှာဖွေရန် လမ်းညွှန်](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * ကို လိုက်နာပါ။ macOS တွင် [Mac တွင် သင့် IP လိပ်စာကို ရှာဖွေနည်း လမ်းညွှန်](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * ကို လိုက်နာပါ။ Linux တွင် [Linux တွင် သင့် IP လိပ်စာကို ရှာဖွေနည်း လမ်းညွှန်](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. ရှိ ကိုယ်ပိုင် IP လိပ်စာရှာဖွေနည်း အပိုင်းကို ဖတ်ပါ။ အောက်ပါ curl command ကို လုပ်ဆောင်၍ local ဖိုင်တစ်ခုဖြင့် container ကို စမ်းသပ်နိုင်သည်-

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    အစားထိုးပါ `<IP address or name>` IoT Edge အလုပ်လုပ်နေသော ကွန်ပျူတာ၏ IP လိပ်စာ သို့မဟုတ် host name ဖြင့်။ အစားထိုးပါ `<file_Name>` စမ်းသပ်မည့် ဖိုင်အမည်ဖြင့်။

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 ဤနေရာတွင် prediction key ပေးရန် မလိုအပ်ပါ၊ အကြောင်းမှာ Azure ရင်းမြစ်ကို အသုံးပြုထားခြင်း မဟုတ်သောကြောင့်ဖြစ်သည်။ ယင်းအစား အများသုံး endpoint နှင့် API key ကို အားကိုးမည့်အစား အတွင်းပိုင်းလုံခြုံရေးလိုအပ်ချက်များအပေါ် မူတည်၍ အတွင်းကွန်ရက်တွင် လုံခြုံရေးကို စီစဉ်သတ်မှတ်မည်ဖြစ်သည်။

## သင့် IoT Edge စက်ကို အသုံးပြုပါ

ယခုအခါ သင့် Image Classifier ကို IoT Edge စက်သို့ ဖြန့်ချိပြီးဖြစ်သဖြင့် ၎င်းကို သင့် IoT စက်မှ အသုံးပြုနိုင်ပါပြီ။

### လုပ်ဆောင်စရာ - သင့် IoT Edge စက်ကို အသုံးပြုပါ

IoT Edge classifier ကို အသုံးပြု၍ ပုံများကို အမျိုးအစားခွဲရန် သက်ဆိုင်ရာ လမ်းညွှန်ကို လိုက်နာပါ-

* [Arduino - Wio Terminal](wio-terminal.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer.md)

### မော်ဒယ်ကို ပြန်လည်လေ့ကျင့်ခြင်း

IoT Edge တွင် image classifier များကို အလုပ်လုပ်စေခြင်း၏ အားနည်းချက်တစ်ခုမှာ ၎င်းတို့သည် သင့် Custom Vision ပရောဂျက်နှင့် ချိတ်ဆက်မထားခြင်းဖြစ်သည်။ Custom Vision ရှိ **Predictions** တက်ဘ်ကို ကြည့်ပါက Edge အခြေပြု classifier ဖြင့် အမျိုးအစားခွဲထားသော ပုံများကို မတွေ့ရပါ။

ဤအပြုအမူသည် မျှော်လင့်ထားသည့်အတိုင်းဖြစ်သည်။ ပုံများကို အမျိုးအစားခွဲရန် cloud သို့ မပို့သောကြောင့် cloud တွင် ရရှိနိုင်မည် မဟုတ်ပါ။ IoT Edge အသုံးပြုခြင်း၏ အားသာချက်တစ်ခုမှာ ပုံများ သင့်ကွန်ရက်မှ အပြင်သို့ မထွက်စေခြင်းဖြင့် ကိုယ်ရေးလုံခြုံမှုကို ကာကွယ်နိုင်ခြင်းဖြစ်ပြီး၊ နောက်တစ်ခုမှာ အင်တာနက်ချိတ်ဆက်မှု မရှိသည့်အခါ ပုံများတင်ရန် အားမကိုးဘဲ offline ဖြင့် အလုပ်လုပ်နိုင်ခြင်းဖြစ်သည်။ အားနည်းချက်မှာ သင့်မော်ဒယ်ကို တိုးတက်အောင်လုပ်ခြင်းဖြစ်သည်။ ပုံများကို ကိုယ်တိုင်ပြန်လည်အမျိုးအစားခွဲနိုင်ရန် သိမ်းဆည်းသည့် နည်းလမ်းတစ်ခုကို အခြားနည်းဖြင့် အကောင်အထည်ဖော်ပြီး image classifier ကို တိုးတက်စေရန်နှင့် ပြန်လည်လေ့ကျင့်ရန် လိုအပ်မည်ဖြစ်သည်။

✅ classifier ကို ပြန်လည်လေ့ကျင့်ရန် ပုံများကို အပ်လုဒ်လုပ်နိုင်မည့် နည်းလမ်းများကို စဉ်းစားပါ။

---

## 🚀 စိန်ခေါ်မှု

Edge စက်များတွင် AI မော်ဒယ်များကို အလုပ်လုပ်စေခြင်းသည် cloud ထက် ပိုမြန်နိုင်သည်၊ အကြောင်းမှာ ကွန်ရက်မှတစ်ဆင့် သွားလာရသည့် အကွာအဝေး ပိုတိုသောကြောင့်ဖြစ်သည်။ သို့သော် မော်ဒယ်ကို အလုပ်လုပ်စေသည့် hardware သည် cloud ထက် စွမ်းဆောင်ရည်နိမ့်နိုင်သောကြောင့် ပိုနှေးနိုင်သည်။

အချိန်တိုင်းတာပြီး သင့် edge စက်သို့ ခေါ်ဆိုမှုသည် cloud သို့ ခေါ်ဆိုမှုထက် ပိုမြန်သလား၊ ပိုနှေးသလား နှိုင်းယှဉ်ပါ။ ကွာခြားမှု ရှိခြင်း သို့မဟုတ် မရှိခြင်းကို ရှင်းပြနိုင်သည့် အကြောင်းရင်းများကို စဉ်းစားပါ။ အထူးပြု hardware ကို အသုံးပြု၍ edge တွင် AI မော်ဒယ်များကို ပိုမြန်အောင် အလုပ်လုပ်စေသည့် နည်းလမ်းများကို လေ့လာပါ။

## သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်းများ

[သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်းများ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## ပြန်လည်သုံးသပ်ခြင်းနှင့် ကိုယ်တိုင်လေ့လာခြင်း

* Container များအကြောင်း [Wikipedia ရှိ OS-level virtualization စာမျက်နှာ](https://wikipedia.org/wiki/OS-level_virtualization)
* Edge computing အကြောင်း ပိုမိုဖတ်ရှုပါ။ 5G က edge computing တိုးချဲ့ရာတွင် မည်သို့ကူညီနိုင်သည်ကို အလေးထားဖော်ပြထားသော [NetworkWorld ရှိ edge computing ဆိုတာဘာလဲ၊ ဘာကြောင့် အရေးကြီးသလဲ ဆောင်းပါး](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge တွင် AI ဝန်ဆောင်မှုများ အလုပ်လုပ်စေခြင်းအကြောင်း ပိုမိုလေ့လာရန် [Microsoft Channel9 ရှိ Learn Live အစီအစဉ်၏ ကြိုတင်တည်ဆောက်ထားသော Edge ပေါ် AI ဝန်ဆောင်မှုကို အသုံးပြု၍ ဘာသာစကားရှာဖွေခြင်းအကြောင်း သင်ခန်းစာ](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## တာဝန်ပေးစာ

[Edge ပေါ်တွင် အခြားဝန်ဆောင်မှုများကို အလုပ်လုပ်စေပါ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->