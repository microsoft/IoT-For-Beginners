# Překlad řeči – Wio Terminal

V této části lekce napíšete kód, který bude překládat text pomocí překladatelské služby.

## Převod textu na řeč pomocí překladatelské služby

REST API služby Speech nepodporuje přímé překlady. Místo toho můžete pomocí služby Translator přeložit text vygenerovaný službou Speech-to-Text a text mluvené odpovědi. Tato služba má REST API, které můžete použít k překladu textu, ale pro snadnější použití bude zabaleno do dalšího HTTP triggeru ve vaší aplikaci Functions.

### Úkol – vytvoření bezserverové funkce pro překlad textu

1. Otevřete svůj `smart-timer-trigger` projekt ve VS Code a otevřete terminál. Ujistěte se, že je aktivní virtuální prostředí. Pokud není, terminál ukončete a znovu vytvořte.

1. Otevřete soubor `local.settings.json` a přidejte nastavení klíče API a umístění služby Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Nahraďte `<key>` klíčem API pro prostředek služby Translator. Nahraďte `<location>` umístěním, které jste použili při vytváření prostředku služby Translator.

1. Přidejte do této aplikace nový HTTP trigger s názvem `translate-text` pomocí následujícího příkazu z terminálu VS Code v kořenové složce projektu aplikace Functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Tím se vytvoří HTTP trigger s názvem `translate-text`.

1. Nahraďte obsah souboru `__init__.py` ve složce `translate-text` následujícím kódem:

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

    Tento kód extrahuje text a jazyky z požadavku HTTP. Poté odešle požadavek do REST API služby Translator, předá jazyky jako parametry adresy URL a text k překladu v těle požadavku. Nakonec vrátí překlad.

1. Spusťte aplikaci Functions místně. Pak ji můžete zavolat pomocí nástroje, jako je curl, stejně jako při testování triggeru `text-to-timer` HTTP. Nezapomeňte předat text k překladu a jazyky jako tělo JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Tento příklad překládá text *Définir une minuterie de 30 secondes* z francouzštiny do americké angličtiny. Vrátí text *Set a 30-second timer*.

> 💁 Tento kód najdete ve složce [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Úkol – použití překladatelské funkce k překladu textu

1. Otevřete projekt `smart-timer` ve VS Code, pokud už není otevřený.

1. Váš chytrý časovač bude mít nastavené 2 jazyky – jazyk serveru, který byl použit k trénování LUIS ((stejný jazyk se používá také k vytváření zpráv, které se mají uživateli přečíst)), a jazyk, kterým mluví uživatel. Aktualizujte konstantu `LANGUAGE` v souboru hlavičky `config.h` tak, aby odpovídala jazyku, kterým bude uživatel mluvit, a přidejte novou konstantu s názvem `SERVER_LANGUAGE` pro jazyk použitý k trénování LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Nahraďte `<user language>` názvem národního prostředí pro jazyk, kterým budete mluvit, například `fr-FR` pro francouzštinu nebo `zn-HK` pro kantonštinu.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/cs/bing-translate.348aa796d6efe2a9.webp)

1. Přidejte klíč API a umístění služby Translator pod `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Nahraďte `<KEY>` klíčem API pro prostředek služby Translator. Nahraďte `<LOCATION>` umístěním, které jste použili při vytváření prostředku služby Translator.

1. Přidejte adresu URL triggeru Translator pod `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL pro trigger `translate-text` HTTP ve vaší aplikaci Functions. Bude stejná jako hodnota pro `TEXT_TO_TIMER_FUNCTION_URL`, s výjimkou názvu funkce `translate-text` místo `text-to-timer`.

1. Přidejte do složky `src` nový soubor s názvem `text_translator.h`.

1. Tento nový soubor `text_translator.h` hlavičky bude obsahovat třídu pro překlad textu. Deklarujte tuto třídu přidáním následujícího kódu do souboru:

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

    Tím se deklaruje třída `TextTranslator` a její instance. Třída má jediné pole pro klienta Wi-Fi.

1. Do části `public` této třídy přidejte metodu pro překlad textu:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Tato metoda přijímá jazyk, ze kterého se překládá, a jazyk, do kterého se překládá. Při zpracování řeči se řeč překládá z jazyka uživatele do jazyka serveru LUIS a při poskytování odpovědí se překládá z jazyka serveru LUIS do jazyka uživatele.

1. V této metodě přidejte kód, který sestaví tělo JSON obsahující text k překladu a jazyky:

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

1. Níže přidejte následující kód, který odešle tělo požadavku do bezserverové aplikace Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Dále přidejte kód pro získání odpovědi:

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

1. Nakonec přidejte kód pro ukončení připojení a vrácení přeloženého textu:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Úkol – překlad rozpoznané řeči a odpovědí

1. Otevřete soubor `main.cpp` .

1. Na začátek souboru přidejte direktivu include pro `TextTranslator` soubor hlavičky třídy:

    ```cpp
    #include "text_translator.h"
    ```

1. Text, který se vysloví při nastavení nebo vypršení časovače, je třeba přeložit. Uděláte to tak, že přidáte následující kód jako první řádek funkce `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tím se text přeloží do jazyka uživatele.

1. Ve funkci `processAudio` se text získává ze zachyceného zvuku pomocí volání `String text = speechToText.convertSpeechToText();` . Po tomto volání přeložte text:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tím se text přeloží z jazyka uživatele do jazyka používaného na serveru.

1. Sestavte tento kód, nahrajte ho do zařízení Wio Terminal a otestujte ho pomocí sériového monitoru. Jakmile se v sériovém monitoru zobrazí `Ready` , stiskněte tlačítko C ((to vlevo, nejblíže vypínači napájení))a promluvte. Ujistěte se, že aplikace Functions běží, a požádejte v jazyce uživatele o nastavení časovače. Můžete tímto jazykem mluvit sami nebo použít překladatelskou aplikaci.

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

> 💁 Tento kód najdete ve složce [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Váš program vícejazyčného časovače úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->