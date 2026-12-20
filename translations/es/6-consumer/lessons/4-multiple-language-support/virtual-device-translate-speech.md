# Traducir voz - Dispositivo IoT virtual

En esta parte de la lección, escribirás código para traducir voz al convertirla en texto mediante el servicio de voz y, luego, traducir el texto con el servicio Translator antes de generar una respuesta hablada.

## Usar el servicio de voz para traducir voz

El servicio de voz puede recibir voz y no solo convertirla en texto en el mismo idioma, sino también traducir el resultado a otros idiomas.

### Tarea: usar el servicio de voz para traducir voz

1. Abre el `smart-timer` proyecto en VS Code y asegúrate de que el entorno virtual esté cargado en el terminal.

1. Agrega las siguientes instrucciones de importación debajo de las importaciones existentes:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Esto importa las clases que se usan para traducir voz y una `requests` biblioteca que se usará más adelante en esta lección para realizar una llamada al servicio Translator.

1. El temporizador inteligente tendrá 2 idiomas configurados: el idioma del servidor que se usó para entrenar LUIS (el mismo idioma también se usa para crear los mensajes que se reproducirán al usuario), y el idioma que habla el usuario. Actualiza la `language` variable para que sea el idioma que hablará el usuario y agrega una nueva variable llamada `server_language` para el idioma usado para entrenar LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Reemplaza `<user language>` por el nombre de la configuración regional del idioma en el que hablarás, por ejemplo, `fr-FR` para francés o `zn-HK` para cantonés.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/es/bing-translate.348aa796d6efe2a9.webp)

1. Reemplaza las declaraciones de `recognizer_config` y `recognizer` por las siguientes:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Esto crea una configuración de traducción para reconocer la voz en el idioma del usuario y generar traducciones en el idioma del usuario y del servidor. Luego usa esta configuración para crear un reconocedor de traducción: un reconocedor de voz que puede traducir el resultado del reconocimiento de voz a varios idiomas.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Actualiza la `recognized` función y reemplaza todo su contenido por lo siguiente:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Este código comprueba si el evento de reconocimiento se activó porque se tradujo la voz (este evento puede activarse en otros momentos, como cuando se reconoce la voz pero no se traduce). Si la voz se tradujo, busca la traducción en el diccionario de `args.result.translations` que coincida con el idioma del servidor.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Ejecuta este código para probar las traducciones. Asegúrate de que la aplicación de funciones esté en ejecución y solicita un temporizador en el idioma del usuario, ya sea hablando tú mismo en ese idioma o usando una aplicación de traducción.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Traducir texto mediante el servicio Translator

El servicio de voz no admite la traducción de texto a voz; en su lugar, puedes usar el servicio Translator para traducir el texto. Este servicio tiene una API REST que puedes usar para traducir el texto.

### Tarea: usar el recurso Translator para traducir texto

1. Agrega la clave de API de Translator debajo de `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Reemplaza `<key>` por la clave de API del recurso del servicio Translator.

1. Encima de la `say` función, define una `translate_text` función que traducirá texto del idioma del servidor al idioma del usuario:

    ```python
    def translate_text(text):
    ```

1. Dentro de esta función, define la URL y los encabezados para la llamada a la API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    La URL de esta API no depende de la ubicación; en cambio, la ubicación se pasa como encabezado. La clave de API se usa directamente, así que, a diferencia del servicio de voz, no es necesario obtener un token de acceso de la API del emisor de tokens.

1. Debajo de esto, define los parámetros y el cuerpo de la llamada:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    El `params` define los parámetros que se pasarán a la llamada a la API, indicando los idiomas de origen y de destino. Esta llamada traducirá texto del idioma `from` al idioma `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Realiza la llamada a la API REST y obtén la respuesta:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    La respuesta recibida es una matriz JSON con un elemento que contiene las traducciones. Este elemento tiene una matriz con las traducciones de todos los elementos pasados en el cuerpo.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Devuelve la propiedad `test` de la primera traducción del primer elemento de la matriz:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Actualiza la `say` función para traducir el texto que se dirá antes de generar el SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Este código también imprime en la consola las versiones original y traducida del texto.

1. Ejecuta el código. Asegúrate de que la aplicación de funciones esté en ejecución y solicita un temporizador en el idioma del usuario, ya sea hablando tú mismo en ese idioma o usando una aplicación de traducción.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Debido a las diferentes maneras de expresar algo en distintos idiomas, es posible que obtengas traducciones ligeramente distintas de los ejemplos que diste a LUIS. Si ocurre esto, agrega más ejemplos a LUIS, vuelve a entrenar el modelo y publícalo de nuevo.

> 💁 Puedes encontrar este código en la carpeta [de código/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 El programa de temporizador multilingüe funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->