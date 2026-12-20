# Texto a voz - Wio Terminal

En esta parte de la lección, convertirás texto a voz para ofrecer respuestas habladas.

## Texto a voz

El SDK de servicios de voz que usaste en la última lección para convertir voz en texto también se puede usar para convertir texto en voz.

## Obtener una lista de voces

Al solicitar voz, debes especificar qué voz usar, ya que se puede generar voz con muchas voces diferentes. Cada idioma admite varias voces y puedes obtener la lista de voces admitidas para cada idioma desde el SDK de servicios de voz. Aquí entran en juego las limitaciones de los microcontroladores: la llamada para obtener la lista de voces admitidas por los servicios de texto a voz devuelve un documento JSON de más de 77 KB, demasiado grande para que Wio Terminal lo procese. En el momento de escribir esto, la lista completa contiene 215 voces, cada una definida por un documento JSON como el siguiente:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

Este JSON corresponde a la voz **Aria** que tiene varios estilos de voz. Al convertir texto a voz, solo se necesita el nombre corto, `en-US-AriaNeural`.

En lugar de descargar y descodificar toda esta lista en el microcontrolador, tendrás que escribir más código sin servidor para recuperar la lista de voces del idioma que estés usando y llamarlo desde tu Wio Terminal. Después, tu código puede elegir una voz adecuada de la lista, como la primera que encuentre.

### Tarea: crear una función sin servidor para obtener una lista de voces

1. Abre tu `smart-timer-trigger` proyecto en VS Code y abre el terminal, asegurándote de que el entorno virtual esté activado. Si no lo está, cierra el terminal y vuelve a crearlo.

1. Abre el archivo `local.settings.json` y añade la configuración de la clave y la ubicación de la API de voz:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Sustituye `<key>` por la clave de API del recurso de servicio de voz. Sustituye `<location>` por la ubicación que usaste al crear el recurso de servicio de voz.

1. Añade a esta aplicación un nuevo desencadenador HTTP llamado `get-voices` con el siguiente comando, desde el terminal de VS Code en la carpeta raíz del proyecto de la aplicación de funciones:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Esto creará un desencadenador HTTP llamado `get-voices`.

1. Sustituye el contenido del archivo `__init__.py` de la carpeta `get-voices` por lo siguiente:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    Este código realiza una solicitud HTTP al punto de conexión para obtener las voces. La lista de voces es un gran bloque JSON con voces de todos los idiomas, así que se filtran las voces del idioma indicado en el cuerpo de la solicitud y luego se extrae el nombre corto y se devuelve como una lista JSON. El nombre corto es el valor necesario para convertir texto a voz, por lo que solo se devuelve este valor.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Ejecuta la aplicación de funciones localmente. Luego puedes llamarla con una herramienta como curl, del mismo modo que probaste el desencadenador `text-to-timer` HTTP. Asegúrate de pasar el idioma en el cuerpo JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Sustituye `<language>` por tu idioma, como `en-GB`o `zh-CN`.

> 💁 Puedes encontrar este código en la carpeta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tarea: recuperar la voz desde tu Wio Terminal

1. Abre el proyecto `smart-timer` en VS Code si aún no está abierto.

1. Abre el archivo de encabezado `config.h` y añade la URL de la aplicación de funciones:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Sustituye `<URL>` por la URL del desencadenador HTTP `get-voices` de tu aplicación de funciones. Será la misma que el valor de `TEXT_TO_TIMER_FUNCTION_URL`, pero con el nombre de función `get-voices` en lugar de `text-to-timer`.

1. Crea un archivo nuevo en la carpeta `src` llamado `text_to_speech.h`. Se usará para definir una clase que convierta texto a voz.

1. Añade las siguientes directivas include al principio del nuevo archivo `text_to_speech.h` :

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. Añade el siguiente código debajo para declarar la clase `TextToSpeech` junto con una instancia que se pueda usar en el resto de la aplicación:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Para llamar a tu aplicación de funciones, debes declarar un cliente WiFi. Añade lo siguiente a la sección `private` de la clase:

    ```cpp
    WiFiClient _client;
    ```

1. En la sección `private` , añade un campo para la voz seleccionada:

    ```cpp
    String _voice;
    ```

1. En la sección `public` , añade una función `init` que obtenga la primera voz:

    ```cpp
    void init()
    {
    }
    ```

