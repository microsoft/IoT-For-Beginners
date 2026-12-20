# Configurar un temporizador - Hardware IoT virtual y Raspberry Pi

En esta parte de la lección, llamarás a tu código sin servidor para interpretar el habla y configurar un temporizador en tu dispositivo IoT virtual o Raspberry Pi según los resultados.

## Configurar un temporizador

El texto que devuelve la llamada de conversión de voz a texto debe enviarse a tu código sin servidor para que LUIS lo procese y devuelva el número de segundos del temporizador. Este número de segundos se puede usar para configurar un temporizador.

Los temporizadores se pueden configurar usando la clase de Python `threading.Timer` . Esta clase recibe un tiempo de espera y una función; una vez transcurrido el tiempo de espera, se ejecuta la función.

### Tarea: enviar el texto a la función sin servidor

1. Abre el proyecto `smart-timer` en VS Code y asegúrate de que el entorno virtual esté cargado en el terminal si estás usando un dispositivo IoT virtual.

1. Encima de la función `process_text` , declara una función llamada `get_timer_time` para llamar al extremo REST que creaste:

    ```python
    def get_timer_time(text):
    ```

1. Agrega el siguiente código a esta función para definir la URL a la que se llamará:

    ```python
    url = '<URL>'
    ```

    Reemplaza `<URL>` por la URL del extremo REST que creaste en la lección anterior, ya sea en tu equipo o en la nube.

1. Agrega el siguiente código para establecer el texto como una propiedad que se envía como JSON en la llamada:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Debajo de esto, recupera el `seconds` de la carga útil de la respuesta y devuelve 0 si la llamada falla:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Las llamadas HTTP correctas devuelven un código de estado del rango 200, y tu código sin servidor devuelve 200 si se procesó el texto y se reconoció como la intención de configurar el temporizador.

### Tarea: configurar un temporizador en un hilo en segundo plano

1. Agrega la siguiente instrucción de importación al principio del archivo para importar la biblioteca threading de Python:

    ```python
    import threading
    ```

1. Encima de la función `process_text` , agrega una función para decir una respuesta. Por ahora, solo la escribirá en la consola, pero más adelante en esta lección se pronunciará el texto.

    ```python
    def say(text):
        print(text)
    ```

1. Debajo de esto, agrega una función a la que llamará un temporizador para anunciar que ha terminado:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Esta función recibe el número de minutos y segundos del temporizador y crea una frase para anunciar que ha terminado. Comprobará el número de minutos y segundos, e incluirá cada unidad de tiempo solo si tiene un valor. Por ejemplo, si el número de minutos es 0, el mensaje solo incluirá los segundos. Luego, esta frase se envía a la función `say` .

1. Debajo de esto, agrega la siguiente función `create_timer` para crear un temporizador:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Esta función recibe el número total de segundos del temporizador que se enviará en el comando y lo convierte a minutos y segundos. Luego, crea e inicia un objeto de temporizador usando el número total de segundos y le pasa la función `announce_timer` y una lista que contiene los minutos y los segundos. Cuando transcurra el tiempo del temporizador, llamará a la función `announce_timer` y pasará el contenido de esta lista como parámetros: el primer elemento de la lista se pasa como parámetro `minutes` y el segundo elemento como parámetro `seconds` .

1. Al final de la función `create_timer` , agrega código para crear un mensaje que se dirá al usuario para anunciar que el temporizador está empezando:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    De nuevo, esto solo incluye la unidad de tiempo que tenga un valor. Luego, esta frase se envía a la función `say` .

1. Agrega lo siguiente al final de la función `process_text` para obtener del texto el tiempo del temporizador y, a continuación, crearlo:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    El temporizador solo se crea si el número de segundos es mayor que 0.

1. Ejecuta la aplicación y asegúrate de que la aplicación de función también esté en ejecución. Configura algunos temporizadores y la salida mostrará cuándo se configuran y cuándo termina el tiempo:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Puedes encontrar este código en [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) o [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) carpeta.

😀 ¡Tu programa de temporizador funcionó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->