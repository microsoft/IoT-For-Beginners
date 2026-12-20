# Usa el certificado X.509 en el código de tu dispositivo - Hardware IoT virtual y Raspberry Pi

En esta parte de la lección, conectarás tu dispositivo IoT virtual o Raspberry Pi a tu IoT Hub usando el certificado X.509.

## Conecta tu dispositivo a IoT Hub

El siguiente paso es conectar tu dispositivo a IoT Hub usando los certificados X.509.

### Tarea: conectarse a IoT Hub

1. Copia los archivos de clave y certificado en la carpeta que contiene el código de tu dispositivo IoT. Si usas una Raspberry Pi a través de VS Code Remote SSH y creaste las claves en tu PC o Mac, puedes arrastrar y soltar los archivos en el explorador de VS Code para copiarlos.

1. Abre el `app.py` archivo

1. Para conectarte usando un certificado X.509, necesitarás el nombre de host de IoT Hub y el certificado X.509. Empieza creando una variable que contenga el nombre de host; para ello, añade el siguiente código antes de crear el cliente del dispositivo:

    ```python
    host_name = "<host_name>"
    ```

    Reemplaza `<host_name>` por el nombre de host de tu IoT Hub. Puedes obtenerlo en la sección `HostName` de la sección `connection_string`. Será el nombre de tu IoT Hub, seguido de `.azure-devices.net`

1. Debajo de esto, declara una variable con el ID del dispositivo:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Necesitarás una instancia de la clase `X509` que contenga los archivos X.509. Añade `X509` a la lista de clases importadas del `azure.iot.device` módulo:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Crea una instancia de la clase `X509` usando los archivos de certificado y clave; para ello, añade este código debajo de la declaración `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Esto creará la clase `X509` usando los archivos `soil-moisture-sensor-x509-cert.pem` y `soil-moisture-sensor-x509-key.pem` creados anteriormente.

1. Reemplaza la línea de código que crea `device_client` a partir de una cadena de conexión por lo siguiente:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Esto se conectará usando el certificado X.509 en lugar de una cadena de conexión.
    
1. Elimina la línea con la variable `connection_string` .

1. Ejecuta el código. Supervisa los mensajes enviados a IoT Hub y envía solicitudes de método directo como antes. Verás que el dispositivo se conecta y envía lecturas de humedad del suelo, además de recibir solicitudes de método directo.

> 💁 Puedes encontrar este código en la carpeta [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) o en la carpeta [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 El programa del sensor de humedad del suelo está conectado a tu IoT Hub usando un certificado X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->