1. Para obtener las voces, se debe enviar un documento JSON con el idioma a la aplicación de funciones. Añade el siguiente código a la función `init` para crear este documento JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. A continuación, crea un `HTTPClient`y úsalo para llamar a la aplicación de funciones y obtener las voces, enviando el documento JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Debajo, añade código para comprobar el código de respuesta y, si es 200 (correcto), extrae la lista de voces y recupera la primera de la lista:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Después, finaliza la conexión del cliente HTTP:

    ```cpp
    httpClient.end();
    ```

1. Abre el archivo `main.cpp` y añade la siguiente directiva include al principio para incluir este nuevo archivo de encabezado:

    ```cpp
    #include "text_to_speech.h"
    ```

1. En la función `setup` , debajo de la llamada a `speechToText.init();`, añade lo siguiente para inicializar la clase `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Compila este código, cárgalo en tu Wio Terminal y pruébalo con el monitor serie. Asegúrate de que la aplicación de funciones esté en ejecución.

    Verás la lista de voces disponibles que devuelve la aplicación de funciones, junto con la voz seleccionada.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## Convertir texto a voz

Una vez que tengas una voz que usar, puedes utilizarla para convertir texto a voz. Las mismas limitaciones de memoria que afectan a las voces también se aplican al convertir voz en texto, así que tendrás que guardar la voz en una tarjeta SD para reproducirla a través del ReSpeaker.

> 💁 En lecciones anteriores de este proyecto usaste la memoria flash para almacenar la voz capturada por el micrófono. En esta lección se usa una tarjeta SD, ya que es más fácil reproducir audio desde ella con las bibliotecas de audio de Seeed.

También hay que tener en cuenta otra limitación: los datos de audio disponibles en el servicio de voz y los formatos que admite Wio Terminal. A diferencia de los ordenadores completos, las bibliotecas de audio para microcontroladores pueden admitir muy pocos formatos de audio. Por ejemplo, la biblioteca Seeed Arduino Audio, que puede reproducir sonido a través del ReSpeaker, solo admite audio con una frecuencia de muestreo de 44,1 kHz. Los servicios de voz de Azure pueden proporcionar audio en varios formatos, pero ninguno usa esta frecuencia de muestreo: solo ofrecen 8, 16, 24 y 48 kHz. Esto significa que hay que volver a muestrear el audio a 44,1 kHz, una tarea que requiere más recursos de los que tiene Wio Terminal, especialmente memoria.

Cuando es necesario manipular datos de este tipo, suele ser mejor usar código sin servidor, sobre todo si los datos se obtienen mediante una llamada web. Wio Terminal puede llamar a una función sin servidor y pasarle el texto que se va a convertir; la función sin servidor puede llamar al servicio de voz para convertir el texto en voz y volver a muestrear el audio a la frecuencia necesaria. Luego puede devolver el audio en el formato que Wio Terminal necesita para guardarlo en la tarjeta SD y reproducirlo a través del ReSpeaker.

### Tarea: crear una función sin servidor para convertir texto a voz

1. Abre tu `smart-timer-trigger` proyecto en VS Code y abre el terminal, asegurándote de que el entorno virtual esté activado. Si no lo está, cierra el terminal y vuelve a crearlo.

1. Añade a esta aplicación un nuevo desencadenador HTTP llamado `text-to-speech` con el siguiente comando, desde el terminal de VS Code en la carpeta raíz del proyecto de la aplicación de funciones:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Esto creará un desencadenador HTTP llamado `text-to-speech`.

1. El paquete Pip [librosa](https://librosa.org) incluye funciones para volver a muestrear audio, así que añádelo al archivo `requirements.txt` :

    ```sh
    librosa
    ```

    Una vez hecho esto, instala los paquetes Pip con el siguiente comando desde el terminal de VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Si usas Linux, incluido Raspberry Pi OS, quizá tengas que instalar `libsndfile` con el siguiente comando:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Para convertir texto a voz, no puedes usar directamente la clave de API de voz; en su lugar, debes solicitar un token de acceso y usar la clave de API para autenticar la solicitud del token. Abre el archivo `__init__.py` de la carpeta `text-to-speech` y sustituye todo su código por lo siguiente:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Esto define constantes para la ubicación y la clave de voz, que se leerán de la configuración. Luego define la función `get_access_token` que recuperará un token de acceso para el servicio de voz.

1. Debajo de este código, añade lo siguiente:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    Esto define el desencadenador HTTP que convierte el texto en voz. Extrae el texto que se va a convertir, el idioma y la voz del cuerpo JSON de la solicitud, crea SSML para solicitar la voz y luego llama a la API REST correspondiente, autenticándose con el token de acceso. Esta llamada a la API REST devuelve el audio codificado como un archivo WAV mono de 16 bits y 48 kHz, definido por el valor de `playback_format`, que se envía a la llamada a la API REST.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Ejecuta la aplicación de funciones localmente o impleméntala en la nube. Luego puedes llamarla con una herramienta como curl, del mismo modo que probaste el desencadenador `text-to-timer` HTTP. Asegúrate de pasar el idioma, la voz y el texto en el cuerpo JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Sustituye `<language>` por tu idioma, como `en-GB`o `zh-CN`. Sustituye `<voice>` por la voz que quieras usar. Sustituye `<text>` por el texto que quieras convertir a voz. Puedes guardar el resultado en un archivo y reproducirlo con cualquier reproductor de audio compatible con archivos WAV.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    Esto guardará el audio en `hello.wav` en el directorio actual.

> 💁 Puedes encontrar este código en la carpeta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tarea: recuperar la voz desde tu Wio Terminal

1. Abre el proyecto `smart-timer` en VS Code si aún no está abierto.

1. Abre el archivo de encabezado `config.h` y añade la URL de la aplicación de funciones:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Sustituye `<URL>` por la URL del desencadenador HTTP `text-to-speech` de tu aplicación de funciones. Será la misma que el valor de `TEXT_TO_TIMER_FUNCTION_URL`, pero con el nombre de función `text-to-speech` en lugar de `text-to-timer`.

1. Abre el archivo de encabezado `text_to_speech.h` y añade el siguiente método a la sección `public` de la clase `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. En el método `convertTextToSpeech` , añade el siguiente código para crear el JSON que se enviará a la aplicación de funciones:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Esto escribe el idioma, la voz y el texto en el documento JSON y luego lo serializa en una cadena.

