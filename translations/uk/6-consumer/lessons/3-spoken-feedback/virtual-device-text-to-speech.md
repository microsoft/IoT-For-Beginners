# Перетворення тексту на мовлення — віртуальний пристрій IoT

У цій частині уроку ви напишете код для перетворення тексту на мовлення за допомогою служби мовлення.

## Перетворення тексту на мовлення

Пакет SDK служб мовлення, який ви використовували на попередньому уроці для перетворення мовлення на текст, можна використовувати й для перетворення тексту на мовлення. Запитуючи синтез мовлення, потрібно вказати голос, оскільки мовлення можна згенерувати різними голосами.

Для кожної мови доступний набір різних голосів. Список підтримуваних голосів для кожної мови можна отримати з пакета SDK служб мовлення.

### Завдання — перетворити текст на мовлення

1. Відкрийте `smart-timer` проєкт у VS Code та переконайтеся, що в терміналі активовано віртуальне середовище.

1. Імпортуйте `SpeechSynthesizer` із пакета `azure.cognitiveservices.speech` і додайте його до наявних імпортів:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Над `say` функцією створіть конфігурацію мовлення для використання із синтезатором мовлення:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Тут використовуються той самий ключ API, розташування й мова, що й для розпізнавача.

1. Нижче додайте такий код, щоб отримати голос і встановити його в конфігурації мовлення:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Цей код отримує список усіх доступних голосів, а потім знаходить перший голос, який відповідає мові, що використовується.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Оновіть вміст `say` функції, щоб згенерувати SSML для відповіді:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Нижче зупиніть розпізнавання мовлення, озвучте SSML, а потім знову запустіть розпізнавання:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Розпізнавання зупиняється під час озвучення тексту, щоб оголошення про запуск таймера не було виявлено, надіслано до LUIS і, можливо, інтерпретовано як запит на встановлення нового таймера.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Запустіть програму й переконайтеся, що застосунок-функція також працює. Установіть кілька таймерів: ви почуєте голосову відповідь про те, що таймер установлено, а потім — ще одну голосову відповідь, коли таймер спрацює.

> 💁 Цей код можна знайти в папці [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Вашу програму-таймер успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->