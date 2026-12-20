# Tłumaczenie mowy — wirtualne urządzenie IoT

W tej części lekcji napiszesz kod, który przetłumaczy mowę podczas konwertowania jej na tekst za pomocą usługi mowy, a następnie przetłumaczy tekst za pomocą usługi Translator przed wygenerowaniem wypowiedzi.

## Używanie usługi mowy do tłumaczenia mowy

Usługa mowy może przetwarzać mowę nie tylko przez konwertowanie jej na tekst w tym samym języku, ale także przez tłumaczenie wyniku na inne języki.

### Zadanie — użyj usługi mowy do tłumaczenia mowy

1. Otwórz `smart-timer` projekt w VS Code i upewnij się, że środowisko wirtualne jest załadowane w terminalu.

1. Dodaj poniższe instrukcje importu pod istniejącymi importami:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Importuje to klasy używane do tłumaczenia mowy oraz bibliotekę `requests` która zostanie użyta do wywołania usługi Translator w dalszej części tej lekcji.

1. Twój inteligentny minutnik będzie mieć ustawione 2 języki — język serwera użytego do trenowania LUIS ((ten sam język jest również używany do tworzenia komunikatów wypowiadanych użytkownikowi)), a także język, którym posługuje się użytkownik. Zaktualizuj `language` zmienną, aby wskazywała język, którym będzie posługiwać się użytkownik, i dodaj nową zmienną o nazwie `server_language` dla języka używanego do trenowania LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Zastąp `<user language>` nazwą ustawień regionalnych języka, w którym będziesz mówić, na przykład `fr-FR` dla języka francuskiego lub `zn-HK` dla kantońskiego.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pl/bing-translate.348aa796d6efe2a9.webp)

1. Zastąp deklaracje `recognizer_config` i `recognizer` poniższym kodem:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Tworzy to konfigurację tłumaczenia, która rozpoznaje mowę w języku użytkownika i tworzy tłumaczenia na język użytkownika oraz język serwera. Następnie używa tej konfiguracji do utworzenia rozpoznawacza tłumaczeń — rozpoznawacza mowy, który może tłumaczyć wynik rozpoznawania mowy na wiele języków.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Zaktualizuj `recognized` funkcję, zastępując całą jej zawartość poniższym kodem:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Ten kod sprawdza, czy zdarzenie rozpoznania zostało wywołane w wyniku przetłumaczenia mowy (to zdarzenie może wystąpić również w innych sytuacjach, na przykład gdy mowa zostanie rozpoznana, ale nieprzetłumaczona). Jeśli mowa została przetłumaczona, kod znajduje tłumaczenie w słowniku `args.result.translations` odpowiadające językowi serwera.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Uruchom ten kod, aby przetestować tłumaczenia. Upewnij się, że aplikacja funkcji jest uruchomiona, i poproś o ustawienie minutnika w języku użytkownika — mówiąc samodzielnie w tym języku lub korzystając z aplikacji do tłumaczenia.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Tłumaczenie tekstu za pomocą usługi Translator

Usługa mowy nie obsługuje tłumaczenia tekstu z powrotem na mowę. Zamiast tego możesz użyć usługi Translator do przetłumaczenia tekstu. Ta usługa udostępnia interfejs API REST, którego możesz użyć do przetłumaczenia tekstu.

### Zadanie — użyj zasobu Translator do tłumaczenia tekstu

1. Dodaj klucz API usługi Translator poniżej `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Zastąp `<key>` kluczem API zasobu usługi Translator.

1. Powyżej funkcji `say` zdefiniuj funkcję `translate_text` służącą do tłumaczenia tekstu z języka serwera na język użytkownika:

    ```python
    def translate_text(text):
    ```

1. Wewnątrz tej funkcji zdefiniuj adres URL i nagłówki wywołania interfejsu API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Adres URL tego interfejsu API nie zależy od lokalizacji. Lokalizacja jest przekazywana w nagłówku. Klucz API jest używany bezpośrednio, więc w przeciwieństwie do usługi mowy nie trzeba pobierać tokenu dostępu z interfejsu API wystawcy tokenów.

1. Poniżej zdefiniuj parametry i treść żądania:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Obiekt `params` określa parametry przekazywane do wywołania interfejsu API, podając język źródłowy i docelowy. To wywołanie przetłumaczy tekst z języka `from` na język `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Wywołaj interfejs API REST i pobierz odpowiedź:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odpowiedź jest tablicą JSON zawierającą jeden element z tłumaczeniami. Ten element zawiera tablicę z tłumaczeniami wszystkich elementów przekazanych w treści żądania.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Zwróć właściwość `test` pierwszego tłumaczenia z pierwszego elementu tablicy:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Zaktualizuj `say` funkcję, aby przetłumaczyć tekst, który ma zostać wypowiedziany przed wygenerowaniem SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Ten kod wyświetla również w konsoli oryginalny tekst i jego tłumaczenie.

1. Uruchom kod. Upewnij się, że aplikacja funkcji jest uruchomiona, i poproś o ustawienie minutnika w języku użytkownika — mówiąc samodzielnie w tym języku lub korzystając z aplikacji do tłumaczenia.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Ze względu na różnice w sposobie wyrażania różnych treści w poszczególnych językach tłumaczenia mogą nieznacznie różnić się od przykładów podanych w LUIS. Jeśli tak się stanie, dodaj więcej przykładów do LUIS, ponownie wytrenuj model, a następnie opublikuj go ponownie.

> 💁 Ten kod znajdziesz w folderze [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Twój program wielojęzycznego minutnika działa!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->