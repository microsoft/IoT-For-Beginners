# तुमच्या अनुप्रयोगाचे लॉजिक क्लाउडवर स्थलांतरित करा

![या धड्याचा स्केच नोट्समधील आढावा](../../../../../translated_images/mr/lesson-9.dfe99c8e891f48e1.webp)

> स्केच नोट्सचे चित्रण [Nitya Narasimhan](https://github.com/nitya). मोठ्या आकारात पाहण्यासाठी चित्रावर क्लिक करा.


हा धडा खालील मालिकेचा भाग म्हणून शिकवला गेला [IoT for Beginners Project 2 - Digital Agriculture मालिका](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) यांच्याकडून [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![सर्व्हरलेस कोडद्वारे तुमचे IoT डिव्हाइस नियंत्रित करा](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## धड्यापूर्वीची प्रश्नमंजुषा

[धड्यापूर्वीची प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## परिचय

मागील धड्यात, तुम्ही तुमच्या रोपांच्या मातीतील आर्द्रतेचे निरीक्षण आणि रिले नियंत्रण क्लाउड-आधारित IoT सेवेशी कसे जोडायचे हे शिकलात. पुढची पायरी म्हणजे रिलेच्या वेळेवर नियंत्रण ठेवणारा सर्व्हर कोड क्लाउडवर हलवणे. या धड्यात तुम्ही सर्व्हरलेस फंक्शन्स वापरून हे कसे करायचे ते शिकाल.

या धड्यात आपण पुढील गोष्टी पाहणार आहोत:

* [सर्व्हरलेस म्हणजे काय?](#what-is-serverless)
* [सर्व्हरलेस अनुप्रयोग तयार करा](#create-a-serverless-application)
* [IoT Hub इव्हेंट ट्रिगर तयार करा](#create-an-iot-hub-event-trigger)
* [सर्व्हरलेस कोडमधून थेट मेथड विनंत्या पाठवा](#send-direct-method-requests-from-serverless-code)
* [तुमचा सर्व्हरलेस कोड क्लाउडवर तैनात करा](#deploy-your-serverless-code-to-the-cloud)

## सर्व्हरलेस म्हणजे काय?

सर्व्हरलेस, किंवा सर्व्हरलेस कंप्यूटिंगमध्ये, वेगवेगळ्या प्रकारच्या इव्हेंटना प्रतिसाद म्हणून क्लाउडमध्ये चालणारे कोडचे छोटे भाग तयार केले जातात. इव्हेंट घडल्यावर तुमचा कोड चालवला जातो आणि त्या इव्हेंटविषयीची माहिती त्याला दिली जाते. वेब विनंत्या, रांगेत टाकलेले संदेश, डेटाबेसमधील डेटामधील बदल किंवा IoT डिव्हाइसकडून IoT सेवेला पाठवलेले संदेश अशा अनेक गोष्टींमुळे हे इव्हेंट घडू शकतात.

![IoT सेवेकडून सर्व्हरलेस सेवेकडे पाठवले जाणारे इव्हेंट; एकाच वेळी अनेक फंक्शन्सद्वारे त्यांवर प्रक्रिया केली जाते](../../../../../translated_images/mr/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 तुम्ही यापूर्वी डेटाबेस ट्रिगर्स वापरले असतील, तर याची कल्पना तशीच करू शकता—उदाहरणार्थ, एखादी रांग घातल्यासारख्या इव्हेंटमुळे कोड सुरू होतो.

![एकाच वेळी अनेक इव्हेंट पाठवले गेल्यास, त्या सर्वांवर एकाच वेळी प्रक्रिया करण्यासाठी सर्व्हरलेस सेवा विस्तारते](../../../../../translated_images/mr/serverless-scaling.f8c769adf0413fd1.webp)

इव्हेंट घडल्यावरच तुमचा कोड चालतो; इतर वेळी तो चालू ठेवण्याची गरज नसते. इव्हेंट घडतो, तुमचा कोड लोड होतो आणि चालवला जातो. त्यामुळे सर्व्हरलेसची क्षमता सहज वाढवता येते—एकाच वेळी अनेक इव्हेंट घडल्यास, क्लाउड सेवा पुरवठादार उपलब्ध असलेल्या कोणत्याही सर्व्हरवर तुमचे फंक्शन आवश्यक तितक्या वेळा एकाच वेळी चालवू शकतो. याचा तोटा असा की, इव्हेंटमधील माहिती सामायिक करायची असल्यास ती मेमरीमध्ये साठवण्याऐवजी डेटाबेससारख्या ठिकाणी जतन करावी लागते.

तुमचा कोड फंक्शनच्या स्वरूपात लिहिला जातो, ज्याला पॅरामीटर म्हणून इव्हेंटचे तपशील दिले जातात. हे सर्व्हरलेस फंक्शन्स लिहिण्यासाठी तुम्ही अनेक प्रोग्रामिंग भाषांपैकी कोणतीही वापरू शकता.

> 🎓 सर्व्हरलेसला Functions as a service असेही म्हणतात (FaaS) कारण प्रत्येक इव्हेंट ट्रिगर कोडमधील फंक्शन म्हणून कार्यान्वित केला जातो.

नावात सर्व्हरलेस असले तरी प्रत्यक्षात सर्व्हर वापरले जातात. या नावामागचे कारण असे की, विकासक म्हणून तुमचा कोड चालवण्यासाठी लागणाऱ्या सर्व्हरची तुम्हाला काळजी करावी लागत नाही; इव्हेंटला प्रतिसाद म्हणून तुमचा कोड चालवला जातो, एवढेच तुम्हाला महत्त्वाचे असते. क्लाउड सेवा पुरवठादाराकडे सर्व्हरलेस *रनटाइम* असतो, जो तुमचा कोड चालवण्यासाठी आवश्यक सर्व्हर, नेटवर्किंग, स्टोरेज, CPU, मेमरी आणि इतर सर्व गोष्टींची व्यवस्था करतो. या पद्धतीत तुम्ही सेवेसाठी प्रत्येक सर्व्हरमागे पैसे देत नाही, कारण तिथे कोणताही विशिष्ट सर्व्हर नसतो. त्याऐवजी तुमचा कोड जितका वेळ चालतो आणि जितकी मेमरी वापरतो त्यानुसार पैसे देता.

> 💰 क्लाउडमध्ये कोड चालवण्याच्या सर्वात स्वस्त मार्गांपैकी एक म्हणजे सर्व्हरलेस. उदाहरणार्थ, हे लिहितानाच्या काळात, एका क्लाउड सेवा पुरवठादाराकडे तुमची सर्व सर्व्हरलेस फंक्शन्स मिळून महिन्याला 1,000,000 वेळा चालवण्यापर्यंत कोणतेही शुल्क आकारले जात नाही; त्यानंतर प्रत्येक 1,000,000 वेळा चालवण्यासाठी US$0.20 आकारले जातात. तुमचा कोड चालत नसताना तुम्हाला पैसे द्यावे लागत नाहीत.

IoT विकासक म्हणून, सर्व्हरलेस पद्धत आदर्श आहे. तुमच्या क्लाउडवर होस्ट केलेल्या IoT सेवेशी जोडलेल्या कोणत्याही IoT डिव्हाइसकडून संदेश आल्यावर चालणारे फंक्शन तुम्ही लिहू शकता. तुमचा कोड पाठवलेल्या सर्व संदेशांवर प्रक्रिया करेल, पण गरज असेल तेव्हाच चालेल.

✅ MQTT द्वारे संदेश ऐकणारा सर्व्हर कोड म्हणून तुम्ही लिहिलेला कोड पुन्हा पाहा. सर्व्हरलेस वापरून हा कोड क्लाउडमध्ये कसा चालवता येईल? सर्व्हरलेस कंप्यूटिंगला समर्थन देण्यासाठी कोडमध्ये कोणते बदल करावे लागतील असे तुम्हाला वाटते?

> 💁 कोड चालवण्याव्यतिरिक्त इतर क्लाउड सेवांमध्येही सर्व्हरलेस पद्धत वापरली जात आहे. उदाहरणार्थ, क्लाउडमध्ये सर्व्हरलेस किंमत पद्धतीने सर्व्हरलेस डेटाबेस उपलब्ध आहेत. डेटाबेसवर केलेल्या प्रत्येक विनंतीसाठी, जसे की क्वेरी किंवा इन्सर्ट, तुम्ही पैसे देता; सामान्यतः विनंती पूर्ण करण्यासाठी केलेल्या कामाच्या प्रमाणानुसार किंमत ठरते. उदाहरणार्थ, प्राथमिक कीवरून एका रकान्याची निवड करण्यासाठी अनेक टेबल्स जोडून हजारो नोंदी परत करणाऱ्या गुंतागुंतीच्या ऑपरेशनपेक्षा कमी खर्च येईल.

## सर्व्हरलेस अनुप्रयोग तयार करा

Microsoft ची सर्व्हरलेस कंप्यूटिंग सेवा Azure Functions म्हणून ओळखली जाते.

![Azure Functions चा लोगो](../../../../../translated_images/mr/azure-functions-logo.1cfc8e3204c9c44a.webp)

खालील छोट्या व्हिडिओमध्ये Azure Functions चा आढावा दिला आहे

[![Azure Functions चा आढावा घेणारा व्हिडिओ](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 व्हिडिओ पाहण्यासाठी वरील चित्रावर क्लिक करा

✅ थोडा वेळ काढून संशोधन करा आणि खालील Azure Functions चा आढावा वाचा [Microsoft Azure Functions दस्तऐवजीकरण](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions लिहिण्यासाठी, तुम्ही तुमच्या पसंतीच्या भाषेत Azure Functions अॅपपासून सुरुवात करता. Azure Functions मध्ये सुरुवातीपासूनच Python, JavaScript, TypeScript, C#, F#, Java आणि Powershell समर्थित आहेत. या धड्यात तुम्ही Python मध्ये Azure Functions अॅप कसे लिहायचे ते शिकाल.

> 💁 Azure Functions मध्ये कस्टम हँडलर्सनाही समर्थन आहे; त्यामुळे COBOL सारख्या जुन्या भाषांसह HTTP विनंत्यांना समर्थन देणाऱ्या कोणत्याही भाषेत तुम्ही फंक्शन्स लिहू शकता.

Functions अॅप्समध्ये एक किंवा अधिक *ट्रिगर्स* असतात—इव्हेंटना प्रतिसाद देणारी फंक्शन्स. एका Functions अॅपमध्ये अनेक ट्रिगर्स असू शकतात आणि ते सर्व सामायिक कॉन्फिगरेशन वापरू शकतात. उदाहरणार्थ, तुमच्या Functions अॅपच्या कॉन्फिगरेशन फाइलमध्ये IoT Hub चे कनेक्शन तपशील ठेवता येतात आणि अॅपमधील सर्व फंक्शन्स त्याचा वापर करून कनेक्ट होऊ शकतात व इव्हेंट ऐकू शकतात.

### कार्य - Azure Functions टूलिंग स्थापित करा

> हे लिहितानाच्या काळात, Python प्रोजेक्ट्ससाठी Azure Functions कोड टूल्स Apple Silicon वर पूर्णपणे काम करत नाहीत. त्याऐवजी तुम्हाला Intel-आधारित Mac, Windows PC किंवा Linux PC वापरावा लागेल.

Azure Functions चे एक उत्तम वैशिष्ट्य म्हणजे ती स्थानिक पातळीवर चालवता येतात. क्लाउडमध्ये वापरला जाणारा तोच रनटाइम तुमच्या संगणकावर चालवता येतो, त्यामुळे IoT संदेशांना प्रतिसाद देणारा कोड लिहून तो स्थानिक पातळीवर चालवता येतो. इव्हेंट हाताळले जात असताना तुम्ही तुमच्या कोडचे डीबगिंगही करू शकता. कोड योग्य असल्याची खात्री झाल्यावर तो क्लाउडवर तैनात करता येतो.

Azure Functions टूलिंग CLI म्हणून उपलब्ध आहे; याला Azure Functions Core Tools म्हणतात.

1. खालील सूचनांचे पालन करून Azure Functions core tools स्थापित करा [Azure Functions Core Tools दस्तऐवजीकरण](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code साठी Azure Functions एक्स्टेन्शन स्थापित करा. हे एक्स्टेन्शन Azure Functions तयार करणे, डीबग करणे आणि तैनात करणे यांसाठी समर्थन देते. सूचनांसाठी पाहा [Azure Functions एक्स्टेन्शनचे दस्तऐवजीकरण](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code मध्ये हे एक्स्टेन्शन स्थापित करण्याच्या सूचनांसाठी.

तुमचे Azure Functions अॅप क्लाउडवर तैनात करताना, अॅप्लिकेशन फाइल्स आणि लॉग फाइल्स यांसारख्या गोष्टी साठवण्यासाठी त्याला थोड्या प्रमाणात क्लाउड स्टोरेज लागते. Functions अॅप स्थानिक पातळीवर चालवतानाही क्लाउड स्टोरेजशी कनेक्ट करावे लागते; पण प्रत्यक्ष क्लाउड स्टोरेज वापरण्याऐवजी तुम्ही Azurite नावाचे स्टोरेज एम्युलेटर वापरू शकता [Azurite](https://github.com/Azure/Azurite). हे स्थानिक पातळीवर चालते, पण क्लाउड स्टोरेजप्रमाणे कार्य करते.

> 🎓 Azure मध्ये Azure Functions वापरत असलेले स्टोरेज म्हणजे Azure Storage Account. या खात्यांमध्ये फाइल्स, ब्लॉब्स, टेबलमधील डेटा किंवा रांगांमधील डेटा साठवता येतो. Functions अॅप आणि वेब अॅप यांसारख्या अनेक अॅप्समध्ये एकच स्टोरेज खाते सामायिक करता येते.

1. Azurite हे Node.js अॅप आहे, त्यामुळे तुम्हाला Node.js स्थापित करावे लागेल. डाउनलोड आणि इन्स्टॉलेशनच्या सूचना येथे मिळतील [Node.js वेबसाइट](https://nodejs.org/). तुम्ही Mac वापरत असल्यास, ते येथूनही स्थापित करू शकता [Homebrew](https://formulae.brew.sh/formula/node).

1. पुढील कमांड वापरून Azurite स्थापित करा (`npm` Node.js स्थापित केल्यावर स्थापित होणारे टूल आहे):

    ```sh
    npm install -g azurite
    ```

1. नावाचा फोल्डर तयार करा `azurite` जेणेकरून Azurite त्यात डेटा साठवू शकेल:

    ```sh
    mkdir azurite
    ```

1. हा नवीन फोल्डर देऊन Azurite चालवा:

    ```sh
    azurite --location azurite
    ```

    Azurite स्टोरेज एम्युलेटर सुरू होईल आणि स्थानिक Functions रनटाइमशी कनेक्ट होण्यासाठी तयार असेल.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### कार्य - Azure Functions प्रोजेक्ट तयार करा

नवीन Functions अॅप तयार करण्यासाठी Azure Functions CLI वापरता येते.

1. तुमच्या Functions अॅपसाठी फोल्डर तयार करा आणि त्यात जा. त्याचे नाव ठेवा `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. या फोल्डरमध्ये Python व्हर्च्युअल एन्व्हायर्नमेंट तयार करा:

    ```sh
    python3 -m venv .venv
    ```

1. व्हर्च्युअल एन्व्हायर्नमेंट सक्रिय करा:

    * Windows वर:
        * तुम्ही Command Prompt किंवा Windows Terminal मधील Command Prompt वापरत असल्यास, ही कमांड चालवा:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * तुम्ही PowerShell वापरत असल्यास, ही कमांड चालवा:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS किंवा Linux वर, ही कमांड चालवा:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 या कमांड्स व्हर्च्युअल एन्व्हायर्नमेंट तयार करण्यासाठी कमांड चालवलेल्या त्याच ठिकाणाहून चालवाव्यात. तुम्हाला कधीही `.venv` फोल्डरमध्ये जाण्याची गरज नाही; नेहमी सक्रिय करण्याची कमांड तसेच पॅकेजेस स्थापित करण्याच्या किंवा कोड चालवण्याच्या कमांड्स, व्हर्च्युअल एन्व्हायर्नमेंट तयार केलेल्या फोल्डरमधूनच चालवा.

1. या फोल्डरमध्ये Functions अॅप तयार करण्यासाठी पुढील कमांड चालवा:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    यामुळे सध्याच्या फोल्डरमध्ये तीन फाइल्स तयार होतील:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. या `local.settings.json` फाइलमध्ये Functions अॅप वापरणार असलेल्या स्टोरेज खात्याची सेटिंग असते. याचे डीफॉल्ट मूल्य रिकामे असते, त्यामुळे ते सेट करणे आवश्यक आहे. Azurite स्थानिक स्टोरेज एम्युलेटरशी कनेक्ट करण्यासाठी, हे मूल्य पुढीलप्रमाणे सेट करा:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements फाइल वापरून आवश्यक Pip पॅकेजेस स्थापित करा:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 आवश्यक Pip पॅकेजेस या फाइलमध्ये असणे गरजेचे आहे, जेणेकरून Functions अॅप क्लाउडवर तैनात केल्यावर रनटाइम योग्य पॅकेजेस स्थापित करू शकेल.

1. सर्वकाही योग्यरीत्या काम करत आहे की नाही हे तपासण्यासाठी, Functions रनटाइम सुरू करा. त्यासाठी पुढील कमांड चालवा:

    ```sh
    func start
    ```

    रनटाइम सुरू झाल्याचे आणि त्याला कोणतेही जॉब फंक्शन ट्रिगर्स (आढळले नसल्याचे तुम्हाला दिसेल.).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ फायरवॉलची सूचना आल्यास, प्रवेशाची परवानगी द्या, कारण `func` अॅप्लिकेशनला तुमच्या नेटवर्कमधून वाचता आणि त्यावर लिहिता आले पाहिजे.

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
    > Functions अॅप योग्यरीत्या सुरू होत असेल आणि चालू असलेली फंक्शन्स दाखवत असेल, तर तुम्ही या सूचना दुर्लक्षित करू शकता. येथे नमूद केल्याप्रमाणे [Microsoft Docs Q&A वरील या प्रश्नात](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) ही सूचना दुर्लक्षित करता येते.

1. दाबून Functions अॅप थांबवा `ctrl+c`.

1. सध्याचा फोल्डर VS Code मध्ये उघडा. यासाठी VS Code उघडून हा फोल्डर उघडा किंवा पुढील कमांड चालवा:

    ```sh
    code .
    ```

    VS Code तुमचा Functions प्रोजेक्ट ओळखेल आणि पुढील सूचना दाखवेल:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![सूचना](../../../../../translated_images/mr/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code टर्मिनलमध्ये Python व्हर्च्युअल एन्व्हायर्नमेंट सुरू असल्याची खात्री करा. आवश्यक असल्यास ते बंद करून पुन्हा सुरू करा.

## IoT Hub इव्हेंट ट्रिगर तयार करा

Functions अॅप हे तुमच्या सर्व्हरलेस कोडचे कवच आहे. IoT Hub इव्हेंटना प्रतिसाद देण्यासाठी, तुम्ही या अॅपमध्ये IoT Hub ट्रिगर जोडू शकता. या ट्रिगरला IoT Hub वर पाठवल्या जाणाऱ्या संदेशांच्या प्रवाहाशी जोडून त्यांना प्रतिसाद द्यावा लागतो. संदेशांचा हा प्रवाह मिळवण्यासाठी, तुमच्या ट्रिगरला IoT Hub च्या *इव्हेंट हब-सुसंगत एंडपॉइंटशी*.

IoT Hub हा Azure Event Hubs नावाच्या दुसऱ्या Azure सेवांवर आधारित आहे. Event Hubs ही संदेश पाठवण्याची आणि प्राप्त करण्याची सेवा आहे; IoT Hub IoT डिव्हाइसेससाठी वैशिष्ट्ये जोडून या सेवेत विस्तार करतो. IoT Hub वरून संदेश वाचण्यासाठी तुम्ही ज्या पद्धतीने कनेक्ट होता, तीच पद्धत Event Hubs वापरताना देखील वापरली जाते.

✅ थोडे संशोधन करा: Event Hubs चा आढावा [Azure Event Hubs दस्तऐवजीकरणात](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)वाचा. मूलभूत वैशिष्ट्यांची IoT Hub शी तुलना कशी होते?

IoT डिव्हाइसला IoT Hub शी कनेक्ट होण्यासाठी एक गुप्त की वापरावी लागते, जी केवळ परवानगी असलेली डिव्हाइसेस कनेक्ट होऊ शकतील याची खात्री करते. संदेश वाचण्यासाठी कनेक्ट करतानाही हेच लागू होते. तुमच्या कोडला एक कनेक्शन स्ट्रिंग लागेल, ज्यात गुप्त कीसह IoT Hub चे तपशील असतात.

> 💁 तुम्हाला मिळणाऱ्या डीफॉल्ट कनेक्शन स्ट्रिंगला **iothubowner** परवानग्या असतात. या परवानग्यांमुळे ती वापरणाऱ्या कोणत्याही कोडला IoT Hub वरील पूर्ण परवानग्या मिळतात. आदर्शपणे, तुम्ही आवश्यक असलेल्या सर्वात कमी स्तराच्या परवानग्यांसह कनेक्ट व्हावे. याबद्दल पुढील धड्यात माहिती दिली जाईल.

तुमचा ट्रिगर कनेक्ट झाल्यावर, IoT Hub वर पाठवलेल्या प्रत्येक संदेशासाठी फंक्शनमधील कोड चालवला जाईल, तो संदेश कोणत्या डिव्हाइसने पाठवला याची पर्वा न करता. संदेश ट्रिगरला पॅरामीटर म्हणून दिला जाईल.

### कार्य - इव्हेंट हब-सुसंगत एंडपॉइंटची कनेक्शन स्ट्रिंग मिळवा

1. IoT Hub च्या इव्हेंट हब-सुसंगत एंडपॉइंटसाठी कनेक्शन स्ट्रिंग मिळवण्यासाठी VS Code टर्मिनलमधून पुढील कमांड चालवा:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    बदला `<hub_name>` तुम्ही तुमच्या IoT Hub साठी वापरलेल्या नावाने.

1. VS Code मध्ये `local.settings.json` फाइल उघडा. त्यातील `Values` विभागामध्ये पुढील अतिरिक्त मूल्य जोडा:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    बदला `<connection string>` मागील पायरीतील मूल्याने. वैध JSON होण्यासाठी, वरील ओळीनंतर स्वल्पविराम जोडावा लागेल.

### कार्य - इव्हेंट ट्रिगर तयार करा

आता तुम्ही इव्हेंट ट्रिगर तयार करण्यास तयार आहात.

1. VS Code टर्मिनलमधून `soil-moisture-trigger` फोल्डरमध्ये असताना पुढील कमांड चालवा:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    यामुळे नवीन Function तयार होते, ज्याचे नाव `iot-hub-trigger`असे असते. हा ट्रिगर IoT Hub वरील इव्हेंट हब-सुसंगत एंडपॉइंटशी कनेक्ट होईल, त्यामुळे तुम्ही इव्हेंट हब ट्रिगर वापरू शकता. IoT Hub साठी स्वतंत्र ट्रिगर नाही.

यामुळे `soil-moisture-trigger` फोल्डरमध्ये `iot-hub-trigger` नावाचे फोल्डर तयार होईल, ज्यात हे फंक्शन असेल. या फोल्डरमध्ये पुढील फाइल्स असतील:

* `__init__.py` - या फाइलमध्ये ट्रिगरचा Python कोड असतो. या फोल्डरला Python मॉड्यूलमध्ये रूपांतरित करण्यासाठी Python फाइलच्या नेहमीच्या नाव देण्याच्या पद्धतीचा वापर केला जातो.

    या फाइलमध्ये पुढील कोड असेल:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ट्रिगरचा मुख्य भाग म्हणजे `main` फंक्शन. IoT Hub वरील इव्हेंट्ससह हेच फंक्शन कॉल केले जाते. या फंक्शनमध्ये `event` नावाचा पॅरामीटर आहे, ज्यात `EventHubEvent`असतो. IoT Hub वर प्रत्येक वेळी संदेश पाठवला की, तो संदेश `event`म्हणून देऊन हे फंक्शन कॉल केले जाते; त्यासोबत मागील धड्यात पाहिलेल्या अॅनोटेशन्ससारखेच गुणधर्मही दिले जातात.

    The core of this function logs the event.

* `function.json` - यात ट्रिगरसाठीचे कॉन्फिगरेशन असते. मुख्य कॉन्फिगरेशन `bindings`नावाच्या विभागात असते. बाइंडिंग म्हणजे Azure Functions आणि इतर Azure सेवांमधील कनेक्शन. या फंक्शनमध्ये इव्हेंट हबसाठी इनपुट बाइंडिंग आहे - ते इव्हेंट हबशी कनेक्ट होते आणि डेटा प्राप्त करते.

    > 💁 तुम्ही आउटपुट बाइंडिंग्ज देखील वापरू शकता, ज्यामुळे फंक्शनचे आउटपुट दुसऱ्या सेवेकडे पाठवले जाते. उदाहरणार्थ, डेटाबेससाठी आउटपुट बाइंडिंग जोडून फंक्शनमधून IoT Hub इव्हेंट परत करता येईल; तो आपोआप डेटाबेसमध्ये समाविष्ट केला जाईल.

    ✅ थोडे संशोधन करा: [Azure Functions ट्रिगर्स आणि बाइंडिंग्ज संकल्पना दस्तऐवजीकरणात](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    वाचा. `bindings` विभागात बाइंडिंगचे कॉन्फिगरेशन समाविष्ट असते. महत्त्वाची मूल्ये अशी आहेत:

  * `"type": "eventHubTrigger"` - यामुळे फंक्शनला इव्हेंट हबवरील इव्हेंट ऐकायचे आहेत, हे कळते
  * `"name": "events"` - इव्हेंट हब इव्हेंट्ससाठी वापरायचे पॅरामीटरचे नाव. हे Python कोडमधील `main` फंक्शनच्या पॅरामीटरच्या नावाशी जुळते.
  * `"direction": "in"` - हे इनपुट बाइंडिंग आहे; इव्हेंट हबमधील डेटा फंक्शनमध्ये येतो
  * `"connection": ""` - कनेक्शन स्ट्रिंग वाचण्यासाठी सेटिंगचे नाव हे परिभाषित करते. स्थानिक पातळीवर चालवताना, ही सेटिंग `local.settings.json` फाइलमधून वाचली जाईल.

    > 💁 कनेक्शन स्ट्रिंग `function.json` फाइलमध्ये साठवता येत नाही; ती सेटिंग्जमधून वाचली पाहिजे. यामुळे तुमची कनेक्शन स्ट्रिंग चुकून उघड होण्यापासून प्रतिबंध होतो.

1. मुळे [Azure Functions टेम्पलेटमधील एका बगमुळे](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` मध्ये `cardinality` फील्डसाठी चुकीचे मूल्य आहे. हे फील्ड `many` यावरून `one`:

    ```json
    "cardinality": "one",
    ```

1. चे मूल्य अपडेट करा `"connection"` मधील `function.json` फाइलमध्ये, तुम्ही `local.settings.json` फाइलमध्ये जोडलेल्या नवीन मूल्याकडे निर्देश करण्यासाठी:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 लक्षात ठेवा - यात प्रत्यक्ष कनेक्शन स्ट्रिंग नसून सेटिंगकडे निर्देश असणे आवश्यक आहे.

1. कनेक्शन स्ट्रिंगमध्ये `eventHubName` मूल्य असते, त्यामुळे `function.json` फाइलमधील याचे मूल्य साफ करणे आवश्यक आहे. हे मूल्य रिकाम्या स्ट्रिंगवर सेट करा:

    ```json
    "eventHubName": "",
    ```

### कार्य - इव्हेंट ट्रिगर चालवा

1. IoT Hub इव्हेंट मॉनिटर चालू नसल्याची खात्री करा. तो Functions अॅपसोबत एकाच वेळी चालू असल्यास, Functions अॅप कनेक्ट होऊन इव्हेंट्स वापरू शकणार नाही.

    > 💁 अनेक अॅप्स वेगवेगळे *कन्झ्युमर ग्रुप्स*. वापरून IoT Hub एंडपॉइंट्सशी कनेक्ट होऊ शकतात. याबद्दल पुढील धड्यात माहिती दिली आहे.

1. Functions अॅप चालवण्यासाठी VS Code टर्मिनलमधून पुढील कमांड चालवा

    ```sh
    func start
    ```

    Functions अॅप सुरू होईल आणि `iot-hub-trigger` फंक्शन शोधेल. त्यानंतर मागील एका दिवसात IoT Hub वर आधीच पाठवलेल्या इव्हेंट्सवर प्रक्रिया करेल.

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

    फंक्शनचा प्रत्येक कॉल आउटपुटमध्ये `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ब्लॉकने वेढलेला असेल, त्यामुळे प्रत्येक फंक्शन कॉलमध्ये किती संदेशांवर प्रक्रिया झाली हे तुम्ही पाहू शकता.

1. तुमचे IoT डिव्हाइस चालू असल्याची खात्री करा. Functions अॅपमध्ये मातीतील आर्द्रतेचे नवीन संदेश दिसू लागतील.

1. Functions अॅप थांबवून पुन्हा सुरू करा. मागील संदेशांवर पुन्हा प्रक्रिया होणार नाही, फक्त नवीन संदेशांवरच प्रक्रिया होईल.

> 💁 VS Code मध्ये तुमच्या Functions चे डीबगिंग देखील करता येते. प्रत्येक कोड ओळीच्या सुरुवातीजवळील कडेवर क्लिक करून ब्रेकपॉइंट सेट करू शकता, किंवा कोड ओळीवर कर्सर ठेवून *Run -> Toggle breakpoint*, निवडू शकता किंवा `F9`दाबू शकता. तुम्ही *Run -> Start debugging*, निवडून, `F5`दाबून किंवा *Run and debug* उपखंड निवडून आणि **Start debugging** बटण निवडून डीबगर सुरू करू शकता. असे केल्याने प्रक्रिया होत असलेल्या इव्हेंट्सचे तपशील पाहता येतील.

#### समस्यानिवारण

* तुम्हाला पुढील त्रुटी आढळल्यास:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite चालू आहे आणि तुम्ही `AzureWebJobsStorage` मध्ये `local.settings.json` फाइलमध्ये सेट केले आहे याची खात्री करा `UseDevelopmentStorage=true`.

* तुम्हाला पुढील त्रुटी आढळल्यास:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    तुम्ही `cardinality` मधील `function.json` फाइलमध्ये सेट केले आहे याची खात्री करा `one`.

* तुम्हाला पुढील त्रुटी आढळल्यास:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    तुम्ही `eventHubName` मधील `function.json` फाइलमध्ये रिकामी स्ट्रिंग सेट केली आहे याची खात्री करा.

## सर्व्हरलेस कोडमधून थेट मेथड विनंत्या पाठवा

आतापर्यंत तुमचे Functions अॅप इव्हेंट हब-सुसंगत एंडपॉइंट वापरून IoT Hub कडून संदेश ऐकत आहे. आता तुम्हाला IoT डिव्हाइसला कमांड पाठवायच्या आहेत. हे *Registry Manager*. वापरून IoT Hub शी वेगळ्या प्रकारे कनेक्ट करून केले जाते. Registry Manager हे IoT Hub मध्ये नोंदणीकृत डिव्हाइसेस पाहण्याचे आणि क्लाउड-टू-डिव्हाइस संदेश पाठवून, थेट मेथड विनंत्या करून किंवा डिव्हाइस ट्विन अपडेट करून त्यांच्याशी संवाद साधण्याचे साधन आहे. IoT Hub मधील IoT डिव्हाइसेसची नोंदणी करण्यासाठी, अपडेट करण्यासाठी किंवा हटवण्यासाठीही तुम्ही याचा वापर करू शकता.

Registry Manager शी कनेक्ट होण्यासाठी, तुम्हाला कनेक्शन स्ट्रिंगची आवश्यकता आहे.

### कार्य - Registry Manager ची कनेक्शन स्ट्रिंग मिळवा

1. कनेक्शन स्ट्रिंग मिळवण्यासाठी पुढील कमांड चालवा:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    बदला `<hub_name>` तुम्ही तुमच्या IoT Hub साठी वापरलेल्या नावाने.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code मध्ये `local.settings.json` फाइल उघडा. त्यातील `Values` विभागामध्ये पुढील अतिरिक्त मूल्य जोडा:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    बदला `<connection string>` मागील पायरीतील मूल्याने. वैध JSON होण्यासाठी, वरील ओळीनंतर स्वल्पविराम जोडावा लागेल.

### कार्य - डिव्हाइसला थेट मेथड विनंती पाठवा

1. Registry Manager साठीचा SDK Pip पॅकेजद्वारे उपलब्ध आहे. या पॅकेजवरील अवलंबित्व जोडण्यासाठी `requirements.txt` फाइलमध्ये पुढील ओळ जोडा:

    ```sh
    azure-iot-hub
    ```

1. VS Code टर्मिनलमध्ये व्हर्च्युअल एन्व्हायर्नमेंट सक्रिय असल्याची खात्री करा आणि Pip पॅकेजेस स्थापित करण्यासाठी पुढील कमांड चालवा:

    ```sh
    pip install -r requirements.txt
    ```

1. पुढील imports `__init__.py` फाइलमध्ये जोडा:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    यामुळे काही सिस्टम लायब्ररी तसेच Registry Manager शी संवाद साधण्यासाठी आणि थेट मेथड विनंत्या पाठवण्यासाठी आवश्यक लायब्ररी इम्पोर्ट होतात.

1. आतील कोड काढून टाका `main` मेथडमधून, पण मेथड स्वतः कायम ठेवा.

1. मध्ये `main` मेथड, पुढील कोड जोडा:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    हा कोड इव्हेंटमधून बॉडी काढतो, ज्यात IoT डिव्हाइसने पाठवलेला JSON संदेश असतो.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. याच्या खाली पुढील कोड जोडा:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    हा कोड संदेशातून मातीतील आर्द्रतेचे मूल्य मिळवतो. त्यानंतर तो मातीतील आर्द्रता तपासतो आणि त्या मूल्यावर अवलंबून, `relay_on` किंवा `relay_off` थेट मेथडसाठी विनंती करणारा हेल्पर क्लास तयार करतो. मेथड विनंतीला पेलोडची आवश्यकता नसते, त्यामुळे रिकामा JSON दस्तऐवज पाठवला जातो.

1. याच्या खाली पुढील कोड जोडा:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    हा कोड `REGISTRY_MANAGER_CONNECTION_STRING` लोड करतो `local.settings.json` फाइलमधून. या फाइलमधील मूल्ये एन्व्हायर्नमेंट व्हेरिएबल्स म्हणून उपलब्ध असतात आणि सर्व एन्व्हायर्नमेंट व्हेरिएबल्सचा शब्दकोश परत करणाऱ्या `os.environ` फंक्शनचा वापर करून ती वाचता येतात.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. याच्या खाली पुढील कोड जोडा:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    हा कोड registry manager ला टेलिमेट्री पाठवणाऱ्या डिव्हाइसला direct method request पाठवण्यास सांगतो.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions अॅप चालवा आणि तुमचे IoT डिव्हाइस डेटा पाठवत असल्याची खात्री करा. संदेशांवर प्रक्रिया होताना आणि direct method requests पाठवले जाताना तुम्हाला दिसेल. मूल्ये बदलताना आणि relay सुरू-बंद होताना पाहण्यासाठी मातीतील ओलावा मोजणारा सेन्सर मातीत घाला आणि बाहेर काढा.

> हा कोड तुम्हाला [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) फोल्डरमध्ये मिळेल.

## तुमचा serverless कोड क्लाउडवर तैनात करा

तुमचा कोड आता स्थानिक पातळीवर कार्यरत आहे, त्यामुळे पुढची पायरी म्हणजे Functions App क्लाउडवर तैनात करणे.

### कार्य - क्लाउड संसाधने तयार करा

तुमचे Functions अॅप Azure मधील Functions App संसाधनावर तैनात करावे लागेल. हे संसाधन तुम्ही तुमच्या IoT Hub साठी तयार केलेल्या Resource Group मध्ये असेल. स्थानिक पातळीवर चालू असलेल्या अनुकरण केलेल्या Storage Account ऐवजी Azure मध्ये तयार केलेला Storage Account देखील तुम्हाला लागेल.

1. Storage Account तयार करण्यासाठी पुढील कमांड चालवा:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    याऐवजी `<storage_name>` तुमच्या Storage Account साठी नाव द्या. Storage Account वापरण्यासाठीच्या URL चा हा भाग असल्याने ते नाव जागतिक स्तरावर अद्वितीय असणे आवश्यक आहे. या नावात फक्त लहान इंग्रजी अक्षरे आणि अंक वापरता येतात; इतर कोणतेही वर्ण वापरता येत नाहीत आणि नावाची मर्यादा २४ अक्षरे आहे. उदाहरणार्थ, `sms` असे नाव वापरा आणि शेवटी काही यादृच्छिक शब्द किंवा तुमचे नाव यांसारखा अद्वितीय ओळखकर्ता जोडा.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App तयार करण्यासाठी पुढील कमांड चालवा:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    याऐवजी `<location>` मागील धड्यात Resource Group तयार करताना वापरलेले स्थान द्या.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### कार्य - तुमच्या अॅप्लिकेशन सेटिंग्ज अपलोड करा

तुमचे Functions App विकसित करताना, तुम्ही तुमच्या IoT Hub साठीच्या connection strings च्या सेटिंग्ज `local.settings.json` फाइलमध्ये साठवल्या होत्या. या सेटिंग्ज Azure मधील तुमच्या Function App च्या Application Settings मध्ये लिहिणे आवश्यक आहे, जेणेकरून तुमचा कोड त्यांचा वापर करू शकेल.

> 🎓 `local.settings.json` फाइल फक्त स्थानिक विकासासाठीच्या सेटिंग्जकरिता आहे. या सेटिंग्ज GitHub सारख्या source code control मध्ये समाविष्ट करू नयेत. क्लाउडवर तैनात केल्यानंतर Application Settings वापरल्या जातात. Application Settings या key/-value जोड्या असतात; त्या क्लाउडमध्ये ठेवल्या जातात आणि तुमचा कोड किंवा IoT Hub शी कनेक्ट होताना runtime त्यांना environment variables मधून वाचतो.

1. Functions App च्या Application Settings मध्ये `IOT_HUB_CONNECTION_STRING` सेटिंग सेट करण्यासाठी पुढील कमांड चालवा:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    याऐवजी `<functions_app_name>` तुमच्या Functions App साठी वापरलेले नाव द्या.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. वरील पायरी पुन्हा करा, पण `REGISTRY_MANAGER_CONNECTION_STRING` चे मूल्य तुमच्या `local.settings.json` फाइलमधील त्याच्याशी संबंधित मूल्यावर सेट करा.

या कमांड चालवल्यावर, त्या function app साठीच्या सर्व Application Settings ची यादीही दाखवतील. तुमची मूल्ये योग्यरीत्या सेट झाली आहेत का हे तपासण्यासाठी तुम्ही ही यादी वापरू शकता.

> 💁 तुम्हाला `AzureWebJobsStorage`. तुमच्या `local.settings.json` फाइलमध्ये हे स्थानिक storage emulator वापरण्यासाठीचे मूल्य होते. Functions App तयार करताना तुम्ही Storage Account पॅरामीटर म्हणून दिला होता आणि या सेटिंगमध्ये ते मूल्य आपोआप सेट होते.

### कार्य - तुमचे Functions App क्लाउडवर तैनात करा

आता Functions App तयार आहे, त्यामुळे तुमचा कोड तैनात करता येईल.

1. तुमचे Functions App प्रकाशित करण्यासाठी VS Code टर्मिनलमधून पुढील कमांड चालवा:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    याऐवजी `<functions_app_name>` तुमच्या Functions App साठी वापरलेले नाव द्या.

कोडचे पॅकेज तयार करून Functions App कडे पाठवले जाईल. तिथे तो तैनात होऊन सुरू होईल. कन्सोलमध्ये बरीच माहिती दिसेल; शेवटी तैनातीची पुष्टी आणि तैनात केलेल्या functions ची यादी दिसेल. या प्रकरणात, यादीत फक्त trigger असेल.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

तुमचे IoT डिव्हाइस चालू असल्याची खात्री करा. मातीतील ओलावा बदलण्यासाठी त्याचे प्रमाण समायोजित करा किंवा सेन्सर मातीत घाला आणि बाहेर काढा. मातीतील ओलावा बदलल्यावर relay सुरू-बंद होताना तुम्हाला दिसेल.

---

## 🚀 आव्हान

मागील धड्यात relay सुरू असताना आणि बंद केल्यानंतर थोड्या वेळासाठी MQTT संदेशांपासून unsubscribe करून तुम्ही relay च्या वेळेचे व्यवस्थापन केले होते. येथे ही पद्धत वापरता येणार नाही—तुम्ही IoT Hub trigger पासून unsubscribe करू शकत नाही.

तुमच्या Functions App मध्ये हे हाताळण्याचे वेगवेगळे मार्ग विचारात घ्या.

## व्याख्यानानंतरची प्रश्नमंजुषा

[व्याख्यानानंतरची प्रश्नमंजुषा](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## पुनरावलोकन आणि स्व-अभ्यास

* serverless computing बद्दल येथे वाचा: [Wikipedia वरील Serverless Computing पृष्ठ](https://wikipedia.org/wiki/Serverless_computing)
* Azure मध्ये serverless वापरण्याबद्दल आणि आणखी काही उदाहरणांबद्दल येथे वाचा: [Azure ब्लॉग पोस्ट: तुमच्या IoT गरजांसाठी serverless वापरा](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions बद्दल येथे अधिक जाणून घ्या: [Azure Functions YouTube चॅनेल](https://www.youtube.com/c/AzureFunctions)

## असाइनमेंट

[relay चे मॅन्युअल नियंत्रण जोडा](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->