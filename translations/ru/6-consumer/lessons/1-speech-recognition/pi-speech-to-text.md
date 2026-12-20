# Распознавание речи — Raspberry Pi

В этой части урока вы напишете код для преобразования речи из записанного аудио в текст с помощью службы распознавания речи.

## Отправка аудио в службу распознавания речи

Аудио можно отправить в службу распознавания речи через REST API. Чтобы воспользоваться службой, сначала нужно запросить токен доступа, а затем использовать его для обращения к REST API. Срок действия токенов доступа истекает через 10 минут, поэтому код должен регулярно запрашивать новые токены, чтобы они всегда были актуальными.

### Задание — получение токена доступа

1. Откройте `smart-timer` проект на Raspberry Pi.

1. Удалите `play_audio` функцию. Теперь она не нужна, поскольку вам не нужно, чтобы умный таймер повторял за вами сказанное.

1. Добавьте следующий импорт в начало `app.py` файла:

    ```python
    import requests
    ```

1. Добавьте следующий код перед `while True` циклом, чтобы объявить параметры службы распознавания речи:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Замените `<key>` на ключ API ресурса службы распознавания речи. Замените `<location>` на расположение, которое вы указали при создании ресурса службы распознавания речи.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Ниже добавьте следующую функцию для получения токена доступа:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Эта функция обращается к конечной точке выдачи токенов и передаёт ключ API в заголовке. В ответ возвращается токен доступа, который можно использовать для вызова службы распознавания речи.

1. Ниже объявите функцию для преобразования речи из записанного аудио в текст с помощью REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Внутри этой функции задайте URL и заголовки для REST API:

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

    Здесь формируется URL с использованием расположения ресурса службы распознавания речи. Затем в заголовки добавляется токен доступа из функции `get_access_token` и частота дискретизации, использованная при записи аудио. Наконец, определяются параметры, передаваемые вместе с URL и содержащие язык, на котором произносится речь.

1. Ниже добавьте следующий код для вызова REST API и получения текста:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Этот код обращается по URL и декодирует значение JSON из ответа. Значение `RecognitionStatus` в ответе указывает, удалось ли преобразовать речь в текст. Если значение равно `Success` функция возвращает текст, в противном случае — пустую строку.

1. Перед `while True:` циклом определите функцию для обработки текста, возвращённого службой распознавания речи. Пока эта функция будет просто выводить текст в консоль.

    ```python
    def process_text(text):
        print(text)
    ```

1. Наконец, замените вызов `play_audio` в `while True` цикле вызовом функции `convert_speech_to_text` и передайте текст в функцию `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Запустите код. Нажмите кнопку и говорите в микрофон. Закончив, отпустите кнопку — аудио преобразуется в текст, который будет выведен в консоль.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Попробуйте произносить разные предложения, в том числе такие, где слова звучат одинаково, но имеют разные значения. Например, если вы говорите по-английски, скажите: «I want to buy two bananas and an apple too» и обратите внимание, как контекст помогает выбрать правильные варианты to, two и too, а не только их звучание.

> 💁 Этот код можно найти в папке [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Ваша программа преобразования речи в текст работает!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->