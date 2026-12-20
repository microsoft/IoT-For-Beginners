# Tafsiri ya usemi - Wio Terminal

Katika sehemu hii ya somo, utaandika msimbo wa kutafsiri maandishi kwa kutumia huduma ya kutafsiri.

## Badilisha maandishi kuwa usemi kwa kutumia huduma ya kutafsiri

Speech service REST API haitumii tafsiri za moja kwa moja; badala yake, unaweza kutumia huduma ya Translator kutafsiri maandishi yaliyotolewa na huduma ya speech to text, pamoja na maandishi ya jibu linalozungumzwa. Huduma hii ina REST API unayoweza kutumia kutafsiri maandishi, lakini ili kurahisisha matumizi, itafungwa ndani ya kichochezi kingine cha HTTP kwenye programu yako ya functions.

### Kazi - unda function isiyo na seva ya kutafsiri maandishi

1. Fungua `smart-timer-trigger` mradi wako katika VS Code, kisha ufungue terminal na uhakikishe kuwa mazingira pepe yamewashwa. Ikiwa sivyo, funga terminal na uunde nyingine upya.

1. Fungua faili ya `local.settings.json` na uongeze mipangilio ya ufunguo wa API na eneo la Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Badilisha `<key>` kwa ufunguo wa API wa rasilimali yako ya huduma ya Translator. Badilisha `<location>` kwa eneo ulilotumia ulipounda rasilimali ya huduma ya Translator.

1. Ongeza kichochezi kipya cha HTTP kwenye programu hii kinachoitwa `translate-text` kwa kutumia amri ifuatayo ndani ya terminal ya VS Code, kwenye folda ya msingi ya mradi wa programu ya functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Hii itaunda kichochezi cha HTTP kinachoitwa `translate-text`.

1. Badilisha yaliyomo kwenye faili ya `__init__.py` iliyo kwenye folda ya `translate-text` kwa yafuatayo:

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

    Msimbo huu hutoa maandishi na lugha kutoka kwenye ombi la HTTP. Kisha hutuma ombi kwa Translator REST API, na kupitisha lugha kama vigezo vya URL na maandishi ya kutafsiri kama mwili wa ombi. Hatimaye, tafsiri hurudishwa.

1. Endesha programu yako ya functions kwenye kompyuta yako. Kisha unaweza kuiita kwa kutumia zana kama curl, kwa njia ile ile uliyotumia kujaribu kichochezi chako cha `text-to-timer` HTTP. Hakikisha umepitisha maandishi ya kutafsiri na lugha kama mwili wa JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Mfano huu hutafsiri *Weka kipima muda cha sekunde 30* kutoka Kifaransa kwenda Kiingereza cha Marekani. Utarudisha *Weka kipima muda cha sekunde 30*.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [msimbo/ya](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Kazi - tumia function ya Translator kutafsiri maandishi

1. Fungua mradi wa `smart-timer` katika VS Code ikiwa bado haujaufungua.

1. Kipima muda chako mahiri kitakuwa na lugha 2 zilizowekwa - lugha ya seva iliyotumika kufunza LUIS (lugha hiyo hiyo pia inatumika kuunda ujumbe wa kumwambia mtumiaji), na lugha inayozungumzwa na mtumiaji. Sasisha constant ya `LANGUAGE` kwenye faili ya kichwa ya `config.h` iwe lugha itakayozungumzwa na mtumiaji, na uongeze constant mpya inayoitwa `SERVER_LANGUAGE` kwa lugha iliyotumika kufunza LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Badilisha `<user language>` kwa jina la eneo la lugha utakayozungumza, kwa mfano `fr-FR` kwa Kifaransa, au `zn-HK` kwa Kikantoni.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sw/bing-translate.348aa796d6efe2a9.webp)

1. Ongeza ufunguo wa API na eneo la Translator chini ya `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Badilisha `<KEY>` kwa ufunguo wa API wa rasilimali yako ya huduma ya Translator. Badilisha `<LOCATION>` kwa eneo ulilotumia ulipounda rasilimali ya huduma ya Translator.

1. Ongeza URL ya kichochezi cha Translator chini ya `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Badilisha `<URL>` kwa URL ya kichochezi cha `translate-text` HTTP kwenye programu yako ya functions. Hii itakuwa sawa na thamani ya `TEXT_TO_TIMER_FUNCTION_URL`, isipokuwa jina la function liwe `translate-text` badala ya `text-to-timer`.

1. Ongeza faili mpya kwenye folda ya `src` iitwayo `text_translator.h`.

1. Faili hii mpya ya `text_translator.h` kichwa itakuwa na darasa la kutafsiri maandishi. Ongeza yafuatayo kwenye faili hii ili kutangaza darasa hili:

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

    Hii hutangaza darasa la `TextTranslator` , pamoja na mfano wa darasa hili. Darasa lina sehemu moja ya kuhifadhi mteja wa WiFi.

1. Kwenye sehemu ya `public` ya darasa hili, ongeza mbinu ya kutafsiri maandishi:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Mbinu hii hupokea lugha ya kutafsiri kutoka na lugha ya kutafsiri kwenda. Wakati wa kushughulikia usemi, usemi utatafsiriwa kutoka lugha ya mtumiaji kwenda lugha ya seva ya LUIS; na wakati wa kutoa majibu, utatafsiriwa kutoka lugha ya seva ya LUIS kwenda lugha ya mtumiaji.

1. Katika mbinu hii, ongeza msimbo wa kuunda mwili wa JSON wenye maandishi ya kutafsiri na lugha:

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

1. Chini ya hili, ongeza msimbo ufuatao ili kutuma mwili wa ombi kwenye programu ya functions isiyo na seva:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Kisha, ongeza msimbo wa kupata jibu:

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

1. Hatimaye, ongeza msimbo wa kufunga muunganisho na kurudisha maandishi yaliyotafsiriwa:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Kazi - tafsiri usemi uliotambuliwa na majibu

1. Fungua faili ya `main.cpp` .

1. Ongeza agizo la include juu ya faili kwa `TextTranslator` faili ya kichwa ya darasa:

    ```cpp
    #include "text_translator.h"
    ```

1. Maandishi yanayosemwa kipima muda kinapowekwa au muda wake unapokwisha yanahitaji kutafsiriwa. Ili kufanya hivi, ongeza yafuatayo kama mstari wa kwanza wa `say` function:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Hii itatafsiri maandishi kwenda kwenye lugha ya mtumiaji.

1. Katika function ya `processAudio` , maandishi hupatikana kutoka kwenye sauti iliyonaswa kwa kutumia wito wa `String text = speechToText.convertSpeechToText();` . Baada ya wito huu, tafsiri maandishi:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Hii itatafsiri maandishi kutoka kwenye lugha ya mtumiaji kwenda kwenye lugha inayotumika kwenye seva.

1. Jenga msimbo huu, upakie kwenye Wio Terminal yako na ujaribu kupitia kifuatiliaji cha mfululizo. Mara tu utakapoona `Ready` kwenye kifuatiliaji cha mfululizo, bonyeza kitufe cha C (kile kilicho upande wa kushoto, karibu zaidi na swichi ya kuwasha), kisha zungumza. Hakikisha programu yako ya functions inaendeshwa, na uombe kuwekwa kwa kipima muda kwa lugha ya mtumiaji, ama kwa kuzungumza lugha hiyo mwenyewe au kwa kutumia programu ya tafsiri.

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

> 💁 Unaweza kupata msimbo huu kwenye folda ya [msimbo/ya](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Programu yako ya kipima muda inayotumia lugha nyingi imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->