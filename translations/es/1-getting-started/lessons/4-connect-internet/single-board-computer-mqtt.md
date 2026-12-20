# Controla tu luz nocturna por Internet: hardware IoT virtual y Raspberry Pi

El dispositivo IoT debe programarse para comunicarse con *test.mosquitto.org* mediante MQTT para enviar valores de telemetría con la lectura del sensor de luz y recibir comandos para controlar el LED.

En esta parte de la lección, conectarás tu Raspberry Pi o dispositivo IoT virtual a un agente MQTT.

## Instalar el paquete cliente de MQTT

Para comunicarte con el agente MQTT, debes instalar un paquete pip de una biblioteca MQTT en tu Pi o en tu entorno virtual si usas un dispositivo virtual.

### Tarea

Instala el paquete pip

1. Abre el proyecto de luz nocturna en VS Code.

1. Si usas un dispositivo IoT virtual, asegúrate de que el terminal esté ejecutando el entorno virtual. Si usas una Raspberry Pi, no utilizarás un entorno virtual.

1. Ejecuta el siguiente comando para instalar el paquete pip de MQTT:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programa el dispositivo

El dispositivo está listo para programarse.

### Tarea

Escribe el código del dispositivo.

1. Añade la siguiente importación al principio del `app.py` archivo:

    ```python
    import paho.mqtt.client as mqtt
    ```

    La `paho.mqtt.client` biblioteca permite que tu aplicación se comunique mediante MQTT.

1. Añade el siguiente código después de las definiciones del sensor de luz y del LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Sustituye `<ID>` por un ID único que se usará como nombre del cliente de este dispositivo y, más adelante, para los temas en los que este dispositivo publica y a los que se suscribe. El *test.mosquitto.org* es un agente público utilizado por muchas personas, incluidos otros estudiantes que realizan esta tarea. Usar un nombre único para el cliente MQTT y para los temas garantiza que tu código no entre en conflicto con el de nadie más. También necesitarás este ID al crear el código del servidor más adelante en esta tarea.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Añade el siguiente código debajo del código nuevo para crear un objeto cliente MQTT y conectarte al agente MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Este código crea el objeto cliente mediante la API de devolución de llamada de la versión 2 de Paho, con `client_id` configurado con el nombre único de tu cliente. Se conecta al agente MQTT público e inicia un bucle de procesamiento que se ejecuta en un hilo en segundo plano y escucha los mensajes de cualquier tema al que esté suscrito. Paho 2 requiere Python 3.7 o posterior; usa una versión de Python que todavía tenga soporte.

1. Ejecuta el código de la misma manera que ejecutaste el código de la parte anterior de la tarea. Si usas un dispositivo IoT virtual, asegúrate de que la aplicación CounterFit esté en ejecución y de que el sensor de luz y el LED se hayan creado en los pines correctos.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Puedes encontrar este código en la carpeta [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) o en la carpeta [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Has conectado correctamente tu dispositivo a un agente MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->