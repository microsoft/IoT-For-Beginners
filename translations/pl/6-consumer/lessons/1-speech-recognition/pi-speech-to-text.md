# Mowa na tekst — Raspberry Pi

W tej części lekcji napiszesz kod, który zamieni mowę z nagranego dźwięku na tekst za pomocą usługi rozpoznawania mowy.

## Wysyłanie dźwięku do usługi rozpoznawania mowy

Dźwięk można wysłać do usługi rozpoznawania mowy za pomocą interfejsu REST API. Aby skorzystać z tej usługi, najpierw musisz poprosić o token dostępu, a następnie użyć go do uzyskania dostępu do REST API. Tokeny dostępu wygasają po 10 minutach, dlatego kod powinien regularnie o nie prosić, aby zawsze były aktualne.

### Zadanie — uzyskanie tokenu dostępu

1. Otwórz `smart-timer` projekt na swoim Pi.

1. Usuń `play_audio` funkcję. Nie jest już potrzebna, ponieważ nie chcesz, aby inteligentny timer powtarzał to, co zostało powiedziane.

1. Dodaj następujący import na początku pliku `app.py` :

    ```python
    import requests
    ```

1. Dodaj następujący kod przed pętlą `while True` , aby zadeklarować ustawienia usługi rozpoznawania mowy:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Zastąp `<key>` kluczem API zasobu usługi rozpoznawania mowy. Zastąp `<location>` lokalizacją wybraną podczas tworzenia zasobu usługi rozpoznawania mowy.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Poniżej dodaj następującą funkcję, która pobierze token dostępu:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Ta funkcja wywołuje punkt końcowy wystawiający token i przekazuje klucz API w nagłówku. Wywołanie zwraca token dostępu, którego można użyć do wywoływania usług rozpoznawania mowy.

1. Poniżej zadeklaruj funkcję, która za pomocą REST API zamieni mowę z nagranego dźwięku na tekst:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Wewnątrz tej funkcji skonfiguruj adres URL REST API i nagłówki:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Tworzy to adres URL na podstawie lokalizacji zasobu usług rozpoznawania mowy. Następnie uzupełnia nagłówki tokenem dostępu z funkcji `get_access_token` , a także częstotliwością próbkowania używaną do nagrywania dźwięku. Na koniec definiuje parametry przekazywane wraz z adresem URL, zawierające informację o języku nagrania.

1. Poniżej dodaj następujący kod, aby wywołać REST API i pobrać tekst:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Ten kod wywołuje adres URL i dekoduje wartość JSON zwróconą w odpowiedzi. Wartość `RecognitionStatus` w odpowiedzi wskazuje, czy wywołanie poprawnie przekształciło mowę na tekst. Jeśli jest to `Success` , funkcja zwraca tekst; w przeciwnym razie zwraca pusty ciąg.

1. Nad `while True:` pętlą zdefiniuj funkcję przetwarzającą tekst zwrócony przez usługę zamiany mowy na tekst. Na razie funkcja będzie po prostu wyświetlać tekst w konsoli.

    ```python
    def process_text(text):
        print(text)
    ```

1. Na koniec zastąp wywołanie `play_audio` w `while True` pętli wywołaniem `convert_speech_to_text` funkcji, przekazując tekst do `process_text` funkcji:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Uruchom kod. Naciśnij przycisk i mów do mikrofonu. Gdy skończysz, zwolnij przycisk. Dźwięk zostanie zamieniony na tekst, który pojawi się w konsoli.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Wypróbuj różne rodzaje zdań, w tym zdania zawierające słowa, które brzmią tak samo, ale mają różne znaczenia. Jeśli na przykład mówisz po angielsku, powiedz „I want to buy two bananas and an apple too” i zwróć uwagę, że na podstawie kontekstu, a nie tylko brzmienia, system dobierze właściwe słowa to, two i too.

> 💁 Ten kod znajdziesz w folderze [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Program zamieniający mowę na tekst działa poprawnie!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->