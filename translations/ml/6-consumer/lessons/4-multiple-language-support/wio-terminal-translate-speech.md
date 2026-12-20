# സംസാരം വിവർത്തനം ചെയ്യുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, വിവർത്തന സേവനം ഉപയോഗിച്ച് വാചകം വിവർത്തനം ചെയ്യുന്നതിനുള്ള കോഡ് നിങ്ങൾ എഴുതും.

## വിവർത്തന സേവനം ഉപയോഗിച്ച് വാചകം സംഭാഷണമായി മാറ്റുക

സ്പീച്ച് സേവനത്തിന്റെ REST API നേരിട്ട് വിവർത്തനങ്ങളെ പിന്തുണയ്ക്കുന്നില്ല. പകരം, സ്പീച്ച്-ടു-ടെക്സ്റ്റ് സേവനം സൃഷ്ടിച്ച വാചകവും സംസാരിച്ച മറുപടിയുടെ വാചകവും വിവർത്തനം ചെയ്യാൻ Translator സേവനം ഉപയോഗിക്കാം. വാചകം വിവർത്തനം ചെയ്യാൻ ഈ സേവനത്തിന് ഉപയോഗിക്കാവുന്ന ഒരു REST API ഉണ്ട്. എന്നാൽ ഇത് ഉപയോഗിക്കാൻ എളുപ്പമാക്കുന്നതിനായി, നിങ്ങളുടെ functions ആപ്പിലെ മറ്റൊരു HTTP trigger-ൽ ഇത് പൊതിയുന്നതാണ്.

### ചുമതല - വാചകം വിവർത്തനം ചെയ്യാൻ ഒരു serverless function സൃഷ്ടിക്കുക

1. നിങ്ങളുടെ `smart-timer-trigger` പ്രോജക്റ്റ് VS Code-ൽ തുറന്ന്, virtual environment സജീവമാണെന്ന് ഉറപ്പാക്കി ടെർമിനൽ തുറക്കുക. അല്ലെങ്കിൽ, നിലവിലെ ടെർമിനൽ അടച്ച് പുതിയത് സൃഷ്ടിക്കുക.

1. തുറക്കുക `local.settings.json` ഫയൽ തുറന്ന് Translator API key-യും location-ഉം സജ്ജമാക്കുക:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    പകരം വയ്ക്കുക `<key>` നിങ്ങളുടെ Translator service resource-ന്റെ API key ഉപയോഗിച്ച്. പകരം വയ്ക്കുക `<location>` Translator service resource സൃഷ്ടിച്ചപ്പോൾ ഉപയോഗിച്ച location ഉപയോഗിച്ച്.

1. ഈ ആപ്പിലേക്ക് പേരുള്ള ഒരു പുതിയ HTTP trigger ചേർക്കുക `translate-text` functions ആപ്പ് പ്രോജക്റ്റിന്റെ റൂട്ട് ഫോൾഡറിലെ VS Code ടെർമിനലിൽ നിന്ന് താഴെക്കൊടുത്ത കമാൻഡ് ഉപയോഗിച്ച്:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    ഇത് പേരുള്ള ഒരു HTTP trigger സൃഷ്ടിക്കും `translate-text`.

1. ഇതിലെ ഉള്ളടക്കം മാറ്റുക `__init__.py` ഫയൽ, ഈ `translate-text` ഫോൾഡറിലുള്ളത്, താഴെക്കൊടുത്തവ ഉപയോഗിച്ച്:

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

    ഈ കോഡ് HTTP അഭ്യർത്ഥനയിൽ നിന്ന് വാചകവും ഭാഷകളും എടുക്കുന്നു. തുടർന്ന്, ഭാഷകളെ URL-ന്റെ പാരാമീറ്ററുകളായും വിവർത്തനം ചെയ്യേണ്ട വാചകത്തെ ബോഡിയായും നൽകി Translator REST API-യിലേക്ക് അഭ്യർത്ഥന അയയ്ക്കുന്നു. ഒടുവിൽ, വിവർത്തനം തിരികെ നൽകുന്നു.

