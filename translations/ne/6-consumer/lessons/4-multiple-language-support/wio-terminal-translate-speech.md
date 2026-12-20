# बोली अनुवाद गर्नुहोस् - Wio Terminal

यस पाठको यो भागमा, तपाईं अनुवादक सेवाको प्रयोग गरेर पाठ अनुवाद गर्ने कोड लेख्नुहुनेछ।

## अनुवादक सेवा प्रयोग गरेर पाठलाई बोलीमा रूपान्तरण गर्नुहोस्

स्पीच सेवाको REST API ले प्रत्यक्ष अनुवादलाई समर्थन गर्दैन। यसको सट्टा, तपाईं स्पीच-टु-टेक्स्ट सेवाबाट बनेको पाठ र बोलिएको प्रतिक्रियाको पाठ अनुवाद गर्न अनुवादक सेवा प्रयोग गर्न सक्नुहुन्छ। यो सेवामा REST API छ, जसबाट तपाईं पाठ अनुवाद गर्न सक्नुहुन्छ। तर यसको प्रयोगलाई सजिलो बनाउन, यसलाई तपाईंको functions एपमा अर्को HTTP trigger भित्र समेटिनेछ।

### कार्य - पाठ अनुवाद गर्न सर्भररहित प्रकार्य सिर्जना गर्नुहोस्

1. आफ्नो `smart-timer-trigger` प्रोजेक्ट VS Code मा खोल्नुहोस् र भर्चुअल वातावरण सक्रिय भएको सुनिश्चित गर्दै टर्मिनल खोल्नुहोस्। यदि सक्रिय छैन भने, टर्मिनल बन्द गरेर फेरि खोल्नुहोस्।

1. खोल्नुहोस् `local.settings.json` फाइलमा गएर अनुवादक API कुञ्जी र स्थानका सेटिङहरू थप्नुहोस्:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    प्रतिस्थापन गर्नुहोस् `<key>` अनुवादक सेवा स्रोतका लागि API कुञ्जीले। प्रतिस्थापन गर्नुहोस् `<location>` अनुवादक सेवा स्रोत सिर्जना गर्दा प्रयोग गर्नुभएको स्थानले।

1. यस एपमा नयाँ HTTP trigger थप्नुहोस्, जसको नाम हो `translate-text` functions एप प्रोजेक्टको मूल फोल्डरमा रहेको VS Code टर्मिनलबाट निम्न आदेश प्रयोग गरेर:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    यसले निम्न नामको HTTP trigger सिर्जना गर्नेछ `translate-text`.

1. यसको सामग्री प्रतिस्थापन गर्नुहोस् `__init__.py` फोल्डरभित्रको फाइल `translate-text` निम्न सामग्रीले:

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

    यो कोडले HTTP अनुरोधबाट पाठ र भाषाहरू निकाल्छ। त्यसपछि यसले भाषाहरूलाई URL का प्यारामिटरका रूपमा र अनुवाद गर्नुपर्ने पाठलाई मुख्य भागका रूपमा पठाउँदै अनुवादक REST API मा अनुरोध गर्छ। अन्त्यमा, अनुवाद फर्काइन्छ।

1. आफ्नो functions एप स्थानीय रूपमा चलाउनुहोस्। त्यसपछि आफ्नो परीक्षण गर्दा प्रयोग गरेजस्तै curl जस्तो उपकरण प्रयोग गरेर यसलाई कल गर्न सक्नुहुन्छ `text-to-timer` HTTP trigger। JSON मुख्य भागका रूपमा अनुवाद गर्नुपर्ने पाठ र भाषाहरू पठाउन निश्चित गर्नुहोस्:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    यो उदाहरणले अनुवाद गर्छ *३० सेकेन्डको टाइमर सेट गर्नुहोस्* फ्रेन्चबाट अमेरिकी अंग्रेजीमा। यसले निम्न नतिजा फर्काउनेछ *३० सेकेन्डको टाइमर सेट गर्नुहोस्*.

> 💁 तपाईंले यो कोड यहाँ फेला पार्न सक्नुहुन्छ [कोड/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) फोल्डरमा।

### कार्य - पाठ अनुवाद गर्न अनुवादक प्रकार्य प्रयोग गर्नुहोस्

1. खोल्नुहोस् `smart-timer` यदि पहिले नै खुला छैन भने, प्रोजेक्ट VS Code मा खोल्नुहोस्।

1. तपाईंको स्मार्ट टाइमरमा २ वटा भाषा सेट हुनेछन् - LUIS तालिम दिन प्रयोग गरिएको सर्भरको भाषा (प्रयोगकर्तासँग बोलिने सन्देशहरू तयार गर्न पनि यही भाषा प्रयोग गरिन्छ)र प्रयोगकर्ताले बोल्ने भाषा। परिवर्तन गर्नुहोस् `LANGUAGE` कन्स्ट्यान्टलाई `config.h` हेडर फाइलमा प्रयोगकर्ताले बोल्ने भाषामा सेट गर्नुहोस्, र LUIS तालिम दिन प्रयोग गरिएको भाषाका लागि नामको नयाँ कन्स्ट्यान्ट थप्नुहोस् `SERVER_LANGUAGE` का लागि:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    प्रतिस्थापन गर्नुहोस् `<user language>` तपाईंले बोल्ने भाषाको लोकेल नामले, उदाहरणका लागि `fr-FR` फ्रेन्चका लागि, वा `zn-HK` क्यान्टोनीजका लागि।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ne/bing-translate.348aa796d6efe2a9.webp)

