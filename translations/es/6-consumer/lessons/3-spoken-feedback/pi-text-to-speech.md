# Texto a voz - Raspberry Pi

En esta parte de la lección, escribirás código para convertir texto a voz mediante el servicio de voz.

## Convertir texto a voz mediante el servicio de voz

El texto se puede enviar al servicio de voz mediante la API REST para obtener un archivo de audio que se pueda reproducir en tu dispositivo IoT. Al solicitar el audio, debes indicar la voz que quieres usar, ya que se puede generar con una variedad de voces diferentes.

Cada idioma admite distintas voces, y puedes hacer una solicitud REST al servicio de voz para obtener la lista de voces admitidas para cada idioma.

### Tarea: obtener una voz

1. Abre el `smart-timer` proyecto en VS Code.

1. Agrega el siguiente código antes de la `say` función para solicitar la lista de voces de un idioma:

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

    Este código define una función llamada `get_voice` que usa el servicio de voz para obtener una lista de voces. Luego encuentra la primera voz que coincide con el idioma que se está usando.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Tarea: convertir texto a voz

1. Debajo de esto, define una constante para el formato de audio que se obtendrá de los servicios de voz. Al solicitar audio, puedes hacerlo en una variedad de formatos diferentes.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    El formato que puedes usar depende de tu hardware. Si recibes `Invalid sample rate` errores al reproducir el audio, cámbialo por otro valor. Puedes encontrar la lista de valores admitidos en la [documentación de la API REST de texto a voz en Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Tendrás que usar el formato `riff` de audio, y los valores que puedes probar son `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` y `riff-48khz-16bit-mono-pcm`.

1. Debajo de esto, declara una función llamada `get_speech` que convertirá el texto a voz mediante la API REST del servicio de voz:

    ```python
    def get_speech(text):
    ```

1. En la función `get_speech` , define la URL que se va a llamar y los encabezados que se van a enviar:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Esto configura los encabezados para usar un token de acceso generado, establece el contenido como SSML y define el formato de audio necesario.

1. Debajo de esto, define el SSML que se enviará a la API REST:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Este SSML establece el idioma y la voz que se usarán, junto con el texto que se va a convertir.

1. Por último, agrega código a esta función para realizar la solicitud REST y devolver los datos de audio binarios:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Tarea: reproducir el audio

1. Debajo de la función `get_speech` , define una nueva función para reproducir el audio devuelto por la llamada a la API REST:

    ```python
    def play_speech(speech):
    ```

1. Los datos `speech` que se pasen a esta función serán el audio binario devuelto por la API REST. Usa el siguiente código para abrirlo como archivo wave y pasarlo a PyAudio para reproducir el audio:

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

    Este código usa un flujo de PyAudio, igual que al capturar audio. La diferencia es que aquí el flujo se configura como flujo de salida, y los datos se leen del audio y se envían al flujo.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Reemplaza el contenido de la función `say` por lo siguiente:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Este código convierte el texto a voz en forma de datos de audio binarios y reproduce el audio.

1. Ejecuta la aplicación y asegúrate de que la aplicación de función también esté en ejecución. Configura algunos temporizadores y oirás una respuesta hablada que indica que se configuró el temporizador, y luego otra cuando este termine.

    Si recibes `Invalid sample rate` errores, cambia el `playback_format` como se describió anteriormente.

> 💁 Puedes encontrar este código en la carpeta [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 El programa del temporizador funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->