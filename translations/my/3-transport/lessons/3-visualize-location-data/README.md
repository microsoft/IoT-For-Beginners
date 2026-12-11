# တည်နေရာဒေတာကို မြင်သာအောင်ပြသခြင်း

![ဤသင်ခန်းစာ၏ sketchnote အကျဉ်းချုပ်](../../../../../translated_images/my/lesson-13.a259db1485021be7.webp)

> sketchnote ရေးဆွဲသူ [Nitya Narasimhan](https://github.com/nitya)။ ပိုကြီးသောပုံကိုကြည့်ရန် ပုံကိုနှိပ်ပါ။

ဤဗီဒီယိုတွင် ဤသင်ခန်းစာ၌ လေ့လာမည့် ဝန်ဆောင်မှုဖြစ်သော Azure Maps with IoT အကြောင်း အကျဉ်းချုပ်ကို ဖော်ပြထားသည်။

[![Azure Maps - Microsoft Azure လုပ်ငန်းသုံး တည်နေရာပလက်ဖောင်း](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ဗီဒီယိုကြည့်ရန် အပေါ်ရှိပုံကိုနှိပ်ပါ

## သင်ခန်းစာမတိုင်မီ မေးခွန်းတို

[သင်ခန်းစာမတိုင်မီ မေးခွန်းတို](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## နိဒါန်း

ပြီးခဲ့သည့်သင်ခန်းစာတွင် သင်သည် အာရုံခံကိရိယာများမှ GPS ဒေတာကို serverless ကုဒ်အသုံးပြု၍ cloud ရှိ သိုလှောင်ကွန်တိန်နာတစ်ခုထဲသို့ သိမ်းဆည်းရန် မည်သို့ရယူရမည်ကို လေ့လာခဲ့သည်။ ယခုအခါ ထိုတည်နေရာများကို Azure မြေပုံပေါ်တွင် မည်သို့မြင်သာအောင်ပြသရမည်ကို လေ့လာမည်။ ဝဘ်စာမျက်နှာတစ်ခုပေါ်တွင် မြေပုံဖန်တီးနည်း၊ GeoJSON ဒေတာဖော်မတ်နှင့် ၎င်းကိုအသုံးပြု၍ ရယူထားသော GPS တည်နေရာအားလုံးကို မြေပုံပေါ်တွင် အမှတ်အသားပြုနည်းတို့ကို သင်လေ့လာမည်။

ဤသင်ခန်းစာတွင် အောက်ပါတို့ကို လေ့လာပါမည်-

* [ဒေတာမြင်သာအောင်ပြသခြင်းဆိုသည်မှာ အဘယ်နည်း](#what-is-data-visualization)
* [မြေပုံဝန်ဆောင်မှုများ](#map-services)
* [Azure Maps ရင်းမြစ်တစ်ခု ဖန်တီးခြင်း](#create-an-azure-maps-resource)
* [ဝဘ်စာမျက်နှာပေါ်တွင် မြေပုံပြသခြင်း](#show-a-map-on-a-web-page)
* [GeoJSON ဖော်မတ်](#the-geojson-format)
* [GeoJSON ကိုအသုံးပြု၍ မြေပုံပေါ်တွင် GPS ဒေတာ အမှတ်အသားပြုခြင်း](#plot-gps-data-on-a-map-using-geojson)

> 💁 ဤသင်ခန်းစာတွင် HTML နှင့် JavaScript အနည်းငယ် ပါဝင်မည်ဖြစ်သည်။ HTML နှင့် JavaScript အသုံးပြု၍ ဝဘ်ဖွံ့ဖြိုးတိုးတက်မှုအကြောင်း ပိုမိုလေ့လာလိုပါက [စတင်သူများအတွက် ဝဘ်ဖွံ့ဖြိုးတိုးတက်မှု](https://github.com/microsoft/Web-Dev-For-Beginners).

## ဒေတာမြင်သာအောင်ပြသခြင်းဆိုသည်မှာ အဘယ်နည်း

အမည်အတိုင်းပင် ဒေတာမြင်သာအောင်ပြသခြင်းဆိုသည်မှာ လူတို့ နားလည်ရလွယ်ကူစေမည့် နည်းလမ်းများဖြင့် ဒေတာကို မြင်သာအောင်ဖော်ပြခြင်းဖြစ်သည်။ ပုံမှန်အားဖြင့် ဇယားများနှင့် ဂရပ်များနှင့် ဆက်စပ်နေသော်လည်း ဒေတာကို လူတို့ ပိုမိုနားလည်စေရုံသာမက ဆုံးဖြတ်ချက်ချနိုင်ရန် ကူညီပေးသည့် ပုံရိပ်ဖြင့်ဖော်ပြသော မည်သည့်နည်းလမ်းမဆို ပါဝင်သည်။

ရိုးရှင်းသော ဥပမာတစ်ခုအနေဖြင့်၊ လယ်ယာပရောဂျက်တွင် မြေဆီလွှာစိုထိုင်းဆအချက်အလက်များကို သင်မှတ်တမ်းတင်ခဲ့သည်။ ၂၀၂၁ ခုနှစ် ဇွန်လ ၁ ရက်နေ့အတွက် တစ်နာရီခြား မှတ်တမ်းတင်ထားသော မြေဆီလွှာစိုထိုင်းဆဒေတာဇယားသည် အောက်ပါအတိုင်း ဖြစ်နိုင်သည်-

| ရက်စွဲ             | တိုင်းတာချက် |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

လူတစ်ယောက်အနေဖြင့် ထိုဒေတာကို နားလည်ရန် ခက်ခဲနိုင်သည်။ အဓိပ္ပာယ်မရှိသည့် ကိန်းဂဏန်းများ စုပုံနေခြင်းသာဖြစ်သည်။ ဤဒေတာကို မြင်သာအောင်ပြသရန် ပထမဆုံးအဆင့်အနေဖြင့် မျဉ်းဂရပ်ပေါ်တွင် ရေးဆွဲနိုင်သည်-

![အထက်ပါဒေတာ၏ မျဉ်းဂရပ်](../../../../../translated_images/my/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

မြေဆီလွှာစိုထိုင်းဆတိုင်းတာချက် ၄၅၀ ရောက်သောအခါ အလိုအလျောက်ရေလောင်းစနစ် ဖွင့်ခဲ့သည့်အချိန်ကို ပြသရန် မျဉ်းတစ်ကြောင်း ထပ်ထည့်ခြင်းဖြင့် ဤဂရပ်ကို ပိုမိုကောင်းမွန်အောင် ပြုလုပ်နိုင်သည်-

![၄၅၀ တွင် မျဉ်းတစ်ကြောင်းပါသော မြေဆီလွှာစိုထိုင်းဆမျဉ်းဂရပ်](../../../../../translated_images/my/chart-soil-moisture-relay.fbb391236d34a64d.webp)

ဤဂရပ်က မြေဆီလွှာစိုထိုင်းဆအဆင့်များကိုသာမက ရေလောင်းစနစ်ဖွင့်ခဲ့သည့် အချိန်များကိုပါ လျင်မြန်စွာ ပြသပေးသည်။

ဒေတာမြင်သာအောင်ပြသရန် ဂရပ်များသာ အသုံးပြုနိုင်သည့်နည်းလမ်း မဟုတ်ပါ။ ရာသီဥတုကို ခြေရာခံသည့် IoT စက်များတွင် တိမ်ထူသောနေ့များအတွက် တိမ်ပုံ၊ မိုးရွာသောနေ့များအတွက် မိုးတိမ်ပုံ စသည့် သင်္ကေတများကို အသုံးပြုပြီး ရာသီဥတုအခြေအနေကို မြင်သာအောင်ပြသသည့် ဝဘ်အက်ပ် သို့မဟုတ် မိုဘိုင်းအက်ပ်များ ရှိနိုင်သည်။ ဒေတာကို မြင်သာအောင်ပြသရန် နည်းလမ်းများစွာရှိပြီး အချို့မှာ အလေးအနက်ထားသည့်နည်းများဖြစ်သလို အချို့မှာ ပျော်စရာကောင်းသည့်နည်းများ ဖြစ်သည်။

✅ ဒေတာကို မြင်သာအောင်ပြသထားသည်ကို သင်မြင်ဖူးသည့် နည်းလမ်းများကို စဉ်းစားကြည့်ပါ။ မည်သည့်နည်းလမ်းများက အရှင်းလင်းဆုံးဖြစ်ပြီး ဆုံးဖြတ်ချက်များကို အမြန်ဆုံးချနိုင်စေခဲ့သနည်း။

အကောင်းဆုံး မြင်သာအောင်ပြသမှုများသည် လူတို့ကို လျင်မြန်စွာ ဆုံးဖြတ်ချက်ချနိုင်စေသည်။ ဥပမာ၊ စက်မှုလုပ်ငန်းသုံး စက်ယန္တရားများမှ တိုင်းတာချက်အမျိုးမျိုးကို ပြသသည့် မီတာများစွာရှိသော နံရံတစ်ခုကို ကြည့်ရှုနားလည်ရန် ခက်ခဲသော်လည်း ပြဿနာဖြစ်သည့်အခါ အနီရောင်မီးတဖျပ်ဖျပ်လင်းနေခြင်းက လူတစ်ယောက်အား ဆုံးဖြတ်ချက်ချနိုင်စေသည်။ တစ်ခါတစ်ရံ အကောင်းဆုံးမြင်သာအောင်ပြသမှုသည် တဖျပ်ဖျပ်လင်းနေသော မီးတစ်လုံးပင် ဖြစ်သည်။!

GPS ဒေတာနှင့် အလုပ်လုပ်သောအခါ ဒေတာကို မြေပုံပေါ်တွင် အမှတ်အသားပြုခြင်းသည် အရှင်းလင်းဆုံး မြင်သာအောင်ပြသနည်း ဖြစ်နိုင်သည်။ ဥပမာ၊ ပို့ဆောင်ရေးထရပ်ကားများကို ပြသသည့်မြေပုံက စီမံဆောင်ရွက်ရေးစက်ရုံရှိ အလုပ်သမားများအား ထရပ်ကားများ မည်သည့်အချိန်တွင် ရောက်လာမည်ကို သိစေနိုင်သည်။ ဤမြေပုံက ထရပ်ကားများ၏ လက်ရှိတည်နေရာရှိ ပုံများကိုသာမက ထရပ်ကားအတွင်းရှိ ပစ္စည်းများကိုပါ ပြသပေးလျှင် စက်ရုံရှိအလုပ်သမားများက ကြိုတင်စီစဉ်နိုင်သည်။ အအေးခန်းသုံးထရပ်ကားတစ်စီး အနီးတွင်ရှိနေသည်ကို မြင်လျှင် ရေခဲသေတ္တာထဲတွင် နေရာပြင်ဆင်ထားနိုင်သည်။

## မြေပုံဝန်ဆောင်မှုများ

မြေပုံများနှင့် အလုပ်လုပ်ခြင်းသည် စိတ်ဝင်စားဖွယ်ကောင်းပြီး Bing Maps၊ Leaflet၊ Open Street Maps နှင့် Google Maps ကဲ့သို့ ရွေးချယ်စရာများစွာ ရှိသည်။ ဤသင်ခန်းစာတွင် သင်သည် [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) နှင့် ၎င်းတို့ကို အသုံးပြု၍ GPS ဒေတာကို မည်သို့ပြသနိုင်သည်ကို လေ့လာမည်။

![Azure Maps လိုဂို](../../../../../translated_images/my/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps သည် “ဝဘ်နှင့် မိုဘိုင်းအက်ပ်များအတွက် ပထဝီဝင်ဆိုင်ရာ အခြေအနေအချက်အလက်များ ပေးရန် နောက်ဆုံးပေါ်မြေပုံဒေတာကို အသုံးပြုသည့် ပထဝီဝင်ဆိုင်ရာ ဝန်ဆောင်မှုများနှင့် SDK များစုစည်းမှု” ဖြစ်သည်။ ဆော့ဖ်ဝဲရေးသားသူများသည် အကြံပြုထားသော ယာဉ်ကြောလမ်းကြောင်းများ ပေးခြင်း၊ ယာဉ်ကြောဖြစ်ရပ်များအကြောင်း အချက်အလက်များ ပေးခြင်း၊ အဆောက်အအုံအတွင်း လမ်းညွှန်ခြင်း၊ ရှာဖွေနိုင်စွမ်း၊ အမြင့်အချက်အလက်၊ မိုးလေဝသဝန်ဆောင်မှုများနှင့် အခြားအရာများကို လုပ်ဆောင်နိုင်သည့် လှပပြီး အပြန်အလှန်တုံ့ပြန်နိုင်သော မြေပုံများဖန်တီးရန် ကိရိယာများကို ရရှိသည်။

✅ အချို့သော [မြေပုံကုဒ်နမူနာများ](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

မြေပုံများကို အလွတ်နောက်ခံ၊ tile များ၊ ဂြိုဟ်တုဓာတ်ပုံများ၊ လမ်းများကို ထပ်တင်ပြထားသော ဂြိုဟ်တုဓာတ်ပုံများ၊ မီးခိုးရောင်အဆင့်အမျိုးမျိုးပါသော မြေပုံများ၊ အမြင့်ကိုဖော်ပြရန် အရိပ်အယောင်ဖြင့် ဖော်ပြထားသော မြေပုံများ၊ ညမြင်ကွင်းမြေပုံများနှင့် အလင်းအမှောင်ကွာခြားမှုမြင့်သော မြေပုံများအဖြစ် ပြသနိုင်သည်။ သင့်မြေပုံများကို [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)နှင့် ပေါင်းစည်းခြင်းဖြင့် အချိန်နှင့်တစ်ပြေးညီ အပ်ဒိတ်များကို ရယူနိုင်သည်။ မြေပုံအား pinch၊ drag နှင့် click ကဲ့သို့ ဖြစ်ရပ်များအပေါ် တုံ့ပြန်စေရန် ထိန်းချုပ်မှုများစွာ ဖွင့်ပေးကာ မြေပုံ၏ အပြုအမူနှင့် အသွင်အပြင်ကို ထိန်းချုပ်နိုင်သည်။ မြေပုံ၏ အသွင်အပြင်ကို ထိန်းချုပ်ရန် စက်ဝိုင်း၊ မျဉ်း၊ ဗဟုဂံ၊ အပူပြမြေပုံနှင့် အခြားအရာများပါဝင်သည့် အလွှာများ ထည့်နိုင်သည်။ မည်သည့်မြေပုံစတိုင်ကို အသုံးပြုမည်ဆိုသည်မှာ သင်ရွေးချယ်သည့် SDK ပေါ်မူတည်သည်။

Azure Maps API များကို ၎င်း၏ [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)၊ ၎င်း၏ [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)သို့မဟုတ် မိုဘိုင်းအက်ပ်တစ်ခု တည်ဆောက်နေပါက ၎င်း၏ [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

တို့ကို အသုံးပြု၍ ရယူနိုင်သည်။ ဤသင်ခန်းစာတွင် မြေပုံတစ်ခုရေးဆွဲပြီး သင့်အာရုံခံကိရိယာ၏ GPS တည်နေရာလမ်းကြောင်းကို ပြသရန် ဝဘ် SDK ကို အသုံးပြုမည်။

## Azure Maps ရင်းမြစ်တစ်ခု ဖန်တီးခြင်း

ပထမအဆင့်မှာ Azure Maps အကောင့်တစ်ခု ဖန်တီးရန်ဖြစ်သည်။

### လုပ်ငန်းတာဝန် - Azure Maps ရင်းမြစ်တစ်ခု ဖန်တီးပါ

1. သင့် `gps-sensor` ရင်းမြစ်အုပ်စုထဲတွင် Azure Maps ရင်းမြစ်တစ်ခု ဖန်တီးရန် Terminal သို့မဟုတ် Command Prompt မှ အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    အမည် `gps-sensor`ရှိသော Azure Maps ရင်းမြစ်တစ်ခုကို ဖန်တီးပေးမည်ဖြစ်သည်။ အသုံးပြုမည့် tier သည် `S1`ဖြစ်ပြီး၊ ၎င်းသည် အခပေး tier တစ်ခုဖြစ်ကာ လုပ်ဆောင်ချက်အမျိုးမျိုးပါဝင်သော်လည်း အခမဲ့ခေါ်ဆိုမှုအရေအတွက်ကို များစွာပေးထားသည်။

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. မြေပုံရင်းမြစ်အတွက် API key တစ်ခု လိုအပ်မည်။ ဤ key ကိုရယူရန် အောက်ပါ command ကို အသုံးပြုပါ-

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    ၏ `PrimaryKey` တန်ဖိုးကို ကူးယူထားပါ။

## ဝဘ်စာမျက်နှာပေါ်တွင် မြေပုံပြသခြင်း

ယခု နောက်တစ်ဆင့်ဖြစ်သော ဝဘ်စာမျက်နှာပေါ်တွင် မြေပုံပြသခြင်းကို လုပ်ဆောင်နိုင်ပြီဖြစ်သည်။ ကျွန်ုပ်တို့သည် သင့်ဝဘ်အက်ပ်ငယ်အတွက် `html` ဖိုင်တစ်ခုတည်းကိုသာ အသုံးပြုမည်ဖြစ်သည်။ ထုတ်လုပ်ရေး သို့မဟုတ် အဖွဲ့လိုက်ပတ်ဝန်းကျင်တွင် သင့်ဝဘ်အက်ပ်၌ အစိတ်အပိုင်းများ ပိုမိုပါဝင်နိုင်ကြောင်း သတိပြုပါ။!

### လုပ်ငန်းတာဝန် - ဝဘ်စာမျက်နှာပေါ်တွင် မြေပုံပြသပါ

1. သင့်ကွန်ပျူတာအတွင်းရှိ ဖိုဒါတစ်ခုတွင် index.html ဟု အမည်ပေးထားသော ဖိုင်တစ်ခု ဖန်တီးပါ။ မြေပုံတစ်ခု ထည့်သွင်းရန် HTML markup ကို ထည့်ပါ-

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    မြေပုံကို `myMap` `div`အတွင်းတွင် ဖွင့်မည်။ စတိုင်အနည်းငယ်ဖြင့် စာမျက်နှာ၏ အကျယ်နှင့် အမြင့်အပြည့်အထိ ချဲ့နိုင်သည်။

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. အဖွင့် `<head>` tag အောက်တွင် မြေပုံပြသမှုကို ထိန်းချုပ်ရန် ပြင်ပ stylesheet တစ်ခုနှင့် ၎င်း၏ အပြုအမူကို ထိန်းချုပ်ရန် Web SDK မှ ပြင်ပ script တစ်ခု ထည့်ပါ-

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    ဤ stylesheet တွင် မြေပုံ၏ အသွင်အပြင်ဆိုင်ရာ ဆက်တင်များ ပါဝင်ပြီး script ဖိုင်တွင် မြေပုံကို ဖွင့်ရန် ကုဒ်ပါဝင်သည်။ ဤကုဒ်ထည့်ခြင်းသည် C++ header ဖိုင်များ ထည့်သွင်းခြင်း သို့မဟုတ် Python module များ import လုပ်ခြင်းနှင့် ဆင်တူသည်။

1. ထို script အောက်တွင် မြေပုံကို စတင်ရန် script block တစ်ခု ထည့်ပါ။

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    ကို `<subscription_key>` သင့် Azure Maps အကောင့်အတွက် API key ဖြင့် အစားထိုးပါ။

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/my/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 ဝဘ်အက်ပ်များကို စက်တွင်းတွင် အသုံးပြုရန် ပိုမိုကောင်းမွန်သောနည်းလမ်းမှာ [http-server](https://www.npmjs.com/package/http-server)ကို ထည့်သွင်းခြင်းဖြစ်သည်။ ဤကိရိယာကို အသုံးမပြုမီ [node.js](https://nodejs.org/) နှင့် [npm](https://www.npmjs.com/) တို့ကို ထည့်သွင်းထားရန် လိုအပ်သည်။ ထိုကိရိယာများကို ထည့်သွင်းပြီးပါက သင့် `index.html` ဖိုင်ရှိရာနေရာသို့ သွား၍ `http-server`ဟု ရိုက်ထည့်နိုင်သည်။ ထိုအခါ ဝဘ်အက်ပ်ကို စက်တွင်း webserver တစ်ခုတွင် ဖွင့်ပေးမည်။ [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ဖော်မတ်

ယခု သင့်ဝဘ်အက်ပ်ကို ပြင်ဆင်ပြီး မြေပုံပြသနိုင်ပြီဖြစ်သောကြောင့် သိုလှောင်အကောင့်မှ GPS ဒေတာကို ထုတ်ယူပြီး မြေပုံအပေါ်ရှိ အမှတ်အသားအလွှာတစ်ခုတွင် ပြသရန် လိုအပ်သည်။ ထိုသို့မလုပ်မီ Azure Maps က လိုအပ်သည့် [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ဖော်မတ်ကို လေ့လာကြည့်ကြပါစို့။

[GeoJSON](https://geojson.org/) သည် ပထဝီဝင်ဆိုင်ရာ ဒေတာများကို ကိုင်တွယ်ရန် အထူးဖော်မတ်ပြင်ဆင်ထားသော ပွင့်လင်းစံ JSON သတ်မှတ်ချက်တစ်ခုဖြစ်သည်။ နမူနာဒေတာများကို အသုံးပြု၍ စမ်းသပ်ကြည့်ခြင်းဖြင့် ၎င်းအကြောင်းကို [geojson.io](https://geojson.io)တွင် လေ့လာနိုင်ပြီး ၎င်းသည် GeoJSON ဖိုင်များကို အမှားရှာရာတွင်လည်း အသုံးဝင်သောကိရိယာဖြစ်သည်။

နမူနာ GeoJSON ဒေတာသည် အောက်ပါအတိုင်းဖြစ်သည်-

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

အထူးစိတ်ဝင်စားစရာကောင်းသည်မှာ ဒေတာကို `Feature` တစ်ခုအတွင်းရှိ `FeatureCollection`အဖြစ် အဆင့်ဆင့်ထည့်သွင်းထားသည့်ပုံစံဖြစ်သည်။ ထို object အတွင်းတွင် `geometry` များကို `coordinates` က လတ္တီတွဒ်နှင့် လောင်ဂျီတွဒ်ကို ညွှန်ပြထားသည်။

✅ သင့် geoJSON ကို တည်ဆောက်သောအခါ object အတွင်းရှိ `latitude` နှင့် `longitude` တို့၏ အစီအစဉ်ကို သတိပြုပါ၊ သို့မဟုတ်ပါက သင့်တည်နေရာများသည် မှန်ကန်သည့်နေရာတွင် ပေါ်လာမည်မဟုတ်ပါ။! GeoJSON သည် ဒေတာကို အစီအစဉ် `lon,lat` ဖြင့် point များအတွက် မျှော်လင့်ထားပြီး `lat,lon`.

`Geometry` တွင် တစ်ခုတည်းသော point သို့မဟုတ် ဗဟုဂံကဲ့သို့ မတူညီသောအမျိုးအစားများ ရှိနိုင်သည်။ ဤဥပမာတွင် လောင်ဂျီတွဒ်နှင့် လတ္တီတွဒ်ဟူသော ကိုဩဒိနိတ်နှစ်ခု သတ်မှတ်ထားသည့် point တစ်ခုဖြစ်သည်။

✅ Azure Maps သည် စံ GeoJSON အပြင် [တိုးမြှင့်ထားသော လုပ်ဆောင်ချက်များ](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) အချို့ကိုလည်း ပံ့ပိုးပေးပြီး စက်ဝိုင်းများနှင့် အခြားပုံသဏ္ဌာန်များ ရေးဆွဲနိုင်စွမ်း ပါဝင်သည်။

## GeoJSON ကိုအသုံးပြု၍ မြေပုံပေါ်တွင် GPS ဒေတာ အမှတ်အသားပြုခြင်း

ယခု သင်သည် ယခင်သင်ခန်းစာတွင် တည်ဆောက်ခဲ့သော သိုလှောင်နေရာမှ ဒေတာကို ရယူအသုံးပြုရန် အဆင်သင့်ဖြစ်ပြီဖြစ်သည်။ သတိပေးရလျှင် ၎င်းကို blob storage ထဲရှိ ဖိုင်များစွာအဖြစ် သိမ်းဆည်းထားသည်။ ထို့ကြောင့် Azure Maps က ဒေတာကို အသုံးပြုနိုင်ရန် ဖိုင်များကို ရယူပြီး ခွဲခြမ်းစိတ်ဖြာရန် လိုအပ်မည်။

### လုပ်ငန်းတာဝန် - ဝဘ်စာမျက်နှာမှ ဝင်ရောက်အသုံးပြုနိုင်ရန် သိုလှောင်မှုကို ပြင်ဆင်ပါ

ဒေတာကို ရယူရန် သင့် storage ကို တောင်းဆိုသည့်အခါ browser ၏ console တွင် အမှားများ ပေါ်လာသည်ကို တွေ့ရပြီး အံ့ဩမိနိုင်သည်။ အကြောင်းမှာ သင်သည် [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ကို ပြင်ပ web app များက ၎င်း၏ဒေတာကို ဖတ်ရှုနိုင်ရန် ဤ storage တွင် ခွင့်ပြုချက်များ သတ်မှတ်ပေးရန် လိုအပ်သောကြောင့်ဖြစ်သည်။

> 🎓 CORS ဆိုသည်မှာ "Cross-Origin Resource Sharing" ၏ အတိုကောက်ဖြစ်ပြီး လုံခြုံရေးအကြောင်းပြချက်များကြောင့် Azure တွင် ပုံမှန်အားဖြင့် အတိအလင်း သတ်မှတ်ပေးရန် လိုအပ်သည်။ မမျှော်လင့်ထားသော ဝဘ်ဆိုက်များက သင့်ဒေတာကို ဝင်ရောက်ကြည့်ရှုနိုင်ခြင်းကို ၎င်းက တားဆီးပေးသည်။

1. CORS ကို ဖွင့်ရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ။

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    ကို အစားထိုးပြီး `<storage_name>` ကို သင့် storage account ၏ အမည်ဖြင့် အစားထိုးပါ။ `<key1>` ကို သင့် storage account ၏ account key ဖြင့် အစားထိုးပါ။

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### လုပ်ငန်း - storage မှ GPS ဒေတာကို တင်ပါ

1. function ၏ အကြောင်းအရာတစ်ခုလုံးကို အောက်ပါ code ဖြင့် အစားထိုးပါ။ `init` function

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    ကို အစားထိုးပြီး `<storage_name>` ကို သင့် storage account ၏ အမည်ဖြင့် အစားထိုးပါ။ `<subscription_key>` ကို သင့် Azure Maps account ၏ API key ဖြင့် အစားထိုးပါ။

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. function ကို `loadJSON` function ၏အောက်တွင် သင့် script block ထဲသို့ `init` ကို ထည့်ပါ။

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    ဤ function ကို fetch routine က ခေါ်ယူပြီး JSON ဒေတာကို ဖတ်ရှုကာ geoJSON အနေဖြင့် လောင်ဂျီကျုနှင့် လတ္တီကျု ကိုဩဒိနိတ်များအဖြစ် ပြောင်းလဲရန် အသုံးပြုသည်။
    ခွဲခြမ်းစိတ်ဖြာပြီးနောက် ဒေတာကို geoJSON `Feature`အဖြစ် သတ်မှတ်သည်။ မြေပုံကို စတင်ပြင်ဆင်ပြီး သင့်ဒေတာက ပုံဖော်ထားသော လမ်းကြောင်းတစ်လျှောက်တွင် စက်ဝိုင်းငယ်များ ပေါ်လာမည်။

1. HTML စာမျက်နှာကို သင့် browser တွင် ဖွင့်ပါ။ ၎င်းသည် မြေပုံကို တင်ပြီးနောက် storage မှ GPS ဒေတာအားလုံးကို တင်ကာ မြေပုံပေါ်တွင် ပုံဖော်ပြသမည်။

    ![Seattle အနီးရှိ Saint Edward State Park မြေပုံ၊ ပန်းခြံအစွန်းတစ်လျှောက် လမ်းကြောင်းကို ပြသထားသော စက်ဝိုင်းများပါဝင်သည်](../../../../../translated_images/my/map-path.896832e72dc696ff.webp)

> 💁 ဤ code ကို [code](../../../../../3-transport/lessons/3-visualize-location-data/code) folder တွင် တွေ့နိုင်သည်။

---

## 🚀 စိန်ခေါ်မှု

မြေပုံပေါ်တွင် အငြိမ်ဒေတာများကို အမှတ်အသားများအဖြစ် ပြသနိုင်ခြင်းသည် အသုံးဝင်သည်။ timestamp ပါသော json ဖိုင်များကို အသုံးပြုပြီး ကာတွန်းလှုပ်ရှားမှု ထည့်ကာ အချိန်နှင့်အမျှ အမှတ်အသားများ၏ လမ်းကြောင်းကို ပြသနိုင်ရန် ဤ web app ကို မြှင့်တင်နိုင်ပါသလား။ ဤတွင် [နမူနာအချို့](https://azuremapscodesamples.azurewebsites.net/) သည် မြေပုံများတွင် ကာတွန်းလှုပ်ရှားမှုကို အသုံးပြုပုံကို ပြသထားသည်။

## သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်းများ

[သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်းများ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## ပြန်လည်သုံးသပ်ခြင်းနှင့် ကိုယ်တိုင်လေ့လာခြင်း

IoT စက်များနှင့် အလုပ်လုပ်ရာတွင် Azure Maps သည် အထူးအသုံးဝင်သည်။

* အသုံးပြုပုံအချို့ကို [Microsoft docs ရှိ Azure Maps documentation](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* ဖြင့် မြေပုံရေးဆွဲခြင်းနှင့် လမ်းမှတ်များအကြောင်း ပိုမိုလေ့လာပါ။ [Microsoft Learn ရှိ Azure Maps ဖြင့် သင့်ပထမဆုံး လမ်းကြောင်းရှာဖွေရေး app ကို ဖန်တီးရန် ကိုယ်တိုင်လေ့လာနိုင်သော သင်ခန်းစာ module](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## တာဝန်

[သင့် app ကို deploy လုပ်ပါ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->