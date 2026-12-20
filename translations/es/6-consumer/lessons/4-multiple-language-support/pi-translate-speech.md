# Traducir voz - Raspberry Pi

En esta parte de la lección, escribirás código para traducir texto mediante el servicio Translator.

## Convertir texto en voz mediante el servicio Translator

La API REST del servicio de voz no admite traducciones directas. En su lugar, puedes usar el servicio Translator para traducir el texto generado por el servicio de voz a texto y el texto de la respuesta hablada. Este servicio tiene una API REST que puedes usar para traducir el texto.

### Tarea: usar el recurso de Translator para traducir texto

1. El temporizador inteligente tendrá dos idiomas configurados: el idioma del servidor que se usó para entrenar LUIS (el mismo idioma también se usa para crear los mensajes que se dicen al usuario), y el idioma que habla el usuario. Actualiza la `language` variable para que sea el idioma que hablará el usuario y agrega una variable nueva llamada `server_language` para el idioma usado para entrenar LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Reemplaza `<user language>` por el nombre de configuración regional del idioma en el que hablarás; por ejemplo, `fr-FR` para francés o `zn-HK` para cantonés.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/es/bing-translate.348aa796d6efe2a9.webp)

1. Agrega la clave de la API de Translator debajo del `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Reemplaza `<key>` por la clave de API del recurso del servicio Translator.

1. Encima de la `say` función, define una `translate_text` función que traduzca texto del idioma del servidor al idioma del usuario:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Los idiomas de origen y destino se pasan a esta función. Tu aplicación debe convertir del idioma del usuario al idioma del servidor al reconocer voz, y del idioma del servidor al idioma del usuario al proporcionar comentarios hablados.

1. Dentro de esta función, define la URL y los encabezados para la llamada a la API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    La URL de esta API no depende de la ubicación; en su lugar, la ubicación se pasa como encabezado. La clave de API se usa directamente, así que, a diferencia del servicio de voz, no es necesario obtener un token de acceso de la API emisora de tokens.

1. Debajo, define los parámetros y el cuerpo de la llamada:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    El `params` define los parámetros que se pasan a la llamada a la API, incluidos los idiomas de origen y destino. Esta llamada traducirá el texto del idioma `from` al idioma `to` .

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
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Devuelve la `test` propiedad de la primera traducción del primer elemento de la matriz:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Actualiza el `while True` bucle para traducir el texto de la llamada a `convert_speech_to_text` del idioma del usuario al idioma del servidor:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Este código también imprime en la consola las versiones original y traducida del texto.

1. Actualiza la `say` función para traducir el texto que se va a decir del idioma del servidor al idioma del usuario:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Este código también imprime en la consola las versiones original y traducida del texto.

1. Ejecuta el código. Asegúrate de que la aplicación de función esté en ejecución y solicita que se configure un temporizador en el idioma del usuario, ya sea hablando tú mismo ese idioma o usando una aplicación de traducción.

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

    > 💁 Debido a las distintas formas de decir algo en diferentes idiomas, es posible que obtengas traducciones ligeramente distintas de los ejemplos que proporcionaste a LUIS. Si este es el caso, agrega más ejemplos a LUIS, vuelve a entrenar el modelo y publícalo de nuevo.

> 💁 Puedes encontrar este código en la carpeta [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 ¡Tu programa de temporizador multilingüe funcionó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->