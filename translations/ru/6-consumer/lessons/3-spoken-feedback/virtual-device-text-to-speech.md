# Преобразование текста в речь — виртуальное IoT-устройство

В этой части урока вы напишете код для преобразования текста в речь с помощью службы распознавания речи.

## Преобразование текста в речь

Пакет SDK службы распознавания речи, который вы использовали на прошлом уроке для преобразования речи в текст, можно использовать и для преобразования текста обратно в речь. При запросе речи необходимо указать голос, поскольку речь можно генерировать разными голосами.

Для каждого языка поддерживается несколько голосов. Список поддерживаемых голосов для каждого языка можно получить с помощью пакета SDK службы распознавания речи.

### Задание — преобразовать текст в речь

1. Откройте проект `smart-timer` в VS Code и убедитесь, что виртуальная среда активирована в терминале.

1. Импортируйте `SpeechSynthesizer` из пакета `azure.cognitiveservices.speech` добавив его к существующим импортам:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Над `say` функцией создайте конфигурацию речи для использования с синтезатором речи:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Здесь используются тот же ключ API, расположение и язык, что и для распознавателя.

1. Ниже добавьте следующий код, чтобы получить голос и задать его в конфигурации речи:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Этот код получает список всех доступных голосов, а затем находит первый голос, соответствующий используемому языку.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Обновите содержимое функции `say` для генерации SSML для ответа:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Ниже остановите распознавание речи, произнесите текст в формате SSML, а затем снова запустите распознавание:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Распознавание останавливается на время произнесения текста, чтобы объявление о запуске таймера не было обнаружено, отправлено в LUIS и, возможно, интерпретировано как запрос на установку нового таймера.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Запустите приложение и убедитесь, что приложение-функция тоже работает. Установите несколько таймеров: вы услышите голосовое сообщение о том, что таймер установлен, а затем ещё одно — когда время таймера истечёт.

> 💁 Этот код можно найти в [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) папке.

😀 Ваша программа с таймером работает!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->