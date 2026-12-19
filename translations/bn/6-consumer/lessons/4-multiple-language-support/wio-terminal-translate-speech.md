# বক্তৃতা অনুবাদ করুন - Wio Terminal

এই পাঠের এই অংশে, অনুবাদ পরিষেবা ব্যবহার করে লেখা অনুবাদ করার কোড লিখবেন।

## অনুবাদ পরিষেবা ব্যবহার করে লেখাকে কথায় রূপান্তর করুন

স্পিচ পরিষেবার REST API সরাসরি অনুবাদ সমর্থন করে না। এর পরিবর্তে, স্পিচ-টু-টেক্সট পরিষেবা থেকে তৈরি লেখা এবং কথায় বলা উত্তরের লেখা অনুবাদ করতে Translator পরিষেবা ব্যবহার করতে পারেন। এই পরিষেবায় একটি REST API রয়েছে, যা দিয়ে লেখা অনুবাদ করা যায়। তবে ব্যবহার সহজ করতে, এটি আপনার ফাংশনস অ্যাপে আরেকটি HTTP ট্রিগারের মধ্যে মোড়ানো হবে।

### কাজ - লেখা অনুবাদ করার জন্য একটি সার্ভারলেস ফাংশন তৈরি করুন

1. আপনার `smart-timer-trigger` প্রকল্পটি VS Code-এ খুলুন এবং ভার্চুয়াল এনভায়রনমেন্ট সক্রিয় আছে কি না নিশ্চিত করে টার্মিনাল খুলুন। সক্রিয় না থাকলে টার্মিনাল বন্ধ করে আবার তৈরি করুন।

1. খুলুন `local.settings.json` ফাইলটি এবং Translator API কী ও অবস্থানের সেটিংস যোগ করুন:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    প্রতিস্থাপন করুন `<key>` আপনার Translator পরিষেবা রিসোর্সের API কী দিয়ে। প্রতিস্থাপন করুন `<location>` Translator পরিষেবা রিসোর্স তৈরি করার সময় যে অবস্থান ব্যবহার করেছিলেন, সেটি দিয়ে।

1. এই অ্যাপে একটি নতুন HTTP ট্রিগার যোগ করুন, যার নাম `translate-text` ফাংশনস অ্যাপ প্রকল্পের মূল ফোল্ডারে থাকা অবস্থায় VS Code টার্মিনাল থেকে নিচের কমান্ডটি ব্যবহার করে:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    এটি একটি HTTP ট্রিগার তৈরি করবে, যার নাম `translate-text`.

1. এর বিষয়বস্তু প্রতিস্থাপন করুন `__init__.py` ফোল্ডারের `translate-text` ফাইলটি নিচেরটি দিয়ে:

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

    এই কোডটি HTTP অনুরোধ থেকে লেখা এবং ভাষাগুলো বের করে। এরপর এটি Translator REST API-তে অনুরোধ পাঠায়, যেখানে ভাষাগুলো URL-এর প্যারামিটার হিসেবে এবং অনুবাদ করার লেখাটি বডি হিসেবে পাঠানো হয়। সবশেষে, অনুবাদটি ফেরত দেওয়া হয়।

1. আপনার ফাংশন অ্যাপটি স্থানীয়ভাবে চালান। এরপর একইভাবে curl-এর মতো কোনো টুল ব্যবহার করে এটি কল করতে পারবেন, যেভাবে পরীক্ষা করেছিলেন আপনার `text-to-timer` HTTP ট্রিগারটি। JSON বডিতে অনুবাদ করার লেখা এবং ভাষাগুলো পাঠাতে ভুলবেন না:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    এই উদাহরণে অনুবাদ করা হয়েছে *Définir une minuterie de 30 secondes* ফরাসি থেকে মার্কিন ইংরেজিতে। এটি ফেরত দেবে *Set a 30-second timer*.

> 💁 এই কোডটি পাওয়া যাবে [কোড/ফাংশনস](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) ফোল্ডারে।

### কাজ - লেখা অনুবাদ করতে Translator ফাংশন ব্যবহার করুন

1. খুলুন `smart-timer` প্রকল্পটি VS Code-এ, যদি এটি আগে থেকে খোলা না থাকে।

1. আপনার স্মার্ট টাইমারে দুটি ভাষা সেট করা থাকবে - LUIS প্রশিক্ষণের জন্য ব্যবহৃত সার্ভারের ভাষা (ব্যবহারকারীর সঙ্গে কথা বলার বার্তা তৈরিতেও একই ভাষা ব্যবহার করা হয়), এবং ব্যবহারকারীর বলা ভাষা। আপডেট করুন `LANGUAGE` কনস্ট্যান্টটি `config.h` হেডার ফাইলে, যাতে সেটি ব্যবহারকারীর বলা ভাষা হয়; আর LUIS প্রশিক্ষণে ব্যবহৃত ভাষার জন্য একটি নতুন কনস্ট্যান্ট যোগ করুন, যার নাম `SERVER_LANGUAGE` :

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    প্রতিস্থাপন করুন `<user language>` আপনি যে ভাষায় কথা বলবেন, তার লোকেল নাম দিয়ে; যেমন `fr-FR` ফরাসির জন্য, অথবা `zn-HK` ক্যান্টনিজের জন্য।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/bn/bing-translate.348aa796d6efe2a9.webp)

