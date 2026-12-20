# भाषणाचे भाषांतर - Wio Terminal

या धड्याच्या भागात, भाषांतर सेवा वापरून मजकूर भाषांतरित करण्यासाठी तुम्ही कोड लिहाल.

## भाषांतर सेवा वापरून मजकुराचे भाषणात रूपांतर करा

स्पीच सर्व्हिस REST API थेट भाषांतरांना समर्थन देत नाही. त्याऐवजी, स्पीच-टू-टेक्स्ट सेवेद्वारे तयार केलेला मजकूर आणि बोललेल्या प्रतिसादाचा मजकूर भाषांतरित करण्यासाठी तुम्ही Translator सेवा वापरू शकता. या सेवेमध्ये मजकूर भाषांतरित करण्यासाठी वापरता येणारे REST API आहे; परंतु ते वापरणे सोपे व्हावे म्हणून, तुमच्या functions app मधील आणखी एका HTTP trigger मध्ये ते गुंडाळले जाईल.

### कार्य - मजकूर भाषांतरित करण्यासाठी सर्व्हरलेस फंक्शन तयार करा

1. तुमचा `smart-timer-trigger` VS Code मधील प्रकल्प उघडा आणि व्हर्च्युअल एन्व्हायर्नमेंट सक्रिय असल्याची खात्री करून टर्मिनल उघडा. ती सक्रिय नसेल, तर टर्मिनल बंद करून पुन्हा तयार करा.

1. फाइल उघडा आणि Translator API key आणि location साठी सेटिंग्ज जोडा: `local.settings.json` फाइल उघडा आणि Translator API key आणि location साठी सेटिंग्ज जोडा:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    याच्या जागी `<key>` तुमच्या Translator सेवा संसाधनासाठीची API key द्या. याच्या जागी `<location>` तुम्ही Translator सेवा संसाधन तयार करताना वापरलेले location द्या.

1. या app मध्ये नावाचा नवीन HTTP trigger जोडा `translate-text` functions app प्रकल्पाच्या मूळ फोल्डरमधील VS Code टर्मिनलमध्ये पुढील कमांड वापरून:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    यामुळे नावाचा HTTP trigger तयार होईल `translate-text`.

1. फाइलमधील मजकूर बदला `__init__.py` फोल्डरमधील फाइल `translate-text` पुढील मजकूराने:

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

    हा कोड HTTP विनंतीमधून मजकूर आणि भाषा काढतो. त्यानंतर, URL साठी पॅरामीटर म्हणून भाषा आणि विनंतीच्या मुख्य भागात भाषांतर करायचा मजकूर देऊन, Translator REST API ला विनंती करतो. शेवटी, भाषांतर परत केले जाते.

1. तुमचे function app स्थानिक पातळीवर चालवा. त्यानंतर, तुमच्या `text-to-timer` HTTP trigger ची चाचणी केली त्याच प्रकारे curl सारखे साधन वापरून याला कॉल करू शकता. JSON मुख्य भागामध्ये भाषांतर करायचा मजकूर आणि भाषा देण्याची खात्री करा:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    या उदाहरणात भाषांतर केले आहे *Définir une minuterie de 30 secondes* फ्रेंचमधून अमेरिकन इंग्रजीत. याचा परिणाम असेल *Set a 30-second timer*.

> 💁 हा कोड तुम्हाला येथे मिळेल [कोड/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) फोल्डरमध्ये.

### कार्य - मजकूर भाषांतरित करण्यासाठी Translator फंक्शन वापरा

1. उघडा `smart-timer` प्रकल्प आधीच उघडलेला नसेल, तर तो VS Code मध्ये उघडा.

1. तुमच्या स्मार्ट टाइमरमध्ये 2 भाषा सेट असतील - LUIS ला प्रशिक्षण देण्यासाठी वापरलेल्या सर्व्हरची भाषा (हीच भाषा वापरकर्त्याशी बोलण्यासाठीचे संदेश तयार करण्यासाठीही वापरली जाते), आणि वापरकर्त्याद्वारे बोलली जाणारी भाषा. यामधील `LANGUAGE` constant अपडेट करा `config.h` header फाइलमधील, जेणेकरून ती वापरकर्त्याद्वारे बोलली जाणारी भाषा असेल; तसेच LUIS ला प्रशिक्षण देण्यासाठी वापरल्या जाणाऱ्या भाषेसाठी `SERVER_LANGUAGE` नावाचा नवीन constant जोडा:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    याच्या जागी `<user language>` तुम्ही बोलणार असलेल्या भाषेचे locale नाव द्या, उदाहरणार्थ `fr-FR` फ्रेंचसाठी `zn-HK` किंवा कँटोनीजसाठी.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/mr/bing-translate.348aa796d6efe2a9.webp)

