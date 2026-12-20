# Texto a voz: dispositivo IoT virtual

En esta parte de la lección, escribirás código para convertir texto en voz mediante el servicio de voz.

## Convertir texto en voz

El SDK de servicios de voz que usaste en la lección anterior para convertir voz en texto también puede convertir texto en voz. Al solicitar voz, debes proporcionar la voz que quieres usar, ya que se puede generar voz con una variedad de voces diferentes.

Cada idioma admite una variedad de voces, y puedes obtener la lista de voces admitidas para cada idioma desde el SDK de servicios de voz.

### Tarea: convertir texto en voz

1. Abre el `smart-timer` proyecto en VS Code y asegúrate de que el entorno virtual esté cargado en la terminal.

1. Importa el `SpeechSynthesizer` desde el `azure.cognitiveservices.speech` paquete añadiéndolo a las importaciones existentes:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Antes de la `say` función, crea una configuración de voz para usar con el sintetizador de voz:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Esto usa la misma clave de API, ubicación e idioma que usó el reconocedor.

1. Debajo de esto, añade el siguiente código para obtener una voz y configurarla en la configuración de voz:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Esto recupera una lista de todas las voces disponibles y, a continuación, busca la primera que coincida con el idioma que se está usando.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Actualiza el contenido de la `say` función para generar SSML para la respuesta:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Debajo de esto, detén el reconocimiento de voz, reproduce el SSML y, a continuación, vuelve a iniciar el reconocimiento:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    El reconocimiento se detiene mientras se pronuncia el texto para evitar que se detecte el anuncio de que se inicia el temporizador, se envíe a LUIS y posiblemente se interprete como una solicitud para configurar un nuevo temporizador.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Ejecuta la aplicación y asegúrate de que la aplicación de función también esté en ejecución. Configura algunos temporizadores y oirás una respuesta hablada que indica que se ha configurado el temporizador, seguida de otra respuesta hablada cuando este termine.

> 💁 Puedes encontrar este código en la carpeta [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) carpeta.

😀 ¡Tu programa de temporizador fue un éxito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->