# Konwersja mowy na tekst — wirtualne urządzenie IoT

W tej części lekcji napiszesz kod, który za pomocą usługi rozpoznawania mowy zamieni mowę zarejestrowaną przez mikrofon na tekst.

## Konwersja mowy na tekst

W systemach Windows, Linux i macOS można używać pakietu SDK usług rozpoznawania mowy dla języka Python do nasłuchiwania mikrofonu i zamieniania wykrytej mowy na tekst. Pakiet będzie nasłuchiwać bez przerwy, wykrywać poziom dźwięku i wysyłać mowę do konwersji na tekst, gdy poziom dźwięku spadnie, na przykład pod koniec wypowiedzi.

### Zadanie — konwersja mowy na tekst

1. Utwórz na komputerze nową aplikację w języku Python w folderze o nazwie `smart-timer` z pojedynczym plikiem o nazwie `app.py` oraz środowiskiem wirtualnym Pythona.

1. Zainstaluj pakiet Pip dla usług rozpoznawania mowy. Upewnij się, że instalujesz go z terminala, w którym aktywowano środowisko wirtualne.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Jeśli pojawi się następujący błąd:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Musisz zaktualizować Pip. Wykonaj to za pomocą następującego polecenia, a następnie ponownie spróbuj zainstalować pakiet
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Dodaj następujące instrukcje importu do pliku `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Importuje to klasy używane do rozpoznawania mowy.

1. Dodaj następujący kod, aby zadeklarować konfigurację:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Zastąp `<key>` kluczem API usługi rozpoznawania mowy. Zastąp `<location>` lokalizacją użytą podczas tworzenia zasobu usługi rozpoznawania mowy.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Dodaj następujący kod, aby utworzyć obiekt rozpoznawania mowy:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Obiekt rozpoznawania mowy działa w wątku działającym w tle, nasłuchując dźwięku i zamieniając zawartą w nim mowę na tekst. Tekst można pobrać za pomocą funkcji wywołania zwrotnego — funkcji, którą definiujesz i przekazujesz do obiektu rozpoznawania. Za każdym razem, gdy zostanie wykryta mowa, wywoływana jest ta funkcja. Dodaj następujący kod, aby zdefiniować funkcję wywołania zwrotnego i przekazać ją do obiektu rozpoznawania, a także zdefiniować funkcję przetwarzającą tekst i zapisującą go w konsoli:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Obiekt rozpoznawania zaczyna nasłuchiwać dopiero po jego jawnym uruchomieniu. Dodaj następujący kod, aby rozpocząć rozpoznawanie. Działa ono w tle, dlatego aplikacja będzie również potrzebować nieskończonej pętli z uśpieniem, aby pozostać uruchomiona.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Uruchom tę aplikację. Mów do mikrofonu, a dźwięk zamieniony na tekst zostanie wyświetlony w konsoli.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Wypróbuj różne rodzaje zdań, w tym zdania zawierające słowa, które brzmią tak samo, ale mają różne znaczenia. Na przykład, jeśli mówisz po angielsku, powiedz „I want to buy two bananas and an apple too” i zwróć uwagę, że na podstawie kontekstu, a nie tylko brzmienia słów, zostaną użyte właściwe formy to, two i too.

> 💁 Ten kod znajdziesz w folderze [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Twój program do konwersji mowy na tekst działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->