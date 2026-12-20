# वाक् का अनुवाद - Wio Terminal

इस पाठ के इस भाग में, आप Translator सेवा का उपयोग करके पाठ का अनुवाद करने के लिए कोड लिखेंगे।

## Translator सेवा का उपयोग करके पाठ को वाक् में बदलें

Speech सेवा REST API सीधे अनुवाद का समर्थन नहीं करती। इसके बजाय, आप Speech-to-Text सेवा द्वारा तैयार किए गए पाठ और बोले गए उत्तर के पाठ का अनुवाद करने के लिए Translator सेवा का उपयोग कर सकते हैं। इस सेवा में एक REST API है जिसका उपयोग पाठ का अनुवाद करने के लिए किया जा सकता है, लेकिन इसे उपयोग में आसान बनाने के लिए आपके फ़ंक्शन ऐप में इसे एक अन्य HTTP ट्रिगर के भीतर रखा जाएगा।

### कार्य - पाठ का अनुवाद करने के लिए सर्वरलेस फ़ंक्शन बनाएँ

1. अपना `smart-timer-trigger` प्रोजेक्ट VS Code में खोलें और टर्मिनल खोलें। सुनिश्चित करें कि वर्चुअल एनवायरनमेंट सक्रिय है। यदि नहीं, तो टर्मिनल बंद करके फिर से बनाएँ।

1. खोलें `local.settings.json` फ़ाइल और Translator API कुंजी तथा स्थान के लिए सेटिंग जोड़ें:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    बदलें `<key>` इसे अपने Translator सेवा संसाधन की API कुंजी से बदलें। बदलें `<location>` इसे उस स्थान से बदलें जिसका उपयोग आपने Translator सेवा संसाधन बनाते समय किया था।

1. इस ऐप में एक नया HTTP ट्रिगर जोड़ें, जिसका नाम है `translate-text` इसके लिए फ़ंक्शन ऐप प्रोजेक्ट के रूट फ़ोल्डर में VS Code टर्मिनल से यह कमांड चलाएँ:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    इससे नाम का एक HTTP ट्रिगर बनेगा `translate-text`.

1. की सामग्री बदलें `__init__.py` फ़ाइल को `translate-text` फ़ोल्डर में निम्नलिखित से बदलें:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    यह कोड HTTP अनुरोध से पाठ और भाषाएँ निकालता है। इसके बाद यह Translator REST API को अनुरोध भेजता है, जिसमें URL के पैरामीटर के रूप में भाषाएँ और अनुरोध के मुख्य भाग में अनुवाद किया जाने वाला पाठ शामिल होता है। अंत में, अनुवाद लौटाया जाता है।

1. अपने फ़ंक्शन ऐप को स्थानीय रूप से चलाएँ। फिर आप इसे curl जैसे टूल का उपयोग करके उसी तरह कॉल कर सकते हैं, जैसे आपने अपने `text-to-timer` HTTP ट्रिगर का परीक्षण किया था। JSON बॉडी में अनुवाद किया जाने वाला पाठ और भाषाएँ देना न भूलें:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    यह उदाहरण अनुवाद करता है *30 सेकंड का टाइमर सेट करें* फ़्रेंच से अमेरिकी अंग्रेज़ी में। यह लौटाएगा *30 सेकंड का टाइमर सेट करें*.

> 💁 यह कोड यहाँ मिल सकता है [कोड/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) फ़ोल्डर में।

### कार्य - पाठ का अनुवाद करने के लिए Translator फ़ंक्शन का उपयोग करें

1. खोलें `smart-timer` प्रोजेक्ट VS Code में, यदि वह पहले से खुला नहीं है।

1. आपके स्मार्ट टाइमर में 2 भाषाएँ सेट होंगी - उस सर्वर की भाषा जिसका उपयोग LUIS को प्रशिक्षित करने के लिए किया गया था ((उपयोगकर्ता से बोले जाने वाले संदेश बनाने के लिए भी इसी भाषा का उपयोग किया जाता है)), और उपयोगकर्ता द्वारा बोली जाने वाली भाषा। अपडेट करें `LANGUAGE` कॉन्स्टेंट को `config.h` हेडर फ़ाइल में उपयोगकर्ता द्वारा बोली जाने वाली भाषा के अनुसार बदलें, और LUIS को प्रशिक्षित करने के लिए उपयोग की गई भाषा के लिए एक नया कॉन्स्टेंट जोड़ें, जिसका नाम है `SERVER_LANGUAGE` :

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    बदलें `<user language>` इसे उस भाषा के लोकेल नाम से बदलें जिसमें आप बोलेंगे, उदाहरण के लिए `fr-FR` फ़्रेंच के लिए, या `zn-HK` कैंटोनीज़ के लिए।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hi/bing-translate.348aa796d6efe2a9.webp)

