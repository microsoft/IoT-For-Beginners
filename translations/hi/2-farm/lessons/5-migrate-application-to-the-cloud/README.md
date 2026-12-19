# अपने एप्लिकेशन लॉजिक को क्लाउड पर माइग्रेट करें

![इस पाठ का स्केचनोट अवलोकन](../../../../../translated_images/hi/lesson-9.dfe99c8e891f48e1.webp)

> स्केचनोट बनाया है [Nitya Narasimhan](https://github.com/nitya)। बड़े आकार में देखने के लिए छवि पर क्लिक करें।


यह पाठ [IoT for Beginners Project 2 - Digital Agriculture श्रृंखला](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) के हिस्से के रूप में [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![सर्वरलेस कोड से अपने IoT डिवाइस को नियंत्रित करें](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## पाठ-पूर्व प्रश्नोत्तरी

[पाठ-पूर्व प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## परिचय

पिछले पाठ में, आपने सीखा कि अपने पौधों की मिट्टी की नमी की निगरानी और रिले नियंत्रण को क्लाउड-आधारित IoT सेवा से कैसे कनेक्ट किया जाता है। अगला कदम, रिले के समय को नियंत्रित करने वाले सर्वर कोड को क्लाउड पर ले जाना है। इस पाठ में आप सीखेंगे कि सर्वरलेस फ़ंक्शन का उपयोग करके यह कैसे किया जाता है।

इस पाठ में हम इन विषयों को शामिल करेंगे:

* [सर्वरलेस क्या है?](#what-is-serverless)
* [सर्वरलेस एप्लिकेशन बनाएँ](#create-a-serverless-application)
* [IoT Hub इवेंट ट्रिगर बनाएँ](#create-an-iot-hub-event-trigger)
* [सर्वरलेस कोड से सीधे मेथड अनुरोध भेजें](#send-direct-method-requests-from-serverless-code)
* [अपने सर्वरलेस कोड को क्लाउड पर डिप्लॉय करें](#deploy-your-serverless-code-to-the-cloud)

## सर्वरलेस क्या है?

सर्वरलेस या सर्वरलेस कंप्यूटिंग में कोड के छोटे-छोटे हिस्से बनाए जाते हैं, जो विभिन्न प्रकार की घटनाओं के जवाब में क्लाउड में चलते हैं। घटना होने पर आपका कोड चलता है और उसे उस घटना के बारे में डेटा दिया जाता है। ये घटनाएँ कई तरह की चीज़ों से हो सकती हैं, जिनमें वेब अनुरोध, किसी कतार में रखे गए संदेश, डेटाबेस में डेटा के बदलाव या IoT डिवाइसों द्वारा IoT सेवा को भेजे गए संदेश शामिल हैं।

![IoT सेवा से सर्वरलेस सेवा को भेजी जा रही घटनाएँ, जिन्हें एक ही समय पर कई फ़ंक्शन चलाकर संसाधित किया जा रहा है](../../../../../translated_images/hi/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 अगर आपने पहले डेटाबेस ट्रिगर का उपयोग किया है, तो इसे उसी तरह समझें—जैसे किसी पंक्ति को जोड़ने जैसी घटना से कोड ट्रिगर होता है।

![जब एक ही समय में कई घटनाएँ भेजी जाती हैं, तो सर्वरलेस सेवा उन सभी को एक साथ चलाने के लिए क्षमता बढ़ा देती है](../../../../../translated_images/hi/serverless-scaling.f8c769adf0413fd1.webp)

आपका कोड केवल घटना होने पर चलता है; बाकी समय उसे सक्रिय रखने वाली कोई चीज़ नहीं होती। घटना होती है, आपका कोड लोड होकर चलता है। इससे सर्वरलेस को आसानी से बढ़ाया जा सकता है—अगर एक ही समय में कई घटनाएँ होती हैं, तो क्लाउड प्रदाता आपके उपलब्ध सर्वरों में, जितनी बार ज़रूरत हो, आपका फ़ंक्शन एक साथ चला सकता है। इसका नुकसान यह है कि अगर आपको घटनाओं के बीच जानकारी साझा करनी हो, तो उसे मेमोरी में रखने के बजाय डेटाबेस जैसी किसी जगह पर सहेजना होगा।

आपका कोड एक ऐसे फ़ंक्शन के रूप में लिखा जाता है, जो घटना का विवरण पैरामीटर के रूप में लेता है। इन सर्वरलेस फ़ंक्शन को लिखने के लिए आप कई प्रोग्रामिंग भाषाओं का उपयोग कर सकते हैं।

> 🎓 सर्वरलेस को Functions as a service भी कहा जाता है (FaaS) क्योंकि हर इवेंट ट्रिगर कोड में एक फ़ंक्शन के रूप में लागू किया जाता है।

नाम के बावजूद, सर्वरलेस वास्तव में सर्वर का उपयोग करता है। इसे यह नाम इसलिए दिया गया है क्योंकि डेवलपर के रूप में आपको अपने कोड को चलाने के लिए आवश्यक सर्वरों की चिंता नहीं करनी पड़ती; आपको केवल इस बात से मतलब होता है कि आपका कोड किसी घटना के जवाब में चले। क्लाउड प्रदाता के पास सर्वरलेस *रनटाइम* होता है, जो आपके कोड को चलाने के लिए आवश्यक सर्वरों, नेटवर्किंग, स्टोरेज, CPU, मेमोरी और अन्य सभी चीज़ों का प्रबंधन करता है। इस मॉडल में आप सेवा के लिए प्रति सर्वर भुगतान नहीं कर सकते, क्योंकि कोई समर्पित सर्वर नहीं होता। इसके बजाय, आप अपने कोड के चलने के समय और उपयोग की गई मेमोरी की मात्रा के लिए भुगतान करते हैं।

> 💰 क्लाउड में कोड चलाने के सबसे सस्ते तरीकों में से एक सर्वरलेस है। उदाहरण के लिए, यह लिखे जाने के समय, एक क्लाउड प्रदाता आपके सभी सर्वरलेस फ़ंक्शन के कुल 1,000,000 बार चलने तक शुल्क नहीं लेता; उसके बाद वह हर 1,000,000 बार चलाने के लिए US$0.20 का शुल्क लेता है। जब आपका कोड नहीं चल रहा होता, तो आपको भुगतान नहीं करना पड़ता।

IoT डेवलपर के रूप में, सर्वरलेस मॉडल आपके लिए आदर्श है। आप ऐसा फ़ंक्शन लिख सकते हैं, जिसे आपके क्लाउड-होस्ट किए गए IoT सेवा से जुड़े किसी भी IoT डिवाइस द्वारा भेजे गए संदेशों के जवाब में कॉल किया जाता है। आपका कोड भेजे गए सभी संदेशों को संभालेगा, लेकिन केवल ज़रूरत पड़ने पर ही चलेगा।

✅ पीछे जाकर उस कोड को देखें जिसे आपने MQTT के ज़रिए संदेशों को सुनने वाले सर्वर कोड के रूप में लिखा था। सर्वरलेस का उपयोग करके यह क्लाउड में कैसे चल सकता है? आपके विचार से सर्वरलेस कंप्यूटिंग के समर्थन के लिए कोड में क्या बदलाव करने पड़ सकते हैं?

> 💁 कोड चलाने के अलावा, सर्वरलेस मॉडल अन्य क्लाउड सेवाओं तक भी फैल रहा है। उदाहरण के लिए, क्लाउड में सर्वरलेस डेटाबेस उपलब्ध हैं, जिनमें आप डेटाबेस पर किए गए अनुरोध, जैसे क्वेरी या इंसर्ट, के आधार पर भुगतान करते हैं। आमतौर पर शुल्क उस अनुरोध को पूरा करने में किए गए काम पर निर्भर करता है। उदाहरण के लिए, प्राथमिक कुंजी के आधार पर एक पंक्ति चुनने की लागत, कई तालिकाओं को जोड़कर हज़ारों पंक्तियाँ लौटाने वाले जटिल ऑपरेशन से कम होगी।

## सर्वरलेस एप्लिकेशन बनाएँ

Microsoft की सर्वरलेस कंप्यूटिंग सेवा को Azure Functions कहा जाता है।

![Azure Functions का लोगो](../../../../../translated_images/hi/azure-functions-logo.1cfc8e3204c9c44a.webp)

नीचे दिया गया छोटा वीडियो Azure Functions का अवलोकन प्रस्तुत करता है

[![Azure Functions का परिचय देने वाला वीडियो](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 वीडियो देखने के लिए ऊपर दी गई छवि पर क्लिक करें

✅ कुछ समय निकालकर, [Microsoft Azure Functions दस्तावेज़](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions लिखने के लिए, अपनी पसंद की भाषा में एक Azure Functions ऐप से शुरुआत करें। Azure Functions में पहले से ही Python, JavaScript, TypeScript, C#, F#, Java और Powershell का समर्थन है। इस पाठ में आप Python में Azure Functions ऐप लिखना सीखेंगे।

> 💁 Azure Functions कस्टम हैंडलर का भी समर्थन करता है, इसलिए आप HTTP अनुरोधों का समर्थन करने वाली किसी भी भाषा में फ़ंक्शन लिख सकते हैं, जिनमें COBOL जैसी पुरानी भाषाएँ भी शामिल हैं।

Functions ऐप में एक या अधिक *ट्रिगर* होते हैं—ये ऐसे फ़ंक्शन हैं जो घटनाओं का जवाब देते हैं। एक Functions ऐप में कई ट्रिगर हो सकते हैं और वे सभी सामान्य कॉन्फ़िगरेशन साझा कर सकते हैं। उदाहरण के लिए, अपने Functions ऐप की कॉन्फ़िगरेशन फ़ाइल में आप अपने IoT Hub के कनेक्शन विवरण रख सकते हैं और ऐप के सभी फ़ंक्शन इससे कनेक्ट होकर घटनाएँ सुन सकते हैं।

### कार्य - Azure Functions टूलिंग इंस्टॉल करें

> यह लिखे जाने के समय, Python प्रोजेक्ट के साथ Azure Functions कोड टूल Apple Silicon पर पूरी तरह काम नहीं करते। इसके बजाय आपको Intel-आधारित Mac, Windows PC या Linux PC का उपयोग करना होगा।

Azure Functions की एक शानदार विशेषता यह है कि आप इन्हें स्थानीय रूप से चला सकते हैं। क्लाउड में उपयोग किया जाने वाला वही रनटाइम आपके कंप्यूटर पर चलाया जा सकता है, जिससे आप IoT संदेशों का जवाब देने वाला कोड लिखकर स्थानीय रूप से चला सकते हैं। घटनाओं के संसाधित होने के दौरान आप अपने कोड को डीबग भी कर सकते हैं। कोड से संतुष्ट होने के बाद, उसे क्लाउड पर डिप्लॉय किया जा सकता है।

Azure Functions टूलिंग CLI के रूप में उपलब्ध है, जिसे Azure Functions Core Tools कहा जाता है।

1. इन निर्देशों का पालन करके Azure Functions Core Tools इंस्टॉल करें: [Azure Functions Core Tools दस्तावेज़](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code के लिए Azure Functions एक्सटेंशन इंस्टॉल करें। यह एक्सटेंशन Azure Functions बनाने, डीबग करने और डिप्लॉय करने की सुविधा देता है। VS Code में इस एक्सटेंशन को इंस्टॉल करने के निर्देशों के लिए देखें: [Azure Functions एक्सटेंशन का दस्तावेज़](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) ।

जब आप अपने Azure Functions ऐप को क्लाउड पर डिप्लॉय करते हैं, तो उसे एप्लिकेशन फ़ाइलों और लॉग फ़ाइलों जैसी चीज़ें सहेजने के लिए थोड़ी क्लाउड स्टोरेज की ज़रूरत होती है। जब आप अपना Functions ऐप स्थानीय रूप से चलाते हैं, तब भी आपको क्लाउड स्टोरेज से कनेक्ट करना होता है, लेकिन वास्तविक क्लाउड स्टोरेज के बजाय आप Azurite नाम के स्टोरेज एमुलेटर का उपयोग कर सकते हैं। [Azurite](https://github.com/Azure/Azurite)। यह स्थानीय रूप से चलता है, लेकिन क्लाउड स्टोरेज की तरह काम करता है।

> 🎓 Azure में, Azure Functions जिस स्टोरेज का उपयोग करता है, वह Azure Storage Account होता है। ये खाते फ़ाइलें, ब्लॉब, तालिकाओं में डेटा या कतारों में डेटा संग्रहीत कर सकते हैं। आप एक ही स्टोरेज खाते को कई ऐप के बीच साझा कर सकते हैं, जैसे Functions ऐप और वेब ऐप।

1. Azurite एक Node.js ऐप है, इसलिए आपको Node.js इंस्टॉल करना होगा। डाउनलोड और इंस्टॉलेशन के निर्देश यहाँ मिलेंगे: [Node.js वेबसाइट](https://nodejs.org/)। अगर आप Mac का उपयोग कर रहे हैं, तो इसे यहाँ से भी इंस्टॉल कर सकते हैं: [Homebrew](https://formulae.brew.sh/formula/node).

1. निम्न कमांड का उपयोग करके Azurite इंस्टॉल करें (`npm` एक टूल है, जो Node.js इंस्टॉल करने पर इंस्टॉल होता है):

    ```sh
    npm install -g azurite
    ```

1. डेटा सहेजने के लिए Azurite द्वारा उपयोग किए जाने वाला `azurite` नाम का एक फ़ोल्डर बनाएँ:

    ```sh
    mkdir azurite
    ```

1. इस नए फ़ोल्डर को देते हुए Azurite चलाएँ:

    ```sh
    azurite --location azurite
    ```

    Azurite स्टोरेज एमुलेटर शुरू होगा और स्थानीय Functions रनटाइम से कनेक्ट होने के लिए तैयार रहेगा।

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### कार्य - Azure Functions प्रोजेक्ट बनाएँ

Azure Functions CLI का उपयोग नया Functions ऐप बनाने के लिए किया जा सकता है।

1. अपने Functions ऐप के लिए एक फ़ोल्डर बनाएँ और उसमें जाएँ। इसका नाम रखें `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. इस फ़ोल्डर के अंदर Python वर्चुअल एनवायरनमेंट बनाएँ:

    ```sh
    python3 -m venv .venv
    ```

1. वर्चुअल एनवायरनमेंट सक्रिय करें:

    * Windows पर:
        * अगर आप Command Prompt या Windows Terminal में Command Prompt का उपयोग कर रहे हैं, तो चलाएँ:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * अगर आप PowerShell का उपयोग कर रहे हैं, तो चलाएँ:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS या Linux पर, चलाएँ:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 इन कमांड को उसी स्थान से चलाना चाहिए जहाँ आपने वर्चुअल एनवायरनमेंट बनाने वाली कमांड चलाई थी। आपको कभी भी `.venv` फ़ोल्डर में जाने की ज़रूरत नहीं होगी; आपको हमेशा सक्रिय करने वाली कमांड और पैकेज इंस्टॉल करने या कोड चलाने वाली किसी भी कमांड को उसी फ़ोल्डर से चलाना चाहिए जहाँ आपने वर्चुअल एनवायरनमेंट बनाया था।

1. इस फ़ोल्डर में Functions ऐप बनाने के लिए निम्न कमांड चलाएँ:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    इससे मौजूदा फ़ोल्डर के अंदर तीन फ़ाइलें बनेंगी:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. फ़ाइल `local.settings.json` में उस स्टोरेज खाते की सेटिंग होती है जिसका उपयोग Functions ऐप करेगा। डिफ़ॉल्ट रूप से यह सेटिंग खाली होती है, इसलिए इसे सेट करना ज़रूरी है। Azurite स्थानीय स्टोरेज एमुलेटर से कनेक्ट करने के लिए, इस मान को निम्नलिखित पर सेट करें:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements फ़ाइल का उपयोग करके आवश्यक Pip पैकेज इंस्टॉल करें:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 आवश्यक Pip पैकेज इसी फ़ाइल में होने चाहिए, ताकि Functions ऐप को क्लाउड पर डिप्लॉय करने पर रनटाइम यह सुनिश्चित कर सके कि सही पैकेज इंस्टॉल हों।

1. यह जाँचने के लिए कि सब कुछ ठीक से काम कर रहा है, आप Functions रनटाइम शुरू कर सकते हैं। ऐसा करने के लिए निम्न कमांड चलाएँ:

    ```sh
    func start
    ```

    आप रनटाइम को शुरू होते हुए देखेंगे और यह बताएगा कि उसे कोई जॉब फ़ंक्शन नहीं मिला (ट्रिगर).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ अगर फ़ायरवॉल की सूचना मिले, तो इसे पहुँच की अनुमति दें, क्योंकि `func` एप्लिकेशन को आपके नेटवर्क से पढ़ने और उसमें लिखने में सक्षम होना चाहिए।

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
    > आप इन्हें अनदेखा कर सकते हैं, बशर्ते Functions ऐप सही ढंग से शुरू हो और चल रहे फ़ंक्शन सूचीबद्ध करे। जैसा कि [Microsoft Docs Q&A के इस प्रश्न](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) में बताया गया है, इसे अनदेखा किया जा सकता है।

1. दबाकर Functions ऐप रोकें `ctrl+c`.

1. VS Code खोलकर और फिर इस फ़ोल्डर को खोलकर, या निम्न कमांड चलाकर, मौजूदा फ़ोल्डर को VS Code में खोलें:

    ```sh
    code .
    ```

    VS Code आपके Functions प्रोजेक्ट का पता लगाएगा और यह सूचना दिखाएगा:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![सूचना](../../../../../translated_images/hi/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. सुनिश्चित करें कि VS Code टर्मिनल में Python वर्चुअल एनवायरनमेंट चल रहा हो। ज़रूरत पड़ने पर उसे बंद करके फिर से शुरू करें।

## IoT Hub इवेंट ट्रिगर बनाएँ

Functions ऐप आपके सर्वरलेस कोड का आधार है। IoT Hub इवेंट पर प्रतिक्रिया देने के लिए, आप इस ऐप में IoT Hub ट्रिगर जोड़ सकते हैं। इस ट्रिगर को IoT Hub पर भेजे गए संदेशों की स्ट्रीम से कनेक्ट होकर उन पर प्रतिक्रिया देनी होगी। संदेशों की यह स्ट्रीम पाने के लिए, आपके ट्रिगर को IoT Hub के *इवेंट हब-संगत एंडपॉइंट*.

IoT Hub, Azure की एक अन्य सेवा Azure Event Hubs पर आधारित है। Event Hubs एक ऐसी सेवा है जो आपको संदेश भेजने और प्राप्त करने देती है; IoT Hub इसमें IoT डिवाइसों के लिए सुविधाएँ जोड़ता है। IoT Hub से संदेश पढ़ने के लिए कनेक्ट करने का तरीका वही है जो Event Hubs का उपयोग करते समय होता है।

✅ थोड़ा शोध करें: Event Hubs का परिचय पढ़ें [Azure Event Hubs दस्तावेज़](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)की सामग्री। इसकी बुनियादी सुविधाओं की तुलना IoT Hub से कैसे होती है?

IoT डिवाइस को IoT Hub से कनेक्ट होने के लिए एक गुप्त कुंजी का उपयोग करना पड़ता है, जो सुनिश्चित करती है कि केवल अनुमत डिवाइस ही कनेक्ट हो सकें। संदेश पढ़ने के लिए कनेक्ट करते समय भी यही बात लागू होती है। आपके कोड को ऐसी कनेक्शन स्ट्रिंग की ज़रूरत होगी जिसमें गुप्त कुंजी के साथ IoT Hub का विवरण भी हो।

> 💁 आपको जो डिफ़ॉल्ट कनेक्शन स्ट्रिंग मिलती है, उसमें **iothubowner** अनुमतियाँ होती हैं, जो इसका उपयोग करने वाले किसी भी कोड को IoT Hub पर पूर्ण अनुमतियाँ देती हैं। आदर्श रूप से, आपको आवश्यक न्यूनतम स्तर की अनुमतियों के साथ कनेक्ट करना चाहिए। इस पर अगले पाठ में चर्चा की जाएगी।

ट्रिगर के कनेक्ट हो जाने के बाद, फ़ंक्शन के अंदर का कोड IoT Hub को भेजे गए हर संदेश के लिए कॉल किया जाएगा, चाहे संदेश किसी भी डिवाइस ने भेजा हो। ट्रिगर को संदेश एक पैरामीटर के रूप में दिया जाएगा।

### कार्य - Event Hub-संगत एंडपॉइंट की कनेक्शन स्ट्रिंग प्राप्त करें

1. IoT Hub के Event Hub-संगत एंडपॉइंट की कनेक्शन स्ट्रिंग पाने के लिए VS Code टर्मिनल में यह कमांड चलाएँ:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    को बदलकर `<hub_name>` वह नाम लिखें जो आपने अपने IoT Hub के लिए इस्तेमाल किया था।

1. VS Code में, `local.settings.json` फ़ाइल खोलें। इसके `Values` सेक्शन में निम्नलिखित अतिरिक्त मान जोड़ें:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    को बदलकर `<connection string>` पिछले चरण का मान लिखें। इसे वैध JSON बनाने के लिए, ऊपर वाली पंक्ति के बाद अल्पविराम जोड़ना होगा।

### कार्य - इवेंट ट्रिगर बनाएँ

अब आप इवेंट ट्रिगर बनाने के लिए तैयार हैं।

1. VS Code टर्मिनल में, `soil-moisture-trigger` फ़ोल्डर के अंदर से यह कमांड चलाएँ:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    इससे `iot-hub-trigger`नाम का एक नया Function बनता है। ट्रिगर IoT Hub के Event Hub-संगत एंडपॉइंट से कनेक्ट होगा, इसलिए आप इवेंट हब ट्रिगर का उपयोग कर सकते हैं। IoT Hub के लिए कोई विशिष्ट ट्रिगर नहीं है।

इससे `soil-moisture-trigger` फ़ोल्डर के अंदर `iot-hub-trigger` नाम का एक फ़ोल्डर बनेगा, जिसमें यह फ़ंक्शन होगा। इस फ़ोल्डर में निम्नलिखित फ़ाइलें होंगी:

* `__init__.py` - यह Python कोड फ़ाइल है जिसमें ट्रिगर मौजूद है। फ़ोल्डर को Python मॉड्यूल में बदलने के लिए इसमें मानक Python फ़ाइल-नाम परंपरा का उपयोग किया गया है।

    इस फ़ाइल में निम्नलिखित कोड होगा:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ट्रिगर का मुख्य भाग `main` फ़ंक्शन है। IoT Hub से आने वाले इवेंट इसी फ़ंक्शन को दिए जाते हैं। इस फ़ंक्शन में `event` नाम का एक पैरामीटर है, जिसमें `EventHubEvent`होता है। हर बार IoT Hub को संदेश भेजे जाने पर, इस फ़ंक्शन को उस संदेश के साथ `event`के रूप में कॉल किया जाता है। इसके साथ वे गुण भी दिए जाते हैं जो पिछले पाठ में देखे गए एनोटेशन जैसे ही होते हैं।

    The core of this function logs the event.

* `function.json` - इसमें ट्रिगर का कॉन्फ़िगरेशन होता है। मुख्य कॉन्फ़िगरेशन `bindings`नाम के सेक्शन में होता है। बाइंडिंग, Azure Functions और अन्य Azure सेवाओं के बीच कनेक्शन को कहते हैं। इस फ़ंक्शन में इवेंट हब के लिए इनपुट बाइंडिंग है - यह इवेंट हब से कनेक्ट होकर डेटा प्राप्त करती है।

    > 💁 आप आउटपुट बाइंडिंग भी रख सकते हैं, जिससे फ़ंक्शन का आउटपुट किसी दूसरी सेवा को भेजा जाता है। उदाहरण के लिए, आप डेटाबेस में आउटपुट बाइंडिंग जोड़कर फ़ंक्शन से IoT Hub इवेंट लौटा सकते हैं; वह अपने-आप डेटाबेस में सम्मिलित हो जाएगा।

    ✅ थोड़ा शोध करें: बाइंडिंग के बारे में पढ़ें [Azure Functions ट्रिगर और बाइंडिंग की अवधारणाओं वाले दस्तावेज़](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    के `bindings` सेक्शन में बाइंडिंग का कॉन्फ़िगरेशन शामिल है। ध्यान देने योग्य मान ये हैं:

  * `"type": "eventHubTrigger"` - यह फ़ंक्शन को बताता है कि उसे Event Hub से आने वाले इवेंट सुनने हैं
  * `"name": "events"` - यह Event Hub इवेंट के लिए इस्तेमाल किए जाने वाले पैरामीटर का नाम है। Python कोड के `main` फ़ंक्शन में मौजूद पैरामीटर का नाम भी यही है।
  * `"direction": "in"` - यह एक इनपुट बाइंडिंग है; इवेंट हब का डेटा फ़ंक्शन में आता है
  * `"connection": ""` - यह उस सेटिंग का नाम तय करता है जिससे कनेक्शन स्ट्रिंग पढ़ी जाएगी। स्थानीय रूप से चलाने पर, यह इस सेटिंग को `local.settings.json` फ़ाइल से पढ़ेगा।

    > 💁 कनेक्शन स्ट्रिंग को `function.json` फ़ाइल में संग्रहीत नहीं किया जा सकता; इसे सेटिंग से पढ़ना होगा। ऐसा इसलिए है ताकि आप गलती से अपनी कनेक्शन स्ट्रिंग को सार्वजनिक न कर दें।

1. की वजह से [Azure Functions टेम्पलेट में मौजूद एक बग](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` में `cardinality` फ़ील्ड के लिए गलत मान है। इस फ़ील्ड को `many` से बदलकर `one`:

    ```json
    "cardinality": "one",
    ```

1. का मान अपडेट करें `"connection"` में `function.json` फ़ाइल को, ताकि वह आपके `local.settings.json` फ़ाइल में जोड़े गए नए मान की ओर संकेत करे:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 याद रखें - इसे सेटिंग की ओर संकेत करना चाहिए, इसमें वास्तविक कनेक्शन स्ट्रिंग नहीं होनी चाहिए।

1. कनेक्शन स्ट्रिंग में `eventHubName` मान होता है, इसलिए `function.json` फ़ाइल में इसके लिए मान को मिटाना होगा। इस मान को खाली स्ट्रिंग में बदलें:

    ```json
    "eventHubName": "",
    ```

### कार्य - इवेंट ट्रिगर चलाएँ

1. सुनिश्चित करें कि IoT Hub इवेंट मॉनिटर नहीं चल रहा हो। यदि यह Functions ऐप के साथ-साथ चल रहा है, तो Functions ऐप कनेक्ट करके इवेंट का उपयोग नहीं कर पाएगा।

    > 💁 कई ऐप अलग-अलग *कंज़्यूमर ग्रुप*. का उपयोग करके IoT Hub एंडपॉइंट से कनेक्ट हो सकते हैं। इस विषय को बाद के पाठ में शामिल किया जाएगा।

1. Functions ऐप चलाने के लिए, VS Code टर्मिनल में यह कमांड चलाएँ

    ```sh
    func start
    ```

    Functions ऐप शुरू होगा और `iot-hub-trigger` फ़ंक्शन का पता लगाएगा। फिर यह पिछले दिन IoT Hub को भेजे गए किसी भी इवेंट को प्रोसेस करेगा।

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

    फ़ंक्शन को हर बार कॉल करने पर, आउटपुट में उसे एक `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ब्लॉक से घेरा जाएगा, ताकि आप देख सकें कि फ़ंक्शन की हर कॉल में कितने संदेश प्रोसेस हुए।

1. सुनिश्चित करें कि आपका IoT डिवाइस चल रहा हो। आपको Functions ऐप में मिट्टी की नमी के नए संदेश दिखाई देंगे।

1. Functions ऐप को रोककर फिर से शुरू करें। आप देखेंगे कि यह पहले के संदेशों को दोबारा प्रोसेस नहीं करेगा, बल्कि केवल नए संदेशों को ही प्रोसेस करेगा।

> 💁 VS Code आपके Functions को डीबग करने की सुविधा भी देता है। आप कोड की हर पंक्ति की शुरुआत के पास वाले किनारे पर क्लिक करके, या कोड की किसी पंक्ति पर कर्सर रखकर और *Run -> Toggle breakpoint*, चुनकर, या `F9`दबाकर ब्रेकपॉइंट सेट कर सकते हैं। आप *Run -> Start debugging*, चुनकर, `F5`दबाकर, या *Run and debug* पैनल चुनकर और **Start debugging** बटन चुनकर डीबगर शुरू कर सकते हैं। ऐसा करने से आप प्रोसेस किए जा रहे इवेंट का विवरण देख सकते हैं।

#### समस्या निवारण

* अगर आपको निम्नलिखित त्रुटि मिलती है:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    जाँचें कि Azurite चल रहा है और आपने `AzureWebJobsStorage` को `local.settings.json` फ़ाइल में `UseDevelopmentStorage=true`.

* पर सेट किया है।

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    अगर आपको निम्नलिखित त्रुटि मिलती है: `cardinality` जाँचें कि आपने `function.json` को `one`.

* फ़ाइल में

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    पर सेट किया है। `eventHubName` अगर आपको निम्नलिखित त्रुटि मिलती है: `function.json` जाँचें कि आपने

## फ़ाइल में

को खाली स्ट्रिंग पर सेट किया है। *सर्वरलेस कोड से डायरेक्ट मेथड अनुरोध भेजें*. अब तक आपका Functions ऐप Event Hub-संगत एंडपॉइंट का उपयोग करके IoT Hub से संदेश सुन रहा है। अब आपको IoT डिवाइस को कमांड भेजने की ज़रूरत है। यह IoT Hub से एक अलग कनेक्शन के ज़रिए

Registry Manager

### का उपयोग करके किया जाता है। Registry Manager एक ऐसा टूल है जो आपको दिखाता है कि IoT Hub में कौन-से डिवाइस पंजीकृत हैं और क्लाउड-टू-डिवाइस संदेश, डायरेक्ट मेथड अनुरोध भेजकर या डिवाइस ट्विन अपडेट करके उन डिवाइसों से संवाद करने देता है। आप इसका उपयोग IoT Hub से IoT डिवाइस पंजीकृत करने, अपडेट करने या हटाने के लिए भी कर सकते हैं।

1. Registry Manager से कनेक्ट करने के लिए, आपको एक कनेक्शन स्ट्रिंग चाहिए।

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    कार्य - Registry Manager की कनेक्शन स्ट्रिंग प्राप्त करें `<hub_name>` कनेक्शन स्ट्रिंग पाने के लिए, यह कमांड चलाएँ:

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. को बदलकर `local.settings.json` वह नाम लिखें जो आपने अपने IoT Hub के लिए इस्तेमाल किया था। `Values` VS Code में,

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    फ़ाइल खोलें। इसके `<connection string>` सेक्शन में निम्नलिखित अतिरिक्त मान जोड़ें:

### को बदलकर

1. पिछले चरण का मान लिखें। इसे वैध JSON बनाने के लिए, ऊपर वाली पंक्ति के बाद अल्पविराम जोड़ना होगा। `requirements.txt` कार्य - किसी डिवाइस को डायरेक्ट मेथड अनुरोध भेजें

    ```sh
    azure-iot-hub
    ```

1. Registry Manager के लिए SDK, Pip पैकेज के ज़रिए उपलब्ध है। इस पैकेज पर निर्भरता जोड़ने के लिए

    ```sh
    pip install -r requirements.txt
    ```

1. फ़ाइल में निम्नलिखित पंक्ति जोड़ें: `__init__.py` सुनिश्चित करें कि VS Code टर्मिनल में वर्चुअल एनवायरनमेंट सक्रिय हो, फिर Pip पैकेज इंस्टॉल करने के लिए यह कमांड चलाएँ:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    में निम्नलिखित इम्पोर्ट जोड़ें

1. फ़ाइल: `main` इससे कुछ सिस्टम लाइब्रेरी के साथ-साथ Registry Manager के साथ संवाद करने और डायरेक्ट मेथड अनुरोध भेजने वाली लाइब्रेरी भी इम्पोर्ट होती हैं।

1. मेथड के अंदर का कोड हटाएँ, लेकिन मेथड को स्वयं रहने दें। `main` मेथड में, निम्नलिखित कोड जोड़ें:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    यह कोड इवेंट के बॉडी से JSON संदेश निकालता है, जिसे IoT डिवाइस ने भेजा था।

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. इसके नीचे, निम्नलिखित कोड जोड़ें:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    यह कोड संदेश से मिट्टी की नमी का मान प्राप्त करता है। फिर यह मिट्टी की नमी जाँचता है और मान के आधार पर, `relay_on` या `relay_off` डायरेक्ट मेथड के अनुरोध के लिए एक हेल्पर क्लास बनाता है। मेथड अनुरोध के लिए किसी पेलोड की ज़रूरत नहीं होती, इसलिए एक खाली JSON दस्तावेज़ भेजा जाता है।

1. इसके नीचे निम्नलिखित कोड जोड़ें:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    यह कोड `REGISTRY_MANAGER_CONNECTION_STRING` को `local.settings.json` फ़ाइल से लोड करता है। इस फ़ाइल के मान एनवायरनमेंट वेरिएबल के रूप में उपलब्ध होते हैं और इन्हें `os.environ` फ़ंक्शन की मदद से पढ़ा जा सकता है। यह फ़ंक्शन सभी एनवायरनमेंट वेरिएबल का एक डिक्शनरी लौटाता है।

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. इसके नीचे निम्न कोड जोड़ें:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    यह कोड रजिस्ट्री मैनेजर को निर्देश देता है कि वह डायरेक्ट मेथड अनुरोध उस डिवाइस को भेजे जिसने टेलीमेट्री भेजी थी।

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions ऐप चलाएँ और सुनिश्चित करें कि आपका IoT डिवाइस डेटा भेज रहा है। आप संदेशों को प्रोसेस होते और डायरेक्ट मेथड अनुरोध भेजे जाते देखेंगे। मिट्टी की नमी के सेंसर को मिट्टी में डालें और बाहर निकालें, ताकि मानों में बदलाव और रिले को चालू-बंद होते देख सकें।

> 💁 आपको यह कोड [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) फ़ोल्डर में मिल सकता है।

## अपने सर्वरलेस कोड को क्लाउड पर डिप्लॉय करें

आपका कोड अब स्थानीय रूप से काम कर रहा है, इसलिए अगला चरण Functions App को क्लाउड पर डिप्लॉय करना है।

### कार्य - क्लाउड संसाधन बनाएँ

आपके Functions ऐप को Azure में एक Functions App संसाधन पर डिप्लॉय करना होगा, जो आपके IoT Hub के लिए बनाए गए Resource Group में रहेगा। आपको Azure में एक Storage Account भी बनाना होगा, जो स्थानीय रूप से चल रहे एम्युलेटेड स्टोरेज की जगह लेगा।

1. Storage Account बनाने के लिए निम्न कमांड चलाएँ:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    बदलें `<storage_name>` को अपने Storage Account के नाम से। यह नाम विश्व स्तर पर अद्वितीय होना चाहिए, क्योंकि यह Storage Account तक पहुँचने के लिए उपयोग किए जाने वाले URL का हिस्सा होगा। इस नाम में केवल छोटे अक्षर और अंक इस्तेमाल किए जा सकते हैं; कोई अन्य वर्ण नहीं। इसकी अधिकतम लंबाई 24 वर्ण है। उदाहरण के लिए `sms` और अंत में कोई अद्वितीय पहचानकर्ता जोड़ें, जैसे कुछ यादृच्छिक शब्द या आपका नाम।

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App बनाने के लिए निम्न कमांड चलाएँ:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    बदलें `<location>` को उस स्थान से जिसका उपयोग आपने पिछले पाठ में Resource Group बनाते समय किया था।

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### कार्य - अपनी एप्लिकेशन सेटिंग अपलोड करें

जब आपने अपना Functions App विकसित किया, तो आपने अपने IoT Hub के कनेक्शन स्ट्रिंग के लिए कुछ सेटिंग्स `local.settings.json` फ़ाइल में रखी थीं। इन्हें Azure में आपके Function App की Application Settings में लिखना होगा, ताकि आपका कोड इनका उपयोग कर सके।

> 🎓 `local.settings.json` फ़ाइल केवल स्थानीय विकास सेटिंग्स के लिए है, और इन्हें GitHub जैसे स्रोत कोड नियंत्रण में चेक इन नहीं करना चाहिए। क्लाउड पर डिप्लॉय करने पर Application Settings का उपयोग किया जाता है। Application Settings क्लाउड में रखे गए कुंजी/मान युग्म होते हैं और इन्हें आपके कोड में पर्यावरण चर से या IoT Hub से कनेक्ट करते समय रनटाइम द्वारा पढ़ा जाता है।

1. Functions App की Application Settings में `IOT_HUB_CONNECTION_STRING` सेटिंग सेट करने के लिए निम्न कमांड चलाएँ:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    बदलें `<functions_app_name>` को उस नाम से जिसका उपयोग आपने अपने Functions App के लिए किया था।

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. ऊपर दिया गया चरण दोहराएँ, लेकिन `REGISTRY_MANAGER_CONNECTION_STRING` का मान अपने `local.settings.json` फ़ाइल के संबंधित मान पर सेट करें।

इन कमांड को चलाने पर, वे Function App की सभी Application Settings की सूची भी दिखाएँगे। इसका उपयोग यह जाँचने के लिए किया जा सकता है कि आपके मान सही ढंग से सेट हैं।

> 💁 आपको `AzureWebJobsStorage`के लिए पहले से सेट किया गया एक मान दिखाई देगा। आपकी `local.settings.json` फ़ाइल में, इसे स्थानीय स्टोरेज एम्युलेटर का उपयोग करने वाले मान पर सेट किया गया था। Functions App बनाते समय आपने Storage Account को पैरामीटर के रूप में दिया था, और यह सेटिंग अपने आप सेट हो जाती है।

### कार्य - अपना Functions App क्लाउड पर डिप्लॉय करें

अब जबकि Functions App तैयार है, आपका कोड डिप्लॉय किया जा सकता है।

1. अपना Functions App प्रकाशित करने के लिए VS Code टर्मिनल से निम्न कमांड चलाएँ:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    बदलें `<functions_app_name>` को उस नाम से जिसका उपयोग आपने अपने Functions App के लिए किया था।

कोड को पैकेज करके Functions App पर भेजा जाएगा, जहाँ इसे डिप्लॉय करके शुरू किया जाएगा। कंसोल में काफी आउटपुट दिखाई देगा, जो डिप्लॉयमेंट की पुष्टि और डिप्लॉय किए गए फ़ंक्शन की सूची के साथ समाप्त होगा। इस मामले में सूची में केवल ट्रिगर होगा।

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

सुनिश्चित करें कि आपका IoT डिवाइस चल रहा है। मिट्टी की नमी बदलने के लिए नमी समायोजित करें या सेंसर को मिट्टी में डालें और बाहर निकालें। मिट्टी की नमी बदलने पर आप रिले को चालू-बंद होते देखेंगे।

---

## 🚀 चुनौती

पिछले पाठ में, आपने रिले चालू रहने के दौरान और बंद होने के कुछ समय बाद तक MQTT संदेशों से सदस्यता समाप्त करके रिले के समय को नियंत्रित किया था। यहाँ आप यह तरीका इस्तेमाल नहीं कर सकते—आप IoT Hub ट्रिगर की सदस्यता समाप्त नहीं कर सकते।

सोचें कि आप अपने Functions App में इसे संभालने के लिए कौन-कौन से अलग तरीके अपना सकते हैं।

## व्याख्यान के बाद की प्रश्नोत्तरी

[व्याख्यान के बाद की प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## समीक्षा और स्व-अध्ययन

* सर्वरलेस कंप्यूटिंग के बारे में यहाँ पढ़ें: [Wikipedia का Serverless Computing पृष्ठ](https://wikipedia.org/wiki/Serverless_computing)
* Azure में सर्वरलेस का उपयोग करने के बारे में कुछ और उदाहरणों सहित यहाँ पढ़ें: [IoT की ज़रूरतों के लिए सर्वरलेस अपनाएँ — Azure ब्लॉग पोस्ट](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions के बारे में यहाँ और जानें: [Azure Functions YouTube चैनल](https://www.youtube.com/c/AzureFunctions)

## असाइनमेंट

[रिले को मैन्युअल रूप से नियंत्रित करने की सुविधा जोड़ें](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->