1. നിങ്ങളുടെ function ആപ്പ് പ്രാദേശികമായി പ്രവർത്തിപ്പിക്കുക. തുടർന്ന്, നിങ്ങൾ പരീക്ഷിച്ച അതേ രീതിയിൽ curl പോലുള്ള ഒരു ഉപകരണം ഉപയോഗിച്ച് ഇത് വിളിക്കാം `text-to-timer` HTTP trigger. വിവർത്തനം ചെയ്യേണ്ട വാചകവും ഭാഷകളും JSON ബോഡിയായി നൽകുന്നുവെന്ന് ഉറപ്പാക്കുക:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    ഈ ഉദാഹരണം വിവർത്തനം ചെയ്യുന്നത് *Définir une minuterie de 30 secondes* ഫ്രഞ്ചിൽ നിന്ന് US ഇംഗ്ലീഷിലേക്ക്. ഇത് തിരികെ നൽകുക *Set a 30-second timer*.

> 💁 ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകും [കോഡ്/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) ഫോൾഡറിൽ.

### ചുമതല - വാചകം വിവർത്തനം ചെയ്യാൻ Translator function ഉപയോഗിക്കുക

1. തുറക്കുക `smart-timer` പ്രോജക്റ്റ് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ അത് VS Code-ൽ തുറക്കുക.

1. നിങ്ങളുടെ smart timer-ൽ 2 ഭാഷകൾ സജ്ജീകരിച്ചിരിക്കും - LUIS പരിശീലിപ്പിക്കാൻ ഉപയോഗിച്ച സെർവറിന്റെ ഭാഷ (ഉപയോക്താവിനോട് പറയേണ്ട സന്ദേശങ്ങൾ സൃഷ്ടിക്കാനും ഇതേ ഭാഷയാണ് ഉപയോഗിക്കുന്നത്), കൂടാതെ ഉപയോക്താവ് സംസാരിക്കുന്ന ഭാഷയും. അപ്ഡേറ്റ് ചെയ്യുക `LANGUAGE` സ്ഥിരാങ്കം `config.h` ഹെഡർ ഫയലിലെ സ്ഥിരാങ്കം ഉപയോക്താവ് സംസാരിക്കുന്ന ഭാഷയാക്കുക, കൂടാതെ LUIS പരിശീലിപ്പിക്കാൻ ഉപയോഗിച്ച ഭാഷയ്ക്കായി പേരുള്ള ഒരു പുതിയ സ്ഥിരാങ്കം ചേർക്കുക `SERVER_LANGUAGE` ഇതിനായി:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    പകരം വയ്ക്കുക `<user language>` നിങ്ങൾ സംസാരിക്കുന്ന ഭാഷയുടെ locale പേര് ഉപയോഗിച്ച്, ഉദാഹരണത്തിന് `fr-FR` ഫ്രഞ്ചിനായി `zn-HK` അല്ലെങ്കിൽ കന്റോണീസ് ഭാഷയ്ക്കായി.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ml/bing-translate.348aa796d6efe2a9.webp)

1. താഴെ Translator API key-യും location-ഉം ചേർക്കുക `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    പകരം വയ്ക്കുക `<KEY>` നിങ്ങളുടെ Translator service resource-ന്റെ API key ഉപയോഗിച്ച്. പകരം വയ്ക്കുക `<LOCATION>` Translator service resource സൃഷ്ടിച്ചപ്പോൾ ഉപയോഗിച്ച location ഉപയോഗിച്ച്.

1. താഴെ Translator trigger URL ചേർക്കുക `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    പകരം വയ്ക്കുക `<URL>` നിങ്ങളുടെ `translate-text` function ആപ്പിലെ HTTP trigger-ന്റെ URL ഉപയോഗിച്ച്. ഇത് മൂല്യത്തിന് തുല്യമായിരിക്കും `TEXT_TO_TIMER_FUNCTION_URL`, എന്നാൽ function പേര് `translate-text` എന്നതിന് പകരം `text-to-timer`.

1. ഇതിലേക്ക് ഒരു പുതിയ ഫയൽ ചേർക്കുക `src` ഫോൾഡറിന് നൽകേണ്ട പേര് `text_translator.h`.

1. ഈ പുതിയ `text_translator.h` ഹെഡർ ഫയലിൽ വാചകം വിവർത്തനം ചെയ്യാനുള്ള ഒരു ക്ലാസ് ഉണ്ടായിരിക്കും. ഈ ക്ലാസ് പ്രഖ്യാപിക്കാൻ താഴെക്കൊടുത്തത് ഈ ഫയലിൽ ചേർക്കുക:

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

    ഇത് പ്രഖ്യാപിക്കുന്നത് `TextTranslator` ക്ലാസിനെയും അതിന്റെ ഒരു instance-നെയുമാണ്. WiFi client-നായി ഈ ക്ലാസിൽ ഒരൊറ്റ field ഉണ്ട്.

