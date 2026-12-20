# Clasificar una imagen con un clasificador de imágenes basado en IoT Edge - Wio Terminal

En esta parte de la lección, usarás el Clasificador de imágenes que se ejecuta en el dispositivo IoT Edge.

## Usar el clasificador de IoT Edge

El dispositivo IoT puede redirigirse para usar el clasificador de imágenes de IoT Edge. La URL del Clasificador de imágenes es `http://<IP address or name>/image`, sustituyendo `<IP address or name>` por la dirección IP o el nombre de host del equipo que ejecuta IoT Edge.

### Tarea: usar el clasificador de IoT Edge

1. Abre el `fruit-quality-detector` proyecto de la aplicación si aún no está abierto.

1. El clasificador de imágenes se ejecuta como una API REST mediante HTTP, no HTTPS, así que la llamada debe usar un cliente WiFi que funcione únicamente con llamadas HTTP. Esto significa que no se necesita el certificado. Elimina el `CERTIFICATE` del `config.h` archivo.

1. La URL de predicción del `config.h` archivo debe actualizarse a la nueva URL. También puedes eliminar el `PREDICTION_KEY` ya que no se necesita.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Reemplaza `<URL>` por la URL de tu clasificador.

1. En `main.cpp`, cambia la directiva de inclusión de WiFi Client Secure para importar la versión HTTP estándar:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Cambia la declaración de `WiFiClient` a la versión HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Selecciona la línea que establece el certificado en el cliente WiFi. Elimina la línea `client.setCACert(CERTIFICATE);` de la `connectWiFi` función.

1. En la `classifyImage` función, elimina la línea `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` que establece la clave de predicción en el encabezado.

1. Carga y ejecuta tu código. Apunta la cámara hacia alguna fruta y pulsa el botón C. Verás el resultado en el monitor serie:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Puedes encontrar este código en la carpeta [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 El programa clasificador de calidad de frutas se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->