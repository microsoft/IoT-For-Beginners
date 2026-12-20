# Tekst na mowę — wirtualne urządzenie IoT

W tej części lekcji napiszesz kod, który będzie przekształcać tekst na mowę za pomocą usługi mowy.

## Przekształcanie tekstu na mowę

Pakiet SDK usług mowy, którego użyto w poprzedniej lekcji do przekształcania mowy na tekst, może również przekształcać tekst z powrotem na mowę. Podczas żądania wygenerowania mowy trzeba podać głos, który ma zostać użyty, ponieważ mowę można generować przy użyciu różnych głosów.

Każdy język obsługuje wiele różnych głosów. Listę głosów obsługiwanych w każdym języku można pobrać za pomocą pakietu SDK usług mowy.

### Zadanie — przekształcanie tekstu na mowę

1. Otwórz `smart-timer` projekt w VS Code i upewnij się, że środowisko wirtualne jest aktywne w terminalu.

1. Zaimportuj `SpeechSynthesizer` z pakietu `azure.cognitiveservices.speech` dodając go do istniejących instrukcji importu:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Nad `say` utwórz konfigurację mowy do użycia z syntezatorem mowy:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    W tym miejscu używane są ten sam klucz API, lokalizacja i język co w przypadku modułu rozpoznawania mowy.

1. Poniżej dodaj następujący kod, aby pobrać głos i ustawić go w konfiguracji mowy:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Pobiera on listę wszystkich dostępnych głosów, a następnie wybiera pierwszy głos odpowiadający używanemu językowi.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Zaktualizuj zawartość funkcji `say` tak, aby generowała SSML dla odpowiedzi:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Poniżej zatrzymaj rozpoznawanie mowy, wypowiedz tekst SSML, a następnie ponownie uruchom rozpoznawanie:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Rozpoznawanie zostaje zatrzymane na czas wypowiadania tekstu, aby komunikat o uruchomieniu minutnika nie został wykryty, wysłany do LUIS i ewentualnie zinterpretowany jako żądanie ustawienia nowego minutnika.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Uruchom aplikację i upewnij się, że aplikacja funkcji również działa. Ustaw kilka minutników — usłyszysz wypowiedziany komunikat potwierdzający ustawienie minutnika, a po jego upływie kolejny komunikat głosowy.

> 💁 Ten kod znajdziesz w folderze [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Program minutnika działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->