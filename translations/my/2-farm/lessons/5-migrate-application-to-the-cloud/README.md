# သင့်အက်ပ်၏ လုပ်ဆောင်ချက်ဆိုင်ရာ ယုတ္တိကို cloud သို့ ပြောင်းရွှေ့ပါ

![ဤသင်ခန်းစာ၏ sketchnote အကျဉ်းချုပ်](../../../../../translated_images/my/lesson-9.dfe99c8e891f48e1.webp)

> sketchnote ရေးဆွဲသူ [Nitya Narasimhan](https://github.com/nitya)ပိုကြီးသောပုံကို ကြည့်ရန် ပုံကို နှိပ်ပါ။


ဤသင်ခန်းစာကို [IoT for Beginners Project 2 - Digital Agriculture စီးရီး၏ အစိတ်အပိုင်းတစ်ခုအဖြစ် သင်ကြားခဲ့ပါသည်](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) မှ [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![serverless code ဖြင့် သင့် IoT စက်ကို ထိန်းချုပ်ပါ](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## သင်ခန်းစာမတိုင်မီ မေးခွန်းများ

[သင်ခန်းစာမတိုင်မီ မေးခွန်းများ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## နိဒါန်း

ပြီးခဲ့သည့်သင်ခန်းစာတွင် သင့်အပင်၏ မြေဆီလွှာစိုထိုင်းဆကို စောင့်ကြည့်ခြင်းနှင့် relay ထိန်းချုပ်ခြင်းတို့ကို cloud အခြေပြု IoT ဝန်ဆောင်မှုတစ်ခုနှင့် မည်သို့ချိတ်ဆက်ရမည်ကို သင်လေ့လာခဲ့သည်။ နောက်တစ်ဆင့်မှာ relay ၏ အချိန်ကိုက်မှုကို ထိန်းချုပ်သည့် server code ကို cloud သို့ ရွှေ့ရန်ဖြစ်သည်။ ဤသင်ခန်းစာတွင် serverless functions ကို အသုံးပြုပြီး ထိုသို့လုပ်ဆောင်ပုံကို သင်လေ့လာရမည်။

ဤသင်ခန်းစာတွင် အောက်ပါတို့ကို လေ့လာပါမည်-

* [serverless ဆိုသည်မှာ အဘယ်နည်း။](#what-is-serverless)
* [serverless အက်ပ်တစ်ခု ဖန်တီးခြင်း](#create-a-serverless-application)
* [IoT Hub event trigger တစ်ခု ဖန်တီးခြင်း](#create-an-iot-hub-event-trigger)
* [serverless code မှ direct method request များ ပေးပို့ခြင်း](#send-direct-method-requests-from-serverless-code)
* [သင့် serverless code ကို cloud သို့ deploy လုပ်ခြင်း](#deploy-your-serverless-code-to-the-cloud)

## serverless ဆိုသည်မှာ အဘယ်နည်း။

Serverless သို့မဟုတ် serverless computing ဆိုသည်မှာ အမျိုးမျိုးသော event များကို တုံ့ပြန်ရန် cloud ပေါ်တွင် လုပ်ဆောင်သည့် code အပိုင်းငယ်များကို ဖန်တီးခြင်းဖြစ်သည်။ event ဖြစ်ပေါ်လာသည့်အခါ သင့် code ကို လုပ်ဆောင်ပြီး ထို event နှင့်ပတ်သက်သော ဒေတာများကို ၎င်းထံ ပေးပို့သည်။ ဤ event များသည် web request များ၊ queue ထဲသို့ ထည့်လိုက်သော message များ၊ database အတွင်းရှိ ဒေတာပြောင်းလဲမှုများ သို့မဟုတ် IoT စက်များက IoT ဝန်ဆောင်မှုတစ်ခုသို့ ပေးပို့သော message များအပါအဝင် အမျိုးမျိုးသောအရာများမှ ဖြစ်ပေါ်လာနိုင်သည်။

![IoT ဝန်ဆောင်မှုတစ်ခုမှ serverless ဝန်ဆောင်မှုတစ်ခုသို့ ပေးပို့သည့် event များကို တစ်ချိန်တည်းတွင် လုပ်ဆောင်နေသော function များစွာက တစ်ပြိုင်နက် စီမံဆောင်ရွက်နေသည့်ပုံ](../../../../../translated_images/my/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 ယခင်က database trigger များကို အသုံးပြုဖူးပါက၊ row တစ်ခု ထည့်သွင်းခြင်းကဲ့သို့သော event တစ်ခုကြောင့် code ကို လုပ်ဆောင်စေသည့် အလားတူအရာဟု မှတ်ယူနိုင်သည်။

![event များစွာကို တစ်ချိန်တည်းတွင် ပေးပို့သည့်အခါ serverless ဝန်ဆောင်မှုသည် ၎င်းတို့အားလုံးကို တစ်ပြိုင်နက် လုပ်ဆောင်နိုင်ရန် အရွယ်အစားတိုးချဲ့သည်](../../../../../translated_images/my/serverless-scaling.f8c769adf0413fd1.webp)

event ဖြစ်ပေါ်သည့်အခါမှသာ သင့် code ကို လုပ်ဆောင်ပြီး အခြားအချိန်များတွင် သင့် code ကို ဆက်လက်အသက်ဝင်နေစေသည့်အရာ မရှိပါ။ event ဖြစ်ပေါ်သည်နှင့် သင့် code ကို တင်ပြီး လုပ်ဆောင်သည်။ ထို့ကြောင့် serverless သည် အလွန်ကောင်းစွာ အရွယ်အစားတိုးချဲ့နိုင်သည်။ event များစွာ တစ်ပြိုင်နက် ဖြစ်ပေါ်ပါက cloud ပံ့ပိုးသူသည် ရရှိနိုင်သော server များပေါ်တွင် သင့်လိုအပ်သလောက် function ကို အကြိမ်များစွာ တစ်ပြိုင်နက် လုပ်ဆောင်ပေးနိုင်သည်။ သို့သော် event များအကြား အချက်အလက်မျှဝေရန် လိုအပ်ပါက ၎င်းကို memory ထဲတွင် သိမ်းမည့်အစား database ကဲ့သို့သော နေရာတစ်ခုတွင် သိမ်းဆည်းထားရမည်။

သင့် code ကို event ၏ အသေးစိတ်အချက်အလက်များကို parameter အဖြစ် လက်ခံသည့် function တစ်ခုအဖြစ် ရေးသားသည်။ ဤ serverless function များကို ရေးသားရန် programming language အမျိုးမျိုးကို အသုံးပြုနိုင်သည်။

> 🎓 Serverless ကို Functions as a service ဟုလည်း ခေါ်သည် (FaaS) အကြောင်းမှာ event trigger တစ်ခုစီကို code ထဲရှိ function တစ်ခုအဖြစ် အကောင်အထည်ဖော်ထားသောကြောင့် ဖြစ်သည်။

အမည်တွင် serverless ဟု ပါသော်လည်း serverless သည် server များကို အမှန်တကယ် အသုံးပြုပါသည်။ developer အနေဖြင့် သင့် code ကို လုပ်ဆောင်ရန် လိုအပ်သော server များအကြောင်း စိုးရိမ်ရန်မလိုဘဲ event တစ်ခုကို တုံ့ပြန်၍ သင့် code လုပ်ဆောင်ရန်သာ အာရုံစိုက်ရသောကြောင့် ဤအမည်ကို ပေးထားခြင်းဖြစ်သည်။ Cloud ပံ့ပိုးသူတွင် serverless *runtime* တစ်ခု ရှိပြီး၊ ၎င်းက သင့် code ကို လုပ်ဆောင်ရန်လိုအပ်သော server များ၊ ကွန်ရက်ချိတ်ဆက်မှု၊ သိုလှောင်မှု၊ CPU၊ memory နှင့် အခြားအရာအားလုံးကို ခွဲဝေစီမံပေးသည်။ ဤပုံစံတွင် ဝန်ဆောင်မှုအတွက် server တစ်လုံးချင်းစီအလိုက် ပေးချေရခြင်းမရှိပါ၊ အကြောင်းမှာ သီးသန့် server တစ်လုံးမရှိသောကြောင့် ဖြစ်သည်။ ၎င်းအစား သင့် code လုပ်ဆောင်နေသည့်အချိန်နှင့် အသုံးပြုသည့် memory ပမာဏအတွက် ပေးချေရသည်။

> 💰 Serverless သည် cloud ပေါ်တွင် code လုပ်ဆောင်ရန် ကုန်ကျစရိတ်အနည်းဆုံးနည်းလမ်းများထဲမှ တစ်ခုဖြစ်သည်။ ဥပမာ၊ ဤစာကို ရေးသားနေချိန်တွင် cloud ပံ့ပိုးသူတစ်ဦးက သင့် serverless function များအားလုံးကို တစ်လလျှင် စုစုပေါင်း အကြိမ် 1,000,000 အထိ အခမဲ့လုပ်ဆောင်ခွင့်ပြုပြီး၊ ထို့နောက်တွင် အမေရိကန်ဒေါ်လာ$လုပ်ဆောင်မှု 1,000,000 ကြိမ်လျှင် 0.20 ကောက်ခံသည်။ သင့် code မလုပ်ဆောင်နေသည့်အချိန်တွင် ကုန်ကျစရိတ်မရှိပါ။

IoT developer တစ်ဦးအနေဖြင့် serverless ပုံစံသည် အလွန်သင့်လျော်သည်။ သင့် cloud ပေါ်ရှိ IoT ဝန်ဆောင်မှုနှင့် ချိတ်ဆက်ထားသော မည်သည့် IoT စက်မှမဆို ပေးပို့သည့် message များကို တုံ့ပြန်ရန် function တစ်ခုကို ရေးသားနိုင်သည်။ သင့် code သည် ပေးပို့လာသည့် message အားလုံးကို ကိုင်တွယ်မည်ဖြစ်သော်လည်း လိုအပ်သည့်အချိန်တွင်သာ လုပ်ဆောင်မည်ဖြစ်သည်။

✅ MQTT မှတစ်ဆင့် message များကို စောင့်နားထောင်သည့် server code အဖြစ် သင်ရေးသားခဲ့သည့် code ကို ပြန်ကြည့်ပါ။ serverless ကို အသုံးပြုပြီး cloud ပေါ်တွင် ၎င်းကို မည်သို့လုပ်ဆောင်နိုင်မည်နည်း။ serverless computing ကို ပံ့ပိုးရန် code ကို မည်သို့ပြောင်းလဲရမည်ဟု သင်ထင်သနည်း။

> 💁 Serverless ပုံစံသည် code လုပ်ဆောင်ခြင်းအပြင် အခြား cloud ဝန်ဆောင်မှုများသို့လည်း တိုးချဲ့လာနေသည်။ ဥပမာ၊ cloud ပေါ်တွင် serverless စျေးနှုန်းပုံစံဖြင့် serverless database များကို ရရှိနိုင်ပြီး၊ query သို့မဟုတ် insert ကဲ့သို့သော database တွင် ပြုလုပ်သော request တစ်ခုစီအတွက် ပေးချေရသည်။ အများအားဖြင့် request ကို ဆောင်ရွက်ရန် အသုံးပြုသည့် အလုပ်ပမာဏအပေါ် အခြေခံ၍ စျေးနှုန်းသတ်မှတ်သည်။ ဥပမာ၊ primary key ကို အသုံးပြုပြီး row တစ်ခုကို ရွေးချယ်ခြင်းသည် table များစွာကို join လုပ်ကာ row ထောင်ပေါင်းများစွာ ပြန်ပေးသည့် ရှုပ်ထွေးသော လုပ်ဆောင်မှုထက် ကုန်ကျစရိတ်သက်သာမည်။

## serverless အက်ပ်တစ်ခု ဖန်တီးခြင်း

Microsoft ၏ serverless computing ဝန်ဆောင်မှုကို Azure Functions ဟုခေါ်သည်။

![Azure Functions လိုဂို](../../../../../translated_images/my/azure-functions-logo.1cfc8e3204c9c44a.webp)

အောက်ပါဗီဒီယိုတိုတွင် Azure Functions အကြောင်း အကျဉ်းချုပ် ဖော်ပြထားသည်

[![Azure Functions အကြောင်း အကျဉ်းချုပ်ဗီဒီယို](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ဗီဒီယိုကြည့်ရန် အပေါ်ရှိပုံကို နှိပ်ပါ

✅ အချိန်အနည်းငယ်ယူပြီး [Microsoft Azure Functions documentation](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions ကို ရေးသားရန် သင်ရွေးချယ်ထားသော language ဖြင့် Azure Functions app တစ်ခုကို စတင်ဖန်တီးပါ။ မူလအတိုင်း Azure Functions သည် Python၊ JavaScript၊ TypeScript၊ C#, F#, Java နှင့် Powershell တို့ကို ပံ့ပိုးသည်။ ဤသင်ခန်းစာတွင် Python ဖြင့် Azure Functions app တစ်ခုကို ရေးသားပုံကို သင်လေ့လာမည်။

> 💁 Azure Functions သည် custom handler များကိုလည်း ပံ့ပိုးသောကြောင့် COBOL ကဲ့သို့သော ဘာသာစကားဟောင်းများအပါအဝင် HTTP request များကို ပံ့ပိုးသည့် မည်သည့် language ဖြင့်မဆို function များ ရေးသားနိုင်သည်။

Functions app များတွင် တစ်ခု သို့မဟုတ် တစ်ခုထက်ပိုသော *trigger များ* ပါဝင်သည်။ ၎င်းတို့မှာ event များကို တုံ့ပြန်သည့် function များဖြစ်သည်။ Functions app တစ်ခုအတွင်း trigger အများအပြား ရှိနိုင်ပြီး၊ ၎င်းတို့အားလုံးသည် တူညီသော configuration ကို မျှဝေအသုံးပြုနိုင်သည်။ ဥပမာ၊ သင့် Functions app ၏ configuration ဖိုင်တွင် IoT Hub ၏ ချိတ်ဆက်မှုအသေးစိတ်များကို ထည့်ထားနိုင်ပြီး၊ app အတွင်းရှိ function အားလုံးသည် ၎င်းတို့ကို အသုံးပြု၍ ချိတ်ဆက်ကာ event များကို နားထောင်နိုင်သည်။

### လုပ်ငန်းတာဝန် - Azure Functions tooling ကို ထည့်သွင်းပါ

> ဤစာကို ရေးသားနေချိန်တွင် Python project များအတွက် Azure Functions code tools များသည် Apple Silicon ပေါ်တွင် အပြည့်အဝ အလုပ်မလုပ်သေးပါ။ ထို့ကြောင့် Intel အခြေပြု Mac၊ Windows PC သို့မဟုတ် Linux PC ကို အသုံးပြုရန် လိုအပ်ပါမည်။

Azure Functions ၏ ကောင်းမွန်သော အင်္ဂါရပ်တစ်ခုမှာ ၎င်းတို့ကို စက်တွင်းတွင် လုပ်ဆောင်နိုင်ခြင်းဖြစ်သည်။ cloud ပေါ်တွင် အသုံးပြုသည့် runtime တစ်ခုတည်းကို သင့်ကွန်ပျူတာပေါ်တွင်လည်း လုပ်ဆောင်နိုင်သောကြောင့် IoT message များကို တုံ့ပြန်သည့် code ကို ရေးသားပြီး စက်တွင်းတွင် လုပ်ဆောင်နိုင်သည်။ event များကို ကိုင်တွယ်နေစဉ် သင့် code ကို debug လုပ်နိုင်သည်။ code ကို ကျေနပ်သွားသည့်အခါ cloud သို့ deploy လုပ်နိုင်သည်။

Azure Functions tooling ကို Azure Functions Core Tools ဟုခေါ်သော CLI အဖြစ် ရရှိနိုင်သည်။

1. ညွှန်ကြားချက်များကို လိုက်နာ၍ Azure Functions core tools ကို ထည့်သွင်းပါ [Azure Functions Core Tools documentation](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code အတွက် Azure Functions extension ကို ထည့်သွင်းပါ။ ဤ extension သည် Azure function များကို ဖန်တီးခြင်း၊ debug လုပ်ခြင်းနှင့် deploy လုပ်ခြင်းတို့ကို ပံ့ပိုးပေးသည်။ ဤ extension ကို VS Code တွင် ထည့်သွင်းနည်းအတွက် [Azure Functions extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) ကို ကိုးကားပါ။

သင့် Azure Functions app ကို cloud သို့ deploy လုပ်သည့်အခါ application ဖိုင်များနှင့် log ဖိုင်များကဲ့သို့သော အရာများကို သိမ်းဆည်းရန် cloud storage အနည်းငယ်ကို အသုံးပြုရမည်။ Functions app ကို စက်တွင်းတွင် လုပ်ဆောင်သည့်အခါတွင်လည်း cloud storage နှင့် ချိတ်ဆက်ရန် လိုအပ်သော်လည်း အမှန်တကယ် cloud storage ကို အသုံးပြုမည့်အစား [Azurite](https://github.com/Azure/Azurite)ဟုခေါ်သော storage emulator ကို အသုံးပြုနိုင်သည်။ ၎င်းသည် စက်တွင်းတွင် လုပ်ဆောင်သော်လည်း cloud storage ကဲ့သို့ ပြုမူသည်။

> 🎓 Azure Functions အသုံးပြုသော storage သည် Azure Storage Account ဖြစ်သည်။ ဤ account များတွင် ဖိုင်များ၊ blob များ၊ table များအတွင်းရှိ ဒေတာများ သို့မဟုတ် queue များအတွင်းရှိ ဒေတာများကို သိမ်းဆည်းနိုင်သည်။ Functions app နှင့် web app ကဲ့သို့သော app များစွာကြားတွင် storage account တစ်ခုကို မျှဝေအသုံးပြုနိုင်သည်။

1. Azurite သည် Node.js app ဖြစ်သောကြောင့် Node.js ကို ထည့်သွင်းရန် လိုအပ်သည်။ ဒေါင်းလုဒ်နှင့် ထည့်သွင်းရန် ညွှန်ကြားချက်များကို [Node.js ဝဘ်ဆိုက်](https://nodejs.org/)တွင် ရှာနိုင်သည်။ Mac ကို အသုံးပြုနေပါက [Homebrew](https://formulae.brew.sh/formula/node).

1. မှလည်း ထည့်သွင်းနိုင်သည် (`npm` Node.js ကို ထည့်သွင်းသောအခါ ထည့်သွင်းပေးသည့် tool တစ်ခုဖြစ်သည်):

    ```sh
    npm install -g azurite
    ```

1. ဟုခေါ်သော ဖိုလ်ဒါတစ်ခု ဖန်တီးပါ `azurite` Azurite က ဒေတာများ သိမ်းဆည်းရန် အသုံးပြုနိုင်စေရန်-

    ```sh
    mkdir azurite
    ```

1. ဤဖိုလ်ဒါအသစ်ကို ပေးပို့ပြီး Azurite ကို လုပ်ဆောင်ပါ-

    ```sh
    azurite --location azurite
    ```

    Azurite storage emulator စတင်လည်ပတ်ပြီး စက်တွင်းရှိ Functions runtime ချိတ်ဆက်ရန် အသင့်ဖြစ်လာမည်။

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

1. သင့် Functions app အတွက် ဖိုလ်ဒါတစ်ခု ဖန်တီးပြီး ၎င်းထဲသို့ ဝင်ပါ။ ၎င်းကို `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. ဟု အမည်ပေးပါ

    ```sh
    python3 -m venv .venv
    ```

1. ဤဖိုလ်ဒါအတွင်း Python virtual environment တစ်ခု ဖန်တီးပါ-

    * virtual environment ကို အသက်သွင်းပါ-
        * Windows တွင်-

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Command Prompt သို့မဟုတ် Windows Terminal မှတစ်ဆင့် Command Prompt ကို အသုံးပြုနေပါက အောက်ပါအတိုင်း လုပ်ဆောင်ပါ-

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * PowerShell ကို အသုံးပြုနေပါက အောက်ပါအတိုင်း လုပ်ဆောင်ပါ-

        ```cmd
        source ./.venv/bin/activate
        ```

    > macOS သို့မဟုတ် Linux တွင် အောက်ပါအတိုင်း လုပ်ဆောင်ပါ- `.venv` 💁 ဤ command များကို virtual environment ဖန်တီးရန် command ကို လုပ်ဆောင်ခဲ့သည့် တည်နေရာတစ်ခုတည်းမှ လုပ်ဆောင်ရမည်။

1. ဖိုလ်ဒါအတွင်းသို့ ဝင်ရန် မလိုအပ်ပါ။ activate command နှင့် package များ ထည့်သွင်းရန် သို့မဟုတ် code လုပ်ဆောင်ရန် command များအားလုံးကို virtual environment ဖန်တီးခဲ့သည့် ဖိုလ်ဒါမှသာ အမြဲလုပ်ဆောင်ပါ။

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    ဤဖိုလ်ဒါအတွင်း Functions app တစ်ခု ဖန်တီးရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ဤလုပ်ဆောင်မှုက လက်ရှိဖိုလ်ဒါအတွင်း ဖိုင်သုံးဖိုင်ကို ဖန်တီးပေးမည်- `local.settings.json` ဖိုင်

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. တွင် Functions app အသုံးပြုမည့် storage account အတွက် setting တစ်ခု ပါဝင်သည်။ မူလတန်ဖိုးမှာ ဗလာဖြစ်သောကြောင့် သတ်မှတ်ပေးရမည်။ Azurite local storage emulator နှင့် ချိတ်ဆက်ရန် ဤတန်ဖိုးကို အောက်ပါအတိုင်း သတ်မှတ်ပါ-

    ```sh
    pip install -r requirements.txt
    ```

    > requirements ဖိုင်ကို အသုံးပြုပြီး လိုအပ်သော Pip package များကို ထည့်သွင်းပါ-

1. 💁 Functions app ကို cloud သို့ deploy လုပ်သည့်အခါ runtime က မှန်ကန်သော package များကို ထည့်သွင်းထားကြောင်း သေချာစေနိုင်ရန် လိုအပ်သော Pip package များကို ဤဖိုင်တွင် ထည့်ထားရမည်။

    ```sh
    func start
    ```

    အရာအားလုံး မှန်ကန်စွာ အလုပ်လုပ်နေကြောင်း စမ်းသပ်ရန် Functions runtime ကို စတင်နိုင်သည်။ ထိုသို့လုပ်ဆောင်ရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ- (runtime စတင်လည်ပတ်လာပြီး job function).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > trigger များကို မတွေ့ရှိကြောင်း ဖော်ပြသည် `func` ⚠️ firewall အကြောင်းကြားချက်တစ်ခု ပေါ်လာပါက၊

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
    > အက်ပ်က သင့်ကွန်ရက်ကို ဖတ်ရှုရေးသားနိုင်ရန် လိုအပ်သည်။ [Functions app မှန်ကန်စွာ စတင်ပြီး လုပ်ဆောင်နေသော function များကို စာရင်းပြသနေသရွေ့ ဤသတိပေးချက်များကို လျစ်လျူရှုနိုင်သည်။](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) Microsoft Docs Q&A ရှိ ဤမေးခွန်းတွင် ဖော်ပြထားသည့်အတိုင်း

1. ၎င်းကို လျစ်လျူရှုနိုင်သည်။ `ctrl+c`.

1. ကို နှိပ်၍ Functions app ကို ရပ်ပါ။

    ```sh
    code .
    ```

    VS Code ကို ဖွင့်ပြီး ဤဖိုလ်ဒါကို ဖွင့်ခြင်းဖြင့်ဖြစ်စေ၊ အောက်ပါ command ကို လုပ်ဆောင်ခြင်းဖြင့်ဖြစ်စေ လက်ရှိဖိုလ်ဒါကို VS Code တွင် ဖွင့်ပါ-

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![VS Code သည် သင့် Functions project ကို တွေ့ရှိပြီး အကြောင်းကြားချက်တစ်ခုကို ပြသမည်-](../../../../../translated_images/my/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code terminal တွင် Python virtual environment လည်ပတ်နေကြောင်း သေချာပါစေ။ လိုအပ်ပါက ၎င်းကို ရပ်ပြီး ပြန်လည်စတင်ပါ။

## IoT Hub event trigger တစ်ခု ဖန်တီးခြင်း

Functions app သည် သင်၏ serverless code ၏ အခြေခံဖွဲ့စည်းပုံဖြစ်သည်။ IoT Hub event များကို တုံ့ပြန်ရန် ဤ app ထဲသို့ IoT Hub trigger တစ်ခု ထည့်နိုင်သည်။ ဤ trigger သည် IoT Hub သို့ ပေးပို့သော မက်ဆေ့ချ်စီးကြောင်းနှင့် ချိတ်ဆက်ပြီး ၎င်းတို့ကို တုံ့ပြန်ရန် လိုအပ်သည်။ ဤမက်ဆေ့ချ်စီးကြောင်းကို ရယူရန် trigger သည် IoT Hub ၏ *Event Hub နှင့် ကိုက်ညီသော endpoint*.

IoT Hub သည် Azure Event Hubs ဟုခေါ်သော အခြား Azure ဝန်ဆောင်မှုကို အခြေခံထားသည်။ Event Hubs သည် မက်ဆေ့ချ်များ ပေးပို့လက်ခံနိုင်သော ဝန်ဆောင်မှုဖြစ်ပြီး IoT Hub သည် IoT စက်ပစ္စည်းများအတွက် လုပ်ဆောင်ချက်များကို ထပ်မံဖြည့်စွက်ထားသည်။ IoT Hub မှ မက်ဆေ့ချ်များကို ဖတ်ရှုရန် ချိတ်ဆက်ပုံသည် Event Hubs ကို အသုံးပြုသည့်အခါနှင့် အတူတူပင်ဖြစ်သည်။

✅ လေ့လာကြည့်ပါ- Event Hubs ၏ အကျဉ်းချုပ်ကို [Azure Event Hubs documentation](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)တွင် ဖတ်ပါ။ အခြေခံလုပ်ဆောင်ချက်များသည် IoT Hub နှင့် မည်သို့ကွာခြားသနည်း။

IoT စက်ပစ္စည်းတစ်ခုသည် IoT Hub သို့ ချိတ်ဆက်ရန် ခွင့်ပြုထားသော စက်ပစ္စည်းများသာ ချိတ်ဆက်နိုင်ကြောင်း သေချာစေသည့် လျှို့ဝှက်သော့ကို အသုံးပြုရသည်။ မက်ဆေ့ချ်များကို ဖတ်ရှုရန် ချိတ်ဆက်ရာတွင်လည်း ထိုနည်းတူဖြစ်သည်။ သင့်ကုဒ်သည် လျှို့ဝှက်သော့နှင့် IoT Hub ၏ အသေးစိတ်အချက်အလက်များ ပါဝင်သည့် connection string တစ်ခု လိုအပ်မည်ဖြစ်သည်။

> 💁 သင်ရရှိသည့် မူလ connection string တွင် **iothubowner** ခွင့်ပြုချက်များ ပါဝင်ပြီး ၎င်းကို အသုံးပြုသော မည်သည့်ကုဒ်မဆို IoT Hub ပေါ်တွင် အပြည့်အဝခွင့်ပြုချက် ရရှိစေသည်။ လိုအပ်သည့် ခွင့်ပြုချက်အဆင့် အနိမ့်ဆုံးဖြင့် ချိတ်ဆက်ခြင်းသည် အကောင်းဆုံးဖြစ်သည်။ ၎င်းကို နောက်သင်ခန်းစာတွင် ဖော်ပြမည်။

သင့် trigger ချိတ်ဆက်ပြီးသည်နှင့် IoT Hub သို့ ပေးပို့သည့် မက်ဆေ့ချ်တိုင်းအတွက်၊ မည်သည့်စက်ပစ္စည်းက ပေးပို့သည်ဖြစ်စေ function အတွင်းရှိ ကုဒ်ကို ခေါ်ယူမည်ဖြစ်သည်။ မက်ဆေ့ချ်ကို parameter အဖြစ် trigger သို့ ပေးပို့မည်ဖြစ်သည်။

### လုပ်ငန်းတာဝန် - Event Hub နှင့် ကိုက်ညီသော endpoint ၏ connection string ကို ရယူပါ

1. IoT Hub ၏ Event Hub နှင့် ကိုက်ညီသော endpoint အတွက် connection string ကို ရယူရန် VS Code terminal မှ အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    အစားထိုးပါ `<hub_name>` သင်၏ IoT Hub အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

1. VS Code တွင် `local.settings.json` ဖိုင်ကို ဖွင့်ပါ။ အောက်ပါ ထပ်ဆောင်းတန်ဖိုးကို `Values` အပိုင်းအတွင်း ထည့်ပါ-

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    အစားထိုးပါ `<connection string>` ယခင်အဆင့်မှ ရရှိသော တန်ဖိုးဖြင့်။ မှန်ကန်သော JSON ဖြစ်စေရန် အပေါ်ရှိစာကြောင်း၏ နောက်တွင် ကော်မာ ထည့်ရန် လိုအပ်မည်။

### လုပ်ငန်းတာဝန် - event trigger တစ်ခု ဖန်တီးပါ

ယခု event trigger တစ်ခု ဖန်တီးရန် အသင့်ဖြစ်ပါပြီ။

1. VS Code terminal မှ `soil-moisture-trigger` ဖိုလ်ဒါအတွင်းရှိနေစဉ် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    ၎င်းသည် Function အသစ်တစ်ခုကို ဖန်တီးပေးသည်။ အမည်မှာ `iot-hub-trigger`ဖြစ်သည်။ Trigger သည် IoT Hub ရှိ Event Hub နှင့် ကိုက်ညီသော endpoint သို့ ချိတ်ဆက်မည်ဖြစ်သောကြောင့် event hub trigger ကို အသုံးပြုနိုင်သည်။ သီးသန့် IoT Hub trigger မရှိပါ။

၎င်းသည် `soil-moisture-trigger` ဖိုလ်ဒါအတွင်း `iot-hub-trigger` ဟု အမည်ပေးထားသော ဖိုလ်ဒါတစ်ခုကို ဖန်တီးပြီး ထိုဖိုလ်ဒါတွင် ဤ function ပါဝင်မည်။ ဤဖိုလ်ဒါအတွင်း အောက်ပါဖိုင်များ ရှိမည်-

* `__init__.py` - ဤဖိုင်သည် trigger ပါဝင်သော Python ကုဒ်ဖိုင်ဖြစ်ပြီး၊ ဤဖိုလ်ဒါကို Python module အဖြစ် ပြောင်းလဲရန် ပုံမှန် Python ဖိုင်အမည်ပေးစည်းမျဉ်းကို အသုံးပြုထားသည်။

    ဤဖိုင်တွင် အောက်ပါကုဒ် ပါဝင်မည်-

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Trigger ၏ အဓိကအပိုင်းမှာ `main` function ဖြစ်သည်။ IoT Hub မှ event များနှင့်အတူ ခေါ်ယူသည့် function သည် ဤ function ဖြစ်သည်။ ဤ function တွင် `event` ဟု အမည်ပေးထားသော parameter တစ်ခုရှိပြီး ၎င်းတွင် `EventHubEvent`ပါဝင်သည်။ IoT Hub သို့ မက်ဆေ့ချ်တစ်ခု ပေးပို့တိုင်း ဤ function ကို ခေါ်ယူပြီး ထိုမက်ဆေ့ချ်ကို `event`အဖြစ်၊ ယခင်သင်ခန်းစာတွင် တွေ့ခဲ့သည့် annotations များနှင့် တူညီသော properties များနှင့်အတူ ပေးပို့သည်။

    The core of this function logs the event.

* `function.json` - ဤဖိုင်တွင် trigger အတွက် ဖွဲ့စည်းသတ်မှတ်မှု ပါဝင်သည်။ အဓိကဖွဲ့စည်းသတ်မှတ်မှုကို `bindings`ဟုခေါ်သော အပိုင်းတွင် ထည့်ထားသည်။ Binding ဆိုသည်မှာ Azure Functions နှင့် အခြား Azure ဝန်ဆောင်မှုများအကြား ချိတ်ဆက်မှုကို ခေါ်သည့်အသုံးအနှုန်းဖြစ်သည်။ ဤ function တွင် event hub သို့ input binding ရှိသည် - ၎င်းသည် event hub သို့ ချိတ်ဆက်ပြီး ဒေတာကို လက်ခံသည်။

    > 💁 Function တစ်ခု၏ output ကို အခြားဝန်ဆောင်မှုတစ်ခုသို့ ပေးပို့ရန် output binding များကိုလည်း အသုံးပြုနိုင်သည်။ ဥပမာ database တစ်ခုသို့ output binding ထည့်ပြီး function မှ IoT Hub event ကို ပြန်ပေးနိုင်သည်။ ထိုအခါ ၎င်းကို database ထဲသို့ အလိုအလျောက် ထည့်သွင်းပေးမည်။

    ✅ လေ့လာကြည့်ပါ- Binding များအကြောင်းကို [Azure Functions triggers and bindings concepts documentation](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ရှိ `bindings` အပိုင်းတွင် binding အတွက် ဖွဲ့စည်းသတ်မှတ်မှု ပါဝင်သည်။ စိတ်ဝင်စားဖွယ် တန်ဖိုးများမှာ-

  * `"type": "eventHubTrigger"` - ဤအရာက Event Hub မှ event များကို နားထောင်ရန် function ကို သတ်မှတ်ပေးသည်
  * `"name": "events"` - ဤအရာသည် Event Hub event များအတွက် အသုံးပြုရမည့် parameter အမည်ဖြစ်သည်။ ၎င်းသည် Python ကုဒ်ရှိ `main` function ၏ parameter အမည်နှင့် ကိုက်ညီသည်။
  * `"direction": "in"` - ဤအရာသည် input binding ဖြစ်ပြီး event hub မှ ဒေတာများသည် function ထဲသို့ ဝင်လာသည်
  * `"connection": ""` - ဤအရာသည် connection string ကို ဖတ်ယူမည့် setting ၏ အမည်ကို သတ်မှတ်ပေးသည်။ စက်တွင်းတွင် လုပ်ဆောင်သောအခါ ဤ setting ကို `local.settings.json` ဖိုင်မှ ဖတ်ယူမည်။

    > 💁 Connection string ကို `function.json` ဖိုင်ထဲတွင် သိမ်းဆည်း၍မရဘဲ settings မှ ဖတ်ယူရမည်။ ၎င်းသည် connection string ကို မတော်တဆ ဖော်ထုတ်မိခြင်းမှ ကာကွယ်ရန် ဖြစ်သည်။

1. ကြောင့် [Azure Functions template တွင် bug တစ်ခုရှိခြင်း](https://github.com/Azure/azure-functions-templates/issues/1250)ကြောင့် `function.json` တွင် `cardinality` field အတွက် မှားယွင်းသော တန်ဖိုး ရှိနေသည်။ ဤ field ကို `many` မှ `one`:

    ```json
    "cardinality": "one",
    ```

1. သို့ ပြောင်းပါ။ `"connection"` တန်ဖိုးကို `function.json` ဖိုင်အတွင်းရှိ `local.settings.json` ဖိုင်သို့ သင်ထည့်ထားသော တန်ဖိုးအသစ်ကို ညွှန်ပြစေရန် ပြင်ဆင်ပါ-

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 သတိပြုရန် - ဤနေရာတွင် connection string အစစ်ကို ထည့်ရမည်မဟုတ်ဘဲ setting ကိုသာ ညွှန်ပြရမည်။

1. Connection string တွင် `eventHubName` တန်ဖိုး ပါဝင်သောကြောင့် `function.json` ဖိုင်ထဲရှိ ၎င်း၏တန်ဖိုးကို ရှင်းလင်းရမည်။ ဤတန်ဖိုးကို ဗလာစာသားအဖြစ် ပြောင်းပါ-

    ```json
    "eventHubName": "",
    ```

### လုပ်ငန်းတာဝန် - event trigger ကို လုပ်ဆောင်ပါ

1. IoT Hub event monitor ကို လုပ်ဆောင်မထားကြောင်း သေချာပါစေ။ ၎င်းသည် Functions app နှင့် တစ်ပြိုင်နက် လုပ်ဆောင်နေပါက Functions app သည် ချိတ်ဆက်ပြီး event များကို သုံးစွဲနိုင်မည်မဟုတ်ပါ။

    > 💁 App အများအပြားသည် မတူညီသော *consumer group များကို အသုံးပြုပြီး IoT Hub endpoint များသို့ ချိတ်ဆက်နိုင်သည်*. ဤအကြောင်းအရာကို နောက်သင်ခန်းစာတွင် ဖော်ပြမည်။

1. Functions app ကို လုပ်ဆောင်ရန် VS Code terminal မှ အောက်ပါ command ကို လုပ်ဆောင်ပါ

    ```sh
    func start
    ```

    Functions app စတင်လည်ပတ်ပြီး `iot-hub-trigger` function ကို ရှာဖွေတွေ့ရှိမည်။ ထို့နောက် ပြီးခဲ့သည့်တစ်ရက်အတွင်း IoT Hub သို့ ပေးပို့ထားပြီးသော event များကို လုပ်ဆောင်မည်။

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

    function ကို ခေါ်ယူမှုတစ်ကြိမ်စီသည် အထွက်တွင် `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` block တစ်ခုဖြင့် ဝန်းရံထားမည်ဖြစ်၍ function ခေါ်ယူမှုတစ်ကြိမ်စီတွင် မက်ဆေ့ချ်မည်မျှ လုပ်ဆောင်ခဲ့သည်ကို မြင်နိုင်သည်။

1. သင်၏ IoT စက်ပစ္စည်း လည်ပတ်နေကြောင်း သေချာပါစေ။ Functions app တွင် မြေဆီလွှာအစိုဓာတ် မက်ဆေ့ချ်အသစ်များ ပေါ်လာသည်ကို မြင်ရမည်။

1. Functions app ကို ရပ်ပြီး ပြန်စတင်ပါ။ ယခင်မက်ဆေ့ချ်များကို ထပ်မံလုပ်ဆောင်မည်မဟုတ်ဘဲ မက်ဆေ့ချ်အသစ်များကိုသာ လုပ်ဆောင်မည်ဖြစ်သည်။

> 💁 VS Code တွင် သင်၏ Functions ကို အမှားရှာဖွေခြင်းလည်း ပြုလုပ်နိုင်သည်။ ကုဒ်စာကြောင်းတစ်ကြောင်းစီ၏ အစဘက်ရှိ ဘေးဘောင်ကို နှိပ်ခြင်းဖြင့် သို့မဟုတ် ကုဒ်စာကြောင်းတစ်ကြောင်းပေါ်တွင် cursor ကို ထားပြီး *Run -> Toggle breakpoint*, ကို ရွေးခြင်း သို့မဟုတ် `F9`ကို နှိပ်ခြင်းဖြင့် breakpoint များ သတ်မှတ်နိုင်သည်။ *Run -> Start debugging*, ကို ရွေးခြင်း၊ `F5`ကို နှိပ်ခြင်း သို့မဟုတ် *Run and debug* အကန့်ကို ရွေးပြီး **Start debugging** ခလုတ်ကို နှိပ်ခြင်းဖြင့် debugger ကို စတင်နိုင်သည်။ ဤသို့လုပ်ခြင်းဖြင့် လုပ်ဆောင်နေသော event များ၏ အသေးစိတ်ကို မြင်နိုင်သည်။

#### ပြဿနာဖြေရှင်းခြင်း

* အောက်ပါအမှားကို ရရှိပါက-

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite လည်ပတ်နေကြောင်းနှင့် `AzureWebJobsStorage` ကို `local.settings.json` ဖိုင်ထဲတွင် သတ်မှတ်ထားကြောင်း စစ်ဆေးပါ `UseDevelopmentStorage=true`.

* အောက်ပါအမှားကို ရရှိပါက-

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    သင် `cardinality` ကို `function.json` ဖိုင်ထဲတွင် သတ်မှတ်ထားကြောင်း စစ်ဆေးပါ `one`.

* အောက်ပါအမှားကို ရရှိပါက-

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    သင် `eventHubName` ကို `function.json` ဖိုင်ထဲတွင် ဗလာစာသားအဖြစ် သတ်မှတ်ထားကြောင်း စစ်ဆေးပါ။

## Serverless ကုဒ်မှ direct method request များ ပေးပို့ခြင်း

ယခုအထိ သင်၏ Functions app သည် Event Hub နှင့် ကိုက်ညီသော endpoint ကို အသုံးပြုပြီး IoT Hub မှ မက်ဆေ့ချ်များကို နားထောင်နေသည်။ ယခု IoT စက်ပစ္စည်းသို့ command များ ပေးပို့ရန် လိုအပ်သည်။ ၎င်းကို *Registry Manager*. ကို အသုံးပြုပြီး IoT Hub သို့ မတူညီသော ချိတ်ဆက်မှုတစ်ခုမှတစ်ဆင့် လုပ်ဆောင်သည်။ Registry Manager သည် IoT Hub တွင် မှတ်ပုံတင်ထားသော စက်ပစ္စည်းများကို ကြည့်ရှုနိုင်သည့်အပြင် cloud မှ device သို့ မက်ဆေ့ချ်များ၊ direct method request များ ပေးပို့ခြင်း သို့မဟုတ် device twin ကို အပ်ဒိတ်လုပ်ခြင်းဖြင့် ထိုစက်ပစ္စည်းများနှင့် ဆက်သွယ်နိုင်သော ကိရိယာတစ်ခုဖြစ်သည်။ IoT Hub မှ IoT စက်ပစ္စည်းများကို မှတ်ပုံတင်ခြင်း၊ အပ်ဒိတ်လုပ်ခြင်း သို့မဟုတ် ဖျက်ခြင်းတို့အတွက်လည်း ၎င်းကို အသုံးပြုနိုင်သည်။

Registry Manager သို့ ချိတ်ဆက်ရန် connection string တစ်ခု လိုအပ်သည်။

### လုပ်ငန်းတာဝန် - Registry Manager connection string ကို ရယူပါ

1. Connection string ကို ရယူရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    အစားထိုးပါ `<hub_name>` သင်၏ IoT Hub အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့်။

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code တွင် `local.settings.json` ဖိုင်ကို ဖွင့်ပါ။ အောက်ပါ ထပ်ဆောင်းတန်ဖိုးကို `Values` အပိုင်းအတွင်း ထည့်ပါ-

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    အစားထိုးပါ `<connection string>` ယခင်အဆင့်မှ ရရှိသော တန်ဖိုးဖြင့်။ မှန်ကန်သော JSON ဖြစ်စေရန် အပေါ်ရှိစာကြောင်း၏ နောက်တွင် ကော်မာ ထည့်ရန် လိုအပ်မည်။

### လုပ်ငန်းတာဝန် - စက်ပစ္စည်းတစ်ခုသို့ direct method request ပေးပို့ပါ

1. Registry Manager အတွက် SDK ကို Pip package မှတစ်ဆင့် ရရှိနိုင်သည်။ ဤ package အပေါ် မှီခိုမှုကို ထည့်ရန် `requirements.txt` ဖိုင်ထဲသို့ အောက်ပါစာကြောင်းကို ထည့်ပါ-

    ```sh
    azure-iot-hub
    ```

1. VS Code terminal တွင် virtual environment ကို အသက်သွင်းထားကြောင်း သေချာစေပြီး Pip package များကို ထည့်သွင်းရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    pip install -r requirements.txt
    ```

1. အောက်ပါ imports များကို `__init__.py` ဖိုင်ထဲသို့ ထည့်ပါ-

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    ဤအရာသည် system library အချို့နှင့် Registry Manager ကို အသုံးပြုကာ direct method request များ ပေးပို့ရန် လိုအပ်သော library များကို import လုပ်သည်။

1. အတွင်းရှိ ကုဒ်ကို ဖယ်ရှားပါ `main` method ကို ဖယ်ရှားခြင်းမပြုဘဲ ထားပါ။

1. အတွင်း `main` method တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    ဤကုဒ်သည် IoT စက်ပစ္စည်းမှ ပေးပို့သော JSON မက်ဆေ့ချ် ပါဝင်သည့် event body ကို ထုတ်ယူသည်။

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. ၎င်းအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    ဤကုဒ်သည် မက်ဆေ့ချ်ထဲမှ မြေဆီလွှာအစိုဓာတ်ကို ရယူသည်။ ထို့နောက် မြေဆီလွှာအစိုဓာတ်ကို စစ်ဆေးပြီး တန်ဖိုးပေါ်မူတည်ကာ direct method request အတွက် အထောက်အကူပြု class တစ်ခုကို ဖန်တီးသည်။ ၎င်းမှာ `relay_on` သို့မဟုတ် `relay_off` direct method ဖြစ်သည်။ Method request တွင် payload မလိုအပ်သောကြောင့် ဗလာ JSON document တစ်ခုကို ပေးပို့သည်။

1. ၎င်းအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    ဤကုဒ်သည် `REGISTRY_MANAGER_CONNECTION_STRING` ကို `local.settings.json` ဖိုင်မှ ဖတ်ယူသည်။ ဤဖိုင်ရှိ တန်ဖိုးများကို environment variable များအဖြစ် ရရှိနိုင်ပြီး၊ environment variable အားလုံး၏ dictionary ကို ပြန်ပေးသည့် `os.environ` function ကို အသုံးပြုပြီး ၎င်းတို့ကို ဖတ်ယူနိုင်သည်။

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. ဤအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    ဤကုဒ်သည် telemetry ပေးပို့ခဲ့သော စက်ထံသို့ direct method request ကို registry manager က ပေးပို့စေသည်။

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions app ကို run လုပ်ပြီး သင့် IoT စက်က ဒေတာပေးပို့နေကြောင်း သေချာပါစေ။ လုပ်ဆောင်နေသော မက်ဆေ့ချ်များနှင့် ပေးပို့နေသော direct method request များကို တွေ့ရပါမည်။ တန်ဖိုးများ ပြောင်းလဲသွားပြီး relay ပွင့်လိုက်ပိတ်လိုက် ဖြစ်သည်ကို ကြည့်ရန် မြေဆီလွှာစိုထိုင်းဆ အာရုံခံကိရိယာကို မြေဆီလွှာထဲသို့ ထည့်လိုက်၊ ပြန်ထုတ်လိုက် လုပ်ပါ။

> ဤကုဒ်ကို [ကုဒ်/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ဖိုင်တွဲတွင် တွေ့နိုင်ပါသည်။

## သင်၏ serverless ကုဒ်ကို cloud သို့ deploy လုပ်ပါ

သင့်ကုဒ်သည် ယခုအခါ ဒေသတွင်းတွင် အလုပ်လုပ်နေပြီဖြစ်သောကြောင့် နောက်တစ်ဆင့်မှာ Functions App ကို cloud သို့ deploy လုပ်ရန်ဖြစ်သည်။

### လုပ်ဆောင်ရန် - cloud ရင်းမြစ်များ ဖန်တီးပါ

သင်၏ Functions app ကို IoT Hub အတွက် ဖန်တီးထားသော Resource Group အတွင်းရှိ Azure ရှိ Functions App ရင်းမြစ်တစ်ခုသို့ deploy လုပ်ရပါမည်။ ဒေသတွင်းတွင် လုပ်ဆောင်နေသော အတုယူထားသည့် Storage Account ကို အစားထိုးရန် Azure တွင် Storage Account တစ်ခုကိုလည်း ဖန်တီးရန် လိုအပ်ပါမည်။

1. Storage Account တစ်ခု ဖန်တီးရန် အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    အစားထိုးပါ `<storage_name>` သင်၏ Storage Account အတွက် အမည်တစ်ခုဖြင့် အစားထိုးပါ။ ၎င်းသည် Storage Account ကို ဝင်ရောက်အသုံးပြုရန် သုံးသည့် URL ၏ အစိတ်အပိုင်းဖြစ်သောကြောင့် တစ်ကမ္ဘာလုံးတွင် ထူးခြားသော အမည်ဖြစ်ရပါမည်။ ဤအမည်တွင် စာလုံးအသေးနှင့် ဂဏန်းများကိုသာ သုံးနိုင်ပြီး အခြားအက္ခရာများကို သုံး၍မရပါ။ အရှည်မှာလည်း အက္ခရာ ၂၄ လုံးအထိသာ ဖြစ်နိုင်သည်။ ဥပမာ `sms` ကဲ့သို့သော အမည်ကို သုံးပြီး အဆုံးတွင် ကျပန်းစကားလုံးများ သို့မဟုတ် သင့်အမည်ကဲ့သို့ ထူးခြားသော အမှတ်အသားတစ်ခု ထည့်ပါ။

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App တစ်ခု ဖန်တီးရန် အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    အစားထိုးပါ `<location>` ယခင်သင်ခန်းစာတွင် Resource Group ဖန်တီးစဉ် သင်အသုံးပြုခဲ့သော တည်နေရာဖြင့် အစားထိုးပါ။

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### လုပ်ဆောင်ရန် - သင့်အက်ပ်၏ ဆက်တင်များကို upload လုပ်ပါ

သင်၏ Functions App ကို ဖန်တီးစဉ်၊ သင်သည် ဆက်တင်အချို့ကို `local.settings.json` ဖိုင်တွင် သိမ်းဆည်းခဲ့ပြီး ၎င်းတို့မှာ သင့် IoT Hub အတွက် connection string များဖြစ်သည်။ သင့်ကုဒ်က ၎င်းတို့ကို အသုံးပြုနိုင်ရန် ၎င်းတို့ကို Azure ရှိ သင့် Function App ၏ Application Settings ထဲသို့ ရေးသွင်းရပါမည်။

> 🎓 `local.settings.json` ဖိုင်သည် ဒေသတွင်း ဖွံ့ဖြိုးရေးဆိုင်ရာ ဆက်တင်များအတွက်သာ ဖြစ်ပြီး GitHub ကဲ့သို့သော source code control ထဲသို့ မတင်သင့်ပါ။ Cloud သို့ deploy လုပ်သောအခါ Application Settings ကို အသုံးပြုသည်။ Application Settings သည် cloud တွင် သိမ်းဆည်းထားသော key/-value အတွဲများဖြစ်ပြီး သင့်ကုဒ်အတွင်းမှဖြစ်စေ၊ IoT Hub သို့ ချိတ်ဆက်ရာတွင် runtime မှဖြစ်စေ environment variable များမှတစ်ဆင့် ဖတ်ယူသည်။

1. Functions App Application Settings ထဲတွင် `IOT_HUB_CONNECTION_STRING` ဆက်တင်ကို သတ်မှတ်ရန် အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    အစားထိုးပါ `<functions_app_name>` သင့် Functions App အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့် အစားထိုးပါ။

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. အထက်ပါအဆင့်ကို ထပ်လုပ်ပါ၊ သို့သော် `REGISTRY_MANAGER_CONNECTION_STRING` ၏ တန်ဖိုးကို သင့် `local.settings.json` ဖိုင်မှ သက်ဆိုင်ရာတန်ဖိုးဖြင့် သတ်မှတ်ပါ။

ဤ command များကို run လုပ်သည့်အခါ function app အတွက် Application Settings အားလုံး၏ စာရင်းကိုလည်း ထုတ်ပေးပါမည်။ သင့်တန်ဖိုးများကို မှန်ကန်စွာ သတ်မှတ်ထားကြောင်း စစ်ဆေးရန် ၎င်းကို အသုံးပြုနိုင်သည်။

> 💁 သတ်မှတ်ပြီးသား တန်ဖိုးတစ်ခုကို `AzureWebJobsStorage`အတွက် တွေ့ရပါမည်။ သင့် `local.settings.json` ဖိုင်တွင် ၎င်းကို ဒေသတွင်း storage emulator ကို အသုံးပြုရန် သတ်မှတ်ထားခဲ့သည်။ Functions App ကို ဖန်တီးစဉ် Storage Account ကို parameter အဖြစ် ထည့်ပေးခဲ့ပြီး၊ ၎င်းတန်ဖိုးကို ဤဆက်တင်တွင် အလိုအလျောက် သတ်မှတ်ပေးသည်။

### လုပ်ဆောင်ရန် - သင့် Functions App ကို cloud သို့ deploy လုပ်ပါ

Functions App အဆင်သင့်ဖြစ်ပြီဖြစ်သောကြောင့် ယခု သင့်ကုဒ်ကို deploy လုပ်နိုင်ပါပြီ။

1. သင့် Functions App ကို publish လုပ်ရန် VS Code terminal မှ အောက်ပါ command ကို run လုပ်ပါ။

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    အစားထိုးပါ `<functions_app_name>` သင့် Functions App အတွက် အသုံးပြုခဲ့သော အမည်ဖြင့် အစားထိုးပါ။

ကုဒ်ကို package ပြုလုပ်ပြီး Functions App သို့ ပေးပို့မည်ဖြစ်ကာ၊ ထိုနေရာတွင် deploy လုပ်ပြီး စတင်မည်ဖြစ်သည်။ console output အများအပြား ပြသမည်ဖြစ်ပြီး နောက်ဆုံးတွင် deploy လုပ်ပြီးကြောင်း အတည်ပြုချက်နှင့် deploy လုပ်ထားသော function များ၏ စာရင်းကို ပြသပါမည်။ ဤအခြေအနေတွင် စာရင်းထဲတွင် trigger တစ်ခုသာ ပါဝင်မည်ဖြစ်သည်။

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

သင့် IoT စက် လုပ်ဆောင်နေကြောင်း သေချာပါစေ။ မြေဆီလွှာစိုထိုင်းဆကို ချိန်ညှိခြင်းဖြင့်ဖြစ်စေ၊ အာရုံခံကိရိယာကို မြေဆီလွှာထဲသို့ ထည့်လိုက်၊ ပြန်ထုတ်လိုက် လုပ်ခြင်းဖြင့်ဖြစ်စေ စိုထိုင်းဆအဆင့်ကို ပြောင်းလဲပါ။ မြေဆီလွှာစိုထိုင်းဆ ပြောင်းလဲသည့်အခါ relay ပွင့်လိုက်ပိတ်လိုက် ဖြစ်သည်ကို တွေ့ရပါမည်။

---

## 🚀 စိန်ခေါ်မှု

ယခင်သင်ခန်းစာတွင် relay ပွင့်နေစဉ်နှင့် ပိတ်ပြီးနောက် ခဏတာအတွင်း MQTT မက်ဆေ့ချ်များမှ unsubscribe လုပ်ခြင်းဖြင့် relay အတွက် အချိန်ကို စီမံခဲ့သည်။ ဤနေရာတွင် ထိုနည်းလမ်းကို အသုံးပြု၍မရပါ - သင့် IoT Hub trigger ကို unsubscribe လုပ်၍မရပါ။

သင့် Functions App တွင် ဤအခြေအနေကို ကိုင်တွယ်ဖြေရှင်းနိုင်မည့် နည်းလမ်းအမျိုးမျိုးကို စဉ်းစားကြည့်ပါ။

## သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်း

[သင်ခန်းစာပြီးနောက် စစ်ဆေးမေးခွန်း](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ပြန်လည်သုံးသပ်ခြင်းနှင့် ကိုယ်တိုင်လေ့လာခြင်း

* serverless computing အကြောင်း [Wikipedia ရှိ Serverless Computing စာမျက်နှာတွင် ဖတ်ရှုပါ](https://wikipedia.org/wiki/Serverless_computing)
* နောက်ထပ် ဥပမာအချို့အပါအဝင် Azure တွင် serverless အသုံးပြုခြင်းအကြောင်း [Go serverless for your IoT needs Azure ဘလော့ဂ်ပို့စ်တွင် ဖတ်ရှုပါ](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions အကြောင်းကို [Azure Functions YouTube ချန်နယ်တွင် ပိုမိုလေ့လာပါ](https://www.youtube.com/c/AzureFunctions)

## တာဝန်

[Relay ကို ကိုယ်တိုင်ထိန်းချုပ်နိုင်အောင် ထည့်ပါ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->