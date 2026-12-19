# பேச்சை மொழிபெயர்த்தல் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், மொழிபெயர்ப்புச் சேவையைப் பயன்படுத்தி உரையை மொழிபெயர்ப்பதற்கான குறியீட்டை எழுதுவீர்கள்.

## மொழிபெயர்ப்புச் சேவையைப் பயன்படுத்தி உரையைப் பேச்சாக மாற்றுதல்

Speech service REST API நேரடி மொழிபெயர்ப்புகளை ஆதரிப்பதில்லை. அதற்குப் பதிலாக, speech to text சேவையால் உருவாக்கப்பட்ட உரையையும், பேசப்படும் பதிலின் உரையையும் மொழிபெயர்க்க Translator சேவையைப் பயன்படுத்தலாம். உரையை மொழிபெயர்க்க இந்தச் சேவையின் REST API-ஐப் பயன்படுத்தலாம். இதைப் பயன்படுத்துவதை எளிதாக்க, உங்கள் functions app-இல் உள்ள மற்றொரு HTTP trigger-க்குள் இது சுற்றப்பட்டிருக்கும்.

### பணி - உரையை மொழிபெயர்க்க serverless function உருவாக்குதல்

1. உங்கள் `smart-timer-trigger` திட்டத்தை VS Code-இல் திறந்து, virtual environment செயல்படுத்தப்பட்டுள்ளதா என்பதை உறுதிசெய்து terminal-ஐத் திறக்கவும். அது செயல்படுத்தப்படவில்லை என்றால், terminal-ஐ மூடிவிட்டு மீண்டும் உருவாக்கவும்.

1. ஐத் திறந்து `local.settings.json` கோப்பில் translator API key மற்றும் இருப்பிடத்திற்கான அமைப்புகளைச் சேர்க்கவும்:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    என்பதை மாற்றி `<key>` உங்கள் translator service resource-க்கான API key-ஐ இடவும். என்பதை மாற்றி `<location>` translator service resource-ஐ உருவாக்கும்போது பயன்படுத்திய இருப்பிடத்தை இடவும்.

1. இந்த app-இல் `translate-text` எனப்படும் புதிய HTTP trigger-ஐச் சேர்க்க, functions app திட்டத்தின் root folder-இல் உள்ள VS Code terminal-இலிருந்து பின்வரும் கட்டளையைப் பயன்படுத்தவும்:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    இது `translate-text`.

1. கோப்பின் உள்ளடக்கங்களை மாற்றி `__init__.py` கோப்புறையில் உள்ள `translate-text` கோப்பில் பின்வருவனவற்றை இடவும்:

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

    இந்தக் குறியீடு HTTP request-இலிருந்து உரையையும் மொழிகளையும் பிரித்தெடுக்கிறது. பின்னர், மொழிகளை URL-க்கான அளவுருக்களாகவும் மொழிபெயர்க்க வேண்டிய உரையை body-யாகவும் அனுப்பி, Translator REST API-க்கு request அனுப்புகிறது. இறுதியாக, மொழிபெயர்ப்பைத் திருப்பி அனுப்புகிறது.

1. உங்கள் function app-ஐ உள்ளூரில் இயக்கவும். பின்னர், உங்கள் `text-to-timer` HTTP trigger-ஐச் சோதித்த அதே முறையில் curl போன்ற கருவியைப் பயன்படுத்தி இதை அழைக்கலாம். மொழிபெயர்க்க வேண்டிய உரையையும் மொழிகளையும் JSON body-யாக அனுப்புவதை உறுதிசெய்யவும்:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    இந்த எடுத்துக்காட்டு *Définir une minuterie de 30 secondes* பிரெஞ்சிலிருந்து அமெரிக்க ஆங்கிலத்திற்கு மொழிபெயர்க்கிறது. இது பின்வருவதைத் திருப்பி அனுப்பும் *Set a 30-second timer*.

> 💁 இந்தக் குறியீட்டை [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) கோப்புறையில் காணலாம்.

### பணி - உரையை மொழிபெயர்க்க translator function-ஐப் பயன்படுத்துதல்

1. ஐத் திறக்கவும் `smart-timer` திட்டம் ஏற்கெனவே திறக்கப்படவில்லை என்றால், அதை VS Code-இல் திறக்கவும்.

1. உங்கள் smart timer-இல் 2 மொழிகள் அமைக்கப்பட்டிருக்கும் - LUIS-ஐப் பயிற்றுவிக்கப் பயன்படுத்திய சேவையகத்தின் மொழி (பயனரிடம் பேசுவதற்கான செய்திகளை உருவாக்கவும் இதே மொழியே பயன்படுத்தப்படும்), மேலும் பயனர் பேசும் மொழியும் இருக்கும். பயனர் பேசும் மொழியாக `LANGUAGE` நிலையான மதிப்பை `config.h` header கோப்பில் அமைத்து, LUIS-ஐப் பயிற்றுவிக்கப் பயன்படுத்திய மொழிக்காக `SERVER_LANGUAGE` என்ற புதிய நிலையான மதிப்பைச் சேர்க்கவும்:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    என்பதை மாற்றி `<user language>` நீங்கள் பேசப்போகும் மொழிக்கான locale பெயரை இடவும்; எடுத்துக்காட்டாக `fr-FR` பிரெஞ்சுக்கு, அல்லது `zn-HK` காண்டோனீசியுக்கு.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ta/bing-translate.348aa796d6efe2a9.webp)