1. ഇതിലെ `public` വിഭാഗത്തിലേക്ക്, വാചകം വിവർത്തനം ചെയ്യാനുള്ള ഒരു method ചേർക്കുക:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    ഈ method വിവർത്തനം ചെയ്യേണ്ട ഉറവിട ഭാഷയും ലക്ഷ്യഭാഷയും സ്വീകരിക്കുന്നു. സംസാരം കൈകാര്യം ചെയ്യുമ്പോൾ, ഉപയോക്താവിന്റെ ഭാഷയിൽ നിന്ന് LUIS സെർവറിന്റെ ഭാഷയിലേക്കാണ് സംസാരം വിവർത്തനം ചെയ്യുക; മറുപടികൾ നൽകുമ്പോൾ, LUIS സെർവറിന്റെ ഭാഷയിൽ നിന്ന് ഉപയോക്താവിന്റെ ഭാഷയിലേക്കും വിവർത്തനം ചെയ്യും.

1. ഈ method-ൽ, വിവർത്തനം ചെയ്യേണ്ട വാചകവും ഭാഷകളും അടങ്ങിയ JSON ബോഡി സൃഷ്ടിക്കുന്നതിനുള്ള കോഡ് ചേർക്കുക:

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

1. ഇതിന് താഴെ, serverless function ആപ്പിലേക്ക് ബോഡി അയയ്ക്കാനുള്ള താഴെക്കൊടുത്ത കോഡ് ചേർക്കുക:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. അടുത്തതായി, പ്രതികരണം ലഭിക്കാനുള്ള കോഡ് ചേർക്കുക:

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

1. ഒടുവിൽ, കണക്ഷൻ അടച്ച് വിവർത്തനം ചെയ്ത വാചകം തിരികെ നൽകാനുള്ള കോഡ് ചേർക്കുക:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### ചുമതല - തിരിച്ചറിഞ്ഞ സംസാരവും മറുപടികളും വിവർത്തനം ചെയ്യുക

1. തുറക്കുക `main.cpp` ഫയൽ.

1. ഫയലിന്റെ മുകളിൽ ഇതിന് ഒരു include directive ചേർക്കുക `TextTranslator` ക്ലാസ് ഹെഡർ ഫയൽ:

    ```cpp
    #include "text_translator.h"
    ```

1. ടൈമർ സജ്ജീകരിക്കുമ്പോഴോ കാലഹരണപ്പെടുമ്പോഴോ പറയുന്ന വാചകം വിവർത്തനം ചെയ്യേണ്ടതുണ്ട്. ഇതിനായി, ഇതിന്റെ ആദ്യ വരിയായി താഴെക്കൊടുത്തത് ചേർക്കുക `say` ഫംഗ്ഷൻ:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ഇത് വാചകം ഉപയോക്താവിന്റെ ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യും.

1. ഇതിൽ `processAudio` ഫംഗ്ഷനിൽ, പകർത്തിയ ഓഡിയോയിൽ നിന്ന് വാചകം വീണ്ടെടുക്കുന്നത് `String text = speechToText.convertSpeechToText();` വിളിയിലൂടെയാണ്. ഈ വിളിക്ക് ശേഷം വാചകം വിവർത്തനം ചെയ്യുക:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ഇത് വാചകം ഉപയോക്താവിന്റെ ഭാഷയിൽ നിന്ന് സെർവറിൽ ഉപയോഗിക്കുന്ന ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യും.

1. ഈ കോഡ് build ചെയ്ത്, നിങ്ങളുടെ Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്ത്, serial monitor വഴി പരീക്ഷിക്കുക. serial monitor-ൽ ഇത് കാണുമ്പോൾ `Ready` C ബട്ടൺ അമർത്തുക (പവർ സ്വിച്ചിനോട് ഏറ്റവും അടുത്തുള്ള, ഇടതുവശത്തുള്ള ബട്ടൺ), എന്നിട്ട് സംസാരിക്കുക. നിങ്ങളുടെ function ആപ്പ് പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കി, ഉപയോക്താവിന്റെ ഭാഷയിൽ ഒരു ടൈമർ ആവശ്യപ്പെടുക. ആ ഭാഷ നിങ്ങൾക്ക് സ്വയം സംസാരിക്കാം, അല്ലെങ്കിൽ ഒരു വിവർത്തന ആപ്പ് ഉപയോഗിക്കാം.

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

> 💁 ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകും [കോഡ്/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ ബഹുഭാഷാ ടൈമർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->