1. Debajo, añade el siguiente código para llamar a la aplicación de funciones:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Esto crea un HTTPClient y luego realiza una solicitud POST con el documento JSON al desencadenador HTTP de texto a voz.

1. Si la llamada funciona, los datos binarios sin procesar que devuelve la llamada a la aplicación de funciones se pueden transmitir a un archivo en la tarjeta SD. Añade el siguiente código para hacerlo:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Este código comprueba la respuesta y, si es 200 (correcto), los datos binarios se transmiten a un archivo en la raíz de la tarjeta SD llamado `SPEECH.WAV`.

1. Al final de este método, cierra la conexión HTTP:

    ```cpp
    httpClient.end();
    ```

1. El texto que se va a pronunciar ahora se puede convertir en audio. En el `main.cpp` archivo, añade la siguiente línea al final de la `say` función para convertir el texto que se va a decir en audio:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Tarea: reproducir audio desde tu Wio Terminal

**Próximamente**

## Implementación de la aplicación de funciones en la nube

La razón para ejecutar la aplicación de funciones localmente es que el `librosa` paquete Pip en Linux depende de una biblioteca que no está instalada de forma predeterminada y que habrá que instalar antes de que se pueda ejecutar la aplicación de funciones. Las aplicaciones de funciones son sin servidor: no hay servidores que puedas administrar, por lo que no hay forma de instalar esta biblioteca de antemano.

En su lugar, puedes implementar la aplicación de funciones mediante un contenedor Docker. La nube implementa este contenedor cuando necesita iniciar una nueva instancia de la aplicación de funciones ((por ejemplo, cuando la demanda supera los recursos disponibles o si la aplicación de funciones no se ha usado durante un tiempo y se cierra).).

Puedes encontrar las instrucciones para configurar una aplicación de funciones e implementarla mediante Docker en la [documentación de Microsoft Docs sobre cómo crear una función en Linux con un contenedor personalizado](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Una vez implementada, puedes adaptar el código de tu Wio Terminal para acceder a esta función:

1. Añade el certificado de Azure Functions a `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Cambia todas las inclusiones de `<WiFiClient.h>` por `<WiFiClientSecure.h>`.

1. Cambia todos los `WiFiClient` campos a `WiFiClientSecure`.

1. En cada clase que tenga un campo `WiFiClientSecure` añade un constructor y establece el certificado en ese constructor:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->