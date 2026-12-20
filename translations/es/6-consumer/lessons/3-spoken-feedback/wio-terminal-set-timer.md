# Configurar un temporizador - Wio Terminal

En esta parte de la lección, llamarás a tu código sin servidor para interpretar el habla y configurar un temporizador en tu Wio Terminal según los resultados.

## Configurar un temporizador

El texto que se obtiene de la llamada de voz a texto debe enviarse a tu código sin servidor para que LUIS lo procese y devuelva el número de segundos del temporizador. Este número de segundos se puede usar para configurar un temporizador.

Los microcontroladores no admiten de forma nativa varios hilos en Arduino, así que no hay clases de temporizador estándar como las que podrías encontrar al programar en Python u otros lenguajes de nivel superior. En su lugar, puedes usar bibliotecas de temporizador que funcionan midiendo el tiempo transcurrido en la `loop` función y llamando a funciones cuando se agota el tiempo.

### Tarea: enviar el texto a la función sin servidor

1. Abre el `smart-timer` proyecto en VS Code, si aún no está abierto.

1. Abre el `config.h` archivo de encabezado y agrega la URL de tu aplicación de función:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Sustituye `<URL>` por la URL de tu aplicación de función que obtuviste en el último paso de la lección anterior, apuntando a la dirección IP de tu máquina local donde se ejecuta la aplicación de función.

1. Crea un archivo nuevo en la `src` carpeta llamado `language_understanding.h`. Se usará para definir una clase que envíe el habla reconocida a tu aplicación de función, donde LUIS la convertirá en segundos.

1. Agrega lo siguiente al principio de este archivo:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Esto incluye algunos archivos de encabezado necesarios.

1. Define una clase llamada `LanguageUnderstanding`y declara una instancia de esta clase:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Para llamar a tu aplicación de funciones, debes declarar un cliente WiFi. Agrega lo siguiente a la `private` sección de la clase:

    ```cpp
    WiFiClient _client;
    ```

1. En la `public` sección, declara un método llamado `GetTimerDuration` para llamar a la aplicación de funciones:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. En el `GetTimerDuration` método, agrega el siguiente código para crear el JSON que se enviará a la aplicación de funciones:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Esto convierte el texto que se pasa al `GetTimerDuration` método en el siguiente JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    donde `<text>` es el texto que se pasa a la función.

1. Debajo, agrega el siguiente código para llamar a la aplicación de funciones:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Esto realiza una solicitud POST a la aplicación de funciones, envía el cuerpo JSON y obtiene el código de respuesta.

1. Agrega el siguiente código debajo:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Este código comprueba el código de respuesta. Si es 200 (correcto), entonces se obtiene el número de segundos del temporizador del cuerpo de la respuesta. De lo contrario, se envía un error al monitor serie y el número de segundos se establece en 0.

1. Agrega el siguiente código al final de este método para cerrar la conexión HTTP y devolver el número de segundos:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. En el `main.cpp` archivo, incluye este nuevo encabezado:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Al final de la función `processAudio` , llama al método `GetTimerDuration` para obtener la duración del temporizador:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Esto convierte el texto de la llamada a la clase `SpeechToText` en el número de segundos del temporizador.

### Tarea: configurar un temporizador

El número de segundos se puede usar para configurar un temporizador.

1. Agrega la siguiente dependencia de biblioteca al `platformio.ini` archivo para agregar una biblioteca que permita configurar un temporizador:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Agrega una directiva include para esta biblioteca al `main.cpp` archivo:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Encima de la función `processAudio` , agrega el siguiente código:

    ```cpp
    auto timer = timer_create_default();
    ```

    Este código declara un temporizador llamado `timer`.

1. Debajo, agrega el siguiente código:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Esta `say` función acabará convirtiendo texto en voz, pero por ahora solo escribirá en el monitor serie el texto que se le pase.

1. Debajo de la función `say` , agrega el siguiente código:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Esta es una función de devolución de llamada que se ejecutará cuando venza un temporizador. Se le pasa un mensaje para decir cuándo vence el temporizador. Los temporizadores pueden repetirse, y esto se puede controlar mediante el valor de retorno de esta función de devolución de llamada: devuelve `false`para indicarle al temporizador que no vuelva a ejecutarse.

1. Agrega el siguiente código al final de la función `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Este código comprueba el número total de segundos y, si es 0, sale de la llamada a la función para que no se configure ningún temporizador. A continuación, convierte el total de segundos en minutos y segundos.

1. Debajo de este código, agrega lo siguiente para crear un mensaje que indique cuándo se inicia el temporizador:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Debajo, agrega un código similar para crear un mensaje que indique cuándo ha vencido el temporizador:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Después, di el mensaje de inicio del temporizador:

    ```cpp
    say(begin_message);
    ```

1. Al final de esta función, inicia el temporizador:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Esto activa el temporizador. El temporizador se configura en milisegundos, así que el número total de segundos se multiplica por 1.000 para convertirlo a milisegundos. La función `timerExpired` se pasa como función de devolución de llamada, y `end_message` se pasa como argumento para la función de devolución de llamada. Esta función de devolución de llamada solo acepta argumentos `void *` , así que la cadena se convierte según corresponda.

1. Por último, el temporizador debe *avanzar*, y esto se hace en la función `loop` . Agrega el siguiente código al final de la función `loop` :

    ```cpp
    timer.tick();
    ```

1. Compila este código, súbelo a tu Wio Terminal y pruébalo con el monitor serie. Cuando veas `Ready` en el monitor serie, pulsa el botón C (el de la izquierda, el más cercano al interruptor de encendido)y habla. Se capturarán 4 segundos de audio, se convertirán en texto y luego se enviarán a tu aplicación de función; después, se configurará un temporizador. Asegúrate de que la aplicación de funciones se esté ejecutando localmente.

    Verás cuándo se inicia y cuándo termina el temporizador.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Puedes encontrar este código en la carpeta [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 El programa del temporizador se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->