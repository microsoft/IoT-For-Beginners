# Преобразуване на текст в реч – виртуално IoT устройство

В тази част на урока ще напишете код за преобразуване на текст в реч чрез услугата за реч.

## Преобразуване на текст в реч

SDK за услугите за реч, който използвахте в предишния урок за преобразуване на реч в текст, може да се използва и за преобразуване на текст обратно в реч. Когато заявявате генериране на реч, трябва да посочите гласа, който да се използва, тъй като речта може да бъде генерирана с различни гласове.

Всеки език поддържа набор от различни гласове и можете да получите списъка с поддържаните гласове за всеки език от SDK за услугите за реч.

### Задача – преобразуване на текст в реч

1. Отворете `smart-timer` проекта във VS Code и се уверете, че виртуалната среда е активирана в терминала.

1. Импортирайте `SpeechSynthesizer` от пакета `azure.cognitiveservices.speech` като го добавите към съществуващите импортирания:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Над `say` функцията създайте конфигурация за реч, която да използвате със синтезатора на реч:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Тук се използват същият API ключ, местоположение и език, които бяха използвани от разпознавателя.

1. Под това добавете следния код, за да получите глас и да го зададете в конфигурацията за реч:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Това извлича списък с всички налични гласове, а след това намира първия глас, който съответства на използвания език.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Актуализирайте съдържанието на `say` функцията, за да генерирате SSML за отговора:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Под това спрете разпознаването на реч, произнесете SSML, след което стартирайте разпознаването отново:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Разпознаването се спира, докато текстът се произнася, за да не бъде засечено съобщението за стартиране на таймера, изпратено до LUIS и евентуално разтълкувано като заявка за задаване на нов таймер.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Стартирайте приложението и се уверете, че приложението за функции също работи. Задайте няколко таймера и ще чуете гласово съобщение, че таймерът е зададен, а след това и друго гласово съобщение, когато таймерът изтече.

> 💁 Можете да намерите този код в папката [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Програмата ви за таймер работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->