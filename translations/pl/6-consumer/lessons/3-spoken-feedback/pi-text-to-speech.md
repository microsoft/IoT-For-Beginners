# Tekst na mowę — Raspberry Pi

W tej części lekcji napiszesz kod, który będzie zamieniać tekst na mowę za pomocą usługi rozpoznawania mowy.

## Zamiana tekstu na mowę za pomocą usługi rozpoznawania mowy

Tekst można wysłać do usługi rozpoznawania mowy za pomocą interfejsu API REST, aby otrzymać plik audio, który można odtworzyć na urządzeniu IoT. Podczas żądania wygenerowania mowy trzeba podać głos, ponieważ można ją generować przy użyciu różnych głosów.

Każdy język obsługuje wiele różnych głosów. Możesz wysłać żądanie REST do usługi rozpoznawania mowy, aby pobrać listę obsługiwanych głosów dla danego języka.

### Zadanie — pobierz głos

1. Otwórz `smart-timer` projekt w VS Code.

1. Dodaj poniższy kod przed `say` funkcją, aby zażądać listy głosów dla danego języka:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    Ten kod definiuje funkcję o nazwie `get_voice` która używa usługi rozpoznawania mowy do pobrania listy głosów. Następnie znajduje pierwszy głos pasujący do używanego języka.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Zadanie — zamień tekst na mowę

1. Poniżej zdefiniuj stałą określającą format audio, który ma zostać pobrany z usługi rozpoznawania mowy. Żądanie audio można wysłać w różnych formatach.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Dostępny format zależy od używanego sprzętu. Jeśli pojawią się `Invalid sample rate` błędy podczas odtwarzania dźwięku, zmień tę wartość na inną. Listę obsługiwanych wartości znajdziesz w [dokumentacji interfejsu API REST zamiany tekstu na mowę w Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Użyj formatu `riff` audio, a wartości, które warto wypróbować, to `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` oraz `riff-48khz-16bit-mono-pcm`.

1. Poniżej zadeklaruj funkcję o nazwie `get_speech` która będzie zamieniać tekst na mowę za pomocą interfejsu API REST usługi rozpoznawania mowy:

    ```python
    def get_speech(text):
    ```

1. W `get_speech` funkcji zdefiniuj adres URL wywołania oraz nagłówki do przekazania:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Ten kod ustawia nagłówki, aby używać wygenerowanego tokenu dostępu, określa zawartość jako SSML i definiuje wymagany format audio.

1. Poniżej zdefiniuj kod SSML, który zostanie wysłany do interfejsu API REST:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Ten kod SSML ustawia język i głos, a także tekst do zamiany.

1. Na koniec dodaj w tej funkcji kod, który wyśle żądanie REST i zwróci binarne dane audio:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Zadanie — odtwórz dźwięk

1. Poniżej `get_speech` funkcji zdefiniuj nową funkcję, która odtworzy dźwięk zwrócony przez wywołanie interfejsu API REST:

    ```python
    def play_speech(speech):
    ```

1. Dane `speech` przekazane do tej funkcji będą binarnymi danymi audio zwróconymi przez interfejs API REST. Użyj poniższego kodu, aby otworzyć je jako plik wave i przekazać do PyAudio w celu odtworzenia dźwięku:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    Ten kod używa strumienia PyAudio, tak jak podczas przechwytywania dźwięku. Różnica polega na tym, że tutaj strumień jest ustawiony jako wyjściowy, a dane są odczytywane z danych audio i przesyłane do strumienia.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Zastąp zawartość `say` funkcji poniższym kodem:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Ten kod zamienia tekst na mowę w postaci binarnych danych audio, a następnie odtwarza dźwięk.

1. Uruchom aplikację i upewnij się, że aplikacja funkcji również jest uruchomiona. Ustaw kilka timerów. Usłyszysz wypowiedź informującą o ustawieniu timera, a następnie kolejną wypowiedź, gdy timer dobiegnie końca.

    Jeśli pojawią się `Invalid sample rate` błędy, zmień `playback_format` zgodnie z powyższym opisem.

> 💁 Ten kod znajdziesz w folderze [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Program timera działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->