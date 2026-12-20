# Voz a texto: dispositivo IoT virtual

En esta parte de la lección, escribirás código para convertir en texto el habla capturada por el micrófono mediante el servicio de voz.

## Convertir voz a texto

En Windows, Linux y macOS, se puede usar el SDK de Python de los servicios de voz para escuchar el micrófono y convertir en texto cualquier voz que se detecte. Escuchará continuamente, detectará los niveles de audio y enviará el habla para convertirla en texto cuando el nivel de audio disminuya, por ejemplo, al final de un bloque de habla.

### Tarea: convertir voz a texto

1. Crea una nueva aplicación de Python en tu computadora, dentro de una carpeta llamada `smart-timer` con un único archivo llamado `app.py` y un entorno virtual de Python.

1. Instala el paquete Pip de los servicios de voz. Asegúrate de instalarlo desde una terminal con el entorno virtual activado.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Si recibes el siguiente error:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Tendrás que actualizar Pip. Hazlo con el siguiente comando y luego intenta instalar el paquete de nuevo
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Agrega las siguientes importaciones al archivo `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Esto importa algunas clases que se usan para reconocer el habla.

1. Agrega el siguiente código para declarar cierta configuración:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Reemplaza `<key>` por la clave de API de tu servicio de voz. Reemplaza `<location>` por la ubicación que usaste al crear el recurso del servicio de voz.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Agrega el siguiente código para crear un reconocedor de voz:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. El reconocedor de voz se ejecuta en un subproceso en segundo plano, escucha el audio y convierte en texto cualquier voz que contiene. Puedes obtener el texto mediante una función de devolución de llamada, que defines y pasas al reconocedor. Cada vez que se detecta voz, se llama a la función de devolución de llamada. Agrega el siguiente código para definir una función de devolución de llamada y pasarla al reconocedor, además de definir una función para procesar el texto y escribirlo en la consola:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. El reconocedor solo empieza a escuchar cuando lo inicias explícitamente. Agrega el siguiente código para iniciar el reconocimiento. Se ejecuta en segundo plano, por lo que tu aplicación también necesitará un bucle infinito que espere para mantenerla en ejecución.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Ejecuta esta aplicación. Habla por el micrófono y el audio convertido en texto aparecerá en la consola.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prueba distintos tipos de frases, incluidas frases en las que las palabras suenan igual pero tienen significados diferentes. Por ejemplo, si hablas en inglés, di «I want to buy two bananas and an apple too» y observa cómo elegirá correctamente entre to, two y too según el contexto de la palabra, no solo su sonido.

> 💁 Puedes encontrar este código en la carpeta [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Tu programa de voz a texto funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->