1. translator API key மற்றும் இருப்பிடத்தை `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    க்குக் கீழே சேர்க்கவும். என்பதை மாற்றி `<KEY>` உங்கள் translator service resource-க்கான API key-ஐ இடவும். என்பதை மாற்றி `<LOCATION>` translator service resource-ஐ உருவாக்கும்போது பயன்படுத்திய இருப்பிடத்தை இடவும்.

1. translator trigger URL-ஐ `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    க்குக் கீழே சேர்க்கவும். என்பதை மாற்றி `<URL>` உங்கள் function app-இல் உள்ள `translate-text` HTTP trigger-க்கான URL-ஐ இடவும். இது `TEXT_TO_TIMER_FUNCTION_URL`இன் மதிப்பைப் போன்றதே, ஆனால் function பெயர் `translate-text` என்பதற்குப் பதிலாக `text-to-timer`.

1. கோப்புறையில் `src` எனப் பெயரிட்டு ஒரு புதிய கோப்பைச் சேர்க்கவும். `text_translator.h`.

1. இந்தப் புதிய `text_translator.h` header கோப்பில் உரையை மொழிபெயர்க்கும் வகுப்பு இருக்கும். இந்த வகுப்பை அறிவிக்க, கோப்பில் பின்வருவனவற்றைச் சேர்க்கவும்:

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

    இது `TextTranslator` வகுப்பையும், அந்த வகுப்பின் ஒரு instance-ஐயும் அறிவிக்கிறது. இந்த வகுப்பில் WiFi client-க்கான ஒரே ஒரு field உள்ளது.

1. இந்த வகுப்பின் `public` பிரிவில், உரையை மொழிபெயர்க்கும் method ஒன்றைச் சேர்க்கவும்:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    இந்த method, மொழிபெயர்க்க வேண்டிய தொடக்க மொழியையும் இலக்கு மொழியையும் பெறுகிறது. பேச்சைக் கையாளும்போது, பயனரின் மொழியிலிருந்து LUIS சேவையகத்தின் மொழிக்கு மொழிபெயர்க்கப்படும். பதில்களை வழங்கும்போது, LUIS சேவையகத்தின் மொழியிலிருந்து பயனரின் மொழிக்கு மொழிபெயர்க்கப்படும்.

1. இந்த method-இல், மொழிபெயர்க்க வேண்டிய உரையையும் மொழிகளையும் கொண்ட JSON body-ஐ உருவாக்குவதற்கான குறியீட்டைச் சேர்க்கவும்:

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

1. இதற்குக் கீழே, serverless function app-க்கு body-ஐ அனுப்புவதற்கான பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. அடுத்து, பதிலைப் பெறுவதற்கான குறியீட்டைச் சேர்க்கவும்:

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

1. இறுதியாக, இணைப்பை மூடி மொழிபெயர்க்கப்பட்ட உரையைத் திருப்பி அனுப்புவதற்கான குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### பணி - அடையாளம் காணப்பட்ட பேச்சையும் பதில்களையும் மொழிபெயர்த்தல்

1. ஐத் திறக்கவும் `main.cpp` கோப்பைத் திறக்கவும்.

1. கோப்பின் மேல்பகுதியில் `TextTranslator` வகுப்பின் header கோப்புக்கான include directive-ஐச் சேர்க்கவும்:

    ```cpp
    #include "text_translator.h"
    ```

1. timer அமைக்கப்படும்போதோ காலாவதியாகும்போதோ பேசப்படும் உரையை மொழிபெயர்க்க வேண்டும். இதைச் செய்ய, `say` செயல்பாட்டின் முதல் வரியாகப் பின்வருவதைச் சேர்க்கவும்:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    இது உரையைப் பயனரின் மொழிக்கு மொழிபெயர்க்கும்.

1. செயல்பாட்டில், பிடிக்கப்பட்ட ஒலியிலிருந்து உரை `processAudio` அழைப்பைப் பயன்படுத்திப் பெறப்படுகிறது. இந்த அழைப்புக்குப் பிறகு, உரையை மொழிபெயர்க்கவும்: `String text = speechToText.convertSpeechToText();` அழைப்புக்குப் பிறகு, உரையை மொழிபெயர்க்கவும்:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    இது உரையைப் பயனரின் மொழியிலிருந்து சேவையகத்தில் பயன்படுத்தப்படும் மொழிக்கு மொழிபெயர்க்கும்.

1. இந்தக் குறியீட்டை உருவாக்கி, உங்கள் Wio Terminal-இல் பதிவேற்றி, serial monitor வழியாகச் சோதிக்கவும். serial monitor-இல் `Ready` என்பதைக் கண்டதும், C பொத்தானை அழுத்தி (அது இடதுபுறத்தில், power switch-க்கு மிக அருகில் உள்ள பொத்தான்), பின்னர் பேசவும். உங்கள் function app இயங்கிக்கொண்டிருப்பதை உறுதிசெய்து, பயனர் மொழியில் timer-ஐக் கோரவும்; அந்த மொழியை நீங்களே பேசலாம் அல்லது மொழிபெயர்ப்பு app-ஐப் பயன்படுத்தலாம்.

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

> 💁 இந்தக் குறியீட்டை [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் பன்மொழி timer நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->