1. खाली Translator API key आणि location जोडा `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    याच्या जागी `<KEY>` तुमच्या Translator सेवा संसाधनासाठीची API key द्या. याच्या जागी `<LOCATION>` तुम्ही Translator सेवा संसाधन तयार करताना वापरलेले location द्या.

1. खाली Translator trigger URL जोडा `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    याच्या जागी `<URL>` यासाठीचा URL द्या `translate-text` तुमच्या function app वरील HTTP trigger. हा `TEXT_TO_TIMER_FUNCTION_URL`च्या मूल्यासारखाच असेल, फक्त function चे नाव `translate-text` ऐवजी असेल `text-to-timer`.

1. यामध्ये नवीन फाइल जोडा `src` नावाची `text_translator.h`.

1. ही नवीन `text_translator.h` header फाइलमध्ये मजकूर भाषांतरित करण्यासाठीचा class असेल. हा class घोषित करण्यासाठी पुढील मजकूर या फाइलमध्ये जोडा:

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

    यामुळे `TextTranslator` class घोषित होतो आणि या class चे एक instance तयार होते. या class मध्ये WiFi client साठी एकच field आहे.

1. या class च्या `public` विभागात मजकूर भाषांतरित करण्यासाठी एक method जोडा:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    ही method कोणत्या भाषेतून आणि कोणत्या भाषेत भाषांतर करायचे ते घेते. भाषण हाताळताना, भाषणाचे वापरकर्त्याच्या भाषेतून LUIS सर्व्हरच्या भाषेत भाषांतर केले जाईल; आणि प्रतिसाद देताना, LUIS सर्व्हरच्या भाषेतून वापरकर्त्याच्या भाषेत भाषांतर केले जाईल.

1. या method मध्ये, भाषांतर करायचा मजकूर आणि भाषा असलेला JSON मुख्य भाग तयार करण्यासाठी कोड जोडा:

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

1. यानंतर, मुख्य भाग सर्व्हरलेस function app कडे पाठवण्यासाठी पुढील कोड जोडा:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. पुढे, प्रतिसाद मिळवण्यासाठी कोड जोडा:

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

1. शेवटी, कनेक्शन बंद करण्यासाठी आणि भाषांतरित मजकूर परत करण्यासाठी कोड जोडा:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### कार्य - ओळखलेले भाषण आणि प्रतिसाद भाषांतरित करा

1. उघडा `main.cpp` फाइल.

1. फाइलच्या सुरुवातीला यासाठी include directive जोडा `TextTranslator` class ची header फाइल:

    ```cpp
    #include "text_translator.h"
    ```

1. टाइमर सेट केला जातो किंवा संपतो तेव्हा बोलला जाणारा मजकूर भाषांतरित करणे आवश्यक आहे. यासाठी, पुढील मजकूराची पहिली ओळ म्हणून भर घाला `say` function:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    यामुळे मजकूर वापरकर्त्याच्या भाषेत भाषांतरित होईल.

1. मध्ये `processAudio` function मध्ये, कॅप्चर केलेल्या ऑडिओमधून मजकूर मिळवला जातो `String text = speechToText.convertSpeechToText();` कॉलद्वारे. या कॉलनंतर, मजकूराचे भाषांतर करा:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    यामुळे मजकूर वापरकर्त्याच्या भाषेतून सर्व्हरवर वापरल्या जाणाऱ्या भाषेत भाषांतरित होईल.

1. हा कोड बिल्ड करा, तो तुमच्या Wio Terminal वर अपलोड करा आणि serial monitor द्वारे त्याची चाचणी करा. serial monitor मध्ये तुम्हाला `Ready` दिसल्यावर, C बटण दाबा (डाव्या बाजूचे, power switch च्या सर्वात जवळचे बटण), आणि बोला. तुमचे function app चालू असल्याची खात्री करा आणि वापरकर्त्याच्या भाषेत टाइमरची विनंती करा. ती भाषा तुम्ही स्वतः बोलू शकता किंवा भाषांतर अॅप वापरू शकता.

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

> 💁 हा कोड तुम्हाला येथे मिळेल [कोड/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) फोल्डरमध्ये.

😀 तुमचा बहुभाषिक टाइमर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->