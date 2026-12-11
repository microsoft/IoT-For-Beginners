# Geofences

![ဤသင်ခန်းစာ၏ ပုံကြမ်းအကျဉ်းချုပ်](../../../../../translated_images/my/lesson-14.63980c5150ae3c15.webp)

> ပုံကြမ်းရေးဆွဲသူ [Nitya Narasimhan](https://github.com/nitya)။ ပိုမိုကြီးမားသောပုံကို ကြည့်ရန် ပုံကိုနှိပ်ပါ။

ဤဗီဒီယိုတွင် geofence များနှင့် Azure Maps တွင် ၎င်းတို့ကို အသုံးပြုပုံတို့ကို အကျဉ်းချုပ်ဖော်ပြထားပြီး၊ ဤသင်ခန်းစာတွင် အောက်ပါအကြောင်းအရာများကို လေ့လာပါမည်-

[![Microsoft Developer IoT ရှိုးမှ Azure Maps ကို အသုံးပြုသည့် Geofencing](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 ဗီဒီယိုကြည့်ရန် အပေါ်ရှိပုံကို နှိပ်ပါ

## သင်ခန်းစာမစမီ မေးခွန်းများ

[သင်ခန်းစာမစမီ မေးခွန်းများ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## မိတ်ဆက်

ပြီးခဲ့သော သင်ခန်းစာ ၃ ခုတွင် သင့်ခြံမှ ကုန်ထုတ်လုပ်ရေးစက်ရုံသို့ သီးနှံများ သယ်ဆောင်သည့် ထရပ်ကားများ၏ တည်နေရာကို ရှာဖွေရန် IoT ကို အသုံးပြုခဲ့သည်။ GPS ဒေတာကို မှတ်တမ်းတင်ပြီး သိမ်းဆည်းရန် cloud သို့ ပေးပို့ကာ မြေပုံပေါ်တွင် မြင်သာအောင် ပြသခဲ့သည်။ သင့်ထောက်ပံ့ရေးကွင်းဆက်၏ ထိရောက်မှုကို မြှင့်တင်ရန် နောက်တစ်ဆင့်မှာ ထရပ်ကားတစ်စီး ကုန်ထုတ်လုပ်ရေးစက်ရုံသို့ ရောက်လုနီးပါးဖြစ်သည့်အခါ သတိပေးချက်ရယူရန်ဖြစ်သည်။ ထိုသို့ဖြင့် ယာဉ်ရောက်လာသည်နှင့် ချက်ချင်းချရန် လိုအပ်သော အဖွဲ့သည် forklift များနှင့် အခြားကိရိယာများကို အဆင်သင့်ပြင်ဆင်ထားနိုင်မည်ဖြစ်သည်။ ဤနည်းအားဖြင့် ကုန်ပစ္စည်းများကို လျင်မြန်စွာ ချနိုင်ပြီး ထရပ်ကားနှင့် ယာဉ်မောင်းတို့ကို စောင့်ဆိုင်းခိုင်းထားရသည့်အတွက် ငွေပေးချေရန် မလိုတော့ပါ။

ဤသင်ခန်းစာတွင် geofence များအကြောင်း—ဥပမာ ကုန်ထုတ်လုပ်ရေးစက်ရုံမှ ကားမောင်းသွားလျှင် ၂ မိနစ်ခန့်အတွင်း ရောက်နိုင်သော နေရာကဲ့သို့ သတ်မှတ်ထားသည့် ပထဝီဝင်ဒေသများအကြောင်း—နှင့် GPS ကိုဩဒိနိတ်များသည် geofence အတွင်း သို့မဟုတ် အပြင်တွင် ရှိမရှိ စမ်းသပ်ပုံတို့ကို လေ့လာပါမည်။ ထို့ကြောင့် သင့် GPS အာရုံခံကိရိယာသည် နေရာတစ်ခုသို့ ရောက်ရှိလာခြင်း သို့မဟုတ် ထွက်ခွာသွားခြင်း ရှိမရှိ သိနိုင်ပါမည်။

ဤသင်ခန်းစာတွင် အောက်ပါအကြောင်းအရာများကို လေ့လာပါမည်-

* [Geofence များဆိုသည်မှာ အဘယ်နည်း](#what-are-geofences)
* [Geofence တစ်ခု သတ်မှတ်ခြင်း](#defining-a-geofence)
* [အမှတ်များကို geofence တစ်ခုနှင့် စမ်းသပ်ခြင်း](#testing-points-against-a-geofence)
* [Serverless ကုဒ်မှ geofence များကို အသုံးပြုခြင်း](#use-geofences-from-serverless-code)

> 🗑 ဤသည်မှာ ဤပရောဂျက်၏ နောက်ဆုံးသင်ခန်းစာဖြစ်သောကြောင့်၊ ဤသင်ခန်းစာနှင့် လုပ်ငန်းတာဝန်ကို ပြီးမြောက်ပြီးနောက် သင့် cloud ဝန်ဆောင်မှုများကို ရှင်းလင်းရန် မမေ့ပါနှင့်။ လုပ်ငန်းတာဝန်ကို ပြီးမြောက်ရန် ထိုဝန်ဆောင်မှုများ လိုအပ်မည်ဖြစ်သောကြောင့်၊ အရင်ဆုံး လုပ်ငန်းတာဝန်ကို ပြီးအောင်လုပ်ပါ။
>
> လိုအပ်ပါက [သင့်ပရောဂျက်ကို ရှင်းလင်းရန် လမ်းညွှန်](../../../clean-up.md) တွင် လုပ်ဆောင်ပုံညွှန်ကြားချက်များကို ကြည့်ပါ။

## Geofence များဆိုသည်မှာ အဘယ်နည်း

Geofence ဆိုသည်မှာ လက်တွေ့ကမ္ဘာရှိ ပထဝီဝင်ဒေသတစ်ခုကို ဝန်းရံသတ်မှတ်ထားသော အတုနယ်နိမိတ်တစ်ခုဖြစ်သည်။ Geofence များကို အမှတ်တစ်ခုနှင့် အချင်းဝက်တစ်ခုဖြင့် သတ်မှတ်ထားသည့် စက်ဝိုင်းများအဖြစ် သတ်မှတ်နိုင်သည် (ဥပမာ အဆောက်အအုံတစ်ခုကို ဗဟိုပြု၍ အကျယ် ၁၀၀ မီတာရှိသော စက်ဝိုင်းတစ်ခု)သို့မဟုတ် ကျောင်းဇုန်၊ မြို့နယ်နိမိတ်၊ တက္ကသိုလ် သို့မဟုတ် ရုံးဝင်းကဲ့သို့ ဧရိယာတစ်ခုကို လွှမ်းခြုံထားသည့် ပုံတူဂံတစ်ခုအဖြစ် သတ်မှတ်နိုင်သည်။

![Microsoft ကုမ္ပဏီဆိုင်တစ်ဝိုက်ရှိ စက်ဝိုင်းပုံ geofence နှင့် Microsoft အနောက်ဘက်ဝင်းတစ်ဝိုက်ရှိ ပုံတူဂံ geofence ဥပမာအချို့](../../../../../translated_images/my/geofence-examples.172fbc534665769f.webp)

> 💁 သတိမထားမိဘဲ geofence များကို သင် အသုံးပြုဖူးနိုင်သည်။ iOS Reminders အက်ပ် သို့မဟုတ် Google Keep တွင် တည်နေရာအပေါ် အခြေခံပြီး သတိပေးချက်တစ်ခု သတ်မှတ်ဖူးပါက geofence ကို အသုံးပြုဖူးခြင်းဖြစ်သည်။ ဤအက်ပ်များသည် ပေးထားသော တည်နေရာအပေါ် အခြေခံ၍ geofence တစ်ခု သတ်မှတ်ပေးပြီး သင့်ဖုန်းက geofence အတွင်းသို့ ဝင်လာသည့်အခါ သတိပေးချက်ပေးပါမည်။

ယာဉ်တစ်စီးသည် geofence တစ်ခုအတွင်း သို့မဟုတ် အပြင်တွင် ရှိနေကြောင်း သိလိုသည့် အကြောင်းရင်းများစွာ ရှိပါသည်-

* ကုန်ချရန် ပြင်ဆင်ခြင်း - ယာဉ်တစ်စီး နေရာသို့ ရောက်ရှိလာကြောင်း အသိပေးချက်ရရှိပါက အဖွဲ့တစ်ဖွဲ့သည် ယာဉ်ပေါ်မှ ကုန်ပစ္စည်းများချရန် အသင့်ပြင်ဆင်နိုင်ပြီး ယာဉ်စောင့်ဆိုင်းရသည့်အချိန်ကို လျှော့ချနိုင်သည်။ ၎င်းက ယာဉ်မောင်းတစ်ဦးအား စောင့်ဆိုင်းရချိန်နည်းပါးစွာဖြင့် တစ်ရက်အတွင်း ပို့ဆောင်မှုများ ပိုမိုပြုလုပ်နိုင်စေသည်။
* အခွန်စည်းမျဉ်းလိုက်နာမှု - နယူးဇီလန်ကဲ့သို့ နိုင်ငံအချို့တွင် ဒီဇယ်သုံးယာဉ်များအတွက် အများပြည်သူသုံးလမ်းများပေါ် မောင်းနှင်သည့်အခါမှသာ ယာဉ်အလေးချိန်အပေါ် အခြေခံ၍ လမ်းခွန်ကောက်ခံသည်။ Geofence များကို အသုံးပြုခြင်းဖြင့် ခြံများ သို့မဟုတ် သစ်ခုတ်ဧရိယာများကဲ့သို့ ကိုယ်ပိုင်လမ်းများနှင့် နှိုင်းယှဉ်ကာ အများပြည်သူသုံးလမ်းများပေါ်တွင် မောင်းနှင်ခဲ့သည့် ခရီးအကွာအဝေးကို ခြေရာခံနိုင်သည်။
* ခိုးယူမှုကို စောင့်ကြည့်ခြင်း - ယာဉ်တစ်စီးသည် ခြံတစ်ခုကဲ့သို့ သတ်မှတ်ထားသော နေရာတစ်ခုအတွင်းတွင်သာ ရှိနေသင့်သော်လည်း geofence မှ ထွက်သွားပါက ခိုးယူခံရခြင်း ဖြစ်နိုင်သည်။
* တည်နေရာဆိုင်ရာ စည်းမျဉ်းလိုက်နာမှု - လုပ်ငန်းခွင်၊ ခြံ သို့မဟုတ် စက်ရုံ၏ အချို့နေရာများသို့ ယာဉ်အချို့ကို ဝင်ခွင့်မပြုနိုင်ပါ။ ဥပမာ အော်ဂဲနစ်သီးနှံများ စိုက်ပျိုးသည့် လယ်ကွင်းများမှ ဓာတုမြေဩဇာနှင့် ပိုးသတ်ဆေး သယ်ဆောင်သော ယာဉ်များကို ဝေးဝေးထားခြင်းဖြစ်သည်။ Geofence အတွင်းသို့ ဝင်သွားပါက ယာဉ်သည် စည်းမျဉ်းကို လိုက်နာမှုမရှိတော့ဘဲ ယာဉ်မောင်းကို အသိပေးနိုင်သည်။

✅ Geofence များကို အသုံးပြုနိုင်သည့် အခြားနည်းလမ်းများကို စဉ်းစားမိပါသလား။

ပြီးခဲ့သောသင်ခန်းစာတွင် GPS ဒေတာကို မြင်သာအောင်ပြသရန် အသုံးပြုခဲ့သည့် Azure Maps ဝန်ဆောင်မှုတွင် geofence များကို သတ်မှတ်ပြီးနောက် အမှတ်တစ်ခုသည် geofence အတွင်း သို့မဟုတ် အပြင်တွင် ရှိမရှိ စမ်းသပ်နိုင်သည်။

## Geofence တစ်ခု သတ်မှတ်ခြင်း

ပြီးခဲ့သောသင်ခန်းစာတွင် မြေပုံသို့ ထည့်ခဲ့သော အမှတ်များကဲ့သို့ပင်၊ GeoJSON ကို အသုံးပြု၍ geofence များကို သတ်မှတ်သည်။ ဤကိစ္စတွင်၊ တန်ဖိုးများပါဝင်သော `FeatureCollection` တစ်ခု `Point` ဖြစ်မည့်အစား၊ `FeatureCollection` ပါဝင်သော `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

ပုံတူဂံပေါ်ရှိ အမှတ်တစ်ခုစီကို longitude နှင့် latitude တွဲဖက်တန်ဖိုးများအဖြစ် array တစ်ခုအတွင်း သတ်မှတ်ပြီး၊ ထိုအမှတ်များကို `coordinates`အဖြစ် သတ်မှတ်ထားသော array တစ်ခုအတွင်း ထည့်ထားသည်။ `Point` တွင်၊ ပြီးခဲ့သောသင်ခန်းစာရှိ `coordinates` သည် latitude နှင့် longitude တန်ဖိုး ၂ ခုပါသည့် array ဖြစ်ပြီး၊ `Polygon` အတွက်မူ longitude နှင့် latitude တန်ဖိုး ၂ ခုပါသည့် array များကို ထည့်ထားသော array တစ်ခုဖြစ်သည်။

> 💁 သတိရပါ၊ GeoJSON တွင် အမှတ်များအတွက် `longitude, latitude` ကို အသုံးပြုပြီး၊ `latitude, longitude`

ပုံတူဂံ၏ ကိုဩဒိနိတ် array တွင် ပုံတူဂံပေါ်ရှိ အမှတ်အရေအတွက်ထက် အမြဲတမ်း ၁ ခု ပိုပါသည်။ နောက်ဆုံးအမှတ်သည် ပထမအမှတ်နှင့် တူညီပြီး ပုံတူဂံကို ပိတ်ပေးသည်။ ဥပမာ စတုဂံတစ်ခုတွင် အမှတ် ၅ ခု ရှိမည်ဖြစ်သည်။

![ကိုဩဒိနိတ်များပါဝင်သော စတုဂံတစ်ခု](../../../../../translated_images/my/polygon-points.302193da381cb415.webp)

အထက်ပါပုံတွင် စတုဂံတစ်ခုရှိသည်။ ပုံတူဂံ၏ ကိုဩဒိနိတ်များသည် ဘယ်ဘက်အပေါ်ထောင့် 47,-122 မှ စတင်ပြီး၊ ညာဘက်သို့ 47,-121 သို့ ရွေ့ကာ၊ အောက်သို့ 46,-121 သို့ ရွေ့ပြီးနောက် ညာဘက်သို့ 46, -122 သို့ ရွေ့သည်။ ထို့နောက် စတင်ရာအမှတ် 47, -122 သို့ ပြန်တက်သည်။ ထိုသို့ဖြင့် ပုံတူဂံတွင် အမှတ် ၅ ခု—ဘယ်ဘက်အပေါ်ထောင့်၊ ညာဘက်အပေါ်ထောင့်၊ ညာဘက်အောက်ထောင့်၊ ဘယ်ဘက်အောက်ထောင့်နှင့် ပိတ်ရန်အတွက် ဘယ်ဘက်အပေါ်ထောင့်—ပါဝင်သည်။

✅ သင့်အိမ် သို့မဟုတ် ကျောင်းတစ်ဝိုက်တွင် GeoJSON ပုံတူဂံတစ်ခု ဖန်တီးကြည့်ပါ။ [GeoJSON.io](https://geojson.io/).

### လုပ်ငန်းတာဝန် - geofence တစ်ခု သတ်မှတ်ခြင်း

Azure Maps တွင် geofence တစ်ခုကို အသုံးပြုရန်၊ ၎င်းကို သင့် Azure Maps အကောင့်သို့ ဦးစွာ အပ်လုဒ်လုပ်ရမည်။ အပ်လုဒ်လုပ်ပြီးပါက geofence နှင့် အမှတ်တစ်ခုကို စမ်းသပ်ရန် အသုံးပြုနိုင်သည့် သီးသန့် ID တစ်ခုကို ရရှိမည်။ Azure Maps သို့ geofence များ အပ်လုဒ်လုပ်ရန် Maps web API ကို အသုံးပြုရမည်။ Azure Maps web API ကို [curl](https://curl.se).

> 🎓 Curl သည် ဝဘ် endpoint များသို့ တောင်းဆိုမှုများ ပြုလုပ်ရန် အသုံးပြုသည့် command line ကိရိယာတစ်ခုဖြစ်သည်။

1. Linux၊ macOS သို့မဟုတ် Windows 10 ၏ မကြာသေးမီက ဗားရှင်းတစ်ခုကို အသုံးပြုနေပါက curl ကို ထည့်သွင်းပြီးသား ဖြစ်နိုင်သည်။ စစ်ဆေးရန် သင့် terminal သို့မဟုတ် command line မှ အောက်ပါတို့ကို လုပ်ဆောင်ပါ-

    ```sh
    curl --version
    ```

    curl အတွက် ဗားရှင်းအချက်အလက်ကို မတွေ့ပါက၊ ၎င်းကို [curl ဒေါင်းလုဒ်စာမျက်နှာ](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. မှ ထည့်သွင်းရန် လိုအပ်မည်။ ပုံတူဂံတစ်ခုပါဝင်သော GeoJSON ဖိုင်တစ်ခု ဖန်တီးပါ။ ၎င်းကို သင့် GPS အာရုံခံကိရိယာဖြင့် စမ်းသပ်မည်ဖြစ်သောကြောင့် သင့်လက်ရှိတည်နေရာတစ်ဝိုက်တွင် ပုံတူဂံတစ်ခု ဖန်တီးပါ။ အထက်တွင်ပေးထားသော GeoJSON နမူနာကို တည်းဖြတ်၍ ကိုယ်တိုင်ဖန်တီးနိုင်သလို [GeoJSON.io](https://geojson.io/).

    ကဲ့သို့ ကိရိယာတစ်ခုကိုလည်း အသုံးပြုနိုင်သည်။ GeoJSON တွင် `FeatureCollection`တစ်ခု ပါဝင်ရမည်ဖြစ်ပြီး၊ ၎င်းအတွင်းတွင် `Feature` တစ်ခုပါဝင်ကာ `geometry` အမျိုးအစားဖြင့် သတ်မှတ်ထားရမည်။ `Polygon`.

    ထို့အပြင် **မဖြစ်မနေ** တစ်ခုကိုလည်း ထည့်ရမည်။ ၎င်းကို `properties` အဆင့်တူတွင် ထည့်ရမည်ဖြစ်ပြီး၊ `geometry` တစ်ခု ပါဝင်ရမည်- `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    ကို အသုံးပြုပါက [GeoJSON.io](https://geojson.io/)အလွတ်ဖြစ်နေသော `properties` အတွင်းသို့ ဤအရာကို ကိုယ်တိုင်ထည့်ရမည်။ JSON ဖိုင်ကို ဒေါင်းလုဒ်လုပ်ပြီးနောက် ထည့်နိုင်သလို၊ အက်ပ်ရှိ JSON တည်းဖြတ်ကိရိယာတွင်လည်း ထည့်နိုင်သည်။

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. ဤဖိုင်ကို `geofence.json`အမည်ဖြင့် သိမ်းဆည်းပြီး သင့် terminal သို့မဟုတ် console တွင် ၎င်းသိမ်းဆည်းထားသည့် နေရာသို့ သွားပါ။

1. GeoFence ဖန်တီးရန် အောက်ပါ curl command ကို လုပ်ဆောင်ပါ-

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    အစားထိုးပါ `<subscription_key>` URL ရှိနေရာတွင် သင့် Azure Maps အကောင့်အတွက် API key ကို ထည့်ပါ။

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 ဝဘ် endpoint တစ်ခုကို ခေါ်သည့်အခါ၊ `?` နောက်တွင် key-value တွဲများကို ထည့်၍ တောင်းဆိုမှုသို့ ပါရာမီတာများ ပေးပို့နိုင်သည်။ `key=value`ဖြင့် key-value တွဲများကို ခွဲခြားပါ။ `&`.

1. Azure Maps သည် ၎င်းကို ချက်ချင်းလုပ်ဆောင်ခြင်းမရှိသောကြောင့်၊ အပ်လုဒ်တောင်းဆိုမှု ပြီးဆုံးခြင်းရှိမရှိ စစ်ဆေးရန် `location` header တွင်ပေးထားသော URL ကို အသုံးပြုရမည်။ အခြေအနေကို ကြည့်ရန် ထိုတည်နေရာသို့ GET တောင်းဆိုမှုတစ်ခု ပြုလုပ်ပါ။ သင့် subscription key ကို `location` URL ၏အဆုံးတွင် ထည့်ရမည်ဖြစ်ပြီး `&subscription-key=<subscription_key>` ကို အစားထိုးကာ `<subscription_key>` သင့် Azure Maps အကောင့်အတွက် API key ကို ထည့်ပါ။ အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    အစားထိုးပါ `<location>` ကို `location` header ၏ တန်ဖိုးဖြင့် အစားထိုးပြီး `<subscription_key>` ကို သင့် Azure Maps အကောင့်အတွက် API key ဖြင့် အစားထိုးပါ။

1. ၏ တန်ဖိုးကို စစ်ဆေးပါ `status` မဟုတ်ပါက `Succeeded`တစ်မိနစ်စောင့်ပြီး ထပ်စမ်းကြည့်ပါ။

1. အခြေအနေသည် `Succeeded`အဖြစ် ပြန်လာသည်နှင့်၊ တုံ့ပြန်မှုထဲရှိ `resourceLocation` ကို ကြည့်ပါ။ ၎င်းတွင် GeoJSON အရာဝတ္ထုအတွက် သီးသန့် ID ဖြစ်သော (UDID ဟုလည်း သိကြသည့်) အကြောင်း အသေးစိတ်ပါဝင်သည်။ UDID သည် `metadata/`နောက်ရှိ တန်ဖိုးဖြစ်ပြီး၊ `api-version`ကို မပါဝင်ပါ။ ဥပမာ၊ `resourceLocation` သည် အောက်ပါအတိုင်းဖြစ်ပါက-

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID သည် `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## အမှတ်များကို geofence တစ်ခုနှင့် စမ်းသပ်ခြင်း

ပုံတူဂံကို Azure Maps သို့ အပ်လုဒ်လုပ်ပြီးသည်နှင့်၊ အမှတ်တစ်ခုသည် geofence အတွင်း သို့မဟုတ် အပြင်တွင် ရှိမရှိ စမ်းသပ်နိုင်သည်။ ထိုသို့ပြုလုပ်ရန် web API တောင်းဆိုမှုတစ်ခု ပြုလုပ်ပြီး geofence ၏ UDID နှင့် စမ်းသပ်မည့်အမှတ်၏ latitude နှင့် longitude ကို ပေးပို့ပါ။

ဤတောင်းဆိုမှုကို ပြုလုပ်သည့်အခါ `searchBuffer`ဟုခေါ်သော တန်ဖိုးတစ်ခုကိုလည်း ပေးပို့နိုင်သည်။ ၎င်းက ရလဒ်များပြန်ပေးရာတွင် မည်မျှတိကျရမည်ကို Maps API သို့ ပြောပြသည်။ GPS သည် လုံးဝတိကျခြင်းမရှိသည့်အပြင် တစ်ခါတစ်ရံ တည်နေရာများသည် မီတာအနည်းငယ် သို့မဟုတ် ထို့ထက်ပို၍ လွဲချော်နိုင်သောကြောင့် ဖြစ်သည်။ ရှာဖွေမှုကြားခံအကွာအဝေး၏ မူလတန်ဖိုးမှာ ၅၀ မီတာဖြစ်ပြီး၊ ၀ မီတာမှ ၅၀၀ မီတာအတွင်း တန်ဖိုးများ သတ်မှတ်နိုင်သည်။

API ခေါ်ဆိုမှုမှ ရလဒ်များ ပြန်ရောက်လာသည့်အခါ၊ ရလဒ်၏ အစိတ်အပိုင်းတစ်ခုမှာ geofence ၏ အစွန်းရှိ အနီးဆုံးအမှတ်သို့ တိုင်းတာထားသော `distance` တန်ဖိုးဖြစ်သည်။ အမှတ်သည် geofence အပြင်တွင်ရှိပါက အပေါင်းတန်ဖိုး၊ အတွင်းတွင်ရှိပါက အနုတ်တန်ဖိုး ဖြစ်သည်။ ဤအကွာအဝေးသည် ရှာဖွေမှုကြားခံအကွာအဝေးထက် နည်းပါက၊ အမှန်တကယ်အကွာအဝေးကို မီတာဖြင့် ပြန်ပေးမည်ဖြစ်ပြီး၊ မဟုတ်ပါက တန်ဖိုးမှာ 999 သို့မဟုတ် -999 ဖြစ်မည်။ 999 သည် အမှတ်သည် ရှာဖွေမှုကြားခံအကွာအဝေးထက် ပို၍ geofence အပြင်တွင် ရှိကြောင်း ဆိုလိုပြီး၊ -999 သည် အမှတ်သည် ရှာဖွေမှုကြားခံအကွာအဝေးထက် ပို၍ geofence အတွင်းတွင် ရှိကြောင်း ဆိုလိုသည်။

![အတွင်းပိုင်းတစ်ဝိုက်တွင် ၅၀ မီတာ ရှာဖွေမှုကြားခံအကွာအဝေးရှိသော geofence တစ်ခု](../../../../../translated_images/my/search-buffer-and-distance.e6a79af3898183c7.webp)

အထက်ပါပုံတွင် geofence ၏ ရှာဖွေမှုကြားခံအကွာအဝေးမှာ ၅၀ မီတာ ဖြစ်သည်။

* geofence အလယ်ဗဟိုရှိ၊ ရှာဖွေမှုကြားခံအကွာအဝေးအတွင်း အတော်လေး နက်ရှိုင်းသော အမှတ်တစ်ခု၏ အကွာအဝေးတန်ဖိုးမှာ **-999**
* ရှာဖွေမှုကြားခံအကွာအဝေးအပြင်ဘက် အတော်ဝေးတွင်ရှိသော အမှတ်တစ်ခု၏ အကွာအဝေးတန်ဖိုးမှာ **999**
* geofence အတွင်းနှင့် ရှာဖွေမှုကြားခံအကွာအဝေးအတွင်းရှိပြီး geofence မှ ၆ မီတာအကွာရှိသော အမှတ်တစ်ခု၏ အကွာအဝေးတန်ဖိုးမှာ **၆ မီတာ**
* geofence အပြင်တွင်ရှိသော်လည်း ရှာဖွေမှုကြားခံအကွာအဝေးအတွင်းရှိပြီး geofence မှ ၃၉ မီတာအကွာရှိသော အမှတ်တစ်ခု၏ အကွာအဝေးတန်ဖိုးမှာ **၃၉ မီတာ**

ယာဉ်တည်နေရာအပေါ် အခြေခံ၍ ဆုံးဖြတ်ချက်များချရာတွင် geofence ၏ အစွန်းအထိ အကွာအဝေးကို သိရှိရန်နှင့် ၎င်းကို အခြား GPS ဖတ်ရှုချက်များ၊ အမြန်နှုန်းနှင့် လမ်းဒေတာကဲ့သို့သော အချက်အလက်များနှင့် ပေါင်းစပ်အသုံးပြုရန် အရေးကြီးသည်။

ဥပမာ၊ GPS ဖတ်ရှုချက်များအရ ယာဉ်တစ်စီးသည် နောက်ဆုံးတွင် geofence တစ်ခုဘေးမှ ဖြတ်သွားသော လမ်းတစ်လျှောက် မောင်းနှင်နေသည်ဟု ယူဆကြည့်ပါ။ GPS တန်ဖိုးတစ်ခုတည်း မတိကျသဖြင့် ယာဉ်ကို geofence အတွင်းရှိနေသည်ဟု ပြသသော်လည်း၊ ယာဉ်ဝင်ရောက်နိုင်သည့်လမ်းမရှိပါက ထိုတန်ဖိုးကို လျစ်လျူရှုနိုင်သည်။

![geofence အတွင်း၊ ကားတစ်စီးသည် 520 လမ်းပေါ်ရှိ Microsoft campus ကို ဖြတ်သန်းသွားစဉ် လမ်းတစ်လျှောက် GPS ဖတ်ရှုချက်များ ရရှိပြီး campus အတွင်း၌ တစ်ခုရရှိထားသော GPS လမ်းကြောင်း](../../../../../translated_images/my/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

အပေါ်ကပုံတွင် Microsoft campus ၏ တစ်စိတ်တစ်ပိုင်းကို ဖုံးလွှမ်းထားသော geofence တစ်ခုရှိသည်။ အနီရောင်မျဉ်းသည် 520 လမ်းတစ်လျှောက် မောင်းနှင်နေသော ထရပ်ကားကို ပြသပြီး စက်ဝိုင်းများက GPS ဖတ်ရှုချက်များကို ပြသသည်။ ၎င်းတို့အများစုသည် မှန်ကန်ပြီး 520 လမ်းတစ်လျှောက်တွင် ရှိကြသော်လည်း မမှန်ကန်သော ဖတ်ရှုချက်တစ်ခုမှာ geofence အတွင်း၌ ရှိသည်။ ထိုဖတ်ရှုချက်သည် မှန်ကန်နိုင်စရာမရှိပါ - ထရပ်ကားသည် 520 လမ်းမှ campus သို့ ရုတ်တရက် လမ်းလွှဲပြီးနောက် 520 လမ်းသို့ ပြန်မောင်းနိုင်မည့် လမ်းမရှိပါ။ ဤ geofence ကို စစ်ဆေးသော ကုဒ်သည် geofence စမ်းသပ်မှုရလဒ်အပေါ် လုပ်ဆောင်မှုမပြုမီ ယခင်ဖတ်ရှုချက်များကို ထည့်သွင်းစဉ်းစားရန် လိုအပ်သည်။

✅ GPS ဖတ်ရှုချက်တစ်ခု မှန်ကန်သည်ဟု သတ်မှတ်နိုင်မနိုင် စစ်ဆေးရန် မည်သည့် ထပ်ဆောင်းဒေတာကို စစ်ဆေးရန် လိုအပ်မည်နည်း။

### တာဝန် - geofence နှင့် အမှတ်များကို စမ်းသပ်ခြင်း

1. Web API query အတွက် URL ကို တည်ဆောက်ခြင်းဖြင့် စတင်ပါ။ ပုံစံမှာ-

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    ကို အစားထိုးပါ `<subscription_key>` သင်၏ Azure Maps အကောင့်အတွက် API key ဖြင့်။

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. ဤ URL သို့ GET request ပို့ရန် curl ကို အသုံးပြုပါ-

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 တုံ့ပြန်မှုကုဒ် `BadRequest`ဖြစ်ပြီး၊ အမှားမှာ-
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > ဆိုလျှင် သင်၏ GeoJSON တွင် `properties` အပိုင်း မပါဝင်ဘဲ၊ `geometryId`လည်း မပါဝင်ပါ။ GeoJSON ကို ပြင်ဆင်ပြီး အထက်ပါအဆင့်များအတိုင်း ထပ်မံလုပ်ဆောင်ကာ ပြန်တင်ပြီး UDID အသစ်တစ်ခု ရယူရန် လိုအပ်ပါမည်။

1. တုံ့ပြန်မှုတွင် `geometries`စာရင်းတစ်ခု ပါဝင်မည်ဖြစ်ပြီး၊ တစ်ခုစီသည် geofence ဖန်တီးရာတွင် အသုံးပြုထားသော GeoJSON တွင် သတ်မှတ်ထားသည့် polygon တစ်ခုစီအတွက် ဖြစ်သည်။ geometry တစ်ခုစီတွင် စိတ်ဝင်စားဖွယ်ကောင်းသော အကွက် ၃ ခုရှိသည်၊ `distance`, `nearestLat` နှင့် `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` နှင့် `nearestLon` တို့သည် စမ်းသပ်နေသော တည်နေရာနှင့် အနီးဆုံးဖြစ်သည့် geofence အစွန်းပေါ်ရှိ အမှတ်တစ်ခု၏ လတ္တီကျုနှင့် လောင်ဂျီကျုတို့ ဖြစ်သည်။

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. geofence အတွင်းနှင့် အပြင်ရှိ တည်နေရာများကို အသုံးပြုပြီး ၎င်းကို အကြိမ်များစွာ ထပ်လုပ်ပါ။

## Serverless ကုဒ်မှ geofence များကို အသုံးပြုခြင်း

ယခုအခါ geofence နှင့် IoT Hub GPS event ဒေတာကို စမ်းသပ်ရန် သင်၏ Functions app ထဲသို့ trigger အသစ်တစ်ခု ထည့်နိုင်ပါပြီ။

### Consumer group များ

ယခင်သင်ခန်းစာများတွင် မှတ်မိကြမည်ဖြစ်သည့်အတိုင်း IoT Hub သည် hub က လက်ခံရရှိပြီးဖြစ်သော်လည်း မလုပ်ဆောင်ရသေးသော event များကို ပြန်ဖွင့်ခွင့်ပြုသည်။ သို့သော် trigger အများအပြား ချိတ်ဆက်ပါက ဘာဖြစ်မည်နည်း။ မည်သည့် trigger က မည်သည့် event များကို လုပ်ဆောင်ပြီးပြီဆိုသည်ကို မည်သို့သိမည်နည်း။

အဖြေကတော့ ၎င်းက မသိနိုင်ပါ! ထိုအစား event များကို ဖတ်ရှုရန် သီးခြားချိတ်ဆက်မှုများစွာကို သတ်မှတ်နိုင်ပြီး၊ တစ်ခုစီသည် မဖတ်ရသေးသော မက်ဆေ့ချ်များကို ပြန်ဖွင့်ခြင်းကို စီမံနိုင်သည်။ ၎င်းတို့ကို *consumer group များ*. endpoint သို့ ချိတ်ဆက်သည့်အခါ မည်သည့် consumer group ကို ချိတ်ဆက်လိုသည်ကို သတ်မှတ်နိုင်သည်။ သင့်အက်ပ်၏ အစိတ်အပိုင်းတစ်ခုစီသည် မတူညီသော consumer group တစ်ခုသို့ ချိတ်ဆက်မည်ဖြစ်သည်

![တူညီသော မက်ဆေ့ချ်များကို မတူညီသော Functions app ၃ ခုသို့ ဖြန့်ဝေပေးနေသော consumer group ၃ ခုပါသည့် IoT Hub တစ်ခု](../../../../../translated_images/my/consumer-groups.a3262e26fc27ba20.webp)

သီအိုရီအရ consumer group တစ်ခုစီသို့ အက်ပ် ၅ ခုအထိ ချိတ်ဆက်နိုင်ပြီး မက်ဆေ့ချ်များ ရောက်လာသည့်အခါ အားလုံးလက်ခံရရှိမည်ဖြစ်သည်။ မက်ဆေ့ချ်များကို ထပ်တူလုပ်ဆောင်ခြင်းမှ ရှောင်ရှားရန်နှင့် ပြန်လည်စတင်သည့်အခါ စီတန်းထားသော မက်ဆေ့ချ်အားလုံးကို မှန်ကန်စွာ လုပ်ဆောင်ကြောင်း သေချာစေရန် consumer group တစ်ခုစီကို အက်ပ်တစ်ခုတည်းကသာ ဝင်ရောက်အသုံးပြုခြင်းသည် အကောင်းဆုံးအလေ့အကျင့်ဖြစ်သည်။ ဥပမာ၊ သင်၏ Functions app ကို cloud တွင်လည်း လုပ်ဆောင်နေစဉ် စက်တွင်း၌ ဖွင့်ထားပါက နှစ်ခုစလုံးက မက်ဆေ့ချ်များကို လုပ်ဆောင်သဖြင့် storage account ထဲတွင် blob များ ထပ်တူသိမ်းဆည်းသွားမည်ဖြစ်သည်။

အစောပိုင်းသင်ခန်းစာတစ်ခုတွင် သင်ဖန်တီးခဲ့သော IoT Hub trigger အတွက် `function.json` ဖိုင်ကို ပြန်လည်စစ်ဆေးပါက event hub trigger binding အပိုင်းတွင် consumer group ကို တွေ့ရပါမည်-

```json
"consumerGroup": "$Default"
```

IoT Hub တစ်ခုကို ဖန်တီးသောအခါ `$Default` consumer group ကို ပုံမှန်အားဖြင့် ဖန်တီးပေးသည်။ နောက်ထပ် trigger တစ်ခု ထည့်လိုပါက consumer group အသစ်တစ်ခု အသုံးပြုပြီး ထည့်နိုင်သည်။

> 💁 ဤသင်ခန်းစာတွင် GPS ဒေတာသိမ်းဆည်းရန် အသုံးပြုခဲ့သည့် function နှင့် မတူသော function တစ်ခုဖြင့် geofence ကို စမ်းသပ်ပါမည်။ ဤသည်မှာ consumer group များကို အသုံးပြုနည်းနှင့် ဖတ်ရှုနားလည်ရလွယ်ကူစေရန် ကုဒ်ကို ခွဲထားနည်းကို ပြသရန်ဖြစ်သည်။ လက်တွေ့အသုံးပြုမည့် အက်ပ်တစ်ခုတွင် ဗိသုကာပုံစံချနိုင်သည့် နည်းလမ်းများစွာရှိသည် - နှစ်ခုလုံးကို function တစ်ခုတည်းတွင် ထည့်ခြင်း၊ geofence ကို စစ်ဆေးမည့် function တစ်ခု လုပ်ဆောင်ရန် storage account ပေါ်တွင် trigger အသုံးပြုခြင်း၊ သို့မဟုတ် function များစွာ အသုံးပြုခြင်းတို့ ဖြစ်သည်။ ‘မှန်ကန်သောနည်းလမ်း’ တစ်ခုတည်း မရှိပါ၊ သင့်အက်ပ်၏ ကျန်အစိတ်အပိုင်းများနှင့် သင့်လိုအပ်ချက်များအပေါ် မူတည်သည်။

### တာဝန် - consumer group အသစ်တစ်ခု ဖန်တီးခြင်း

1. သင်၏ IoT Hub အတွက် `geofence` ဟု အမည်ပေးထားသော consumer group အသစ်တစ်ခု ဖန်တီးရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    ကို အစားထိုးပါ `<hub_name>` သင်၏ IoT Hub အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

1. IoT Hub တစ်ခုအတွက် consumer group အားလုံးကို ကြည့်လိုပါက အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    ကို အစားထိုးပါ `<hub_name>` သင်၏ IoT Hub အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။ ၎င်းက consumer group အားလုံးကို စာရင်းပြုစုဖော်ပြမည်ဖြစ်သည်။

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 ယခင်သင်ခန်းစာတစ်ခုတွင် IoT Hub event monitor ကို သင်လုပ်ဆောင်ခဲ့စဉ်၊ ၎င်းသည် `$Default` consumer group သို့ ချိတ်ဆက်ခဲ့သည်။ ထို့ကြောင့် event monitor နှင့် event trigger ကို တစ်ပြိုင်နက် လုပ်ဆောင်၍မရပါ။ နှစ်ခုစလုံးကို လုပ်ဆောင်လိုပါက သင်၏ function app များအားလုံးအတွက် အခြား consumer group များကို အသုံးပြုပြီး `$Default` ကို event monitor အတွက် သိမ်းထားပါ။

### တာဝန် - IoT Hub trigger အသစ်တစ်ခု ဖန်တီးခြင်း

1. ယခင်သင်ခန်းစာတစ်ခုတွင် ဖန်တီးခဲ့သော သင်၏ `gps-trigger` function app ထဲသို့ IoT Hub event trigger အသစ်တစ်ခု ထည့်ပါ။ ဤ function ကို အမည်ပေးပါ `geofence-trigger`.

    > ⚠️ လိုအပ်ပါက [Project 2၊ သင်ခန်းစာ 5 မှ IoT Hub event trigger ဖန်တီးခြင်းဆိုင်ရာ ညွှန်ကြားချက်များကို ကိုးကားနိုင်သည်](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. IoT Hub connection string ကို `function.json` ဖိုင်ထဲတွင် သတ်မှတ်ပါ။ `local.settings.json` ကို Function App အတွင်းရှိ trigger အားလုံးက မျှဝေသုံးစွဲသည်။

1. ၏ တန်ဖိုးကို `consumerGroup` ဖိုင်ထဲတွင် ပြင်ဆင်ပြီး `function.json` အသစ်ကို ရည်ညွှန်းစေပါ `geofence` consumer group-

    ```json
    "consumerGroup": "geofence"
    ```

1. ဤ trigger တွင် သင်၏ Azure Maps အကောင့်အတွက် subscription key ကို အသုံးပြုရန် လိုအပ်မည်ဖြစ်သဖြင့် `local.settings.json` ဖိုင်ထဲသို့ `MAPS_KEY`.

1. ဟု အမည်ပေးထားသော entry အသစ်တစ်ခု ထည့်ပါ။ Functions App ကို လုပ်ဆောင်ပြီး ချိတ်ဆက်ကာ မက်ဆေ့ချ်များကို လုပ်ဆောင်နေကြောင်း သေချာစေပါ။ အစောပိုင်းသင်ခန်းစာမှ `iot-hub-trigger` သည်လည်း လုပ်ဆောင်ပြီး blob များကို storage သို့ တင်ပို့မည်ဖြစ်သည်။

    > blob storage ထဲတွင် GPS ဖတ်ရှုချက်များ ထပ်နေခြင်းကို ရှောင်ရှားရန် cloud တွင် လုပ်ဆောင်နေသော Functions App ကို ရပ်နိုင်သည်။ ထိုသို့လုပ်ရန် အောက်ပါ command ကို အသုံးပြုပါ-
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > ကို အစားထိုးပါ `<functions_app_name>` သင်၏ Functions App အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။
    >
    > နောက်ပိုင်းတွင် အောက်ပါ command ကို အသုံးပြုပြီး ၎င်းကို ပြန်လည်စတင်နိုင်သည်-
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > ကို အစားထိုးပါ `<functions_app_name>` သင်၏ Functions App အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

### တာဝန် - trigger မှ geofence ကို စမ်းသပ်ခြင်း

ဤသင်ခန်းစာအစောပိုင်းတွင် အမှတ်တစ်ခုသည် အတွင်း၌လား၊ အပြင်၌လား သိရန် geofence ကို query လုပ်ရန် curl ကို အသုံးပြုခဲ့သည်။ သင်၏ trigger အတွင်းမှလည်း အလားတူ web request တစ်ခု ပြုလုပ်နိုင်သည်။

1. geofence ကို query လုပ်ရန် ၎င်း၏ UDID လိုအပ်သည်။ `local.settings.json` ဖိုင်ထဲသို့ `GEOFENCE_UDID` ဟု အမည်ပေးထားသော entry အသစ်တစ်ခု ထည့်ပြီး ဤတန်ဖိုးကို သတ်မှတ်ပါ။

1. အသစ်၏ `__init__.py` ဖိုင်ကို ဖွင့်ပါ `geofence-trigger` trigger။

1. ဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါ import ကို ထည့်ပါ-

    ```python
    import json
    import os
    import requests
    ```

    ဤ `requests` package သည် web API ခေါ်ဆိုမှုများ ပြုလုပ်ခွင့်ပေးသည်။ Azure Maps တွင် Python SDK မရှိသဖြင့် Python ကုဒ်မှ ၎င်းကို အသုံးပြုရန် web API ခေါ်ဆိုမှုများ ပြုလုပ်ရန် လိုအပ်သည်။

1. ၏ အစတွင် အောက်ပါလိုင်း ၂ ကြောင်းကို ထည့်ပါ `main` Maps subscription key ကို ရယူရန် method-

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. အတွင်းရှိ `for event in events` loop တွင် event တစ်ခုစီမှ လတ္တီကျုနှင့် လောင်ဂျီကျုကို ရယူရန် အောက်ပါတို့ကို ထည့်ပါ-

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    ဤကုဒ်သည် event body မှ JSON ကို dictionary အဖြစ် ပြောင်းလဲပြီး၊ ထို့နောက် `lat` နှင့် `lon` တို့ကို `gps` အကွက်မှ ထုတ်ယူသည်။

1. အသုံးပြုသည့်အခါ `requests`curl ဖြင့် ပြုလုပ်ခဲ့သကဲ့သို့ ရှည်လျားသော URL တစ်ခု တည်ဆောက်မည့်အစား URL အပိုင်းကိုသာ အသုံးပြုပြီး ပါရာမီတာများကို dictionary အဖြစ် ပေးပို့နိုင်သည်။ ခေါ်ဆိုမည့် URL ကို သတ်မှတ်ပြီး ပါရာမီတာများကို ပြင်ဆင်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    အတွင်းရှိ အချက်များသည် `params` dictionary သည် curl မှတစ်ဆင့် web API ကို ခေါ်ဆိုရာတွင် သင်အသုံးပြုခဲ့သော key-value အတွဲများနှင့် ကိုက်ညီမည်ဖြစ်သည်။

1. web API ကို ခေါ်ဆိုရန် အောက်ပါကုဒ်လိုင်းများကို ထည့်ပါ-

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    ဤသည် ပါရာမီတာများဖြင့် URL ကို ခေါ်ဆိုပြီး response object တစ်ခုကို ပြန်ရယူသည်။

1. ၎င်းအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    ဤကုဒ်သည် geometry တစ်ခုတည်းရှိသည်ဟု ယူဆပြီး ၎င်း geometry တစ်ခုမှ အကွာအဝေးကို ထုတ်ယူသည်။ ထို့နောက် အကွာအဝေးအပေါ် မူတည်၍ မတူညီသော မက်ဆေ့ချ်များကို မှတ်တမ်းတင်သည်။

1. ဤကုဒ်ကို လုပ်ဆောင်ပါ။ GPS ကိုဩဒိနိတ်များသည် geofence အတွင်းလား၊ အပြင်လား၊ အမှတ်သည် 50m အတွင်းဖြစ်ပါက အကွာအဝေးမည်မျှရှိသည်ကို logging output တွင် တွေ့ရပါမည်။ မတူညီသော geofence များကို အသုံးပြုပြီး ဤကုဒ်ကို စမ်းကြည့်ပါ။ GPS sensor ၏ တည်နေရာအပေါ် မူတည်၍ စမ်းသပ်ပါ၊ sensor ကို ရွှေ့ကြည့်ပါ (ဥပမာ၊ မိုဘိုင်းဖုန်းမှ WiFi ကို မျှဝေချိတ်ဆက်ထားစဉ် သို့မဟုတ် virtual IoT device ပေါ်တွင် ကိုဩဒိနိတ်များကို ပြောင်းလဲသုံးစဉ်) ဤပြောင်းလဲမှုကို မြင်တွေ့နိုင်ရန်။

1. အဆင်သင့်ဖြစ်သည့်အခါ ဤကုဒ်ကို cloud ရှိ သင်၏ Functions app သို့ deploy လုပ်ပါ။ Application Settings အသစ်များကိုလည်း deploy လုပ်ရန် မမေ့ပါနှင့်။

    > ⚠️ လိုအပ်ပါက [Project 2၊ သင်ခန်းစာ 5 မှ Application Settings တင်ပို့ခြင်းဆိုင်ရာ ညွှန်ကြားချက်များကို ကိုးကားနိုင်သည်](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ လိုအပ်ပါက [Project 2၊ သင်ခန်းစာ 5 မှ သင်၏ Functions app ကို deploy လုပ်ခြင်းဆိုင်ရာ ညွှန်ကြားချက်များကို ကိုးကားနိုင်သည်](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 ဤကုဒ်ကို [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) ဖိုလ်ဒါတွင် တွေ့နိုင်သည်။

---

## 🚀 စိန်ခေါ်မှု

ဤသင်ခန်းစာတွင် polygon တစ်ခုတည်းပါဝင်သော GeoJSON ဖိုင်ဖြင့် geofence တစ်ခု ထည့်ခဲ့သည်။ တစ်ခုစီတွင် မတူညီသော `geometryId` တန်ဖိုးများ ပါဝင်သရွေ့ polygon အများအပြားကို တစ်ချိန်တည်းတွင် တင်နိုင်သည်၊ `properties` အပိုင်းထဲတွင်။

polygon အများအပြားပါဝင်သော GeoJSON ဖိုင်တစ်ခုကို တင်ကြည့်ပြီး GPS ကိုဩဒိနိတ်များသည် မည်သည့် polygon နှင့် အနီးဆုံးဖြစ်သည်၊ သို့မဟုတ် မည်သည့် polygon အတွင်းတွင် ရှိသည်ကို ရှာဖွေရန် သင့်ကုဒ်ကို ပြင်ဆင်ပါ။

## သင်ခန်းစာပြီးနောက် မေးခွန်းတို

[သင်ခန်းစာပြီးနောက် မေးခွန်းတို](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## ပြန်လည်သုံးသပ်ခြင်းနှင့် ကိုယ်တိုင်လေ့လာခြင်း

* geofence များနှင့် ၎င်းတို့၏ အသုံးပြုမှုအခြေအနေအချို့အကြောင်း [Wikipedia ရှိ Geofencing စာမျက်နှာတွင် ထပ်မံဖတ်ရှုပါ](https://en.wikipedia.org/wiki/Geo-fence).
* Azure Maps geofencing API အကြောင်း [Microsoft Azure Maps Spatial - Get Geofence စာရွက်စာတမ်းတွင် ထပ်မံဖတ်ရှုပါ](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* consumer group များအကြောင်း [Microsoft docs ရှိ Azure Event Hubs ၏ အင်္ဂါရပ်များနှင့် ဝေါဟာရများ - Event consumers စာရွက်စာတမ်းတွင် ထပ်မံဖတ်ရှုပါ](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## တာဝန်

[Twilio ကို အသုံးပြု၍ အကြောင်းကြားချက်များ ပေးပို့ခြင်း](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->