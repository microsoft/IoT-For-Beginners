# Преобразование текста в речь — Raspberry Pi

В этой части урока вы напишете код для преобразования текста в речь с помощью службы распознавания речи.

## Преобразование текста в речь с помощью службы распознавания речи

Текст можно отправить в службу распознавания речи через REST API и получить аудиофайл, который можно воспроизвести на устройстве Интернета вещей. При запросе речи нужно указать голос: речь можно синтезировать разными голосами.

Для каждого языка доступно несколько голосов. Чтобы получить список поддерживаемых голосов для каждого языка, можно отправить REST-запрос к службе распознавания речи.

### Задание — получить голос

1. Откройте `smart-timer` проект в VS Code.

1. Добавьте следующий код перед `say` функцией, чтобы запросить список голосов для языка:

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

    Этот код определяет функцию с именем `get_voice` которая использует службу распознавания речи для получения списка голосов. Затем она находит первый голос, соответствующий используемому языку.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Задание — преобразовать текст в речь

1. Ниже задайте константу для формата аудио, которое будет получено от службы распознавания речи. При запросе аудио можно выбрать один из нескольких форматов.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Доступный формат зависит от вашего оборудования. Если при воспроизведении аудио возникают `Invalid sample rate` ошибки, измените значение на другое. Список поддерживаемых значений приведён в [документации по REST API преобразования текста в речь на Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Вам потребуется использовать формат `riff` аудио, а попробовать можно значения `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` и `riff-48khz-16bit-mono-pcm`.

1. Ниже объявите функцию с именем `get_speech` которая будет преобразовывать текст в речь с помощью REST API службы распознавания речи:

    ```python
    def get_speech(text):
    ```

1. В функции `get_speech` задайте URL-адрес для вызова и заголовки для передачи:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    В этом наборе задаются заголовки для использования сгенерированного токена доступа, указания SSML в качестве содержимого и требуемого формата аудио.

1. Ниже определите SSML для отправки через REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Этот SSML задаёт язык и голос, а также текст для преобразования.

1. Наконец, добавьте в эту функцию код для выполнения REST-запроса и возврата двоичных аудиоданных:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Задание — воспроизвести аудио

1. Ниже функции `get_speech` определите новую функцию для воспроизведения аудио, возвращённого вызовом REST API:

    ```python
    def play_speech(speech):
    ```

1. Данные `speech` переданные этой функции, будут двоичными аудиоданными, возвращёнными из REST API. Используйте следующий код, чтобы открыть их как WAV-файл и передать в PyAudio для воспроизведения:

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

    В этом коде используется поток PyAudio, как и при захвате аудио. Разница в том, что здесь поток настроен на вывод, а аудиоданные считываются и передаются в поток.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Замените содержимое функции `say` следующим кодом:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Этот код преобразует текст в двоичные аудиоданные и воспроизводит аудио.

1. Запустите приложение и убедитесь, что приложение-функция тоже запущено. Установите несколько таймеров: вы услышите голосовое сообщение о том, что таймер установлен, а затем ещё одно — когда время таймера истечёт.

    Если возникают `Invalid sample rate` ошибки, измените `playback_format` как описано выше.

> 💁 Этот код можно найти в папке [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Программа таймера успешно выполнена!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->