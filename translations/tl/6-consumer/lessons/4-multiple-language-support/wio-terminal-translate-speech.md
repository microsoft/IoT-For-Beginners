# Isalin ang pananalita - Wio Terminal

Sa bahaging ito ng aralin, magsusulat ka ng code para magsalin ng text gamit ang serbisyo ng tagasalin.

## I-convert ang text sa pananalita gamit ang serbisyo ng tagasalin

Hindi sinusuportahan ng REST API ng serbisyo ng pananalita ang direktang pagsasalin. Sa halip, puwede mong gamitin ang serbisyo ng Translator para isalin ang text na nabuo ng serbisyo ng speech-to-text, at ang text ng binibigkas na tugon. May REST API ang serbisyong ito na magagamit mo para magsalin ng text, pero para mas madaling gamitin, ibabalot ito sa isa pang HTTP trigger sa iyong functions app.

### Gawain - gumawa ng serverless function para magsalin ng text

1. Buksan ang iyong `smart-timer-trigger` proyekto sa VS Code, at buksan ang terminal habang tinitiyak na naka-activate ang virtual environment. Kung hindi, isara at muling likhain ang terminal.

1. Buksan ang `local.settings.json` file at idagdag ang mga setting para sa API key at lokasyon ng translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Palitan ang `<key>` ng API key para sa resource ng iyong serbisyo ng translator. Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang resource ng serbisyo ng translator.

1. Magdagdag ng bagong HTTP trigger sa app na ito na tinatawag na `translate-text` gamit ang sumusunod na command sa terminal ng VS Code, habang nasa root folder ng proyekto ng functions app:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Gagawa ito ng HTTP trigger na tinatawag na `translate-text`.

1. Palitan ang laman ng `__init__.py` file sa `translate-text` folder ng sumusunod:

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

    Kinukuha ng code na ito ang text at mga wika mula sa HTTP request. Pagkatapos, nagpapadala ito ng request sa REST API ng Translator, ipinapasa ang mga wika bilang mga parameter sa URL at ang isasaling text bilang body. Panghuli, ibinabalik ang salin.

1. Patakbuhin nang lokal ang iyong function app. Pagkatapos, puwede mo itong tawagin gamit ang tool gaya ng curl, katulad ng pagsubok mo sa iyong `text-to-timer` HTTP trigger. Tiyaking ipasa ang isasaling text at mga wika bilang JSON body:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Isinasalin ng halimbawang ito ang *Définir une minuterie de 30 secondes* mula sa French tungo sa US English. Ibabalik nito ang *Set a 30-second timer*.

> 💁 Makikita mo ang code na ito sa [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) folder.

### Gawain - gamitin ang translator function para magsalin ng text

1. Buksan ang `smart-timer` proyekto sa VS Code kung hindi pa ito nakabukas.

1. May 2 wikang nakatakda ang iyong smart timer - ang wika ng server na ginamit para sanayin ang LUIS (ginagamit din ang parehong wika sa pagbuo ng mga mensaheng bibigkasin sa user), at ang wikang sinasalita ng user. I-update ang `LANGUAGE` constant sa `config.h` header file para maging wikang sasalitain ng user, at magdagdag ng bagong constant na tinatawag na `SERVER_LANGUAGE` para sa wikang ginamit sa pagsasanay ng LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Palitan ang `<user language>` ng pangalan ng locale para sa wikang gagamitin mo sa pagsasalita, halimbawa `fr-FR` para sa French, o `zn-HK` para sa Cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/tl/bing-translate.348aa796d6efe2a9.webp)

1. Idagdag ang API key at lokasyon ng translator sa ibaba ng `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Palitan ang `<KEY>` ng API key para sa resource ng iyong serbisyo ng translator. Palitan ang `<LOCATION>` ng lokasyong ginamit mo noong ginawa mo ang resource ng serbisyo ng translator.

1. Idagdag ang URL ng translator trigger sa ibaba ng `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Palitan ang `<URL>` ng URL para sa `translate-text` HTTP trigger sa iyong function app. Kapareho ito ng value ng `TEXT_TO_TIMER_FUNCTION_URL`, maliban na ang pangalan ng function ay `translate-text` sa halip na `text-to-timer`.

1. Magdagdag ng bagong file sa `src` folder na tinatawag na `text_translator.h`.

1. Ang bagong `text_translator.h` header file na ito ay maglalaman ng class para magsalin ng text. Idagdag ang sumusunod sa file na ito para ideklara ang class na ito:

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

    Idinedeklara nito ang `TextTranslator` class, pati na ang isang instance ng class na ito. Iisa lang ang field ng class para sa WiFi client.

1. Sa `public` seksyon ng class na ito, magdagdag ng method para magsalin ng text:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Tinatanggap ng method na ito ang wikang pagmumulan ng pagsasalin at ang wikang pagsasalinan. Kapag pinoproseso ang pananalita, isasalin ito mula sa wika ng user tungo sa wika ng LUIS server; kapag nagbibigay naman ng mga tugon, isasalin ito mula sa wika ng LUIS server tungo sa wika ng mga user.

1. Sa method na ito, magdagdag ng code para bumuo ng JSON body na naglalaman ng isasaling text at mga wika:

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

1. Sa ibaba nito, idagdag ang sumusunod na code para ipadala ang body sa serverless function app:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Sunod, magdagdag ng code para kunin ang tugon:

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

1. Panghuli, magdagdag ng code para isara ang koneksyon at ibalik ang isinaling text:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Gawain - isalin ang nakilalang pananalita at ang mga tugon

1. Buksan ang `main.cpp` file.

1. Magdagdag ng include directive sa itaas ng file para sa `TextTranslator` class header file:

    ```cpp
    #include "text_translator.h"
    ```

1. Kailangang isalin ang text na sinasabi kapag nagtakda o nag-expire ng timer. Para magawa ito, idagdag ang sumusunod bilang unang linya ng `say` function:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Isasalin nito ang text sa wika ng mga user.

1. Sa `processAudio` function, kinukuha ang text mula sa nakuhang audio gamit ang tawag na `String text = speechToText.convertSpeechToText();` . Pagkatapos ng tawag na ito, isalin ang text:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Isasalin nito ang text mula sa wika ng mga user tungo sa wikang ginagamit sa server.

1. I-build ang code na ito, i-upload ito sa iyong Wio Terminal at subukan ito sa serial monitor. Kapag nakita mo na ang `Ready` sa serial monitor, pindutin ang C button (ang nasa kaliwang bahagi, pinakamalapit sa power switch), at magsalita. Tiyaking tumatakbo ang iyong function app, at humiling ng timer sa wika ng user, sa pamamagitan man ng pagsasalita mo mismo sa wikang iyon o paggamit ng translation app.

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

> 💁 Makikita mo ang code na ito sa [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) folder.

😀 Tagumpay ang iyong program para sa timer na maraming wika!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->