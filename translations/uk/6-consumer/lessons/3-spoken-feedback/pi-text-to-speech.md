# Текст у мовлення — Raspberry Pi

У цій частині уроку ви напишете код для перетворення тексту на мовлення за допомогою служби розпізнавання мовлення.

## Перетворення тексту на мовлення за допомогою служби розпізнавання мовлення

Текст можна надіслати до служби розпізнавання мовлення через REST API, щоб отримати аудіофайл, який можна відтворити на пристрої IoT. Запитуючи мовлення, потрібно вказати голос, оскільки мовлення можна створити різними голосами.

Для кожної мови доступний широкий вибір голосів. Щоб отримати список підтримуваних голосів для кожної мови, можна надіслати REST-запит до служби розпізнавання мовлення.

### Завдання — отримати голос

1. Відкрийте `smart-timer` проєкт у VS Code.

1. Додайте наведений нижче код перед `say` функцією, щоб запитати список голосів для певної мови:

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

    Цей код визначає функцію з назвою `get_voice` яка використовує службу розпізнавання мовлення, щоб отримати список голосів. Потім вона знаходить перший голос, що відповідає використовуваній мові.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Завдання — перетворити текст на мовлення

1. Нижче визначте константу для формату аудіо, який потрібно отримати зі служб розпізнавання мовлення. Запитувати аудіо можна в різних форматах.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Формат, який можна використовувати, залежить від вашого обладнання. Якщо виникають `Invalid sample rate` помилки під час відтворення аудіо, змініть це значення на інше. Список підтримуваних значень наведено в документації [REST API для перетворення тексту на мовлення на Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Вам потрібно використовувати формат аудіо `riff` , а спробувати можна такі значення: `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` і `riff-48khz-16bit-mono-pcm`.

1. Нижче оголосіть функцію з назвою `get_speech` яка перетворюватиме текст на мовлення за допомогою REST API служби розпізнавання мовлення:

    ```python
    def get_speech(text):
    ```

1. У функції `get_speech` визначте URL-адресу для виклику та заголовки для передавання:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Це налаштовує заголовки для використання згенерованого маркера доступу, встановлює тип вмісту SSML і визначає потрібний формат аудіо.

1. Нижче визначте SSML, який потрібно надіслати до REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Цей SSML задає мову та голос, а також текст для перетворення.

1. Нарешті, додайте в цю функцію код для виконання REST-запиту та повернення двійкових аудіоданих:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Завдання — відтворити аудіо

1. Під `get_speech` функцією визначте нову функцію для відтворення аудіо, отриманого у відповіді на виклик REST API:

    ```python
    def play_speech(speech):
    ```

1. Дані `speech` передані цій функції, будуть двійковими аудіоданими, отриманими від REST API. Скористайтеся таким кодом, щоб відкрити їх як WAV-файл і передати в PyAudio для відтворення:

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

    Цей код використовує потік PyAudio, як і під час захоплення аудіо. Різниця полягає в тому, що тут потік налаштований на виведення, а дані зчитуються з аудіоданих і передаються до потоку.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Замініть вміст функції `say` на наведений нижче:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Цей код перетворює текст на мовлення у вигляді двійкових аудіоданих і відтворює аудіо.

1. Запустіть програму та переконайтеся, що застосунок функції також працює. Встановіть кілька таймерів: ви почуєте голосове повідомлення про те, що таймер встановлено, а потім — ще одне повідомлення, коли час таймера вичерпається.

    Якщо виникають `Invalid sample rate` помилки, змініть `playback_format` як описано вище.

> 💁 Цей код можна знайти в каталозі [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) (папці).

😀 Вашу програму таймера успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->