# तपाईंको एप्लिकेसनको तर्क क्लाउडमा स्थानान्तरण गर्नुहोस्

![यस पाठको स्केचनोट अवलोकन](../../../../../translated_images/ne/lesson-9.dfe99c8e891f48e1.webp)

> स्केचनोट तयार पार्ने [Nitya Narasimhan](https://github.com/nitya)। ठूलो संस्करण हेर्न छविमा क्लिक गर्नुहोस्।


यो पाठ [IoT for Beginners Project 2 - Digital Agriculture शृङ्खलाको](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) द्वारा [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![सर्भरलेस कोडद्वारा आफ्नो IoT उपकरण नियन्त्रण गर्नुहोस्](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## पाठअघिको प्रश्नोत्तरी

[पाठअघिको प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## परिचय

अघिल्लो पाठमा, तपाईंले आफ्नो बिरुवाको माटोको चिस्यान निगरानी र रिले नियन्त्रणलाई क्लाउडमा आधारित IoT सेवासँग कसरी जोड्ने भनेर सिक्नुभयो। अर्को चरण भनेको रिलेको समय नियन्त्रण गर्ने सर्भर कोडलाई क्लाउडमा सार्नु हो। यस पाठमा तपाईंले सर्भरलेस प्रकार्यहरू प्रयोग गरेर यो कसरी गर्ने भनेर सिक्नुहुनेछ।

यस पाठमा हामी यी विषयहरू समेट्नेछौँ:

* [सर्भरलेस भनेको के हो?](#what-is-serverless)
* [सर्भरलेस एप्लिकेसन सिर्जना गर्नुहोस्](#create-a-serverless-application)
* [IoT Hub इभेन्ट ट्रिगर सिर्जना गर्नुहोस्](#create-an-iot-hub-event-trigger)
* [सर्भरलेस कोडबाट प्रत्यक्ष विधि अनुरोधहरू पठाउनुहोस्](#send-direct-method-requests-from-serverless-code)
* [आफ्नो सर्भरलेस कोड क्लाउडमा डिप्लोय गर्नुहोस्](#deploy-your-serverless-code-to-the-cloud)

## सर्भरलेस भनेको के हो?

सर्भरलेस, वा सर्भरलेस कम्प्युटिङमा, विभिन्न प्रकारका इभेन्टहरूको प्रतिक्रियामा क्लाउडमा चलाइने साना कोड खण्डहरू सिर्जना गरिन्छ। इभेन्ट हुँदा तपाईंको कोड चल्छ र त्यसलाई इभेन्टसम्बन्धी डेटा दिइन्छ। यी इभेन्टहरू वेब अनुरोध, कतारमा राखिएका सन्देश, डेटाबेसमा भएका डेटा परिवर्तन वा IoT उपकरणहरूले IoT सेवामा पठाएका सन्देशलगायत विभिन्न स्रोतबाट आउन सक्छन्।

![IoT सेवाबाट सर्भरलेस सेवामा पठाइएका इभेन्टहरू, सबैलाई एकै समयमा चलाइने धेरै प्रकार्यहरूले प्रशोधन गरिरहेको](../../../../../translated_images/ne/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 यदि तपाईंले पहिले डेटाबेस ट्रिगरहरू प्रयोग गर्नुभएको छ भने, यसलाई पङ्क्ति थप्ने जस्ता इभेन्टले कोड चलाउने उही प्रक्रियाका रूपमा बुझ्न सक्नुहुन्छ।

![धेरै इभेन्टहरू एकै समयमा पठाइँदा, सर्भरलेस सेवा ती सबैलाई एकै समयमा चलाउन विस्तार हुन्छ](../../../../../translated_images/ne/serverless-scaling.f8c769adf0413fd1.webp)

इभेन्ट हुँदा मात्र तपाईंको कोड चल्छ; अरू समयमा कोड चलिरहने गरी केही हुँदैन। इभेन्ट हुन्छ, तपाईंको कोड लोड हुन्छ र चल्छ। यसले सर्भरलेसलाई निकै विस्तारयोग्य बनाउँछ—यदि धेरै इभेन्टहरू एकै समयमा भए भने, क्लाउड प्रदायकले उपलब्ध सर्भरहरूमध्ये जुनसुकैमा तपाईंको प्रकार्य आवश्यकताअनुसार एकै समयमा धेरै पटक चलाउन सक्छ। यसको कमजोरी भनेको, इभेन्टहरूबीच जानकारी साझा गर्नुपर्ने भएमा त्यसलाई मेमोरीमा राख्नुको सट्टा डेटाबेसजस्ता कुनै ठाउँमा सुरक्षित गर्नुपर्छ।

तपाईंको कोड इभेन्टका विवरणलाई प्यारामिटरका रूपमा लिने प्रकार्यको रूपमा लेखिन्छ। यी सर्भरलेस प्रकार्यहरू लेख्न तपाईं विभिन्न प्रोग्रामिङ भाषाहरू प्रयोग गर्न सक्नुहुन्छ।

> 🎓 सर्भरलेसलाई Functions as a Service पनि भनिन्छ (FaaS) किनभने प्रत्येक इभेन्ट ट्रिगरलाई कोडमा प्रकार्यका रूपमा कार्यान्वयन गरिन्छ।

नाममा सर्भरलेस भनिए पनि, यसले वास्तवमा सर्भरहरू प्रयोग गर्छ। यो नामकरणको कारण तपाईं विकासकर्ताका रूपमा आफ्नो कोड चलाउन आवश्यक सर्भरहरूको चिन्ता गर्नुहुन्न; तपाईंलाई आफ्नो कोड इभेन्टको प्रतिक्रियामा चल्नु मात्र महत्त्वपूर्ण हुन्छ। क्लाउड प्रदायकसँग सर्भरलेस *रनटाइम* हुन्छ, जसले तपाईंको कोड चलाउन आवश्यक सर्भरहरू छुट्याउने, नेटवर्किङ, भण्डारण, CPU, मेमोरी र अन्य सबै कुराको व्यवस्थापन गर्छ। यस मोडेलमा तपाईंले सेवाका लागि प्रति सर्भर भुक्तानी गर्नुपर्दैन, किनभने त्यहाँ कुनै निश्चित सर्भर हुँदैन। यसको सट्टा, तपाईंले आफ्नो कोड चलेको समय र प्रयोग भएको मेमोरीको मात्राका आधारमा भुक्तानी गर्नुहुन्छ।

> 💰 क्लाउडमा कोड चलाउने सबैभन्दा सस्तो तरिकाहरूमध्ये सर्भरलेस एउटा हो। उदाहरणका लागि, यो लेख लेख्दाको समयमा, एउटा क्लाउड प्रदायकले शुल्क लिन सुरु गर्नुअघि तपाईंका सबै सर्भरलेस प्रकार्यहरूलाई महिनामा जम्मा १,०००,००० पटक चल्न दिन्छ, र त्यसपछि प्रत्येक १,०००,००० पटक चलाएको$का लागि US$0.20 शुल्क लिन्छ। तपाईंको कोड नचल्दा तपाईंले कुनै शुल्क तिर्नु पर्दैन।

IoT विकासकर्ताका रूपमा, सर्भरलेस मोडेल आदर्श हुन्छ। तपाईं आफ्नो क्लाउडमा होस्ट गरिएको IoT सेवासँग जोडिएको कुनै पनि IoT उपकरणबाट पठाइएका सन्देशहरूको प्रतिक्रियामा चल्ने प्रकार्य लेख्न सक्नुहुन्छ। तपाईंको कोडले पठाइएका सबै सन्देशहरू सम्हाल्नेछ, तर आवश्यक हुँदा मात्र चल्नेछ।

✅ MQTT मार्फत आएका सन्देश सुन्न सर्भर कोडका रूपमा तपाईंले लेखेको कोड फेरि हेर्नुहोस्। सर्भरलेस प्रयोग गरेर यो क्लाउडमा कसरी चल्न सक्छ? सर्भरलेस कम्प्युटिङलाई समर्थन गर्न कोड कसरी परिवर्तन गर्नुपर्छ जस्तो लाग्छ?

> 💁 कोड चलाउनुबाहेक अन्य क्लाउड सेवाहरूमा पनि सर्भरलेस मोडेल विस्तार भइरहेको छ। उदाहरणका लागि, क्लाउडमा सर्भरलेस मूल्य निर्धारण मोडेल प्रयोग गर्ने सर्भरलेस डेटाबेसहरू उपलब्ध छन्। यसमा क्वेरी वा इन्सर्टजस्ता डेटाबेसमा गरिने अनुरोधका आधारमा, सामान्यतया अनुरोध पूरा गर्न लागेको कामको परिमाणअनुसार शुल्क तिर्नुपर्छ। उदाहरणका लागि, प्राथमिक कुञ्जीका आधारमा एउटा पङ्क्ति मात्र छान्ने अनुरोधको शुल्क धेरै तालिका जोडेर हजारौँ पङ्क्ति फर्काउने जटिल कार्यभन्दा कम हुन्छ।

## सर्भरलेस एप्लिकेसन सिर्जना गर्नुहोस्

Microsoft को सर्भरलेस कम्प्युटिङ सेवालाई Azure Functions भनिन्छ।

![Azure Functions को लोगो](../../../../../translated_images/ne/azure-functions-logo.1cfc8e3204c9c44a.webp)

तलको छोटो भिडियोमा Azure Functions को परिचय दिइएको छ

[![Azure Functions को परिचय दिने भिडियो](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 भिडियो हेर्न माथिको छविमा क्लिक गर्नुहोस्

✅ केही समय निकालेर Azure Functions को परिचयबारे अनुसन्धान गर्नुहोस् र पढ्नुहोस्: [Microsoft Azure Functions कागजात](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions लेख्न, तपाईंले आफूले रोजेको भाषामा Azure Functions एपबाट सुरु गर्नुहुन्छ। Azure Functions ले सुरुबाटै Python, JavaScript, TypeScript, C#, F#, Java र Powershell समर्थन गर्छ। यस पाठमा तपाईंले Python मा Azure Functions एप लेख्न सिक्नुहुनेछ।

> 💁 Azure Functions ले कस्टम ह्यान्डलरहरूलाई पनि समर्थन गर्छ, त्यसैले तपाईं COBOL जस्ता पुराना भाषासहित HTTP अनुरोधहरू समर्थन गर्ने कुनै पनि भाषामा आफ्ना प्रकार्यहरू लेख्न सक्नुहुन्छ।

Functions एपमा एक वा बढी *ट्रिगरहरू* हुन्छन्—इभेन्टहरूको प्रतिक्रियामा चल्ने प्रकार्यहरू। एउटै Functions एपमा धेरै ट्रिगरहरू राख्न सकिन्छ र तिनले साझा कन्फिगरेसन प्रयोग गर्छन्। उदाहरणका लागि, तपाईंको Functions एपको कन्फिगरेसन फाइलमा IoT Hub को जडान विवरण राख्न सक्नुहुन्छ, र एपका सबै प्रकार्यहरूले इभेन्टहरू सुन्न र जडान गर्न ती विवरण प्रयोग गर्न सक्छन्।

### कार्य - Azure Functions टुलिङ स्थापना गर्नुहोस्

> यो लेख लेख्दाको समयमा, Azure Functions कोड टुलहरू Python परियोजनाहरूका लागि Apple Silicon मा पूर्ण रूपमा काम गरिरहेका छैनन्। यसको सट्टा तपाईंले Intel-आधारित Mac, Windows PC वा Linux PC प्रयोग गर्नुपर्नेछ।

Azure Functions को एउटा उत्कृष्ट विशेषता भनेको तपाईंले यसलाई स्थानीय रूपमा चलाउन सक्नु हो। क्लाउडमा प्रयोग हुने उही रनटाइम तपाईंको कम्प्युटरमा चलाउन सकिन्छ, जसले तपाईंलाई IoT सन्देशहरूको प्रतिक्रियामा काम गर्ने कोड लेख्न र स्थानीय रूपमा चलाउन दिन्छ। इभेन्टहरू सम्हालिँदा तपाईं आफ्नो कोड डिबगसमेत गर्न सक्नुहुन्छ। आफ्नो कोडबाट सन्तुष्ट भएपछि, त्यसलाई क्लाउडमा डिप्लोय गर्न सकिन्छ।

Azure Functions टुलिङ CLI का रूपमा उपलब्ध छ, जसलाई Azure Functions Core Tools भनिन्छ।

1. निर्देशनहरू पालना गरेर Azure Functions core tools स्थापना गर्नुहोस्: [Azure Functions Core Tools कागजात](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code का लागि Azure Functions एक्सटेन्सन स्थापना गर्नुहोस्। यस एक्सटेन्सनले Azure प्रकार्यहरू सिर्जना गर्न, डिबग गर्न र डिप्लोय गर्न मद्दत गर्छ। निर्देशनहरूका लागि हेर्नुहोस्: [Azure Functions एक्सटेन्सनको कागजात](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) VS Code मा यो एक्सटेन्सन स्थापना गर्ने निर्देशनहरूका लागि।

तपाईंले Azure Functions एप क्लाउडमा डिप्लोय गर्दा, एप्लिकेसन फाइल र लग फाइलजस्ता सामग्री भण्डारण गर्न थोरै क्लाउड भण्डारण प्रयोग गर्नुपर्छ। Functions एप स्थानीय रूपमा चलाउँदा पनि तपाईंले क्लाउड भण्डारणमा जडान गर्नुपर्छ, तर वास्तविक क्लाउड भण्डारण प्रयोग गर्नुको सट्टा Azurite नामको भण्डारण इमुलेटर प्रयोग गर्न सक्नुहुन्छ। [Azurite](https://github.com/Azure/Azurite)यो स्थानीय रूपमा चल्छ तर क्लाउड भण्डारणजस्तै काम गर्छ।

> 🎓 Azure मा, Azure Functions ले प्रयोग गर्ने भण्डारण Azure Storage Account हो। यी खाताहरूले फाइल, ब्लब, तालिकामा डेटा वा कतारमा डेटा भण्डारण गर्न सक्छन्। तपाईं Functions एप र वेब एपजस्ता धेरै एपहरूबीच एउटा भण्डारण खाता साझा गर्न सक्नुहुन्छ।

1. Azurite एउटा Node.js एप हो, त्यसैले तपाईंले Node.js स्थापना गर्नुपर्नेछ। डाउनलोड र स्थापना गर्ने निर्देशनहरू यहाँ पाउन सक्नुहुन्छ: [Node.js वेबसाइट](https://nodejs.org/)। यदि तपाईं Mac प्रयोग गर्दै हुनुहुन्छ भने, यसलाई यहाँबाट पनि स्थापना गर्न सक्नुहुन्छ: [Homebrew](https://formulae.brew.sh/formula/node).

1. निम्न आदेश प्रयोग गरेर Azurite स्थापना गर्नुहोस् (`npm` तपाईंले Node.js स्थापना गर्दा स्थापना हुने एउटा उपकरण हो):

    ```sh
    npm install -g azurite
    ```

1. नामको फोल्डर सिर्जना गर्नुहोस् `azurite` Azurite ले डेटा भण्डारण गर्न प्रयोग गर्ने फोल्डर:

    ```sh
    mkdir azurite
    ```

1. यो नयाँ फोल्डर दिई Azurite चलाउनुहोस्:

    ```sh
    azurite --location azurite
    ```

    Azurite भण्डारण इमुलेटर सुरु हुनेछ र स्थानीय Functions रनटाइमसँग जडान हुन तयार हुनेछ।

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### कार्य - Azure Functions परियोजना सिर्जना गर्नुहोस्

Azure Functions CLI प्रयोग गरेर नयाँ Functions एप सिर्जना गर्न सकिन्छ।

1. आफ्नो Functions एपका लागि फोल्डर सिर्जना गरी त्यसमा जानुहोस्। यसको नाम राख्नुहोस् `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. यस फोल्डरभित्र Python भर्चुअल वातावरण सिर्जना गर्नुहोस्:

    ```sh
    python3 -m venv .venv
    ```

1. भर्चुअल वातावरण सक्रिय गर्नुहोस्:

    * Windows मा:
        * यदि तपाईं Command Prompt वा Windows Terminal भित्रको Command Prompt प्रयोग गर्दै हुनुहुन्छ भने, चलाउनुहोस्:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * यदि तपाईं PowerShell प्रयोग गर्दै हुनुहुन्छ भने, चलाउनुहोस्:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS वा Linux मा, चलाउनुहोस्:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 यी आदेशहरू भर्चुअल वातावरण सिर्जना गर्न आदेश चलाएको उही स्थानबाट चलाउनुपर्छ। तपाईंले कहिल्यै पनि `.venv` फोल्डरभित्र जानु पर्दैन; तपाईंले सधैँ सक्रिय गर्ने आदेश चलाउनुपर्छ र प्याकेजहरू स्थापना गर्ने वा कोड चलाउने कुनै पनि आदेश भर्चुअल वातावरण सिर्जना गर्दाको फोल्डरबाटै चलाउनुपर्छ।

1. यस फोल्डरमा Functions एप सिर्जना गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    यसले हालको फोल्डरभित्र तीनवटा फाइल सिर्जना गर्नेछ:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. यो `local.settings.json` फाइलमा Functions एपले प्रयोग गर्ने भण्डारण खाताको सेटिङ हुन्छ। पूर्वनिर्धारित रूपमा यो सेटिङ खाली हुन्छ, त्यसैले यसमा मान राख्नुपर्छ। Azurite स्थानीय भण्डारण इमुलेटरमा जडान गर्न, यो मानलाई निम्नानुसार राख्नुहोस्:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements फाइल प्रयोग गरेर आवश्यक Pip प्याकेजहरू स्थापना गर्नुहोस्:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 आवश्यक Pip प्याकेजहरू यस फाइलमा राख्नुपर्छ, ताकि Functions एप क्लाउडमा डिप्लोय हुँदा रनटाइमले सही प्याकेजहरू स्थापना भएको सुनिश्चित गर्न सकोस्।

1. सबै कुरा ठीकसँग काम गरिरहेको छ कि छैन जाँच्न, तपाईं Functions रनटाइम सुरु गर्न सक्नुहुन्छ। यसका लागि निम्न आदेश चलाउनुहोस्:

    ```sh
    func start
    ```

    रनटाइम सुरु भएको र कुनै job function फेला नपरेको जानकारी दिएको देख्नुहुनेछ (ट्रिगरहरू).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ यदि फायरवालसम्बन्धी सूचना देखियो भने, यसलाई पहुँच दिनुहोस्, किनकि `func` एप्लिकेसनले तपाईंको नेटवर्क पढ्न र लेख्न सक्नुपर्छ।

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
    > Functions एप ठीकसँग सुरु भएर चलिरहेका प्रकार्यहरू देखाइरहेको छ भने यी सूचनालाई बेवास्ता गर्न सक्नुहुन्छ। मा उल्लेख भएझैँ, [Microsoft Docs Q&A मा रहेको यो प्रश्न](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) यसलाई बेवास्ता गर्न सकिन्छ।

1. Functions एप रोक्न, थिच्नुहोस् `ctrl+c`.

1. हालको फोल्डर VS Code मा खोल्नुहोस्—VS Code खोलेर त्यसपछि यो फोल्डर खोल्नुहोस्, वा निम्न आदेश चलाउनुहोस्:

    ```sh
    code .
    ```

    VS Code ले तपाईंको Functions परियोजना पहिचान गर्नेछ र यस्तो सूचना देखाउनेछ:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![सूचना](../../../../../translated_images/ne/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code टर्मिनलमा Python भर्चुअल वातावरण चलिरहेको सुनिश्चित गर्नुहोस्। आवश्यक भएमा यसलाई बन्द गरेर पुनः सुरु गर्नुहोस्।

## IoT Hub इभेन्ट ट्रिगर सिर्जना गर्नुहोस्

Functions एप तपाईंको सर्भरलेस कोडको बाहिरी संरचना हो। IoT Hub इभेन्टहरूमा प्रतिक्रिया दिन तपाईंले यस एपमा IoT Hub ट्रिगर थप्न सक्नुहुन्छ। यस ट्रिगरले IoT Hub मा पठाइएका सन्देशहरूको प्रवाहसँग जडान भएर तिनमा प्रतिक्रिया दिनुपर्छ। यो सन्देश प्रवाह प्राप्त गर्न तपाईंको ट्रिगर IoT Hub को *Event Hub सँग मिल्दो एन्डपोइन्टमा जडान हुनुपर्छ*.

IoT Hub, Azure Event Hubs नामक अर्को Azure सेवामा आधारित छ। Event Hubs ले सन्देश पठाउन र प्राप्त गर्न दिन्छ भने IoT Hub ले यसमा IoT उपकरणहरूका लागि सुविधाहरू थप्छ। IoT Hub बाट सन्देश पढ्न जडान गर्ने तरिका Event Hubs प्रयोग गर्दाको जस्तै हुन्छ।

✅ केही अनुसन्धान गर्नुहोस्: Event Hubs को परिचय पढ्नुहोस्, [Azure Event Hubs को दस्तावेजमा](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)। यसका आधारभूत सुविधाहरू IoT Hub सँग कसरी तुलना हुन्छन्?

IoT उपकरणले IoT Hub मा जडान हुन गोप्य कुञ्जी प्रयोग गर्नुपर्छ, जसले अनुमति प्राप्त उपकरणहरूले मात्र जडान गर्न पाउने सुनिश्चित गर्छ। सन्देशहरू पढ्न जडान गर्दा पनि यही लागू हुन्छ: तपाईंको कोडलाई गोप्य कुञ्जी र IoT Hub का विवरणहरू समावेश भएको जडान स्ट्रिङ चाहिन्छ।

> 💁 तपाईंले प्राप्त गर्ने पूर्वनिर्धारित जडान स्ट्रिङमा **iothubowner** अनुमतिहरू हुन्छन्, जसले यसलाई प्रयोग गर्ने कुनै पनि कोडलाई IoT Hub मा पूर्ण अनुमति दिन्छ। सकेसम्म आवश्यक पर्ने सबैभन्दा न्यून स्तरको अनुमति लिएर जडान गर्नुपर्छ। यसबारे अर्को पाठमा चर्चा गरिनेछ।

तपाईंको ट्रिगर जडान भएपछि, जुनसुकै उपकरणले पठाएको भए पनि IoT Hub मा पठाइने प्रत्येक सन्देशका लागि फङ्सनभित्रको कोड चलाइनेछ। सन्देश ट्रिगरलाई प्यारामिटरका रूपमा दिइनेछ।

### कार्य - Event Hub सँग मिल्दो एन्डपोइन्टको जडान स्ट्रिङ प्राप्त गर्नुहोस्

1. IoT Hub को Event Hub सँग मिल्दो एन्डपोइन्टको जडान स्ट्रिङ प्राप्त गर्न VS Code टर्मिनलबाट निम्न आदेश चलाउनुहोस्:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    यसलाई `<hub_name>` आफ्नो IoT Hub का लागि प्रयोग गरेको नामले बदल्नुहोस्।

1. VS Code मा `local.settings.json` फाइल खोल्नुहोस्। निम्न अतिरिक्त मान `Values` खण्डभित्र थप्नुहोस्:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    यसलाई `<connection string>` अघिल्लो चरणको मानले बदल्नुहोस्। यसलाई मान्य JSON बनाउन माथिको पङ्क्तिपछि अल्पविराम थप्नुपर्छ।

### कार्य - इभेन्ट ट्रिगर सिर्जना गर्नुहोस्

अब तपाईं इभेन्ट ट्रिगर सिर्जना गर्न तयार हुनुहुन्छ।

1. VS Code टर्मिनलमा `soil-moisture-trigger` फोल्डरभित्रबाट निम्न आदेश चलाउनुहोस्:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    यसले नयाँ Function सिर्जना गर्छ जसको नाम हो `iot-hub-trigger`। ट्रिगर IoT Hub मा रहेको Event Hub सँग मिल्दो एन्डपोइन्टमा जडान हुनेछ, त्यसैले तपाईं Event Hub ट्रिगर प्रयोग गर्न सक्नुहुन्छ। IoT Hub का लागि छुट्टै ट्रिगर छैन।

यसले `soil-moisture-trigger` फोल्डरभित्र एउटा फोल्डर सिर्जना गर्छ जसको नाम हो `iot-hub-trigger` र जसमा यो फङ्सन हुन्छ। यस फोल्डरभित्र निम्न फाइलहरू हुनेछन्:

* `__init__.py` - यो ट्रिगर भएको Python कोड फाइल हो। यस फोल्डरलाई Python मोड्युल बनाउन यसले Python फाइल नामको मानक परम्परा प्रयोग गर्छ।

    यस फाइलमा निम्न कोड हुनेछ:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ट्रिगरको मुख्य भाग `main` फङ्सन हो। IoT Hub बाट आएका इभेन्टहरूसँग यही फङ्सन चलाइन्छ। यस फङ्सनमा एउटा प्यारामिटर छ जसको नाम हो `event` र जसमा समावेश हुन्छ `EventHubEvent`। IoT Hub मा हरेक पटक सन्देश पठाउँदा, त्यो सन्देश यस रूपमा दिई फङ्सन चलाइन्छ: `event`। साथै अघिल्लो पाठमा तपाईंले देखेका एनोटेसनहरूसँग मिल्ने प्रोपर्टीहरू पनि दिइन्छन्।

    The core of this function logs the event.

* `function.json` - यसमा ट्रिगरको कन्फिगरेसन हुन्छ। मुख्य कन्फिगरेसन एउटा खण्डमा हुन्छ जसको नाम हो `bindings`। बाइन्डिङ भनेको Azure Functions र अन्य Azure सेवाहरूबीचको जडान हो। यस फङ्सनमा Event Hub सँग इनपुट बाइन्डिङ छ: यसले Event Hub मा जडान भएर डाटा प्राप्त गर्छ।

    > 💁 तपाईं आउटपुट बाइन्डिङ पनि राख्न सक्नुहुन्छ, जसले फङ्सनको आउटपुट अर्को सेवामा पठाउँछ। उदाहरणका लागि, तपाईं डाटाबेसमा आउटपुट बाइन्डिङ थपेर फङ्सनबाट IoT Hub इभेन्ट फिर्ता गर्न सक्नुहुन्छ, र त्यो स्वतः डाटाबेसमा थपिनेछ।

    ✅ केही अनुसन्धान गर्नुहोस्: बाइन्डिङबारे पढ्नुहोस्, [Azure Functions का ट्रिगर र बाइन्डिङ अवधारणासम्बन्धी दस्तावेजमा](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    यो `bindings` खण्डमा बाइन्डिङको कन्फिगरेसन समावेश हुन्छ। ध्यान दिनुपर्ने मानहरू यी हुन्:

  * `"type": "eventHubTrigger"` - यसले फङ्सनलाई Event Hub बाट आउने इभेन्टहरू सुन्नुपर्छ भनेर बताउँछ
  * `"name": "events"` - यो Event Hub इभेन्टहरूका लागि प्रयोग हुने प्यारामिटरको नाम हो। यो Python कोडमा रहेको `main` फङ्सनको प्यारामिटर नामसँग मेल खान्छ।
  * `"direction": "in"` - यो इनपुट बाइन्डिङ हो, Event Hub बाट डाटा फङ्सनमा आउँछ
  * `"connection": ""` - यसले जडान स्ट्रिङ पढिने सेटिङको नाम निर्धारण गर्छ। स्थानीय रूपमा चलाउँदा यो सेटिङ `local.settings.json` फाइलबाट पढिनेछ।

    > 💁 जडान स्ट्रिङ `function.json` फाइलमा भण्डारण गर्न सकिँदैन, यसलाई सेटिङबाट पढ्नुपर्छ। यसले तपाईंको जडान स्ट्रिङ झुक्किएर सार्वजनिक हुनबाट रोक्छ।

1. यस कारणले गर्दा: [Azure Functions टेम्प्लेटमा रहेको एउटा त्रुटि](https://github.com/Azure/azure-functions-templates/issues/1250), यसमा `function.json` को `cardinality` फिल्डको मान गलत छ। यो फिल्डको मान यहाँबाट `many` यसमा अद्यावधिक गर्नुहोस् `one`:

    ```json
    "cardinality": "one",
    ```

1. यसको मान अद्यावधिक गर्नुहोस्: `"connection"` जुन यो फाइलमा छ: `function.json` र यसले तपाईंले यो फाइलमा थप्नुभएको नयाँ मानलाई जनाओस्: `local.settings.json` ।

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 याद राख्नुहोस् - यसले सेटिङलाई जनाउनुपर्छ, वास्तविक जडान स्ट्रिङ समावेश गर्नु हुँदैन।

1. जडान स्ट्रिङमा `eventHubName` को मान हुन्छ, त्यसैले यस फाइलमा यसको मान `function.json` खाली गर्नुपर्छ। यो मान खाली स्ट्रिङमा अद्यावधिक गर्नुहोस्:

    ```json
    "eventHubName": "",
    ```

### कार्य - इभेन्ट ट्रिगर चलाउनुहोस्

1. IoT Hub इभेन्ट मनिटर चलिरहेको छैन भन्ने सुनिश्चित गर्नुहोस्। यदि यो Functions एपसँगै चलिरहेको छ भने Functions एपले जडान गर्न र इभेन्टहरू प्राप्त गर्न सक्नेछैन।

    > 💁 धेरै एपहरूले फरक *कन्ज्युमर समूहहरू*. प्रयोग गरेर IoT Hub एन्डपोइन्टहरूमा जडान गर्न सक्छन्। यिनबारे पछिको पाठमा चर्चा गरिनेछ।

1. Functions एप चलाउन VS Code टर्मिनलबाट निम्न आदेश चलाउनुहोस्

    ```sh
    func start
    ```

    Functions एप सुरु हुनेछ र यसले `iot-hub-trigger` फङ्सन फेला पार्नेछ। त्यसपछि यसले पछिल्लो दिनमा IoT Hub मा पठाइसकिएका सबै इभेन्टहरू प्रशोधन गर्नेछ।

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

    फङ्सनको प्रत्येक कल आउटपुटमा एउटा `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ब्लकभित्र देखिनेछ, जसले गर्दा प्रत्येक फङ्सन कलमा कति सन्देश प्रशोधन भए भनेर देख्न सक्नुहुन्छ।

1. आफ्नो IoT उपकरण चलिरहेको सुनिश्चित गर्नुहोस्। तपाईंले Functions एपमा माटोको चिस्यानसम्बन्धी नयाँ सन्देशहरू देख्नुहुनेछ।

1. Functions एप बन्द गरेर पुनः सुरु गर्नुहोस्। यसले अघिल्ला सन्देशहरू फेरि प्रशोधन नगरी नयाँ सन्देशहरू मात्र प्रशोधन गरेको देख्नुहुनेछ।

> 💁 VS Code ले तपाईंका Functions को डिबगिङ पनि समर्थन गर्छ। तपाईं कोडको प्रत्येक पङ्क्तिको सुरुमा रहेको किनारामा क्लिक गरेर वा कोडको पङ्क्तिमा कर्सर राखेर यो विकल्प छानेर ब्रेकपोइन्ट राख्न सक्नुहुन्छ: *चलाउनुहोस् -> ब्रेकपोइन्ट टगल गर्नुहोस्*, वा यो थिचेर `F9`। तपाईं यो विकल्प छानेर डिबगर सुरु गर्न सक्नुहुन्छ: *चलाउनुहोस् -> डिबगिङ सुरु गर्नुहोस्*, वा यो थिचेर `F5`, अथवा यो प्यान छानेर *चलाउनुहोस् र डिबग गर्नुहोस्* र यसमा रहेको **डिबगिङ सुरु गर्नुहोस्** बटन छानेर। यसो गर्दा प्रशोधन भइरहेका इभेन्टहरूको विवरण हेर्न सक्नुहुन्छ।

#### समस्या निवारण

* यदि तपाईंले निम्न त्रुटि पाउनुभयो भने:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite चलिरहेको छ र तपाईंले `AzureWebJobsStorage` लाई यस फाइलमा `local.settings.json` यो मानमा सेट गर्नुभएको छ भनी जाँच गर्नुहोस्: `UseDevelopmentStorage=true`.

* यदि तपाईंले निम्न त्रुटि पाउनुभयो भने:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    तपाईंले `cardinality` लाई यस फाइलमा `function.json` यो मानमा सेट गर्नुभएको छ भनी जाँच गर्नुहोस्: `one`.

* यदि तपाईंले निम्न त्रुटि पाउनुभयो भने:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    तपाईंले `eventHubName` लाई यस फाइलमा `function.json` खाली स्ट्रिङमा सेट गर्नुभएको छ भनी जाँच गर्नुहोस्।

## सर्भरलेस कोडबाट डाइरेक्ट मेथड अनुरोधहरू पठाउनुहोस्

अहिलेसम्म तपाईंको Functions एपले Event Hub सँग मिल्दो एन्डपोइन्ट प्रयोग गरेर IoT Hub बाट सन्देशहरू सुनिरहेको छ। अब तपाईंले IoT उपकरणमा आदेशहरू पठाउनुपर्छ। यसका लागि IoT Hub मा फरक जडान प्रयोग गरिन्छ, जुन यसमार्फत हुन्छ: *Registry Manager*. Registry Manager एउटा उपकरण हो जसले IoT Hub मा कुन उपकरणहरू दर्ता छन् भनेर हेर्न र क्लाउडबाट उपकरणमा सन्देशहरू, डाइरेक्ट मेथड अनुरोधहरू पठाएर वा डिभाइस ट्विन अद्यावधिक गरेर ती उपकरणहरूसँग सञ्चार गर्न दिन्छ। तपाईं यसलाई IoT Hub मा IoT उपकरणहरू दर्ता गर्न, अद्यावधिक गर्न वा हटाउन पनि प्रयोग गर्न सक्नुहुन्छ।

Registry Manager मा जडान गर्न तपाईंलाई जडान स्ट्रिङ चाहिन्छ।

### कार्य - Registry Manager को जडान स्ट्रिङ प्राप्त गर्नुहोस्

1. जडान स्ट्रिङ प्राप्त गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    यसलाई `<hub_name>` आफ्नो IoT Hub का लागि प्रयोग गरेको नामले बदल्नुहोस्।

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code मा `local.settings.json` फाइल खोल्नुहोस्। निम्न अतिरिक्त मान `Values` खण्डभित्र थप्नुहोस्:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    यसलाई `<connection string>` अघिल्लो चरणको मानले बदल्नुहोस्। यसलाई मान्य JSON बनाउन माथिको पङ्क्तिपछि अल्पविराम थप्नुपर्छ।

### कार्य - उपकरणमा डाइरेक्ट मेथड अनुरोध पठाउनुहोस्

1. Registry Manager को SDK Pip प्याकेजमार्फत उपलब्ध छ। यस प्याकेजको डिपेन्डेन्सी थप्न निम्न पङ्क्ति `requirements.txt` फाइलमा थप्नुहोस्:

    ```sh
    azure-iot-hub
    ```

1. VS Code टर्मिनलमा भर्चुअल वातावरण सक्रिय भएको सुनिश्चित गर्नुहोस् र Pip प्याकेजहरू इन्स्टल गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    pip install -r requirements.txt
    ```

1. निम्न इम्पोर्टहरू `__init__.py` फाइलमा थप्नुहोस्:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    यसले केही सिस्टम लाइब्रेरीहरूका साथै Registry Manager सँग अन्तरक्रिया गर्न र डाइरेक्ट मेथड अनुरोधहरू पठाउन आवश्यक लाइब्रेरीहरू इम्पोर्ट गर्छ।

1. यसको भित्रको कोड हटाउनुहोस्: `main` मेथड, तर मेथड आफैँ भने राख्नुहोस्।

1. यसमा `main` मेथडमा निम्न कोड थप्नुहोस्:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    यो कोडले IoT उपकरणले पठाएको JSON सन्देश भएको इभेन्टको बडी निकाल्छ।

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. यसको तल निम्न कोड थप्नुहोस्:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    यो कोडले सन्देशबाट माटोको चिस्यान प्राप्त गर्छ। त्यसपछि माटोको चिस्यान जाँच्छ र त्यसको मानअनुसार यसका लागि डाइरेक्ट मेथड अनुरोधको हेल्पर क्लास सिर्जना गर्छ: `relay_on` वा `relay_off` डाइरेक्ट मेथड। मेथड अनुरोधलाई पेलोड चाहिँदैन, त्यसैले खाली JSON दस्तावेज पठाइन्छ।

1. यसको तल निम्न कोड थप्नुहोस्:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    यो कोडले `REGISTRY_MANAGER_CONNECTION_STRING` लाई यसबाट लोड गर्छ: `local.settings.json` फाइल। यस फाइलका मानहरू वातावरण भेरिएबलका रूपमा उपलब्ध हुन्छन् र तिनलाई यो प्रयोग गरेर पढ्न सकिन्छ: `os.environ` फङ्सन, जसले सबै वातावरण भेरिएबलहरूको डिक्सनरी फिर्ता गर्छ।

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. यसको तल निम्न कोड थप्नुहोस्:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    यो कोडले रजिस्ट्री प्रबन्धकलाई टेलिमेट्री पठाउने उपकरणमा प्रत्यक्ष विधि अनुरोध पठाउन भन्छ।

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions एप चलाउनुहोस् र तपाईंको IoT उपकरणले डेटा पठाइरहेको छ भनी सुनिश्चित गर्नुहोस्। तपाईंले सन्देशहरू प्रशोधन भइरहेको र प्रत्यक्ष विधि अनुरोधहरू पठाइरहेको देख्नुहुनेछ। माटोको चिस्यान सेन्सरलाई माटोभित्र र बाहिर सारेर मानहरू परिवर्तन भएको र रिले अन तथा अफ भएको हेर्नुहोस्।

> 💁 तपाईंले यो कोड [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) फोल्डरमा फेला पार्न सक्नुहुन्छ।

## तपाईंको सर्भरलेस कोड क्लाउडमा डिप्लोय गर्नुहोस्

तपाईंको कोड अब स्थानीय रूपमा काम गरिरहेको छ, त्यसैले अर्को चरण Functions App लाई क्लाउडमा डिप्लोय गर्नु हो।

### कार्य - क्लाउडका स्रोतहरू सिर्जना गर्नुहोस्

तपाईंको Functions एप Azure मा Functions App स्रोतमा डिप्लोय गर्नुपर्छ, जुन तपाईंले आफ्नो IoT Hub का लागि सिर्जना गर्नुभएको Resource Group भित्र रहनेछ। स्थानीय रूपमा चलिरहेको अनुकरण गरिएको स्टोरेजको सट्टा प्रयोग गर्न Azure मा Storage Account पनि सिर्जना गर्नुपर्नेछ।

1. Storage Account सिर्जना गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    प्रतिस्थापन गर्नुहोस् `<storage_name>` आफ्नो Storage Account को नामले। यो नाम विश्वव्यापी रूपमा अद्वितीय हुनुपर्छ, किनकि यो स्टोरेज खातामा पहुँच गर्न प्रयोग हुने URL को भाग हुनेछ। यो नाममा साना अक्षर र अङ्क मात्र प्रयोग गर्न सकिन्छ, अन्य कुनै क्यारेक्टर प्रयोग गर्न मिल्दैन, र नाम २४ क्यारेक्टरसम्म सीमित छ। उदाहरणका लागि `sms` यस्तो नाम प्रयोग गर्नुहोस् र अन्त्यमा केही अनियमित शब्द वा आफ्नो नामजस्तो अद्वितीय पहिचानकर्ता थप्नुहोस्।

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Function App सिर्जना गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    प्रतिस्थापन गर्नुहोस् `<location>` अघिल्लो पाठमा Resource Group सिर्जना गर्दा प्रयोग गर्नुभएको स्थानले।

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### कार्य - तपाईंको एप्लिकेसन सेटिङहरू अपलोड गर्नुहोस्

तपाईंले आफ्नो Functions App विकास गर्दा, केही सेटिङहरू `local.settings.json` फाइलमा आफ्नो IoT Hub का जडान स्ट्रिङहरूका लागि राख्नुभएको थियो। यी सेटिङहरू Azure मा तपाईंको Function App को Application Settings मा लेख्नुपर्छ, ताकि तपाईंको कोडले तिनलाई प्रयोग गर्न सकोस्।

> 🎓 यो `local.settings.json` फाइल स्थानीय विकास सेटिङहरूका लागि मात्र हो, र यिनलाई GitHub जस्ता स्रोत कोड नियन्त्रणमा चेक इन गर्नु हुँदैन। क्लाउडमा डिप्लोय गरेपछि Application Settings प्रयोग गरिन्छ। Application Settings क्लाउडमा होस्ट गरिएका कुञ्जी/मान जोडीहरू हुन्, जुन तपाईंको कोडमा वा IoT Hub सँग जडान हुँदा रनटाइमले वातावरणीय चलहरूबाट पढ्छ।

1. Functions App Application Settings मा `IOT_HUB_CONNECTION_STRING` सेटिङ सेट गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    प्रतिस्थापन गर्नुहोस् `<functions_app_name>` तपाईंले आफ्नो Functions App का लागि प्रयोग गर्नुभएको नामले।

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. माथिको चरण दोहोर्याउनुहोस्, तर `REGISTRY_MANAGER_CONNECTION_STRING` को मानलाई तपाईंको `local.settings.json` फाइलको सम्बन्धित मानले बदल्नुहोस्।

यी आदेशहरू चलाउँदा, तिनले Functions App का सबै Application Settings को सूची पनि देखाउनेछन्। तपाईंका मानहरू सही रूपमा सेट भएका छन् कि छैनन् जाँच्न यो सूची प्रयोग गर्न सक्नुहुन्छ।

> 💁 तपाईंले `AzureWebJobsStorage`. `local.settings.json` फाइलमा, यो स्थानीय स्टोरेज इमुलेटर प्रयोग गर्न मिल्ने मानमा सेट गरिएको थियो। Functions App सिर्जना गर्दा तपाईंले स्टोरेज खाता प्यारामिटरका रूपमा दिनुभएको थियो, र यो सेटिङमा त्यो स्वचालित रूपमा सेट हुन्छ।

### कार्य - तपाईंको Functions App क्लाउडमा डिप्लोय गर्नुहोस्

अब Functions App तयार भएकाले, तपाईंको कोड डिप्लोय गर्न सकिन्छ।

1. आफ्नो Functions App प्रकाशित गर्न VS Code टर्मिनलबाट निम्न आदेश चलाउनुहोस्:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    प्रतिस्थापन गर्नुहोस् `<functions_app_name>` तपाईंले आफ्नो Functions App का लागि प्रयोग गर्नुभएको नामले।

कोडलाई प्याकेज गरेर Functions App मा पठाइनेछ, जहाँ यसलाई डिप्लोय गरी सुरु गरिनेछ। कन्सोलमा धेरै जानकारी देखिनेछ, जसको अन्त्यमा डिप्लोयमेन्ट पुष्टि र डिप्लोय गरिएका फङ्सनहरूको सूची हुनेछ। यस अवस्थामा सूचीमा ट्रिगर मात्र हुनेछ।

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

तपाईंको IoT उपकरण चलिरहेको छ भनी सुनिश्चित गर्नुहोस्। माटोको चिस्यान मिलाएर वा सेन्सरलाई माटोभित्र र बाहिर सारेर चिस्यानको स्तर परिवर्तन गर्नुहोस्। माटोको चिस्यान परिवर्तन हुँदा रिले अन तथा अफ भएको देख्नुहुनेछ।

---

## 🚀 चुनौती

अघिल्लो पाठमा, रिले अन हुँदा र अफ भएको केही समयपछि MQTT सन्देशहरूको सदस्यता रद्द गरेर तपाईंले रिलेको समय व्यवस्थापन गर्नुभएको थियो। यहाँ यो विधि प्रयोग गर्न सकिँदैन - तपाईं आफ्नो IoT Hub ट्रिगरको सदस्यता रद्द गर्न सक्नुहुन्न।

आफ्नो Functions App मा यसलाई व्यवस्थापन गर्ने विभिन्न तरिकाबारे सोच्नुहोस्।

## पाठपछिको प्रश्नोत्तरी

[पाठपछिको प्रश्नोत्तरी](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## पुनरावलोकन र स्व-अध्ययन

* सर्भरलेस कम्प्युटिङबारे यसमा पढ्नुहोस् [Wikipedia को Serverless Computing पृष्ठ](https://wikipedia.org/wiki/Serverless_computing)
* Azure मा सर्भरलेस प्रयोग गर्नेबारे, केही थप उदाहरणसहित, यसमा पढ्नुहोस् [आफ्नो IoT आवश्यकताका लागि सर्भरलेस प्रयोग गर्नुहोस् भन्ने Azure ब्लग पोस्ट](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions बारे यसमा थप जान्नुहोस् [Azure Functions YouTube च्यानल](https://www.youtube.com/c/AzureFunctions)

## असाइनमेन्ट

[रिलेको म्यानुअल नियन्त्रण थप्नुहोस्](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->