# Traducir voz - Wio Terminal

En esta parte de la lección, escribirás código para traducir texto mediante el servicio de traducción.

## Convertir texto en voz mediante el servicio de traducción

La API REST del servicio de voz no admite traducciones directas. En su lugar, puedes usar el servicio de traducción para traducir el texto generado por el servicio de voz a texto y el texto de la respuesta hablada. Este servicio tiene una API REST que puedes usar para traducir el texto, pero, para que sea más fácil de usar, la integraremos en otro desencadenador HTTP de la aplicación de funciones.

### Tarea: crear una función sin servidor para traducir texto

1. Abre tu `smart-timer-trigger` proyecto en VS Code y abre el terminal asegurándote de que el entorno virtual esté activado. Si no lo está, cierra el terminal y vuelve a crearlo.

1. Abre el archivo `local.settings.json` y añade la configuración de la clave y la ubicación de la API de traducción:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Reemplaza `<key>` por la clave de API del recurso del servicio de traducción. Reemplaza `<location>` por la ubicación que usaste al crear el recurso del servicio de traducción.

1. Añade a esta aplicación un nuevo desencadenador HTTP llamado `translate-text` con el siguiente comando desde el terminal de VS Code, en la carpeta raíz del proyecto de la aplicación de funciones:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Esto creará un desencadenador HTTP llamado `translate-text`.

1. Reemplaza el contenido del archivo `__init__.py` de la carpeta `translate-text` con lo siguiente:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Este código extrae el texto y los idiomas de la solicitud HTTP. A continuación, realiza una solicitud a la API REST de traducción, pasando los idiomas como parámetros de la URL y el texto que se va a traducir en el cuerpo. Por último, devuelve la traducción.

1. Ejecuta localmente la aplicación de funciones. Después, puedes llamarla con una herramienta como curl, del mismo modo que probaste el desencadenador HTTP `text-to-timer` . Asegúrate de pasar el texto que se va a traducir y los idiomas en un cuerpo JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Este ejemplo traduce *Définir une minuterie de 30 secondes* del francés al inglés de EE. UU. Devolverá *Set a 30-second timer*.

> 💁 Puedes encontrar este código en la carpeta [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Tarea: usar la función de traducción para traducir texto

1. Abre el proyecto `smart-timer` en VS Code si aún no está abierto.

1. Tu temporizador inteligente tendrá configurados 2 idiomas: el idioma del servidor que se usó para entrenar LUIS ((este mismo idioma también se usa para crear los mensajes que se dirán al usuario))y el idioma que habla el usuario. Actualiza la constante `LANGUAGE` en el archivo de encabezado `config.h` para que sea el idioma que hablará el usuario, y añade una nueva constante llamada `SERVER_LANGUAGE` para el idioma usado para entrenar LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Reemplaza `<user language>` por el nombre de configuración regional del idioma en el que hablarás; por ejemplo, `fr-FR` para el francés o `zn-HK` para el cantonés.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/es/bing-translate.348aa796d6efe2a9.webp)

1. Añade la clave y la ubicación de la API de traducción debajo de `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Reemplaza `<KEY>` por la clave de API del recurso del servicio de traducción. Reemplaza `<LOCATION>` por la ubicación que usaste al crear el recurso del servicio de traducción.

1. Añade la URL del desencadenador de traducción debajo de `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Reemplaza `<URL>` por la URL del desencadenador HTTP `translate-text` de la aplicación de funciones. Será igual que el valor de `TEXT_TO_TIMER_FUNCTION_URL`, excepto que el nombre de la función será `translate-text` en lugar de `text-to-timer`.

1. Añade un nuevo archivo a la carpeta `src` llamado `text_translator.h`.

1. Este nuevo archivo de encabezado `text_translator.h` contendrá una clase para traducir texto. Añade lo siguiente a este archivo para declarar la clase:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Esto declara la clase `TextTranslator` junto con una instancia de esta clase. La clase tiene un único campo para el cliente WiFi.

1. En la sección `public` de esta clase, añade un método para traducir texto:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Este método recibe el idioma de origen y el idioma de destino. Al procesar voz, se traducirá del idioma del usuario al idioma del servidor LUIS; al dar respuestas, se traducirá del idioma del servidor LUIS al idioma del usuario.

1. En este método, añade código para crear un cuerpo JSON que contenga el texto que se va a traducir y los idiomas:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Debajo, añade el siguiente código para enviar el cuerpo a la aplicación de funciones sin servidor:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. A continuación, añade código para obtener la respuesta:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Por último, añade código para cerrar la conexión y devolver el texto traducido:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tarea: traducir el habla reconocida y las respuestas

1. Abre el archivo `main.cpp` .

1. Añade al principio del archivo una directiva include para el `TextTranslator` archivo de encabezado de la clase:

    ```cpp
    #include "text_translator.h"
    ```

1. Hay que traducir el texto que se dice cuando se configura o vence un temporizador. Para ello, añade lo siguiente como primera línea de la función `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Esto traducirá el texto al idioma del usuario.

1. En la función `processAudio` , el texto se obtiene del audio capturado con la llamada `String text = speechToText.convertSpeechToText();` . Después de esta llamada, traduce el texto:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Esto traducirá el texto del idioma del usuario al idioma usado en el servidor.

1. Compila este código, cárgalo en tu Wio Terminal y pruébalo con el monitor serie. Cuando veas `Ready` en el monitor serie, pulsa el botón C ((el de la izquierda, más cerca del interruptor de encendido))y habla. Asegúrate de que la aplicación de funciones esté en ejecución y solicita un temporizador en el idioma del usuario, ya sea hablando tú mismo ese idioma o usando una aplicación de traducción.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Puedes encontrar este código en la carpeta [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 ¡Tu programa de temporizador multilingüe funcionó!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->