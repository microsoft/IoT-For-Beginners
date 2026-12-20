# Tłumaczenie mowy — Raspberry Pi

W tej części lekcji napiszesz kod tłumaczący tekst za pomocą usługi Translator.

## Konwertowanie tekstu na mowę za pomocą usługi Translator

Interfejs REST API usługi Speech nie obsługuje bezpośredniego tłumaczenia. Zamiast tego możesz użyć usługi Translator do tłumaczenia tekstu wygenerowanego przez usługę zamiany mowy na tekst oraz tekstu wypowiadanej odpowiedzi. Ta usługa udostępnia interfejs REST API, którego możesz użyć do tłumaczenia tekstu.

### Zadanie — użycie zasobu Translator do tłumaczenia tekstu

1. Twój inteligentny minutnik będzie obsługiwać 2 języki — język serwera, którego użyto do trenowania LUIS (ten sam język jest również używany do tworzenia komunikatów odczytywanych użytkownikowi), oraz język, którym posługuje się użytkownik. Zaktualizuj `language` zmienną, aby wskazywała język, którym będzie posługiwał się użytkownik, i dodaj nową zmienną o nazwie `server_language` dla języka użytego do trenowania LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Zastąp `<user language>` nazwą lokalizacji języka, w którym będziesz mówić, na przykład `fr-FR` w przypadku francuskiego lub `zn-HK` w przypadku kantońskiego.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pl/bing-translate.348aa796d6efe2a9.webp)

1. Dodaj klucz interfejsu API Translator poniżej `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Zastąp `<key>` kluczem interfejsu API zasobu Translator.

1. Nad `say` funkcją zdefiniuj `translate_text` funkcję, która przetłumaczy tekst z języka serwera na język użytkownika:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Języki źródłowy i docelowy są przekazywane do tej funkcji — aplikacja musi konwertować mowę z języka użytkownika na język serwera podczas rozpoznawania mowy oraz z języka serwera na język użytkownika, gdy przekazuje ustną odpowiedź.

1. Wewnątrz tej funkcji zdefiniuj adres URL i nagłówki wywołania REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Adres URL tego interfejsu API nie zależy od lokalizacji; lokalizacja jest przekazywana w nagłówku. Klucz interfejsu API jest używany bezpośrednio, więc w przeciwieństwie do usługi Speech nie trzeba pobierać tokenu dostępu z interfejsu API wystawiającego tokeny.

1. Poniżej zdefiniuj parametry i treść żądania:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Obiekt `params` określa parametry przekazywane do wywołania interfejsu API, w tym języki źródłowy i docelowy. To wywołanie przetłumaczy tekst z języka `from` na język `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Wywołaj interfejs REST API i pobierz odpowiedź:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odpowiedź jest tablicą JSON zawierającą jeden element z tłumaczeniami. Ten element zawiera tablicę z tłumaczeniami wszystkich elementów przekazanych w treści żądania.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Zwróć `test` właściwość pierwszego tłumaczenia pierwszego elementu tablicy:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Zaktualizuj `while True` pętlę, aby przetłumaczyć tekst z wywołania na `convert_speech_to_text` z języka użytkownika na język serwera:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Ten kod wyświetla również w konsoli oryginalny tekst i jego tłumaczenie.

1. Zaktualizuj `say` funkcję, aby przetłumaczyć tekst do wypowiedzenia z języka serwera na język użytkownika:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Ten kod wyświetla również w konsoli oryginalny tekst i jego tłumaczenie.

1. Uruchom kod. Upewnij się, że aplikacja funkcji jest uruchomiona, i poproś o ustawienie minutnika w języku użytkownika — mówiąc samodzielnie w tym języku lub korzystając z aplikacji do tłumaczenia.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Ze względu na różne sposoby wyrażania tych samych rzeczy w różnych językach tłumaczenia mogą nieznacznie różnić się od przykładów podanych w LUIS. Jeśli tak się stanie, dodaj więcej przykładów w LUIS, ponownie wytrenuj model, a następnie opublikuj go ponownie.

> 💁 Ten kod znajdziesz w folderze [kodu/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Twój wielojęzyczny program minutnika działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->