1. এর নিচে Translator API কী ও অবস্থান যোগ করুন `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    প্রতিস্থাপন করুন `<KEY>` আপনার Translator পরিষেবা রিসোর্সের API কী দিয়ে। প্রতিস্থাপন করুন `<LOCATION>` Translator পরিষেবা রিসোর্স তৈরি করার সময় যে অবস্থান ব্যবহার করেছিলেন, সেটি দিয়ে।

1. এর নিচে Translator ট্রিগারের URL যোগ করুন `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    প্রতিস্থাপন করুন `<URL>` এর URL দিয়ে `translate-text` আপনার ফাংশন অ্যাপের HTTP ট্রিগার। এটি এর মানের মতোই হবে `TEXT_TO_TIMER_FUNCTION_URL`, তবে ফাংশনের নাম হবে `translate-text` এর পরিবর্তে `text-to-timer`.

1. এ একটি নতুন ফাইল যোগ করুন `src` ফোল্ডার, যার নাম `text_translator.h`.

1. এই নতুন `text_translator.h` হেডার ফাইলে লেখা অনুবাদের জন্য একটি ক্লাস থাকবে। এই ক্লাসটি ঘোষণা করতে ফাইলে নিচেরটি যোগ করুন:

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

    এটি ঘোষণা করে `TextTranslator` ক্লাসটি এবং এই ক্লাসের একটি ইনস্ট্যান্স। ক্লাসটিতে WiFi ক্লায়েন্টের জন্য একটি মাত্র ফিল্ড রয়েছে।

1. এই ক্লাসের `public` বিভাগে, লেখা অনুবাদ করার জন্য একটি মেথড যোগ করুন:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    এই মেথডে কোন ভাষা থেকে এবং কোন ভাষায় অনুবাদ করতে হবে তা নেওয়া হয়। স্পিচ পরিচালনার সময়, ব্যবহারকারীর ভাষা থেকে LUIS সার্ভারের ভাষায় অনুবাদ হবে; আর উত্তর দেওয়ার সময় LUIS সার্ভারের ভাষা থেকে ব্যবহারকারীর ভাষায় অনুবাদ হবে।

1. এই মেথডে, অনুবাদ করার লেখা ও ভাষাগুলোসহ একটি JSON বডি তৈরি করার কোড যোগ করুন:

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

1. এর নিচে, সার্ভারলেস ফাংশন অ্যাপে বডি পাঠানোর জন্য নিচের কোড যোগ করুন:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. এরপর, প্রতিক্রিয়া পাওয়ার জন্য কোড যোগ করুন:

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

1. সবশেষে, সংযোগ বন্ধ করে অনূদিত লেখা ফেরত দেওয়ার কোড যোগ করুন:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### কাজ - শনাক্ত করা স্পিচ এবং উত্তরগুলো অনুবাদ করুন

1. খুলুন `main.cpp` ফাইলটি।

1. ফাইলের শুরুতে একটি include নির্দেশনা যোগ করুন, যাতে অন্তর্ভুক্ত হয় `TextTranslator` ক্লাসের হেডার ফাইল:

    ```cpp
    #include "text_translator.h"
    ```

1. টাইমার সেট করার সময় বা মেয়াদ শেষ হলে যে লেখা বলা হয়, তা অনুবাদ করা দরকার। এটি করতে, এর প্রথম লাইন হিসেবে নিচেরটি যোগ করুন `say` ফাংশন:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    এটি লেখাটি ব্যবহারকারীর ভাষায় অনুবাদ করবে।

1. এর `processAudio` ফাংশনে, ধারণ করা অডিও থেকে লেখা নেওয়া হয় `String text = speechToText.convertSpeechToText();` কলের মাধ্যমে। এই কলের পরে, লেখাটি অনুবাদ করুন:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    এটি লেখাটিকে ব্যবহারকারীর ভাষা থেকে সার্ভারে ব্যবহৃত ভাষায় অনুবাদ করবে।

1. এই কোডটি বিল্ড করুন, আপনার Wio Terminal-এ আপলোড করুন এবং সিরিয়াল মনিটরের মাধ্যমে পরীক্ষা করুন। সিরিয়াল মনিটরে `Ready` দেখলে C বোতামটি চাপুন (পাওয়ার সুইচের সবচেয়ে কাছের, বাম পাশের বোতামটি), এবং কথা বলুন। নিশ্চিত করুন যে আপনার ফাংশন অ্যাপটি চলছে, তারপর ব্যবহারকারীর ভাষায় টাইমারের অনুরোধ করুন—নিজে সেই ভাষায় কথা বলে, অথবা অনুবাদ অ্যাপ ব্যবহার করে।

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

> 💁 এই কোডটি পাওয়া যাবে [কোড/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) ফোল্ডারে।

😀 আপনার বহুভাষিক টাইমার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->