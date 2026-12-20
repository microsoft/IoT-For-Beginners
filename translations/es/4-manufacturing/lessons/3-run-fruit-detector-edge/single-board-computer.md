# Clasificar una imagen usando un clasificador de imágenes basado en IoT Edge: hardware IoT virtual y Raspberry Pi

En esta parte de la lección, usarás el clasificador de imágenes que se ejecuta en el dispositivo IoT Edge.

## Usar el clasificador de IoT Edge

El dispositivo IoT se puede redirigir para usar el clasificador de imágenes de IoT Edge. La URL del clasificador de imágenes es `http://<IP address or name>/image`, reemplazando `<IP address or name>` por la dirección IP o el nombre de host del equipo que ejecuta IoT Edge.

La biblioteca de Python para Custom Vision solo funciona con modelos alojados en la nube, no con modelos alojados en IoT Edge. Esto significa que tendrás que usar la API REST para llamar al clasificador.

### Tarea: usar el clasificador de IoT Edge

1. Abre el `fruit-quality-detector` proyecto en VS Code si aún no está abierto. Si utilizas un dispositivo IoT virtual, asegúrate de que el entorno virtual esté activado.

1. Abre el `app.py` archivo y elimina las instrucciones de importación de `azure.cognitiveservices.vision.customvision.prediction` y `msrest.authentication`.

1. Añade la siguiente importación al principio del archivo:

    ```python
    import requests
    ```

1. Elimina todo el código después de guardar la imagen en un archivo, desde `image_file.write(image.read())` hasta el final del archivo.

1. Añade el siguiente código al final del archivo:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Reemplaza `<URL>` por la URL de tu clasificador.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Ejecuta el código con la cámara apuntando a una fruta, a un conjunto de imágenes apropiado o a una fruta visible en la cámara web si usas hardware IoT virtual. Verás el resultado en la consola:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Puedes encontrar este código en la carpeta [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) o [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) folder.

😀 El programa clasificador de calidad de frutas se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->