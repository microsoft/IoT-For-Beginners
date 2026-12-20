# Перевод речи — Raspberry Pi

В этой части урока вы напишете код для перевода текста с помощью службы Translator.

## Преобразование текста в речь с помощью службы Translator

REST API службы распознавания речи не поддерживает прямой перевод. Вместо этого можно использовать службу Translator для перевода текста, полученного службой преобразования речи в текст, а также текста произносимого ответа. У этой службы есть REST API, который можно использовать для перевода текста.

### Задание — использовать ресурс Translator для перевода текста

1. В вашем умном таймере будут заданы два языка: язык сервера, на котором обучали LUIS (тот же язык также используется для создания сообщений, произносимых пользователю), и язык, на котором говорит пользователь. Измените `language` переменную так, чтобы она указывала язык, на котором будет говорить пользователь, и добавьте новую переменную с именем `server_language` для языка, на котором обучали LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Замените `<user language>` на имя локали языка, на котором вы будете говорить, например `fr-FR` для французского или `zn-HK` для кантонского.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ru/bing-translate.348aa796d6efe2a9.webp)

1. Добавьте ключ API Translator ниже `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Замените `<key>` ключом API ресурса службы Translator.

1. Перед `say` функцией определите функцию `translate_text` для перевода текста с языка сервера на язык пользователя:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Языки источника и назначения передаются этой функции. Ваше приложение должно преобразовывать речь с языка пользователя на язык сервера при распознавании речи, а при предоставлении голосовой обратной связи — с языка сервера на язык пользователя.

1. Внутри этой функции задайте URL-адрес и заголовки для вызова REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-адрес этого API не зависит от расположения; расположение передаётся в заголовке. Ключ API используется напрямую, поэтому, в отличие от службы распознавания речи, получать токен доступа от API выдачи токенов не нужно.

1. Ниже задайте параметры и тело запроса:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Объект `params` задаёт параметры для вызова API, включая языки источника и назначения. Этот вызов переведёт текст с `from` языка на `to` язык.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Вызовите REST API и получите ответ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Ответ представляет собой массив JSON с одним элементом, содержащим переводы. В этом элементе есть массив с переводами всех элементов, переданных в теле запроса.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Верните свойство `test` из первого перевода первого элемента массива:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Обновите `while True` цикл, чтобы переводить текст из вызова `convert_speech_to_text` с языка пользователя на язык сервера:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Этот код также выводит исходный и переведённый варианты текста в консоль.

1. Обновите `say` функцию, чтобы переводить произносимый текст с языка сервера на язык пользователя:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Этот код также выводит исходный и переведённый варианты текста в консоль.

1. Запустите код. Убедитесь, что приложение-функция запущено, и запросите таймер на языке пользователя: произнесите фразу сами на этом языке или воспользуйтесь приложением для перевода.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Из-за различий в том, как выражают одну и ту же мысль на разных языках, перевод может немного отличаться от примеров, которые вы добавили в LUIS. В этом случае добавьте в LUIS дополнительные примеры, переобучите модель и опубликуйте её заново.

> 💁 Этот код можно найти в папке [код/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Ваша программа таймера с поддержкой нескольких языков успешно работает!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->