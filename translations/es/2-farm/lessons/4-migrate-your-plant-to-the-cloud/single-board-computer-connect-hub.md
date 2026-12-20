# Conecta tu dispositivo IoT a la nube: hardware IoT virtual y Raspberry Pi

En esta parte de la lección, conectarás tu dispositivo IoT virtual o Raspberry Pi a tu IoT Hub para enviar telemetría y recibir comandos.

## Conecta tu dispositivo a IoT Hub

El siguiente paso es conectar tu dispositivo a IoT Hub.

### Tarea: conectarse a IoT Hub

1. Abre la `soil-moisture-sensor` carpeta en VS Code. Asegúrate de que el entorno virtual se esté ejecutando en el terminal si utilizas un dispositivo IoT virtual.

1. Instala algunos paquetes adicionales de Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` es una biblioteca para comunicarse con IoT Hub.

1. Añade las siguientes importaciones al principio del `app.py` archivo, debajo de las importaciones existentes:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Este código importa el SDK para comunicarse con IoT Hub.

1. Elimina la `import paho.mqtt.client as mqtt` línea, ya que esta biblioteca ya no es necesaria. Elimina todo el código MQTT, incluidos los nombres de los temas y todo el código que use `mqtt_client` y `handle_command`. Conserva el `while True:` bucle; solo elimina la `mqtt_client.publish` línea de este bucle.

1. Añade el siguiente código debajo de las instrucciones de importación:

    ```python
    connection_string = "<connection string>"
    ```

    Reemplaza `<connection string>` por la cadena de conexión que recuperaste para el dispositivo anteriormente en esta lección.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Debajo de este código, añade lo siguiente para crear un objeto de cliente de dispositivo que pueda comunicarse con IoT Hub y conectarlo:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Ejecuta este código. Verás cómo se conecta tu dispositivo.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Enviar telemetría

Ahora que tu dispositivo está conectado, puedes enviar telemetría a IoT Hub en lugar de al agente MQTT.

### Tarea: enviar telemetría

1. Añade el siguiente código dentro del `while True` bucle, justo antes de la pausa:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Este código crea un `Message` de IoT Hub que contiene la lectura de humedad del suelo como una cadena JSON y luego la envía a IoT Hub como un mensaje de dispositivo a nube.

## Gestión de comandos

Tu dispositivo debe gestionar un comando del código del servidor para controlar el relé. Este se envía como una solicitud de método directo.

## Tarea: gestionar una solicitud de método directo

1. Añade el siguiente código antes del `while True` bucle:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Esto define un método, `handle_method_request`, que se llamará cuando IoT Hub invoque un método directo. Cada método directo tiene un nombre, y este código espera un método llamado `relay_on` para encender el relé, y `relay_off` para apagarlo.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Los métodos directos requieren una respuesta para indicar al código que los invoca que se han gestionado. Añade el siguiente código al final de la función `handle_method_request` para crear una respuesta a la solicitud:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Este código envía una respuesta a la solicitud del método directo con un código de estado HTTP 200 y la devuelve a IoT Hub.

1. Añade el siguiente código debajo de esta definición de función:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Este código indica al cliente de IoT Hub que invoque la función `handle_method_request` cuando se llame a un método directo.

> 💁 Puedes encontrar este código en la carpeta [de código/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) o en la carpeta [de código/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 El programa del sensor de humedad del suelo está conectado a IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->