# Tłumaczenie mowy — Wio Terminal

W tej części lekcji napiszesz kod tłumaczący tekst za pomocą usługi tłumaczeniowej.

## Konwertowanie tekstu na mowę za pomocą usługi tłumaczeniowej

Interfejs REST API usługi mowy nie obsługuje bezpośrednich tłumaczeń. Zamiast tego możesz użyć usługi Translator do przetłumaczenia tekstu wygenerowanego przez usługę zamiany mowy na tekst oraz tekstu wypowiadanej odpowiedzi. Ta usługa udostępnia interfejs REST API, którego można użyć do tłumaczenia tekstu, ale aby ułatwić korzystanie z niej, zostanie ona opakowana w kolejny wyzwalacz HTTP w aplikacji funkcji.

### Zadanie — utworzenie funkcji bezserwerowej do tłumaczenia tekstu

1. Otwórz swój `smart-timer-trigger` projekt w VS Code i otwórz terminal, upewniając się, że środowisko wirtualne jest aktywne. Jeśli nie jest, zamknij terminal i utwórz go ponownie.

1. Otwórz plik `local.settings.json` i dodaj ustawienia klucza API oraz lokalizacji usługi Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Zastąp `<key>` kluczem API zasobu usługi Translator. Zastąp `<location>` lokalizacją używaną podczas tworzenia zasobu usługi Translator.

1. Dodaj do tej aplikacji nowy wyzwalacz HTTP o nazwie `translate-text` za pomocą następującego polecenia uruchomionego w terminalu VS Code, w folderze głównym projektu aplikacji funkcji:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Spowoduje to utworzenie wyzwalacza HTTP o nazwie `translate-text`.

1. Zastąp zawartość pliku `__init__.py` w folderze `translate-text` następującym kodem:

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

    Ten kod wyodrębnia tekst i języki z żądania HTTP. Następnie wysyła żądanie do interfejsu REST API usługi Translator, przekazując języki jako parametry adresu URL, a tekst do przetłumaczenia jako treść żądania. Na koniec zwracane jest tłumaczenie.

1. Uruchom aplikację funkcji lokalnie. Następnie możesz wywołać ją za pomocą narzędzia takiego jak curl, w taki sam sposób, w jaki testowano wyzwalacz HTTP `text-to-timer` . Pamiętaj, aby przekazać tekst do przetłumaczenia i języki w treści żądania w formacie JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    W tym przykładzie przetłumaczono *Définir une minuterie de 30 secondes* z francuskiego na amerykański angielski. Wynikiem będzie *Set a 30-second timer*.

> 💁 Ten kod znajdziesz w folderze [z kodem/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Zadanie — użycie funkcji tłumaczącej do tłumaczenia tekstu

1. Otwórz `smart-timer` projekt w VS Code, jeśli nie jest już otwarty.

1. Twój inteligentny minutnik będzie obsługiwał 2 języki — język serwera użytego do trenowania LUIS (ten sam język jest również używany do tworzenia komunikatów wypowiadanych użytkownikowi), a także język, którym posługuje się użytkownik. Zmień `LANGUAGE` stałą w pliku nagłówkowym `config.h` na język, którym będzie posługiwał się użytkownik, i dodaj nową stałą o nazwie `SERVER_LANGUAGE` dla języka użytego do trenowania LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Zastąp `<user language>` nazwą ustawień regionalnych języka, którym będziesz się posługiwać, na przykład `fr-FR` dla języka francuskiego lub `zn-HK` dla kantońskiego.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pl/bing-translate.348aa796d6efe2a9.webp)

1. Dodaj klucz API i lokalizację usługi Translator poniżej `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Zastąp `<KEY>` kluczem API zasobu usługi Translator. Zastąp `<LOCATION>` lokalizacją używaną podczas tworzenia zasobu usługi Translator.

1. Dodaj adres URL wyzwalacza usługi Translator poniżej `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Zastąp `<URL>` adresem URL wyzwalacza HTTP `translate-text` w aplikacji funkcji. Będzie on taki sam jak wartość `TEXT_TO_TIMER_FUNCTION_URL`, z tym że zamiast nazwy funkcji `translate-text` będzie użyta nazwa `text-to-timer`.

1. Dodaj nowy plik do folderu `src` o nazwie `text_translator.h`.

1. Ten nowy plik `text_translator.h` nagłówkowy będzie zawierał klasę do tłumaczenia tekstu. Dodaj do niego poniższy kod, aby zadeklarować tę klasę:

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

    Deklaruje to klasę `TextTranslator` oraz jej instancję. Klasa ma jedno pole przechowujące klienta Wi-Fi.

1. W sekcji `public` tej klasy dodaj metodę tłumaczącą tekst:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Ta metoda przyjmuje język źródłowy i docelowy. Podczas obsługi mowy będzie ona tłumaczona z języka użytkownika na język serwera LUIS, a podczas udzielania odpowiedzi tłumaczenie będzie wykonywane z języka serwera LUIS na język użytkownika.

1. W tej metodzie dodaj kod tworzący treść żądania w formacie JSON, zawierającą tekst do przetłumaczenia i języki:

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

1. Poniżej dodaj następujący kod, aby wysłać treść żądania do aplikacji funkcji bezserwerowej:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Następnie dodaj kod pobierający odpowiedź:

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

1. Na koniec dodaj kod zamykający połączenie i zwracający przetłumaczony tekst:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Zadanie — tłumaczenie rozpoznanej mowy i odpowiedzi

1. Otwórz `main.cpp` plik.

1. Dodaj na początku pliku dyrektywę include dla `TextTranslator` pliku nagłówkowego klasy:

    ```cpp
    #include "text_translator.h"
    ```

1. Tekst wypowiadany po ustawieniu lub upływie czasu minutnika musi zostać przetłumaczony. Aby to zrobić, dodaj poniższy kod jako pierwszą linię funkcji `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Spowoduje to przetłumaczenie tekstu na język użytkownika.

1. W funkcji `processAudio` tekst jest pobierany z zarejestrowanego dźwięku za pomocą wywołania `String text = speechToText.convertSpeechToText();` . Po tym wywołaniu przetłumacz tekst:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Spowoduje to przetłumaczenie tekstu z języka użytkownika na język używany na serwerze.

1. Skompiluj ten kod, wgraj go na urządzenie Wio Terminal i przetestuj za pomocą monitora portu szeregowego. Gdy zobaczysz `Ready` na monitorze portu szeregowego, naciśnij przycisk C (ten po lewej stronie, najbliżej przełącznika zasilania), a następnie mów. Upewnij się, że aplikacja funkcji jest uruchomiona, i poproś o ustawienie minutnika w języku użytkownika — mówiąc samodzielnie w tym języku albo korzystając z aplikacji tłumaczącej.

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

> 💁 Ten kod znajdziesz w folderze [z kodem/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Twój wielojęzyczny program minutnika działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->