# သင့်အက်ပ်၏ လုပ်ဆောင်ချက်ယုတ္တိကို cloud သို့ ပြောင်းရွှေ့ခြင်း

![ဤသင်ခန်းစာ၏ sketchnote အကျဉ်းချုပ်](../../../../../translated_images/my/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote ရေးဆွဲသူ [Nitya Narasimhan](https://github.com/nitya). ပိုကြီးသောပုံကို ကြည့်ရန် ပုံကိုနှိပ်ပါ။


ဤသင်ခန်းစာကို [IoT for Beginners Project 2 - Digital Agriculture စီးရီး၏ တစ်စိတ်တစ်ပိုင်းအဖြစ် သင်ကြားခဲ့သည်](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) မှ [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Serverless ကုဒ်ဖြင့် သင့် IoT စက်ပစ္စည်းကို ထိန်းချုပ်ပါ](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## သင်ခန်းစာမတိုင်မီ ဖြေဆိုရန် ဉာဏ်စမ်းမေးခွန်း

[သင်ခန်းစာမတိုင်မီ ဖြေဆိုရန် ဉာဏ်စမ်းမေးခွန်း](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## နိဒါန်း

ပြီးခဲ့သည့်သင်ခန်းစာတွင် သင့်အပင်၏ မြေဆီလွှာစိုထိုင်းဆကို စောင့်ကြည့်ခြင်းနှင့် relay ထိန်းချုပ်ခြင်းတို့ကို cloud အခြေပြု IoT ဝန်ဆောင်မှုတစ်ခုသို့ ချိတ်ဆက်နည်းကို သင်ယူခဲ့သည်။ နောက်တစ်ဆင့်မှာ relay ၏ အချိန်ကိုက်မှုကို ထိန်းချုပ်သည့် server ကုဒ်ကို cloud သို့ ရွှေ့ရန်ဖြစ်သည်။ ဤသင်ခန်းစာတွင် serverless functions များကို အသုံးပြု၍ ၎င်းကို မည်သို့ပြုလုပ်ရမည်ကို သင်ယူမည်။

ဤသင်ခန်းစာတွင် အောက်ပါတို့ကို လေ့လာမည်-

* [Serverless ဆိုတာ ဘာလဲ။](#what-is-serverless)
* [Serverless အက်ပ်တစ်ခု ဖန်တီးခြင်း](#create-a-serverless-application)
* [IoT Hub event trigger တစ်ခု ဖန်တီးခြင်း](#create-an-iot-hub-event-trigger)
* [Serverless ကုဒ်မှ direct method တောင်းဆိုချက်များ ပေးပို့ခြင်း](#send-direct-method-requests-from-serverless-code)
* [သင့် serverless ကုဒ်ကို cloud သို့ တင်ဖြန့်ခြင်း](#deploy-your-serverless-code-to-the-cloud)

## Serverless ဆိုတာ ဘာလဲ။

Serverless သို့မဟုတ် serverless computing ဆိုသည်မှာ အမျိုးမျိုးသော event များကို တုံ့ပြန်သည့်အနေဖြင့် cloud ပေါ်တွင် လုပ်ဆောင်စေမည့် ကုဒ်အပိုင်းငယ်များကို ဖန်တီးခြင်းဖြစ်သည်။ Event ဖြစ်ပေါ်သည့်အခါ သင့်ကုဒ်ကို လုပ်ဆောင်စေပြီး၊ ထို event နှင့်ပတ်သက်သည့် အချက်အလက်များကို ကုဒ်ထံ ပေးပို့သည်။ ဤ event များသည် ဝဘ်တောင်းဆိုချက်များ၊ queue တစ်ခုထဲသို့ ထည့်လိုက်သော မက်ဆေ့ချ်များ၊ ဒေတာဘေ့စ်တစ်ခုရှိ ဒေတာပြောင်းလဲမှုများ၊ သို့မဟုတ် IoT စက်ပစ္စည်းများက IoT ဝန်ဆောင်မှုတစ်ခုသို့ ပေးပို့သော မက်ဆေ့ချ်များအပါအဝင် အမျိုးမျိုးသော အရာများမှ ဖြစ်ပေါ်နိုင်သည်။

![IoT ဝန်ဆောင်မှုမှ serverless ဝန်ဆောင်မှုသို့ ပေးပို့သော event များကို function အများအပြားက တစ်ချိန်တည်း လုပ်ဆောင်နေခြင်း](../../../../../translated_images/my/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 ဒေတာဘေ့စ် trigger များကို အသုံးပြုဖူးပါက၊ row တစ်ခုထည့်သွင်းခြင်းကဲ့သို့သော event တစ်ခုကြောင့် ကုဒ်ကို အစပျိုးလုပ်ဆောင်စေခြင်းနှင့် တူညီသည်ဟု စဉ်းစားနိုင်သည်။

![Event အများအပြားကို တစ်ချိန်တည်း ပေးပို့သည့်အခါ serverless ဝန်ဆောင်မှုသည် ၎င်းတို့အားလုံးကို တစ်ပြိုင်နက် လုပ်ဆောင်နိုင်ရန် အရွယ်အစားချဲ့ထွင်သည်](../../../../../translated_images/my/serverless-scaling.f8c769adf0413fd1.webp)

Event ဖြစ်ပေါ်သည့်အခါမှသာ သင့်ကုဒ်ကို လုပ်ဆောင်စေပြီး၊ အခြားအချိန်များတွင် သင့်ကုဒ်ကို ဆက်လက်အသက်ဝင်နေစေရန် မလိုအပ်ပါ။ Event ဖြစ်ပေါ်လာလျှင် သင့်ကုဒ်ကို တင်ပြီး လုပ်ဆောင်စေသည်။ ထို့ကြောင့် serverless သည် အလွန်အမင်း အရွယ်အစားချဲ့ထွင်နိုင်သည်။ Event များစွာ တစ်ချိန်တည်း ဖြစ်ပေါ်ပါက cloud ဝန်ဆောင်မှုပေးသူသည် ရရှိနိုင်သည့် မည်သည့် server များကိုမဆို အသုံးပြု၍ သင့် function ကို လိုအပ်သလောက် အကြိမ်များစွာ တစ်ပြိုင်နက် လုပ်ဆောင်ပေးနိုင်သည်။ အားနည်းချက်မှာ event များအကြား အချက်အလက်များ မျှဝေရန်လိုပါက ၎င်းတို့ကို memory ထဲတွင် သိမ်းထားမည့်အစား ဒေတာဘေ့စ်ကဲ့သို့ တစ်နေရာရာတွင် သိမ်းဆည်းထားရမည်ဖြစ်သည်။

သင့်ကုဒ်ကို event နှင့်ပတ်သက်သော အသေးစိတ်အချက်အလက်များကို parameter အဖြစ် လက်ခံသည့် function တစ်ခုအဖြစ် ရေးသားသည်။ ဤ serverless function များကို ရေးသားရန် ပရိုဂရမ်းမင်းဘာသာစကား အမျိုးမျိုးကို အသုံးပြုနိုင်သည်။

> 🎓 Serverless ကို Functions as a service ဟုလည်း ခေါ်သည် (FaaS) event trigger တစ်ခုစီကို ကုဒ်ထဲရှိ function တစ်ခုအဖြစ် အကောင်အထည်ဖော်ထားသောကြောင့် ဖြစ်သည်။

အမည်တွင် serverless ဟု ပါသော်လည်း အမှန်တကယ်တွင် server များကို အသုံးပြုသည်။ သင်က developer တစ်ယောက်အနေဖြင့် သင့်ကုဒ်ကို လုပ်ဆောင်ရန် လိုအပ်သည့် server များအကြောင်း စိတ်ပူစရာမလိုဘဲ၊ event တစ်ခုကို တုံ့ပြန်၍ သင့်ကုဒ် လုပ်ဆောင်ရုံကိုသာ အာရုံစိုက်နိုင်သောကြောင့် ထိုအမည်ကို ပေးထားခြင်းဖြစ်သည်။ Cloud ဝန်ဆောင်မှုပေးသူတွင် သင့်ကုဒ်ကို လုပ်ဆောင်ရန် လိုအပ်သော server များ၊ network ချိတ်ဆက်မှု၊ သိုလှောင်မှု၊ CPU၊ memory နှင့် အခြားအရာအားလုံးကို စီမံခန့်ခွဲပေးသည့် serverless *runtime* တစ်ခု ရှိသည်။ ဤပုံစံတွင် ဝန်ဆောင်မှုအတွက် server တစ်လုံးချင်းစီအလိုက် ပေးချေရန် မဖြစ်နိုင်ပါ၊ အဘယ်ကြောင့်ဆိုသော် သီးသန့် server တစ်လုံးစီ မရှိသောကြောင့်ဖြစ်သည်။ ထိုအစား သင့်ကုဒ် လုပ်ဆောင်နေသည့်အချိန်နှင့် အသုံးပြုသည့် memory ပမာဏအတွက် ပေးချေရသည်။

> 💰 Serverless သည် cloud ပေါ်တွင် ကုဒ်လုပ်ဆောင်ရန် ကုန်ကျစရိတ်အနည်းဆုံးနည်းလမ်းများထဲမှ တစ်ခုဖြစ်သည်။ ဥပမာ၊ ဤစာရေးချိန်တွင် cloud ဝန်ဆောင်မှုပေးသူတစ်ဦးက သင့် serverless function အားလုံးကို တစ်လလျှင် စုစုပေါင်း 1,000,000 ကြိမ်အထိ အခမဲ့လုပ်ဆောင်ခွင့်ပေးပြီး၊ ထို့နောက် အမေရိကန်ဒေါ်လာ$1,000,000 ကြိမ်လုပ်ဆောင်မှုတိုင်းအတွက် 0.20 ကောက်ခံသည်။ သင့်ကုဒ် မလုပ်ဆောင်နေချိန်တွင် ပေးချေရန်မလိုပါ။

IoT developer တစ်ယောက်အနေဖြင့် serverless ပုံစံသည် အလွန်သင့်တော်သည်။ Cloud တွင် တည်ရှိသည့် သင့် IoT ဝန်ဆောင်မှုသို့ ချိတ်ဆက်ထားသော IoT စက်ပစ္စည်းတစ်ခုခုမှ ပေးပို့သည့် မက်ဆေ့ချ်များကို တုံ့ပြန်၍ ခေါ်ယူလုပ်ဆောင်မည့် function တစ်ခုကို ရေးသားနိုင်သည်။ သင့်ကုဒ်သည် ပေးပို့လာသမျှ မက်ဆေ့ချ်များကို ကိုင်တွယ်သော်လည်း လိုအပ်သည့်အချိန်တွင်သာ လုပ်ဆောင်မည်ဖြစ်သည်။

✅ MQTT မှတစ်ဆင့် မက်ဆေ့ချ်များကို စောင့်နားထောင်သည့် server ကုဒ်အဖြစ် သင်ရေးသားခဲ့သော ကုဒ်ကို ပြန်ကြည့်ပါ။ Serverless ကို အသုံးပြု၍ ၎င်းကို cloud ပေါ်တွင် မည်သို့ လုပ်ဆောင်နိုင်မည်နည်း။ Serverless computing ကို ပံ့ပိုးရန် ကုဒ်ကို မည်သို့ ပြောင်းလဲရမည်ဟု ထင်ပါသလဲ။

> 💁 ကုဒ်လုပ်ဆောင်ခြင်းအပြင် အခြား cloud ဝန်ဆောင်မှုများတွင်လည်း serverless ပုံစံကို အသုံးပြုလာကြသည်။ ဥပမာ၊ cloud ပေါ်တွင် serverless စျေးနှုန်းပုံစံကို အသုံးပြုသည့် serverless ဒေတာဘေ့စ်များ ရှိပြီး၊ query သို့မဟုတ် insert ကဲ့သို့ ဒေတာဘေ့စ်သို့ ပေးပို့သည့် တောင်းဆိုချက်တစ်ခုစီအတွက် ပေးချေရသည်။ ပုံမှန်အားဖြင့် တောင်းဆိုချက်ကို ဆောင်ရွက်ရန် လိုအပ်သည့် အလုပ်ပမာဏအပေါ် အခြေခံသည့် စျေးနှုန်းကို အသုံးပြုသည်။ ဥပမာ၊ primary key ကို အသုံးပြု၍ row တစ်ကြောင်းကိုသာ ရွေးချယ်သည့် select လုပ်ဆောင်ချက်တစ်ခုသည် table အများအပြားကို join လုပ်ပြီး row ထောင်ပေါင်းများစွာ ပြန်ပေးသည့် ရှုပ်ထွေးသော လုပ်ဆောင်ချက်ထက် ကုန်ကျစရိတ်နည်းသည်။

## Serverless အက်ပ်တစ်ခု ဖန်တီးခြင်း

Microsoft ၏ serverless computing ဝန်ဆောင်မှုကို Azure Functions ဟုခေါ်သည်။

![Azure Functions လိုဂို](../../../../../translated_images/my/azure-functions-logo.1cfc8e3204c9c44a.webp)

အောက်ပါဗီဒီယိုတိုတွင် Azure Functions အကြောင်း အကျဉ်းချုပ် ဖော်ပြထားသည်

[![Azure Functions အကြောင်း အကျဉ်းချုပ် ဗီဒီယို](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ဗီဒီယိုကြည့်ရန် အပေါ်ကပုံကို နှိပ်ပါ

✅ အချိန်အနည်းငယ်ယူပြီး Azure Functions ၏ အကျဉ်းချုပ်ကို ရှာဖွေလေ့လာကာ [Microsoft Azure Functions documentation](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions များရေးသားရန် သင်နှစ်သက်ရာ ဘာသာစကားဖြင့် Azure Functions app တစ်ခုကို စတင်တည်ဆောက်ပါ။ မူလအတိုင်း Azure Functions သည် Python၊ JavaScript၊ TypeScript၊ C#၊ F#၊ Java နှင့် Powershell တို့ကို ပံ့ပိုးသည်။ ဤသင်ခန်းစာတွင် Python ဖြင့် Azure Functions app တစ်ခု ရေးသားနည်းကို သင်ယူမည်။

> 💁 Azure Functions သည် custom handler များကိုလည်း ပံ့ပိုးသည့်အတွက် COBOL ကဲ့သို့သော ဘာသာစကားဟောင်းများအပါအဝင် HTTP တောင်းဆိုချက်များကို ပံ့ပိုးသော မည်သည့်ဘာသာစကားဖြင့်မဆို function များကို ရေးသားနိုင်သည်။

Functions app များတွင် တစ်ခု သို့မဟုတ် တစ်ခုထက်ပိုသော *trigger များ* ပါဝင်သည်။ ၎င်းတို့သည် event များကို တုံ့ပြန်သည့် function များဖြစ်သည်။ Function app တစ်ခုအတွင်း trigger အများအပြား ထည့်နိုင်ပြီး၊ ၎င်းတို့အားလုံးသည် တူညီသော configuration ကို မျှဝေသုံးစွဲနိုင်သည်။ ဥပမာ၊ သင့် Functions app အတွက် configuration ဖိုင်တွင် IoT Hub ၏ ချိတ်ဆက်မှုအသေးစိတ်များကို ထည့်ထားနိုင်ပြီး၊ app အတွင်းရှိ function အားလုံးသည် ၎င်းကို အသုံးပြု၍ ချိတ်ဆက်ကာ event များကို စောင့်နားထောင်နိုင်သည်။

### လုပ်ငန်းတာဝန် - Azure Functions tooling ကို ထည့်သွင်းပါ

> ဤစာရေးချိန်တွင် Python project များအတွက် Azure Functions ကုဒ်ရေးကိရိယာများသည် Apple Silicon တွင် အပြည့်အဝ အလုပ်မလုပ်သေးပါ။ ထို့ကြောင့် Intel အခြေပြု Mac၊ Windows PC သို့မဟုတ် Linux PC ကို အသုံးပြုရန် လိုအပ်မည်။

Azure Functions ၏ အားသာချက်တစ်ခုမှာ ၎င်းတို့ကို စက်တွင်းတွင် လုပ်ဆောင်နိုင်ခြင်းဖြစ်သည်။ Cloud တွင် အသုံးပြုသည့် runtime တူညီမှုကို သင့်ကွန်ပျူတာတွင်လည်း လုပ်ဆောင်နိုင်သဖြင့် IoT မက်ဆေ့ချ်များကို တုံ့ပြန်သည့် ကုဒ်ကို ရေးသားပြီး စက်တွင်းတွင် လုပ်ဆောင်နိုင်သည်။ Event များကို ကိုင်တွယ်စဉ် သင့်ကုဒ်ကို debug လုပ်နိုင်သေးသည်။ သင့်ကုဒ်ကို ကျေနပ်ပါက cloud သို့ တင်ဖြန့်နိုင်သည်။

Azure Functions tooling ကို Azure Functions Core Tools ဟုခေါ်သော CLI အဖြစ် ရရှိနိုင်သည်။

1. ညွှန်ကြားချက်များအတိုင်း လုပ်ဆောင်၍ Azure Functions core tools ကို ထည့်သွင်းပါ [Azure Functions Core Tools documentation](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code အတွက် Azure Functions extension ကို ထည့်သွင်းပါ။ ဤ extension သည် Azure functions များကို ဖန်တီးခြင်း၊ debug လုပ်ခြင်းနှင့် တင်ဖြန့်ခြင်းတို့ကို ပံ့ပိုးပေးသည်။ ဤ extension ကို VS Code တွင် ထည့်သွင်းနည်းအတွက် [Azure Functions extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) ကို ကြည့်ပါ။

သင့် Azure Functions app ကို cloud သို့ တင်ဖြန့်သည့်အခါ အက်ပ်ဖိုင်များနှင့် log ဖိုင်များကဲ့သို့သော အရာများကို သိမ်းဆည်းရန် cloud storage အနည်းငယ်ကို အသုံးပြုရမည်။ သင့် Functions app ကို စက်တွင်းတွင် လုပ်ဆောင်သည့်အခါတွင်လည်း cloud storage သို့ ချိတ်ဆက်ရန် လိုအပ်သော်လည်း၊ တကယ့် cloud storage ကို အသုံးပြုမည့်အစား [Azurite](https://github.com/Azure/Azurite)ဟုခေါ်သော storage emulator ကို အသုံးပြုနိုင်သည်။ ၎င်းသည် စက်တွင်းတွင် လုပ်ဆောင်သော်လည်း cloud storage ကဲ့သို့ အလုပ်လုပ်သည်။

> 🎓 Azure တွင် Azure Functions အသုံးပြုသည့် storage သည် Azure Storage Account ဖြစ်သည်။ ဤ account များတွင် ဖိုင်များ၊ blob များ၊ table များထဲရှိ ဒေတာများ သို့မဟုတ် queue များထဲရှိ ဒေတာများကို သိမ်းဆည်းနိုင်သည်။ Functions app နှင့် web app ကဲ့သို့သော app များစွာအကြား storage account တစ်ခုကို မျှဝေသုံးစွဲနိုင်သည်။

1. Azurite သည် Node.js app ဖြစ်သောကြောင့် Node.js ကို ထည့်သွင်းရန် လိုအပ်သည်။ ဒေါင်းလုဒ်လုပ်ခြင်းနှင့် ထည့်သွင်းခြင်းဆိုင်ရာ ညွှန်ကြားချက်များကို [Node.js ဝဘ်ဆိုက်](https://nodejs.org/)တွင် ရှာတွေ့နိုင်သည်။ Mac အသုံးပြုပါက ၎င်းကို [Homebrew](https://formulae.brew.sh/formula/node).

1. မှလည်း ထည့်သွင်းနိုင်သည်။ အောက်ပါ command ကို အသုံးပြု၍ Azurite ကို ထည့်သွင်းပါ (`npm` သည် Node.js ကို ထည့်သွင်းသည့်အခါ ထည့်သွင်းပေးသော ကိရိယာတစ်ခုဖြစ်သည်):

    ```sh
    npm install -g azurite
    ```

1. Azurite အသုံးပြုမည့် အမည်တစ်ခု `azurite` ဖြင့် ဖိုင်တွဲတစ်ခု ဖန်တီးပြီး ဒေတာသိမ်းဆည်းရန် အသုံးပြုပါ-

    ```sh
    mkdir azurite
    ```

1. ဤဖိုင်တွဲအသစ်ကို သတ်မှတ်ပေးပြီး Azurite ကို လုပ်ဆောင်ပါ-

    ```sh
    azurite --location azurite
    ```

    Azurite storage emulator စတင်လည်ပတ်လာပြီး Functions runtime စက်တွင်းမှ ချိတ်ဆက်ရန် အသင့်ဖြစ်နေမည်။

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### လုပ်ငန်းတာဝန် - Azure Functions project တစ်ခု ဖန်တီးပါ

Functions app အသစ်တစ်ခု ဖန်တီးရန် Azure Functions CLI ကို အသုံးပြုနိုင်သည်။

1. သင့် Functions app အတွက် ဖိုင်တွဲတစ်ခု ဖန်တီးပြီး ၎င်းထဲသို့ ဝင်ပါ။ ၎င်းကို `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. ဟု အမည်ပေးပါ။ ဤဖိုင်တွဲအတွင်း Python virtual environment တစ်ခု ဖန်တီးပါ-

    ```sh
    python3 -m venv .venv
    ```

1. virtual environment ကို အသက်သွင်းပါ-

    * Windows တွင်-
        * Command Prompt သို့မဟုတ် Windows Terminal မှတစ်ဆင့် Command Prompt ကို အသုံးပြုပါက၊ အောက်ပါအတိုင်း လုပ်ဆောင်ပါ-

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell ကို အသုံးပြုပါက၊ အောက်ပါအတိုင်း လုပ်ဆောင်ပါ-

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS သို့မဟုတ် Linux တွင် အောက်ပါအတိုင်း လုပ်ဆောင်ပါ-

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ဤ command များကို virtual environment ဖန်တီးရန် command လုပ်ဆောင်ခဲ့သည့် တည်နေရာတစ်ခုတည်းမှ လုပ်ဆောင်ရမည်။ `.venv` ဖိုင်တွဲထဲသို့ ဝင်ရန် မလိုအပ်ပါ။ Activate command၊ package များထည့်သွင်းရန် သို့မဟုတ် ကုဒ်လုပ်ဆောင်ရန် command များကို virtual environment ဖန်တီးခဲ့သည့် ဖိုင်တွဲမှသာ အမြဲလုပ်ဆောင်ပါ။

1. ဤဖိုင်တွဲအတွင်း Functions app တစ်ခု ဖန်တီးရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    ၎င်းသည် လက်ရှိဖိုင်တွဲအတွင်း ဖိုင်သုံးခု ဖန်တီးပေးမည်-

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ဤ `local.settings.json` ဖိုင်တွင် Functions app အသုံးပြုမည့် storage account အတွက် setting တစ်ခု ပါရှိသည်။ မူလတန်ဖိုးမှာ ဗလာဖြစ်သောကြောင့် သတ်မှတ်ပေးရန် လိုအပ်သည်။ Azurite စက်တွင်း storage emulator သို့ ချိတ်ဆက်ရန် ဤတန်ဖိုးကို အောက်ပါအတိုင်း သတ်မှတ်ပါ-

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements ဖိုင်ကို အသုံးပြု၍ လိုအပ်သော Pip package များကို ထည့်သွင်းပါ-

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Functions app ကို cloud သို့ တင်ဖြန့်သည့်အခါ runtime က မှန်ကန်သော package များကို ထည့်သွင်းထားကြောင်း သေချာစေရန် လိုအပ်သော Pip package များကို ဤဖိုင်ထဲတွင် ထည့်ထားရမည်။

1. အရာအားလုံး မှန်ကန်စွာ အလုပ်လုပ်နေကြောင်း စမ်းသပ်ရန် Functions runtime ကို စတင်နိုင်သည်။ ၎င်းကို ပြုလုပ်ရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    func start
    ```

    Runtime စတင်လာပြီး job function (trigger များ).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ကို ရှာမတွေ့ကြောင်း ပြသသည်ကို တွေ့ရမည်။ Firewall အကြောင်း အသိပေးချက် ပေါ်လာပါက `func` အက်ပ်သည် သင့်ကွန်ရက်ကို ဖတ်ရှု၊ ရေးသားနိုင်ရန် ခွင့်ပြုပါ။

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Functions app သည် မှန်ကန်စွာ စတင်ပြီး လုပ်ဆောင်နေသော function များကို စာရင်းပြပါက ဤအရာများကို လျစ်လျူရှုနိုင်သည်။ [Microsoft Docs Q&A ရှိ ဤမေးခွန်း](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) တွင် ဖော်ပြထားသည့်အတိုင်း ၎င်းကို လျစ်လျူရှုနိုင်သည်။

1. နှိပ်၍ Functions app ကို ရပ်ပါ `ctrl+c`.

1. လက်ရှိဖိုင်တွဲကို VS Code တွင် ဖွင့်ပါ။ VS Code ကိုဖွင့်ပြီးနောက် ဤဖိုင်တွဲကို ဖွင့်နိုင်သကဲ့သို့ အောက်ပါ command ကို လုပ်ဆောင်၍လည်း ဖွင့်နိုင်သည်-

    ```sh
    code .
    ```

    VS Code သည် သင့် Functions project ကို သိရှိပြီး အောက်ပါအတိုင်း အသိပေးချက်တစ်ခု ပြသမည်-

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![အသိပေးချက်](../../../../../translated_images/my/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code terminal တွင် Python virtual environment အလုပ်လုပ်နေကြောင်း သေချာစစ်ဆေးပါ။ လိုအပ်ပါက ၎င်းကို ရပ်ပြီး ပြန်စပါ။

## IoT Hub event trigger တစ်ခု ဖန်တီးရန်

Functions app သည် သင်၏ serverless ကုဒ်ကို ထည့်သွင်းထားသည့် အခြေခံ app ဖြစ်သည်။ IoT Hub event များကို တုံ့ပြန်ရန် ဤ app တွင် IoT Hub trigger တစ်ခု ထည့်နိုင်သည်။ ဤ trigger သည် IoT Hub သို့ ပို့သော message စီးကြောင်းနှင့် ချိတ်ဆက်ပြီး ၎င်းတို့ကို တုံ့ပြန်ရန် လိုအပ်သည်။ ထို message စီးကြောင်းကို ရယူရန် trigger သည် IoT Hub ၏ *event hub နှင့် တွဲဖက်အသုံးပြုနိုင်သော endpoint သို့ ချိတ်ဆက်ရန် လိုအပ်သည်*.

IoT Hub သည် Azure Event Hubs ဟုခေါ်သော အခြား Azure ဝန်ဆောင်မှုတစ်ခုကို အခြေခံထားသည်။ Event Hubs သည် message များကို ပို့ရန်နှင့် လက်ခံရန် အသုံးပြုနိုင်သော ဝန်ဆောင်မှုဖြစ်ပြီး IoT Hub သည် ၎င်းကို တိုးချဲ့ကာ IoT စက်များအတွက် လုပ်ဆောင်ချက်များ ထည့်သွင်းထားသည်။ IoT Hub မှ message များကို ဖတ်ရန် ချိတ်ဆက်ပုံသည် Event Hubs ကို အသုံးပြုစဉ် ချိတ်ဆက်ပုံနှင့် တူညီသည်။

✅ လေ့လာကြည့်ပါ- Event Hubs ၏ ခြုံငုံသုံးသပ်ချက်ကို ဤနေရာတွင် ဖတ်ပါ- [Azure Event Hubs စာတမ်း](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)။ အခြေခံလုပ်ဆောင်ချက်များသည် IoT Hub နှင့် မည်သို့ ကွာခြားသနည်း။

IoT စက်တစ်ခုသည် IoT Hub သို့ ချိတ်ဆက်ရန် ခွင့်ပြုထားသော စက်များသာ ချိတ်ဆက်နိုင်ကြောင်း အာမခံပေးသည့် လျှို့ဝှက်သော့ကို အသုံးပြုရမည်။ message များကို ဖတ်ရန် ချိတ်ဆက်သည့်အခါလည်း အလားတူဖြစ်ပြီး သင်၏ကုဒ်အတွက် လျှို့ဝှက်သော့နှင့် IoT Hub ၏ အသေးစိတ်အချက်အလက်များ ပါဝင်သည့် connection string တစ်ခု လိုအပ်မည်။

> 💁 သင်ရရှိသော မူရင်း connection string တွင် **iothubowner** ခွင့်ပြုချက်များ ပါဝင်ပြီး ၎င်းကို အသုံးပြုသည့် မည်သည့်ကုဒ်ကိုမဆို IoT Hub အပေါ် အပြည့်အဝ ခွင့်ပြုချက်ပေးသည်။ အကောင်းဆုံးမှာ လိုအပ်သည့် အနိမ့်ဆုံးအဆင့် ခွင့်ပြုချက်များဖြင့် ချိတ်ဆက်သင့်သည်။ ၎င်းကို နောက်သင်ခန်းစာတွင် ဆွေးနွေးမည်။

trigger ချိတ်ဆက်ပြီးသည်နှင့် မည်သည့်စက်က ပို့သည်ဖြစ်စေ IoT Hub သို့ ပို့သော message တစ်ခုစီအတွက် function အတွင်းရှိ ကုဒ်ကို ခေါ်ယူမည်။ message ကို trigger သို့ parameter အဖြစ် ပေးပို့မည်။

### လုပ်ငန်းတာဝန် - Event Hub နှင့် တွဲဖက်အသုံးပြုနိုင်သော endpoint ၏ connection string ကို ရယူရန်

1. IoT Hub ၏ Event Hub နှင့် တွဲဖက်အသုံးပြုနိုင်သော endpoint အတွက် connection string ကို ရယူရန် VS Code terminal မှ အောက်ပါ command ကို ဖွင့်ပါ-

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    အောက်ပါနေရာတွင် `<hub_name>` အစား သင်၏ IoT Hub အတွက် အသုံးပြုခဲ့သော အမည်ကို ထည့်ပါ။

1. VS Code တွင် `local.settings.json` ဖိုင်ကို ဖွင့်ပါ။ အောက်ပါ အပိုတန်ဖိုးကို `Values` ကဏ္ဍအတွင်း ထည့်ပါ-

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    အောက်ပါနေရာတွင် `<connection string>` အစား ယခင်အဆင့်မှ တန်ဖိုးကို ထည့်ပါ။ မှန်ကန်သော JSON ဖြစ်စေရန် အပေါ်ရှိ စာကြောင်းနောက်တွင် ကော်မာတစ်ခု ထည့်ရန် လိုအပ်မည်။

### လုပ်ငန်းတာဝန် - event trigger တစ်ခု ဖန်တီးရန်

ယခု event trigger ကို ဖန်တီးရန် အဆင်သင့်ဖြစ်ပါပြီ။

1. VS Code terminal မှ `soil-moisture-trigger` ဖိုလ်ဒါအတွင်း၌ အောက်ပါ command ကို ဖွင့်ပါ-

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ၎င်းသည် အမည်ရှိ Function အသစ်တစ်ခုကို ဖန်တီးသည်- `iot-hub-trigger`။ trigger သည် IoT Hub ပေါ်ရှိ Event Hub နှင့် တွဲဖက်အသုံးပြုနိုင်သော endpoint သို့ ချိတ်ဆက်မည်ဖြစ်သောကြောင့် event hub trigger ကို အသုံးပြုနိုင်သည်။ IoT Hub အတွက် သီးသန့် trigger မရှိပါ။

၎င်းသည် `soil-moisture-trigger` ဖိုလ်ဒါအတွင်း ဤ function ပါဝင်သော ဖိုလ်ဒါတစ်ခုကို အောက်ပါအမည်ဖြင့် ဖန်တီးမည်- `iot-hub-trigger` ။ ထိုဖိုလ်ဒါအတွင်း အောက်ပါဖိုင်များ ပါဝင်မည်-

* `__init__.py` - ဤဖိုင်သည် trigger ပါဝင်သော Python ကုဒ်ဖိုင်ဖြစ်ပြီး ဤဖိုလ်ဒါကို Python module အဖြစ် ပြောင်းရန် စံ Python ဖိုင်အမည်ပေးပုံကို အသုံးပြုထားသည်။

    ဤဖိုင်တွင် အောက်ပါကုဒ် ပါဝင်မည်-

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    trigger ၏ အဓိကအစိတ်အပိုင်းမှာ `main` function ဖြစ်သည်။ IoT Hub မှ event များဖြင့် ခေါ်ယူသော function သည် ဤ function ဖြစ်သည်။ ဤ function တွင် အောက်ပါအမည်ရှိ parameter တစ်ခု ပါရှိသည်- `event` ။ ၎င်းတွင် အောက်ပါတစ်ခု ပါဝင်သည်- `EventHubEvent`။ IoT Hub သို့ message တစ်ခု ပို့သည့်အခါတိုင်း ဤ function ကို ခေါ်ယူပြီး ထို message ကို အောက်ပါအဖြစ် ပေးပို့သည်- `event`။ ထို့အပြင် ယခင်သင်ခန်းစာတွင် တွေ့ခဲ့သော annotation များနှင့် တူညီသည့် property များကိုလည်း ပေးပို့သည်။

    The core of this function logs the event.

* `function.json` - ဤဖိုင်တွင် trigger အတွက် configuration ပါဝင်သည်။ အဓိက configuration သည် အောက်ပါအမည်ရှိ ကဏ္ဍတွင် ရှိသည်- `bindings`။ binding ဆိုသည်မှာ Azure Functions နှင့် အခြား Azure ဝန်ဆောင်မှုများအကြား ချိတ်ဆက်မှုကို ခေါ်ဆိုသော အသုံးအနှုန်းဖြစ်သည်။ ဤ function တွင် event hub သို့ input binding တစ်ခုရှိပြီး event hub သို့ ချိတ်ဆက်ကာ ဒေတာကို လက်ခံသည်။

    > 💁 function တစ်ခု၏ output ကို အခြားဝန်ဆောင်မှုသို့ ပို့ရန် output binding များကိုလည်း အသုံးပြုနိုင်သည်။ ဥပမာ database တစ်ခုသို့ output binding ထည့်ပြီး function မှ IoT Hub event ကို ပြန်ပေးပါက ၎င်းကို database အတွင်း အလိုအလျောက် ထည့်သွင်းမည်။

    ✅ လေ့လာကြည့်ပါ- binding များအကြောင်းကို ဤနေရာတွင် ဖတ်ပါ- [Azure Functions trigger နှင့် binding သဘောတရားများဆိုင်ရာ စာတမ်း](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    အောက်ပါ `bindings` ကဏ္ဍတွင် binding အတွက် configuration ပါဝင်သည်။ သတိပြုရမည့် တန်ဖိုးများမှာ-

  * `"type": "eventHubTrigger"` - ဤတန်ဖိုးက Event Hub မှ event များကို နားထောင်ရန် လိုအပ်ကြောင်း function ကို ပြောပြသည်
  * `"name": "events"` - ၎င်းသည် Event Hub event များအတွက် အသုံးပြုမည့် parameter အမည်ဖြစ်သည်။ ၎င်းသည် Python ကုဒ်ရှိ အောက်ပါ `main` function ၏ parameter အမည်နှင့် ကိုက်ညီသည်။
  * `"direction": "in"` - ၎င်းသည် input binding ဖြစ်ပြီး event hub မှ ဒေတာသည် function အတွင်းသို့ ဝင်လာသည်
  * `"connection": ""` - ၎င်းသည် connection string ကို ဖတ်ယူမည့် setting ၏ အမည်ကို သတ်မှတ်သည်။ local တွင် ဖွင့်သောအခါ ဤ setting ကို အောက်ပါ `local.settings.json` ဖိုင်မှ ဖတ်ယူမည်။

    > 💁 connection string ကို အောက်ပါ `function.json` ဖိုင်တွင် သိမ်းဆည်း၍ မရဘဲ settings မှ ဖတ်ယူရမည်။ ၎င်းသည် connection string ကို မတော်တဆ ထုတ်ဖော်မိခြင်းမှ ကာကွယ်ရန် ဖြစ်သည်။

1. အောက်ပါ [Azure Functions template ရှိ bug တစ်ခုကြောင့်](https://github.com/Azure/azure-functions-templates/issues/1250)၊ အောက်ပါ `function.json` တွင် အောက်ပါ `cardinality` အကွက်အတွက် တန်ဖိုးမှားနေသည်။ ဤအကွက်ကို အောက်ပါမှ `many` အောက်ပါတန်ဖိုးသို့ ပြင်ပါ- `one`:

    ```json
    "cardinality": "one",
    ```

1. အောက်ပါ `"connection"` ၏ တန်ဖိုးကို `function.json` ဖိုင်အတွင်း ပြင်ဆင်ပြီး `local.settings.json` ဖိုင်သို့ သင်အသစ်ထည့်ထားသော တန်ဖိုးကို ညွှန်းစေပါ-

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 သတိရပါ - ၎င်းသည် setting ကို ညွှန်းရမည်ဖြစ်ပြီး အမှန်တကယ် connection string ကို မထည့်ရပါ။

1. connection string တွင် `eventHubName` တန်ဖိုး ပါဝင်သောကြောင့် `function.json` ဖိုင်ရှိ ၎င်း၏တန်ဖိုးကို ရှင်းလင်းရန် လိုအပ်သည်။ ဤတန်ဖိုးကို ဗလာ string အဖြစ် ပြင်ပါ-

    ```json
    "eventHubName": "",
    ```

### လုပ်ငန်းတာဝန် - event trigger ကို ဖွင့်ရန်

1. IoT Hub event monitor ကို ဖွင့်မထားကြောင်း သေချာစစ်ဆေးပါ။ ၎င်းကို functions app နှင့် တစ်ပြိုင်တည်း ဖွင့်ထားပါက functions app သည် ချိတ်ဆက်၍ event များကို ရယူဆောင်ရွက်နိုင်မည် မဟုတ်ပါ။

    > 💁 app အများအပြားသည် မတူညီသော *consumer group များကို အသုံးပြု၍ IoT Hub endpoint များသို့ ချိတ်ဆက်နိုင်သည်*. ၎င်းတို့ကို နောက်သင်ခန်းစာတွင် ဆွေးနွေးမည်။

1. Functions app ကို ဖွင့်ရန် VS Code terminal မှ အောက်ပါ command ကို ဖွင့်ပါ

    ```sh
    func start
    ```

    Functions app သည် စတင်ပြီး အောက်ပါ `iot-hub-trigger` function ကို ရှာဖွေတွေ့ရှိမည်။ ထို့နောက် ပြီးခဲ့သော တစ်ရက်အတွင်း IoT Hub သို့ ပို့ထားပြီးသော event များကို ဆောင်ရွက်မည်။

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    function ခေါ်ယူမှုတစ်ခုစီကို output တွင် အောက်ပါ `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` block ဖြင့် ဝန်းရံပြသမည်ဖြစ်သောကြောင့် function ခေါ်ယူမှုတစ်ခုစီတွင် message မည်မျှ ဆောင်ရွက်ခဲ့သည်ကို သိနိုင်သည်။

1. သင်၏ IoT စက် အလုပ်လုပ်နေကြောင်း သေချာစစ်ဆေးပါ။ Functions app တွင် မြေဆီလွှာစိုထိုင်းဆ message အသစ်များ ပေါ်လာသည်ကို တွေ့ရမည်။

1. Functions app ကို ရပ်ပြီး ပြန်စပါ။ ယခင် message များကို ထပ်မံဆောင်ရွက်တော့မည်မဟုတ်ဘဲ message အသစ်များကိုသာ ဆောင်ရွက်သည်ကို တွေ့ရမည်။

> 💁 VS Code သည် Functions များကို debugging လုပ်ခြင်းကိုလည်း ပံ့ပိုးသည်။ ကုဒ်စာကြောင်းတစ်ခုစီ၏ အစဘက်ရှိ အနားသတ်ကို နှိပ်၍ဖြစ်စေ၊ ကုဒ်စာကြောင်းပေါ်တွင် cursor ချထားပြီး အောက်ပါတို့ကို ရွေး၍ဖြစ်စေ breakpoint များ သတ်မှတ်နိုင်သည်- *Run -> Toggle breakpoint*, သို့မဟုတ် အောက်ပါကို နှိပ်နိုင်သည်- `F9`။ debugger ကို ဖွင့်ရန် အောက်ပါတို့ကို ရွေးနိုင်သည်- *Run -> Start debugging*, သို့မဟုတ် အောက်ပါကို နှိပ်နိုင်သည်- `F5`။ ထို့အပြင် *Run and debug* အကန့်ကို ရွေးပြီး **Start debugging** ခလုတ်ကို နှိပ်နိုင်သည်။ ဤသို့လုပ်ခြင်းဖြင့် ဆောင်ရွက်နေသော event များ၏ အသေးစိတ်ကို ကြည့်နိုင်သည်။

#### ပြဿနာဖြေရှင်းခြင်း

* အောက်ပါ error ကို တွေ့ရပါက-

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite အလုပ်လုပ်နေကြောင်းနှင့် `AzureWebJobsStorage` ကို `local.settings.json` ဖိုင်တွင် အောက်ပါတန်ဖိုးအဖြစ် သတ်မှတ်ထားကြောင်း စစ်ဆေးပါ- `UseDevelopmentStorage=true`.

* အောက်ပါ error ကို တွေ့ရပါက-

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    အောက်ပါ `cardinality` ကို `function.json` ဖိုင်တွင် အောက်ပါတန်ဖိုးအဖြစ် သတ်မှတ်ထားကြောင်း စစ်ဆေးပါ- `one`.

* အောက်ပါ error ကို တွေ့ရပါက-

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    အောက်ပါ `eventHubName` ကို `function.json` ဖိုင်တွင် ဗလာ string အဖြစ် သတ်မှတ်ထားကြောင်း စစ်ဆေးပါ။

## serverless ကုဒ်မှ direct method request များ ပို့ရန်

ယခုအချိန်အထိ သင်၏ Functions app သည် Event Hub နှင့် တွဲဖက်အသုံးပြုနိုင်သော endpoint ကို အသုံးပြု၍ IoT Hub မှ message များကို နားထောင်နေသည်။ ယခု IoT စက်သို့ command များ ပို့ရန် လိုအပ်သည်။ ၎င်းကို အောက်ပါမှတစ်ဆင့် IoT Hub သို့ မတူညီသော ချိတ်ဆက်မှုတစ်ခု အသုံးပြု၍ ဆောင်ရွက်သည်- *Registry Manager*. Registry Manager သည် IoT Hub တွင် မည်သည့်စက်များကို မှတ်ပုံတင်ထားသည်ကို ကြည့်ရှုနိုင်ပြီး cloud မှ စက်သို့ message များ၊ direct method request များ ပို့ခြင်း သို့မဟုတ် device twin ကို ပြင်ဆင်ခြင်းဖြင့် ထိုစက်များနှင့် ဆက်သွယ်နိုင်သည့် ကိရိယာတစ်ခုဖြစ်သည်။ IoT Hub တွင် IoT စက်များကို မှတ်ပုံတင်ရန်၊ ပြင်ဆင်ရန် သို့မဟုတ် ဖျက်ရန်လည်း အသုံးပြုနိုင်သည်။

Registry Manager သို့ ချိတ်ဆက်ရန် connection string တစ်ခု လိုအပ်သည်။

### လုပ်ငန်းတာဝန် - Registry Manager connection string ကို ရယူရန်

1. connection string ကို ရယူရန် အောက်ပါ command ကို ဖွင့်ပါ-

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    အောက်ပါနေရာတွင် `<hub_name>` အစား သင်၏ IoT Hub အတွက် အသုံးပြုခဲ့သော အမည်ကို ထည့်ပါ။

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code တွင် `local.settings.json` ဖိုင်ကို ဖွင့်ပါ။ အောက်ပါ အပိုတန်ဖိုးကို `Values` ကဏ္ဍအတွင်း ထည့်ပါ-

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    အောက်ပါနေရာတွင် `<connection string>` အစား ယခင်အဆင့်မှ တန်ဖိုးကို ထည့်ပါ။ မှန်ကန်သော JSON ဖြစ်စေရန် အပေါ်ရှိ စာကြောင်းနောက်တွင် ကော်မာတစ်ခု ထည့်ရန် လိုအပ်မည်။

### လုပ်ငန်းတာဝန် - စက်တစ်ခုသို့ direct method request ပို့ရန်

1. Registry Manager အတွက် SDK ကို Pip package တစ်ခုမှတစ်ဆင့် ရယူနိုင်သည်။ ဤ package အပေါ် မှီခိုမှုကို ထည့်ရန် အောက်ပါစာကြောင်းကို `requirements.txt` ဖိုင်တွင် ထည့်ပါ-

    ```sh
    azure-iot-hub
    ```

1. VS Code terminal တွင် virtual environment ကို အသက်သွင်းထားကြောင်း သေချာစစ်ဆေးပြီး Pip package များကို ထည့်သွင်းရန် အောက်ပါ command ကို ဖွင့်ပါ-

    ```sh
    pip install -r requirements.txt
    ```

1. အောက်ပါ import များကို `__init__.py` ဖိုင်တွင် ထည့်ပါ-

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    ၎င်းသည် system library အချို့အပြင် Registry Manager နှင့် အပြန်အလှန် ဆောင်ရွက်ရန်နှင့် direct method request များ ပို့ရန် library များကိုပါ import လုပ်သည်။

1. အောက်ပါ `main` method အတွင်းရှိ ကုဒ်ကို ဖယ်ရှားပါ၊ သို့သော် method ကိုယ်တိုင်ကို ချန်ထားပါ။

1. အောက်ပါ `main` method တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    ဤကုဒ်သည် IoT စက်က ပို့ထားသော JSON message ပါဝင်သည့် event ၏ body ကို ထုတ်ယူသည်။

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. ၎င်း၏အောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    ဤကုဒ်သည် message မှ မြေဆီလွှာစိုထိုင်းဆကို ရယူသည်။ ထို့နောက် မြေဆီလွှာစိုထိုင်းဆကို စစ်ဆေးပြီး တန်ဖိုးအပေါ် မူတည်၍ အောက်ပါ `relay_on` သို့မဟုတ် `relay_off` direct method အတွက် direct method request ကို ကူညီဆောင်ရွက်မည့် class တစ်ခု ဖန်တီးသည်။ method request တွင် payload မလိုအပ်သောကြောင့် ဗလာ JSON document တစ်ခု ပို့သည်။

1. ၎င်း၏အောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ဤကုဒ်သည် အောက်ပါ `REGISTRY_MANAGER_CONNECTION_STRING` ကို `local.settings.json` ဖိုင်မှ ဖတ်ယူသည်။ ဤဖိုင်ရှိ တန်ဖိုးများကို environment variable များအဖြစ် အသုံးပြုနိုင်ပြီး ၎င်းတို့ကို အောက်ပါ `os.environ` function ဖြင့် ဖတ်ယူနိုင်သည်။ ထို function သည် environment variable အားလုံး၏ dictionary ကို ပြန်ပေးသည်။

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. ဤအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    ဤကုဒ်သည် telemetry ပေးပို့ခဲ့သော စက်ပစ္စည်းထံသို့ direct method request ကို ပေးပို့ရန် registry manager ကို ညွှန်ကြားသည်။

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions app ကို run လုပ်ပြီး သင်၏ IoT စက်ပစ္စည်းက ဒေတာပေးပို့နေကြောင်း သေချာပါစေ။ မက်ဆေ့ချ်များကို လုပ်ဆောင်နေပြီး direct method request များ ပေးပို့နေသည်ကို တွေ့ရပါမည်။ တန်ဖိုးများ ပြောင်းလဲပြီး relay အဖွင့်အပိတ် ဖြစ်သည်ကို ကြည့်ရန် မြေဆီလွှာစိုထိုင်းဆ အာရုံခံကိရိယာကို မြေဆီလွှာထဲသို့ ထည့်လိုက်၊ ပြန်ထုတ်လိုက် လုပ်ပါ။

> 💁 ဤကုဒ်ကို [ကုဒ်/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ဖိုလ်ဒါတွင် ရှာတွေ့နိုင်သည်။

## သင်၏ serverless ကုဒ်ကို cloud သို့ deploy လုပ်ပါ

သင်၏ကုဒ်သည် ယခုအခါ စက်တွင်းတွင် အလုပ်လုပ်နေပြီဖြစ်သောကြောင့် နောက်တစ်ဆင့်မှာ Functions App ကို cloud သို့ deploy လုပ်ရန် ဖြစ်သည်။

### လုပ်ငန်းတာဝန် - cloud ရင်းမြစ်များ ဖန်တီးခြင်း

သင်၏ Functions app ကို Azure ရှိ Functions App resource တစ်ခုသို့ deploy လုပ်ရမည်ဖြစ်ပြီး၊ ၎င်းသည် သင်၏ IoT Hub အတွက် ဖန်တီးထားသော Resource Group အတွင်းတွင် ရှိမည်ဖြစ်သည်။ စက်တွင်းတွင် လုပ်ဆောင်နေသော အတုယူထားသည့် Storage Account ကို အစားထိုးရန် Azure တွင် Storage Account တစ်ခုကိုလည်း ဖန်တီးရန် လိုအပ်မည်ဖြစ်သည်။

1. Storage Account တစ်ခုဖန်တီးရန် အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    အစားထိုးပါ `<storage_name>` သင်၏ Storage Account အမည်ဖြင့် အစားထိုးပါ။ ဤအမည်သည် Storage Account ကို ဝင်ရောက်အသုံးပြုရန် အသုံးပြုသည့် URL ၏ အစိတ်အပိုင်းဖြစ်သောကြောင့် တစ်ကမ္ဘာလုံးတွင် တစ်ခုတည်းသာ ဖြစ်ရမည်။ ဤအမည်အတွက် စာလုံးအသေးနှင့် ဂဏန်းများကိုသာ အသုံးပြုနိုင်ပြီး အခြားအက္ခရာများကို အသုံးပြု၍မရပါ။ အများဆုံး ၂၄ လုံးအထိသာ ရနိုင်သည်။ ဥပမာ `sms` ကဲ့သို့သော အမည်ကို အသုံးပြုပြီး အဆုံးတွင် ကျပန်းစကားလုံးများ သို့မဟုတ် သင်၏အမည်ကဲ့သို့ ထူးခြားသောအရာတစ်ခု ထည့်ပါ။

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App တစ်ခုဖန်တီးရန် အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    အစားထိုးပါ `<location>` ပြီးခဲ့သောသင်ခန်းစာတွင် Resource Group ဖန်တီးစဉ် အသုံးပြုခဲ့သော တည်နေရာဖြင့် အစားထိုးပါ။

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### လုပ်ငန်းတာဝန် - သင်၏ application settings များကို တင်ခြင်း

သင်၏ Functions App ကို ဖန်တီးစဉ် setting အချို့ကို `local.settings.json` ဖိုင်တွင် IoT Hub အတွက် connection string များနှင့်အတူ သိမ်းဆည်းထားခဲ့သည်။ သင်၏ကုဒ်က အသုံးပြုနိုင်ရန် ၎င်းတို့ကို Azure ရှိ သင်၏ Function App ၏ Application Settings ထဲသို့ ရေးသားရမည်။

> 🎓 `local.settings.json` ဖိုင်သည် စက်တွင်းဖွံ့ဖြိုးတိုးတက်ရေး setting များအတွက်သာ ဖြစ်ပြီး ၎င်းတို့ကို GitHub ကဲ့သို့သော source code control ထဲသို့ check in မလုပ်သင့်ပါ။ Cloud သို့ deploy လုပ်သောအခါ Application Settings ကို အသုံးပြုသည်။ Application Settings များသည် cloud တွင် လက်ခံထားသော key/value အတွဲများဖြစ်ပြီး သင်၏ကုဒ်အတွင်းရှိ environment variable များမှတစ်ဆင့် သို့မဟုတ် သင်၏ကုဒ်က IoT Hub သို့ ချိတ်ဆက်ချိန်တွင် runtime က ဖတ်ယူသည်။

1. Functions App Application Settings ထဲတွင် `IOT_HUB_CONNECTION_STRING` setting ကို သတ်မှတ်ရန် အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    အစားထိုးပါ `<functions_app_name>` သင်၏ Functions App အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့် အစားထိုးပါ။

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. အထက်ပါအဆင့်ကို ထပ်လုပ်ပါ၊ သို့သော် `REGISTRY_MANAGER_CONNECTION_STRING` ၏ တန်ဖိုးကို သင်၏ `local.settings.json` ဖိုင်ရှိ သက်ဆိုင်ရာ တန်ဖိုးအဖြစ် သတ်မှတ်ပါ။

ဤ command များကို run လုပ်သောအခါ function app အတွက် Application Settings အားလုံး၏စာရင်းကိုလည်း ထုတ်ပြပါလိမ့်မည်။ သင်၏တန်ဖိုးများကို မှန်ကန်စွာ သတ်မှတ်ထားကြောင်း စစ်ဆေးရန် ၎င်းကို အသုံးပြုနိုင်သည်။

> 💁 `AzureWebJobsStorage`အတွက် တန်ဖိုးတစ်ခုကို ကြိုတင်သတ်မှတ်ထားသည်ကို တွေ့ရပါမည်။ သင်၏ `local.settings.json` ဖိုင်တွင် ၎င်းကို စက်တွင်း storage emulator ကို အသုံးပြုရန် တန်ဖိုးသတ်မှတ်ထားခဲ့သည်။ Functions App ကို ဖန်တီးစဉ် Storage Account ကို parameter အဖြစ် ပေးခဲ့သောကြောင့် ဤ setting တွင် အလိုအလျောက် သတ်မှတ်ပေးထားသည်။

### လုပ်ငန်းတာဝန် - သင်၏ Functions App ကို cloud သို့ deploy လုပ်ခြင်း

ယခုအခါ Functions App အဆင်သင့်ဖြစ်ပြီဖြစ်၍ သင်၏ကုဒ်ကို deploy လုပ်နိုင်ပါပြီ။

1. သင်၏ Functions App ကို publish လုပ်ရန် VS Code terminal မှ အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    အစားထိုးပါ `<functions_app_name>` သင်၏ Functions App အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့် အစားထိုးပါ။

ကုဒ်ကို package လုပ်ပြီး Functions App သို့ ပေးပို့မည်ဖြစ်ကာ ထိုနေရာတွင် deploy လုပ်ပြီး စတင်မည်ဖြစ်သည်။ Console output အများအပြား ထွက်လာပြီး အဆုံးတွင် deploy လုပ်ပြီးကြောင်း အတည်ပြုချက်နှင့် deploy လုပ်ထားသော function များစာရင်းကို ပြသမည်ဖြစ်သည်။ ဤအခြေအနေတွင် စာရင်း၌ trigger တစ်ခုသာ ပါဝင်မည်ဖြစ်သည်။

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

သင်၏ IoT စက်ပစ္စည်း လုပ်ဆောင်နေကြောင်း သေချာပါစေ။ မြေဆီလွှာစိုထိုင်းဆကို ချိန်ညှိခြင်း သို့မဟုတ် အာရုံခံကိရိယာကို မြေဆီလွှာထဲသို့ ထည့်လိုက်၊ ပြန်ထုတ်လိုက် လုပ်ခြင်းဖြင့် စိုထိုင်းဆအဆင့်ကို ပြောင်းလဲပါ။ မြေဆီလွှာစိုထိုင်းဆ ပြောင်းလဲသည်နှင့် relay အဖွင့်အပိတ် ဖြစ်သည်ကို တွေ့ရပါမည်။

---

## 🚀 စိန်ခေါ်မှု

ပြီးခဲ့သောသင်ခန်းစာတွင် relay ဖွင့်ထားစဉ်နှင့် ပိတ်ပြီးနောက် ခဏတာအတွင်း MQTT မက်ဆေ့ချ်များမှ unsubscribe လုပ်ခြင်းဖြင့် relay အတွက် အချိန်ကို စီမံခဲ့သည်။ ဤနေရာတွင် ထိုနည်းလမ်းကို အသုံးပြု၍မရပါ - သင်၏ IoT Hub trigger ကို unsubscribe လုပ်၍မရပါ။

သင်၏ Functions App တွင် ဤအခြေအနေကို ကိုင်တွယ်နိုင်မည့် နည်းလမ်းအမျိုးမျိုးကို စဉ်းစားကြည့်ပါ။

## သင်ခန်းစာအပြီး မေးခွန်းလွှာ

[သင်ခန်းစာအပြီး မေးခွန်းလွှာ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ပြန်လည်သုံးသပ်ခြင်းနှင့် ကိုယ်တိုင်လေ့လာခြင်း

* serverless computing အကြောင်းကို အောက်ပါနေရာတွင် ဖတ်ရှုပါ - [Wikipedia ရှိ Serverless Computing စာမျက်နှာ](https://wikipedia.org/wiki/Serverless_computing)
* ဥပမာအချို့ ထပ်မံပါဝင်သော Azure တွင် serverless အသုံးပြုခြင်းအကြောင်းကို အောက်ပါနေရာတွင် ဖတ်ရှုပါ - [IoT လိုအပ်ချက်များအတွက် serverless အသုံးပြုခြင်းအကြောင်း Azure ဘလော့ဂ်ပို့စ်](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions အကြောင်းကို အောက်ပါနေရာတွင် ပိုမိုလေ့လာပါ - [Azure Functions YouTube ချန်နယ်](https://www.youtube.com/c/AzureFunctions)

## တာဝန်

[လက်ဖြင့် relay ထိန်းချုပ်မှု ထည့်ပါ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->