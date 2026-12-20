# တည်နေရာဒေတာကို မြင်သာအောင် ပြသခြင်း

![ဤသင်ခန်းစာ၏ အကျဉ်းချုပ်ပုံဖော်ချက်](../../../../../translated_images/my/lesson-13.a259db1485021be7.webp)

> ပုံဖော်မှတ်စုကို ရေးဆွဲသူ [Nitya Narasimhan](https://github.com/nitya)။ ပိုမိုကြီးမားသောဗားရှင်းကို ကြည့်ရန် ပုံကို နှိပ်ပါ။

ဤဗီဒီယိုတွင် ဤသင်ခန်းစာ၌ လေ့လာမည့် ဝန်ဆောင်မှုဖြစ်သော IoT နှင့် Azure Maps အကြောင်း အကျဉ်းချုပ် ဖော်ပြထားသည်။

[![Azure Maps - Microsoft Azure လုပ်ငန်းသုံး တည်နေရာပလက်ဖောင်း](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ဗီဒီယိုကို ကြည့်ရန် အထက်ပါပုံကို နှိပ်ပါ

## သင်ခန်းစာမတိုင်မီ စာမေးပွဲ

[သင်ခန်းစာမတိုင်မီ စာမေးပွဲ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## နိဒါန်း

ပြီးခဲ့သည့်သင်ခန်းစာတွင် အာရုံခံကိရိယာများမှ GPS ဒေတာကို cloud ရှိ သိုလှောင်မှုကွန်တိန်နာတစ်ခုသို့ serverless code ကို အသုံးပြု၍ မည်သို့ပို့ဆောင်သိမ်းဆည်းရမည်ကို သင်လေ့လာခဲ့သည်။ ယခုအခါ ထိုတည်နေရာအမှတ်များကို Azure မြေပုံပေါ်တွင် မည်သို့မြင်သာအောင် ပြသရမည်ကို လေ့လာမည်။ ဝဘ်စာမျက်နှာတစ်ခုတွင် မြေပုံဖန်တီးပုံ၊ GeoJSON ဒေတာဖော်မတ်အကြောင်းနှင့် ဖမ်းယူထားသော GPS အမှတ်အားလုံးကို မြေပုံပေါ်တွင် နေရာချရန် ၎င်းကို အသုံးပြုပုံတို့ကို သင်ယူမည်။

ဤသင်ခန်းစာတွင် အောက်ပါတို့ကို လေ့လာမည်-

* [ဒေတာမြင်သာအောင် ပြသခြင်းဆိုသည်မှာ အဘယ်နည်း](#what-is-data-visualization)
* [မြေပုံဝန်ဆောင်မှုများ](#map-services)
* [Azure Maps အရင်းအမြစ်တစ်ခု ဖန်တီးခြင်း](#create-an-azure-maps-resource)
* [ဝဘ်စာမျက်နှာတွင် မြေပုံပြသခြင်း](#show-a-map-on-a-web-page)
* [GeoJSON ဖော်မတ်](#the-geojson-format)
* [GeoJSON ကို အသုံးပြု၍ မြေပုံပေါ်တွင် GPS ဒေတာနေရာချခြင်း](#plot-gps-data-on-a-map-using-geojson)

> 💁 ဤသင်ခန်းစာတွင် HTML နှင့် JavaScript အနည်းငယ် ပါဝင်မည်။ HTML နှင့် JavaScript ကို အသုံးပြု၍ ဝဘ်ဖွံ့ဖြိုးရေးအကြောင်း ပိုမိုလေ့လာလိုပါက [စတင်လေ့လာသူများအတွက် ဝဘ်ဖွံ့ဖြိုးရေး](https://github.com/microsoft/Web-Dev-For-Beginners).

## ဒေတာမြင်သာအောင် ပြသခြင်းဆိုသည်မှာ အဘယ်နည်း

အမည်အတိုင်းပင် ဒေတာမြင်သာအောင် ပြသခြင်းဆိုသည်မှာ လူသားများ နားလည်ရလွယ်ကူစေမည့် နည်းလမ်းများဖြင့် ဒေတာကို မြင်သာအောင် ဖော်ပြခြင်းဖြစ်သည်။ ၎င်းကို ဇယားများ၊ ဂရပ်များနှင့် ဆက်စပ်လေ့ရှိသော်လည်း ဒေတာကို ပိုမိုနားလည်စေရုံသာမက ဆုံးဖြတ်ချက်များချနိုင်ရန် ကူညီပေးသည့် ရုပ်ပုံပုံစံဖြင့် ဖော်ပြသည့် မည်သည့်နည်းလမ်းမဆို ပါဝင်သည်။

ရိုးရှင်းသော ဥပမာတစ်ခုအနေဖြင့်၊ လယ်ယာစီမံကိန်းတွင် မြေဆီလွှာစိုထိုင်းဆ တိုင်းတာချက်များကို ဖမ်းယူခဲ့သည်။ ၂၀၂၁ ခုနှစ် ဇွန်လ ၁ ရက်နေ့တွင် တစ်နာရီတစ်ကြိမ် ဖမ်းယူထားသော မြေဆီလွှာစိုထိုင်းဆဒေတာဇယားသည် အောက်ပါအတိုင်း ဖြစ်နိုင်သည်-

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

လူတစ်ဦးအနေဖြင့် ထိုဒေတာကို နားလည်ရန် ခက်ခဲနိုင်သည်။ အဓိပ္ပာယ်မရှိသော ကိန်းဂဏန်းများသာ တန်းစီနေသည်။ ဤဒေတာကို မြင်သာအောင် ပြသရန် ပထမဆုံးအဆင့်အနေဖြင့် မျဉ်းဂရပ်ပေါ်တွင် ရေးဆွဲနိုင်သည်-

![အထက်ပါဒေတာ၏ မျဉ်းဂရပ်](../../../../../translated_images/my/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

မြေဆီလွှာစိုထိုင်းဆတိုင်းတာချက် ၄၅၀ ရောက်သောအခါ အလိုအလျောက်ရေလောင်းစနစ် စတင်လည်ပတ်ခဲ့သည့်အချိန်ကို ပြသရန် မျဉ်းတစ်ကြောင်း ထပ်ထည့်ခြင်းဖြင့် ဤဂရပ်ကို ပိုမိုပြည့်စုံစေနိုင်သည်-

![၄၅၀ တွင် မျဉ်းတစ်ကြောင်းပါသော မြေဆီလွှာစိုထိုင်းဆ မျဉ်းဂရပ်](../../../../../translated_images/my/chart-soil-moisture-relay.fbb391236d34a64d.webp)

ဤဂရပ်က မြေဆီလွှာစိုထိုင်းဆအဆင့်များကိုသာမက ရေလောင်းစနစ် စတင်လည်ပတ်ခဲ့သည့် အချိန်များကိုပါ လျင်မြန်စွာ ပြသပေးသည်။

ဒေတာကို မြင်သာအောင် ပြသရန် ဂရပ်များသာ အသုံးပြုရသည့် ကိရိယာများ မဟုတ်ပါ။ ရာသီဥတုကို ခြေရာခံသည့် IoT စက်များတွင် မိုးအုံ့သည့်နေ့များအတွက် တိမ်ပုံ၊ မိုးရွာသည့်နေ့များအတွက် မိုးတိမ်ပုံ စသည့် သင်္ကေတများဖြင့် ရာသီဥတုအခြေအနေကို မြင်သာအောင် ဖော်ပြသည့် ဝဘ်အက်ပ်များ သို့မဟုတ် မိုဘိုင်းအက်ပ်များ ရှိနိုင်သည်။ ဒေတာကို မြင်သာအောင် ပြသရန် နည်းလမ်းများစွာရှိပြီး အချို့မှာ တည်ငြိမ်လေးနက်သလို အချို့မှာ ပျော်စရာကောင်းသည်။

✅ ဒေတာကို မြင်သာအောင် ပြသထားသည်ကို သင်မြင်ဖူးသည့် နည်းလမ်းများကို စဉ်းစားကြည့်ပါ။ မည်သည့်နည်းလမ်းများက အရှင်းလင်းဆုံးဖြစ်ပြီး ဆုံးဖြတ်ချက်များကို အမြန်ဆုံးချနိုင်ရန် ကူညီပေးခဲ့သနည်း။

အကောင်းဆုံး မြင်သာအောင်ပြသမှုများသည် လူသားများကို ဆုံးဖြတ်ချက်များ အလျင်အမြန်ချနိုင်စေသည်။ ဥပမာအားဖြင့် စက်မှုစက်ပစ္စည်းများမှ တိုင်းတာချက်အမျိုးမျိုးကို ပြသသည့် မီတာများစွာကို တန်းစီထားခြင်းသည် နားလည်ရန် ခက်ခဲသော်လည်း ပြဿနာတစ်ခုခုဖြစ်သောအခါ အနီရောင်မီး မှိတ်တုတ်မှိတ်တုတ် လင်းလာခြင်းက လူတစ်ဦးအား ဆုံးဖြတ်ချက်ချနိုင်စေသည်။ တစ်ခါတစ်ရံ အကောင်းဆုံး မြင်သာအောင်ပြသမှုမှာ မှိတ်တုတ်မှိတ်တုတ် လင်းနေသော မီးတစ်လုံးဖြစ်သည်။!

GPS ဒေတာနှင့် အလုပ်လုပ်ရာတွင် ဒေတာကို မြေပုံပေါ်တွင် နေရာချပြခြင်းသည် အရှင်းလင်းဆုံး မြင်သာအောင်ပြသမှု ဖြစ်နိုင်သည်။ ဥပမာအားဖြင့် ပို့ဆောင်ရေးထရပ်ကားများကို ပြသသည့် မြေပုံသည် ကုန်စည်ကိုင်တွယ်ရေးစက်ရုံရှိ အလုပ်သမားများအား ထရပ်ကားများ မည်သည့်အချိန်တွင် ရောက်လာမည်ကို သိနိုင်စေသည်။ ဤမြေပုံတွင် ထရပ်ကားများ၏ လက်ရှိတည်နေရာကိုသာမက ထရပ်ကားအတွင်းရှိ ပစ္စည်းများအကြောင်းကိုပါ ဖော်ပြထားပါက စက်ရုံရှိ အလုပ်သမားများက ကြိုတင်စီစဉ်နိုင်သည်။ အအေးခန်းသုံး ထရပ်ကားတစ်စီး အနီးအနားတွင် ရှိနေသည်ကို တွေ့ပါက အအေးခန်းထဲတွင် နေရာပြင်ဆင်ထားနိုင်သည်။

## မြေပုံဝန်ဆောင်မှုများ

မြေပုံများနှင့် အလုပ်လုပ်ခြင်းသည် စိတ်ဝင်စားဖွယ်ကောင်းပြီး Bing Maps၊ Leaflet၊ Open Street Maps နှင့် Google Maps ကဲ့သို့ ရွေးချယ်စရာများစွာ ရှိသည်။ ဤသင်ခန်းစာတွင် [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) အကြောင်းနှင့် GPS ဒေတာကို မည်သို့ပြသနိုင်သည်ကို လေ့လာမည်။

![Azure Maps လိုဂို](../../../../../translated_images/my/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps သည် “ဝဘ်နှင့် မိုဘိုင်းအက်ပ်များအတွက် ပထဝီဝင်ဆိုင်ရာ အကြောင်းအရာများကို ပံ့ပိုးပေးရန် အသစ်လွင်သော မြေပုံဒေတာကို အသုံးပြုသည့် ပထဝီဝင်ဆိုင်ရာ ဝန်ဆောင်မှုများနှင့် SDK များ စုစည်းမှု” ဖြစ်သည်။ ဆော့ဖ်ဝဲရေးသားသူများအား အကြံပြုထားသော ယာဉ်ကြောလမ်းကြောင်းများ ပံ့ပိုးပေးခြင်း၊ ယာဉ်ကြောဖြစ်ရပ်များအကြောင်း အချက်အလက်ပေးခြင်း၊ အဆောက်အအုံအတွင်း လမ်းညွှန်ခြင်း၊ ရှာဖွေနိုင်စွမ်း၊ အမြင့်ဆိုင်ရာအချက်အလက်၊ မိုးလေဝသဝန်ဆောင်မှုများနှင့် အခြားအရာများကို လုပ်ဆောင်နိုင်သည့် လှပ၍ အပြန်အလှန်တုံ့ပြန်နိုင်သော မြေပုံများ ဖန်တီးရန် ကိရိယာများ ပံ့ပိုးပေးထားသည်။

✅ အချို့သော [မြေပုံရေးဆွဲခြင်းဆိုင်ရာ ကုဒ်နမူနာများ](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

မြေပုံများကို အလွတ်မျက်နှာပြင်၊ tile များ၊ ဂြိုဟ်တုဓာတ်ပုံများ၊ လမ်းများ ထပ်ဆင့်ပြသထားသော ဂြိုဟ်တုဓာတ်ပုံများ၊ မီးခိုးရောင်အဆင့်အမျိုးမျိုးရှိ မြေပုံများ၊ အမြင့်ကိုပြသရန် အရိပ်ထည့်ထားသော မြေပုံများ၊ ညမြင်ကွင်းမြေပုံများနှင့် အလင်းအမှောင်ကွာခြားမှုမြင့်သော မြေပုံများအဖြစ် ပြသနိုင်သည်။ မြေပုံများကို [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)နှင့် ပေါင်းစည်းခြင်းဖြင့် အချိန်နှင့်တစ်ပြေးညီ အပ်ဒိတ်များ ရယူနိုင်သည်။ ဖိဆွဲခြင်း၊ ဆွဲရွှေ့ခြင်းနှင့် နှိပ်ခြင်းကဲ့သို့သော ဖြစ်ရပ်များကို မြေပုံက တုံ့ပြန်စေရန် ထိန်းချုပ်မှုအမျိုးမျိုးကို ဖွင့်ပေးခြင်းဖြင့် မြေပုံ၏ အပြုအမူနှင့် အသွင်အပြင်ကို ထိန်းချုပ်နိုင်သည်။ မြေပုံ၏ အသွင်အပြင်ကို ထိန်းချုပ်ရန် စက်ဝိုင်းများ၊ မျဉ်းများ၊ ဗဟုဂံများ၊ အပူမြေပုံများနှင့် အခြားအရာများ ပါဝင်သော အလွှာများကို ထည့်နိုင်သည်။ မည်သည့်မြေပုံပုံစံကို အသုံးပြုမည်ဆိုသည်မှာ သင်ရွေးချယ်သည့် SDK ပေါ်မူတည်သည်။

Azure Maps API များကို ၎င်း၏ [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)၊ ၎င်း၏ [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)သို့မဟုတ် မိုဘိုင်းအက်ပ်တစ်ခု တည်ဆောက်နေပါက ၎င်း၏ [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

တို့ကို အသုံးပြု၍ ရယူနိုင်သည်။ ဤသင်ခန်းစာတွင် ဝဘ် SDK ကို အသုံးပြုပြီး မြေပုံတစ်ခု ရေးဆွဲကာ သင့်အာရုံခံကိရိယာ၏ GPS တည်နေရာလမ်းကြောင်းကို ပြသမည်။

## Azure Maps အရင်းအမြစ်တစ်ခု ဖန်တီးခြင်း

ပထမဆုံးအနေဖြင့် Azure Maps အကောင့်တစ်ခု ဖန်တီးပါ။

### လုပ်ငန်းတာဝန် - Azure Maps အရင်းအမြစ်တစ်ခု ဖန်တီးခြင်း

1. သင့် `gps-sensor` အရင်းအမြစ်အုပ်စုထဲတွင် Azure Maps အရင်းအမြစ်တစ်ခု ဖန်တီးရန် Terminal သို့မဟုတ် Command Prompt မှ အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    ဤ command သည် Azure Maps အရင်းအမြစ်တစ်ခုကို အမည် `gps-sensor`ဖြင့် ဖန်တီးပေးမည်။ အသုံးပြုမည့် tier သည် `S1`ဖြစ်ပြီး ၎င်းသည် အခပေး tier ဖြစ်သည်။ အင်္ဂါရပ်အမျိုးမျိုး ပါဝင်သော်လည်း အခမဲ့ခေါ်ဆိုမှုများကို ရက်ရောစွာ ပေးထားသည်။

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. မြေပုံအရင်းအမြစ်အတွက် API key တစ်ခု လိုအပ်မည်။ ဤ key ကို ရယူရန် အောက်ပါ command ကို အသုံးပြုပါ-

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    ကူးယူထားပါ `PrimaryKey` တန်ဖိုးကို။

## ဝဘ်စာမျက်နှာတွင် မြေပုံပြသခြင်း

ယခု နောက်တစ်ဆင့်အနေဖြင့် ဝဘ်စာမျက်နှာတစ်ခုတွင် သင့်မြေပုံကို ပြသနိုင်သည်။ သင့်ဝဘ်အက်ပ်ငယ်အတွက် `html` ဖိုင်တစ်ဖိုင်တည်းကိုသာ အသုံးပြုမည်။ သို့သော် ထုတ်လုပ်ရေး သို့မဟုတ် အဖွဲ့လိုက်လုပ်ဆောင်သည့် ပတ်ဝန်းကျင်တွင် သင့်ဝဘ်အက်ပ်၌ အစိတ်အပိုင်းများ ပိုမိုပါဝင်နိုင်ကြောင်း သတိပြုပါ။!

### လုပ်ငန်းတာဝန် - ဝဘ်စာမျက်နှာတွင် မြေပုံပြသခြင်း

1. သင့်ကွန်ပျူတာရှိ ဖိုဒါတစ်ခုတွင် index.html ဟု အမည်ပေးထားသော ဖိုင်တစ်ဖိုင် ဖန်တီးပါ။ မြေပုံတစ်ခု ထည့်သွင်းရန် HTML markup ကို ထည့်ပါ-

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

    မြေပုံသည် `myMap` `div`ထဲတွင် တင်လာမည်။ စတိုင်အချို့ကြောင့် ၎င်းသည် စာမျက်နှာ၏ အကျယ်နှင့် အမြင့်တစ်လျှောက် ပြသမည်ဖြစ်သည်။

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. ဖွင့်သည့် `<head>` tag အောက်တွင် မြေပုံပြသမှုကို ထိန်းချုပ်ရန် ပြင်ပ stylesheet တစ်ခုနှင့် ၎င်း၏ အပြုအမူကို စီမံရန် Web SDK မှ ပြင်ပ script တစ်ခုကို ထည့်ပါ-

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    ဤ stylesheet တွင် မြေပုံ၏ အသွင်အပြင်ဆိုင်ရာ ဆက်တင်များ ပါဝင်ပြီး script ဖိုင်တွင် မြေပုံကို တင်ရန် ကုဒ်ပါဝင်သည်။ ဤကုဒ်ကို ထည့်ခြင်းသည် C++ header ဖိုင်များ ထည့်သွင်းခြင်း သို့မဟုတ် Python module များကို import လုပ်ခြင်းနှင့် ဆင်တူသည်။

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

    အစားထိုးပါ `<subscription_key>` သင့် Azure Maps အကောင့်အတွက် API key ဖြင့် အစားထိုးပါ။

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/my/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 ဝဘ်အက်ပ်များကို စက်တွင်း၌ အသုံးပြုရန် ပိုမိုကောင်းမွန်သောနည်းလမ်းမှာ [http-server](https://www.npmjs.com/package/http-server)ကို ထည့်သွင်းခြင်းဖြစ်သည်။ ဤကိရိယာကို အသုံးမပြုမီ [node.js](https://nodejs.org/) နှင့် [npm](https://www.npmjs.com/) တို့ကို ထည့်သွင်းထားရမည်။ ထိုကိရိယာများကို ထည့်သွင်းပြီးပါက သင့် `index.html` ဖိုင်ရှိရာ တည်နေရာသို့ သွားပြီး `http-server`ဟု ရိုက်ထည့်နိုင်သည်။ ထို့နောက် ဝဘ်အက်ပ်သည် စက်တွင်း web server ပေါ်တွင် ပွင့်လာမည်။ [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ဖော်မတ်

ယခု မြေပုံကို ပြသနေသည့် ဝဘ်အက်ပ်ကို ပြင်ဆင်ပြီးဖြစ်သဖြင့် သိုလှောင်မှုအကောင့်မှ GPS ဒေတာကို ထုတ်ယူပြီး မြေပုံပေါ်ရှိ အမှတ်အသားအလွှာတစ်ခုတွင် ပြသရန် လိုအပ်သည်။ ထိုသို့မလုပ်မီ Azure Maps က လိုအပ်သော [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ဖော်မတ်ကို လေ့လာကြည့်ကြစို့။

[GeoJSON](https://geojson.org/) သည် ပထဝီဝင်ဆိုင်ရာ ဒေတာများကို ကိုင်တွယ်ရန် အထူးဖော်မတ်ပြုလုပ်ထားသော JSON သတ်မှတ်ချက်ဆိုင်ရာ အဖွင့်စံတစ်ခုဖြစ်သည်။ နမူနာဒေတာများကို [geojson.io](https://geojson.io)တွင် စမ်းသပ်ခြင်းဖြင့် ၎င်းအကြောင်း လေ့လာနိုင်ပြီး ၎င်းသည် GeoJSON ဖိုင်များတွင် အမှားရှာရန်လည်း အသုံးဝင်သော ကိရိယာဖြစ်သည်။

နမူနာ GeoJSON ဒေတာသည် အောက်ပါအတိုင်း ဖြစ်သည်-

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

အထူးစိတ်ဝင်စားစရာမှာ ဒေတာကို `Feature` တစ်ခုအတွင်း `FeatureCollection`အဖြစ် အဆင့်ဆင့် ထည့်သွင်းထားပုံဖြစ်သည်။ ထိုအရာဝတ္ထုအတွင်းတွင် `geometry` ကို `coordinates` က လတ္တီတွဒ်နှင့် လောင်ဂျီတွဒ်ကို ဖော်ပြထားသည်။

✅ သင့် GeoJSON ကို တည်ဆောက်သည့်အခါ အရာဝတ္ထုအတွင်းရှိ `latitude` နှင့် `longitude` တို့၏ အစီအစဉ်ကို သတိပြုပါ။ မဟုတ်ပါက သင့်အမှတ်များသည် သင့်လျော်သည့်နေရာတွင် ပေါ်လာမည်မဟုတ်ပါ။! GeoJSON သည် အမှတ်များအတွက် ဒေတာကို `lon,lat` အစီအစဉ်အတိုင်း မျှော်လင့်ထားပြီး `lat,lon`.

`Geometry` တွင် အမျိုးအစားအမျိုးမျိုး ရှိနိုင်သည်။ ဥပမာအားဖြင့် အမှတ်တစ်ခုတည်း သို့မဟုတ် ဗဟုဂံတစ်ခု ဖြစ်နိုင်သည်။ ဤဥပမာတွင် လောင်ဂျီတွဒ်နှင့် လတ္တီတွဒ်ဟူသော ကိုဩဒိနိတ်နှစ်ခု သတ်မှတ်ထားသည့် အမှတ်တစ်ခုဖြစ်သည်။

✅ Azure Maps သည် စံ GeoJSON အပြင် [တိုးမြှင့်ထားသော အင်္ဂါရပ်များ](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) ကိုလည်း ပံ့ပိုးပေးပြီး စက်ဝိုင်းများနှင့် အခြားပုံသဏ္ဌာန်များ ရေးဆွဲနိုင်သည်။

## GeoJSON ကို အသုံးပြု၍ မြေပုံပေါ်တွင် GPS ဒေတာနေရာချခြင်း

ယခု ယခင်သင်ခန်းစာတွင် တည်ဆောက်ခဲ့သော သိုလှောင်မှုထဲမှ ဒေတာကို ရယူအသုံးပြုရန် အသင့်ဖြစ်ပါပြီ။ သတိပေးချက်အနေဖြင့် ၎င်းကို blob storage ထဲတွင် ဖိုင်အများအပြားအဖြစ် သိမ်းဆည်းထားသောကြောင့် ဖိုင်များကို ရယူပြီး Azure Maps အသုံးပြုနိုင်ရန် ၎င်းတို့ကို parse လုပ်ရန် လိုအပ်မည်။

### လုပ်ငန်းတာဝန် - ဝဘ်စာမျက်နှာမှ ဝင်ရောက်အသုံးပြုနိုင်ရန် သိုလှောင်မှုကို ပြင်ဆင်ခြင်း

ဒေတာကို ရယူရန် သင့်သိုလှောင်မှုသို့ ခေါ်ဆိုမှု ပြုလုပ်ပါက ဘရောက်ဇာ၏ ကွန်ဆိုးလ်တွင် အမှားများ ပေါ်လာသည်ကို တွေ့ရပြီး အံ့ဩမိနိုင်သည်။ အကြောင်းမှာ ခွင့်ပြုချက်များကို သတ်မှတ်ရန် လိုအပ်သောကြောင့်ဖြစ်သည် [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ကို ဤသိုလှောင်မှုတွင် သတ်မှတ်ပေးမှသာ ပြင်ပ web app များက ၎င်း၏ဒေတာကို ဖတ်ရှုနိုင်မည်ဖြစ်သည်။

> 🎓 CORS သည် "Cross-Origin Resource Sharing" ၏ အတိုကောက်ဖြစ်ပြီး လုံခြုံရေးအကြောင်းပြချက်များကြောင့် Azure တွင် ပုံမှန်အားဖြင့် အတိအလင်း သတ်မှတ်ပေးရန် လိုအပ်သည်။ ၎င်းက သင်မမျှော်လင့်ထားသော ဝဘ်ဆိုက်များကို သင့်ဒေတာကို ဝင်ရောက်အသုံးပြုခြင်းမှ တားဆီးပေးသည်။

1. CORS ကို ဖွင့်ရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    ကို အစားထိုးပါ `<storage_name>` ကို သင့်သိုလှောင်မှုအကောင့်အမည်ဖြင့် အစားထိုးပါ။ `<key1>` ကို သင့်သိုလှောင်မှုအကောင့်၏ account key ဖြင့် အစားထိုးပါ။

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### လုပ်ငန်းတာဝန် - သိုလှောင်မှုမှ GPS ဒေတာကို ဖတ်ယူပါ

1. ၏ အကြောင်းအရာတစ်ခုလုံးကို အစားထိုးပါ `init` function ကို အောက်ပါကုဒ်ဖြင့် အစားထိုးပါ-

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

    ကို အစားထိုးပါ `<storage_name>` ကို သင့်သိုလှောင်မှုအကောင့်အမည်ဖြင့် အစားထိုးပါ။ `<subscription_key>` ကို သင့် Azure Maps အကောင့်၏ API key ဖြင့် အစားထိုးပါ။

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. ကို ထည့်ပါ `loadJSON` function ကို သင့် script block ထဲရှိ `init` function ၏ အောက်တွင် ထည့်ပါ-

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

    ဤ function ကို fetch လုပ်ငန်းစဉ်က ခေါ်ဆိုပြီး JSON ဒေတာကို ခွဲခြမ်းစိတ်ဖြာကာ geoJSON အဖြစ် လောင်ဂျီကျုနှင့် လတ္တီကျု ကိုဩဒိနိတ်များအဖြစ် ဖတ်ရှုနိုင်ရန် ပြောင်းလဲပေးသည်။
    ခွဲခြမ်းစိတ်ဖြာပြီးသည်နှင့် ဒေတာကို geoJSON `Feature`. ၏ အစိတ်အပိုင်းအဖြစ် သတ်မှတ်ပေးသည်။ ထို့နောက် မြေပုံကို စတင်ပြင်ဆင်ပြီး သင့်ဒေတာက ပုံဖော်ထားသည့် လမ်းကြောင်းတစ်လျှောက်တွင် ပူဖောင်းငယ်များ ပေါ်လာမည်-

1. HTML စာမျက်နှာကို သင့်ဘရောက်ဇာတွင် ဖွင့်ပါ။ ၎င်းသည် မြေပုံကို ဖွင့်ပြီး သိုလှောင်မှုမှ GPS ဒေတာအားလုံးကို ဖတ်ယူကာ မြေပုံပေါ်တွင် ပုံဖော်ပေးမည်။

    ![Seattle အနီးရှိ Saint Edward State Park ၏ မြေပုံတွင် ပန်းခြံ၏ အစွန်းတစ်လျှောက် လမ်းကြောင်းကို ပြသထားသော စက်ဝိုင်းများ](../../../../../translated_images/my/map-path.896832e72dc696ff.webp)

> 💁 ဤကုဒ်ကို [code](../../../../../3-transport/lessons/3-visualize-location-data/code) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

---

## 🚀 စိန်ခေါ်မှု

မြေပုံပေါ်တွင် အမှတ်အသားများအဖြစ် တည်ငြိမ်သောဒေတာကို ပြသနိုင်ခြင်းက အသုံးဝင်သည်။ အချိန်တံဆိပ်ပါသော json ဖိုင်များကို အသုံးပြုပြီး အမှတ်အသားများ၏ လမ်းကြောင်းကို အချိန်နှင့်အမျှ ပြသနိုင်ရန်၊ ကာတွန်းအကျိုးသက်ရောက်မှု ထည့်သွင်းကာ ဤ web app ကို မြှင့်တင်နိုင်မလား။ ဤတွင် မြေပုံများတွင် ကာတွန်းအကျိုးသက်ရောက်မှု အသုံးပြုထားသော [နမူနာအချို့](https://azuremapscodesamples.azurewebsites.net/) ကို ကြည့်ပါ။

## သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်း

[သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်း](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## ပြန်လည်သုံးသပ်ခြင်းနှင့် ကိုယ်တိုင်လေ့လာခြင်း

IoT စက်ပစ္စည်းများနှင့် အလုပ်လုပ်ရာတွင် Azure Maps သည် အထူးအသုံးဝင်သည်။

* အသုံးပြုမှုအချို့ကို [Microsoft docs ရှိ Azure Maps documentation](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* မြေပုံရေးဆွဲခြင်းနှင့် လမ်းကြောင်းမှတ်တိုင်များအကြောင်း ပိုမိုလေ့လာရန် [Microsoft Learn ရှိ Azure Maps ဖြင့် သင့်ပထမဆုံး လမ်းကြောင်းရှာဖွေရေး app ကို ဖန်တီးခြင်း ကိုယ်တိုင်လေ့လာရေး မော်ဂျူး](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## တာဝန်

[သင့် app ကို ဖြန့်ချိပါ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->