1. अनुवादक API कुञ्जी र स्थान तल थप्नुहोस् `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    प्रतिस्थापन गर्नुहोस् `<KEY>` अनुवादक सेवा स्रोतका लागि API कुञ्जीले। प्रतिस्थापन गर्नुहोस् `<LOCATION>` अनुवादक सेवा स्रोत सिर्जना गर्दा प्रयोग गर्नुभएको स्थानले।

1. अनुवादक trigger को URL तल थप्नुहोस् `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    प्रतिस्थापन गर्नुहोस् `<URL>` यसको URL ले `translate-text` तपाईंको functions एपको HTTP trigger। यो मानसँग समान हुनेछ `TEXT_TO_TIMER_FUNCTION_URL`, तर प्रकार्यको नाम चाहिँ हुनेछ `translate-text` को सट्टामा `text-to-timer`.

1. फोल्डरमा नयाँ फाइल थप्नुहोस् `src` नाम राखेर `text_translator.h`.

1. यो नयाँ `text_translator.h` हेडर फाइलमा पाठ अनुवाद गर्ने क्लास हुनेछ। यो क्लास घोषणा गर्न फाइलमा निम्न सामग्री थप्नुहोस्:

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

    यसले घोषणा गर्छ `TextTranslator` क्लास, साथै यस क्लासको एउटा इन्स्ट्यान्स। क्लासमा WiFi क्लाइन्टका लागि एउटा मात्र फिल्ड छ।

1. यसको `public` खण्डमा पाठ अनुवाद गर्ने विधि थप्नुहोस्:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    यो विधिले अनुवाद गर्ने स्रोत भाषा र लक्ष्य भाषा लिन्छ। बोली सम्हाल्दा, बोली प्रयोगकर्ताको भाषाबाट LUIS सर्भरको भाषामा अनुवाद हुनेछ। प्रतिक्रिया दिँदा, LUIS सर्भरको भाषाबाट प्रयोगकर्ताको भाषामा अनुवाद हुनेछ।

1. यस विधिमा, अनुवाद गर्नुपर्ने पाठ र भाषाहरू समावेश गर्ने JSON मुख्य भाग तयार गर्ने कोड थप्नुहोस्:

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

1. यसको तल, मुख्य भाग सर्भररहित functions एपमा पठाउन निम्न कोड थप्नुहोस्:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. त्यसपछि, प्रतिक्रिया प्राप्त गर्ने कोड थप्नुहोस्:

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

1. अन्त्यमा, जडान बन्द गरेर अनुवादित पाठ फर्काउने कोड थप्नुहोस्:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### कार्य - पहिचान गरिएको बोली र प्रतिक्रियाहरू अनुवाद गर्नुहोस्

1. खोल्नुहोस् `main.cpp` फाइल।

1. फाइलको सुरुमा, यसका लागि include निर्देशन थप्नुहोस् `TextTranslator` क्लासको हेडर फाइल:

    ```cpp
    #include "text_translator.h"
    ```

1. टाइमर सेट हुँदा वा समय सकिँदा बोलिने पाठ अनुवाद गर्नुपर्छ। यसका लागि, को पहिलो पङ्क्तिका रूपमा निम्न थप्नुहोस् `say` प्रकार्य:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    यसले पाठलाई प्रयोगकर्ताको भाषामा अनुवाद गर्नेछ।

1. यसमा `processAudio` प्रकार्यमा, रेकर्ड गरिएको अडियोबाट पाठ प्राप्त गरिन्छ `String text = speechToText.convertSpeechToText();` कलबाट। यो कलपछि, पाठ अनुवाद गर्नुहोस्:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    यसले पाठलाई प्रयोगकर्ताको भाषाबाट सर्भरमा प्रयोग गरिएको भाषामा अनुवाद गर्नेछ।

1. यो कोड बिल्ड गर्नुहोस्, आफ्नो Wio Terminal मा अपलोड गर्नुहोस् र सिरियल मनिटरबाट परीक्षण गर्नुहोस्। सिरियल मनिटरमा `Ready` देखिएपछि, C बटन थिच्नुहोस् (बायाँपट्टि, पावर स्विचको नजिकको बटन), अनि बोल्नुहोस्। तपाईंको functions एप चलिरहेको छ भनी सुनिश्चित गर्नुहोस्, र प्रयोगकर्ताको भाषामा टाइमर अनुरोध गर्नुहोस्—त्यो भाषा आफैँ बोलेर वा अनुवाद एप प्रयोग गरेर।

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

> 💁 तपाईंले यो कोड यहाँ फेला पार्न सक्नुहुन्छ [कोड/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) फोल्डरमा।

😀 तपाईंको बहुभाषिक टाइमर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->