1. Translator API कुंजी और स्थान को इसके नीचे जोड़ें `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    बदलें `<KEY>` इसे अपने Translator सेवा संसाधन की API कुंजी से बदलें। बदलें `<LOCATION>` इसे उस स्थान से बदलें जिसका उपयोग आपने Translator सेवा संसाधन बनाते समय किया था।

1. Translator ट्रिगर URL को इसके नीचे जोड़ें `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    बदलें `<URL>` इसे इसके URL से बदलें `translate-text` आपके फ़ंक्शन ऐप में HTTP ट्रिगर। यह इसके मान के समान होगा `TEXT_TO_TIMER_FUNCTION_URL`, बस फ़ंक्शन का नाम होगा `translate-text` के बजाय `text-to-timer`.

1. इसमें एक नई फ़ाइल जोड़ें `src` फ़ोल्डर, जिसका नाम है `text_translator.h`.

1. यह नई `text_translator.h` हेडर फ़ाइल में पाठ का अनुवाद करने वाली क्लास होगी। इस क्लास की घोषणा करने के लिए इस फ़ाइल में निम्नलिखित जोड़ें:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    यह घोषित करता है `TextTranslator` क्लास को और इस क्लास का एक इंस्टेंस बनाता है। इस क्लास में WiFi क्लाइंट के लिए एक फ़ील्ड है।

1. इस क्लास के `public` सेक्शन में, पाठ का अनुवाद करने के लिए एक मेथड जोड़ें:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    यह मेथड उस भाषा को लेता है जिससे अनुवाद करना है और उस भाषा को जिसमें अनुवाद करना है। वाक् को संभालते समय, वाक् का अनुवाद उपयोगकर्ता की भाषा से LUIS सर्वर की भाषा में किया जाएगा; और उत्तर देते समय, अनुवाद LUIS सर्वर की भाषा से उपयोगकर्ता की भाषा में किया जाएगा।

1. इस मेथड में, अनुवाद किए जाने वाले पाठ और भाषाओं वाली JSON बॉडी बनाने के लिए कोड जोड़ें:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. इसके नीचे, बॉडी को सर्वरलेस फ़ंक्शन ऐप पर भेजने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. इसके बाद, उत्तर प्राप्त करने के लिए कोड जोड़ें:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. अंत में, कनेक्शन बंद करने और अनुवादित पाठ लौटाने के लिए कोड जोड़ें:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### कार्य - पहचानी गई वाक् और उत्तरों का अनुवाद करें

1. खोलें `main.cpp` फ़ाइल।

1. फ़ाइल के शीर्ष पर इसके लिए एक include निर्देश जोड़ें `TextTranslator` क्लास की हेडर फ़ाइल:

    ```cpp
    #include "text_translator.h"
    ```

1. टाइमर सेट होने या समाप्त होने पर बोला जाने वाला पाठ अनुवादित करना होगा। ऐसा करने के लिए, निम्नलिखित को पहली पंक्ति के रूप में जोड़ें `say` फ़ंक्शन:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    इससे पाठ उपयोगकर्ता की भाषा में अनुवादित हो जाएगा।

1. में `processAudio` फ़ंक्शन में, कैप्चर किए गए ऑडियो से पाठ प्राप्त किया जाता है `String text = speechToText.convertSpeechToText();` कॉल से। इस कॉल के बाद, पाठ का अनुवाद करें:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    इससे पाठ उपयोगकर्ता की भाषा से सर्वर पर उपयोग की जाने वाली भाषा में अनुवादित हो जाएगा।

1. इस कोड को बिल्ड करें, इसे अपने Wio Terminal पर अपलोड करें और सीरियल मॉनिटर से इसका परीक्षण करें। सीरियल मॉनिटर में जब आपको यह दिखाई दे `Ready` , तो C बटन दबाएँ (जो बाईं ओर, पावर स्विच के सबसे पास वाला बटन है), और बोलें। सुनिश्चित करें कि आपका फ़ंक्शन ऐप चल रहा है, फिर उपयोगकर्ता की भाषा में टाइमर का अनुरोध करें। आप स्वयं उस भाषा में बोल सकते हैं या अनुवाद ऐप का उपयोग कर सकते हैं।

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 यह कोड यहाँ मिल सकता है [कोड/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) फ़ोल्डर में।

😀 आपका बहुभाषी टाइमर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->