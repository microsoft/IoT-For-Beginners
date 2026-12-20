# Текст към реч — Raspberry Pi

В тази част на урока ще напишете код за преобразуване на текст в реч с помощта на услугата за преобразуване на реч.

## Преобразуване на текст в реч с помощта на услугата за преобразуване на реч

Текстът може да бъде изпратен до услугата за преобразуване на реч чрез REST API, за да получите аудиофайл, който може да се възпроизведе на вашето IoT устройство. Когато заявявате реч, трябва да посочите гласа, който да се използва, тъй като речта може да бъде генерирана с различни гласове.

Всеки език поддържа набор от различни гласове и можете да изпратите REST заявка до услугата за преобразуване на реч, за да получите списъка с поддържаните гласове за всеки език.

### Задача — получаване на глас

1. Отворете `smart-timer` проекта във VS Code.

1. Добавете следния код над `say` функцията, за да заявите списъка с гласове за даден език:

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

    Този код дефинира функция, наречена `get_voice` която използва услугата за преобразуване на реч, за да получи списък с гласове. След това намира първия глас, който съответства на използвания език.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Задача — преобразуване на текст в реч

1. По-долу дефинирайте константа за аудиоформата, който да бъде получен от услугата за преобразуване на реч. Когато заявявате аудио, можете да избирате измежду различни формати.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Форматът, който можете да използвате, зависи от хардуера ви. Ако получите `Invalid sample rate` грешки при възпроизвеждане на аудиото, променете тази стойност на друга. Списъкът с поддържаните стойности е в [документацията за REST API за преобразуване на текст в реч в Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Трябва да използвате `riff` аудиоформат, а стойностите, които да изпробвате, са `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` и `riff-48khz-16bit-mono-pcm`.

1. По-долу декларирайте функция, наречена `get_speech` която преобразува текст в реч с помощта на REST API на услугата за преобразуване на реч:

    ```python
    def get_speech(text):
    ```

1. Във `get_speech` функцията дефинирайте URL адреса, към който да се изпрати заявката, и заглавките, които да се предадат:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Тук заглавките се задават така, че да използват генериран токен за достъп, да задават съдържанието като SSML и да определят необходимия аудиоформат.

1. По-долу дефинирайте SSML, който да изпратите към REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Този SSML задава езика и гласа, които да се използват, както и текста за преобразуване.

1. Накрая добавете код към тази функция, за да изпратите REST заявката и да върнете двоичните аудиоданни:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Задача — възпроизвеждане на аудиото

1. Под `get_speech` функцията дефинирайте нова функция за възпроизвеждане на аудиото, върнато от REST API заявката:

    ```python
    def play_speech(speech):
    ```

1. Параметърът `speech` предаден на тази функция ще съдържа двоичните аудиоданни, върнати от REST API. Използвайте следния код, за да отворите данните като wave файл и да ги предадете на PyAudio за възпроизвеждане:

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

    Този код използва поток от PyAudio, също както при заснемането на аудио. Разликата е, че тук потокът е зададен като изходен, а данните се четат от аудиоданните и се изпращат към потока.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Заменете съдържанието на `say` функцията със следното:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Този код преобразува текста в двоични аудиоданни и възпроизвежда аудиото.

1. Стартирайте приложението и се уверете, че приложението за функции също работи. Задайте няколко таймера и ще чуете гласово съобщение, че таймерът е зададен, а след това — друго гласово съобщение, когато времето му изтече.

    Ако получите `Invalid sample rate` грешки, променете `playback_format` както е описано по-горе.

> 💁 Можете да намерите този код в папката [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Програмата ви за таймери работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->