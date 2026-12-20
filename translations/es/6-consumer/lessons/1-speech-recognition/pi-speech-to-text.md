# Voz a texto - Raspberry Pi

En esta parte de la lección, escribirás código para convertir en texto el habla del audio capturado mediante el servicio de voz.

## Enviar el audio al servicio de voz

El audio se puede enviar al servicio de voz mediante la API REST. Para usar el servicio de voz, primero debes solicitar un token de acceso y, después, usarlo para acceder a la API REST. Estos tokens de acceso caducan al cabo de 10 minutos, por lo que tu código debe solicitarlos periódicamente para asegurarse de que estén siempre actualizados.

### Tarea: obtener un token de acceso

1. Abre el `smart-timer` proyecto en tu Pi.

1. Elimina la `play_audio` función. Ya no es necesaria, porque no quieres que un temporizador inteligente te repita lo que has dicho.

1. Añade la siguiente importación al principio del `app.py` archivo:

    ```python
    import requests
    ```

1. Añade el siguiente código antes del `while True` bucle para declarar algunos ajustes del servicio de voz:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Sustituye `<key>` por la clave de API del recurso del servicio de voz. Sustituye `<location>` por la ubicación que usaste al crear el recurso del servicio de voz.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Debajo, añade la siguiente función para obtener un token de acceso:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Esta función llama a un punto de conexión que emite tokens y pasa la clave de API como encabezado. La llamada devuelve un token de acceso que se puede usar para llamar a los servicios de voz.

1. Debajo, declara una función para convertir en texto el habla del audio capturado mediante la API REST:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Dentro de esta función, configura la URL y los encabezados de la API REST:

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

    Esto construye una URL usando la ubicación del recurso de los servicios de voz. Después, completa los encabezados con el token de acceso de la `get_access_token` función, así como con la frecuencia de muestreo usada para capturar el audio. Por último, define algunos parámetros que se pasarán con la URL y que contienen el idioma del audio.

1. Debajo, añade el siguiente código para llamar a la API REST y obtener el texto:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Esto llama a la URL y decodifica el valor JSON que se recibe en la respuesta. El valor `RecognitionStatus` de la respuesta indica si la llamada pudo extraer correctamente el habla y convertirla en texto; si este valor es `Success` entonces la función devuelve el texto; de lo contrario, devuelve una cadena vacía.

1. Encima del `while True:` bucle, define una función para procesar el texto devuelto por el servicio de voz a texto. Por ahora, esta función simplemente imprimirá el texto en la consola.

    ```python
    def process_text(text):
        print(text)
    ```

1. Por último, sustituye la llamada a `play_audio` en el `while True` bucle por una llamada a la `convert_speech_to_text` función, pasando el texto a la `process_text` función:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Ejecuta el código. Pulsa el botón y habla por el micrófono. Suelta el botón cuando hayas terminado; el audio se convertirá en texto y se imprimirá en la consola.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prueba distintos tipos de frases, incluidas frases con palabras que suenan igual pero tienen significados diferentes. Por ejemplo, si hablas en inglés, di «I want to buy two bananas and an apple too» y observa cómo, según el contexto de las palabras y no solo su sonido, usará correctamente «to», «two» y «too».

> 💁 Puedes encontrar este código en la [código-voz-a-texto/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) carpeta.

😀 Tu programa de voz a texto funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->