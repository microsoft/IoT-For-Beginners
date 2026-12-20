# Clasificar una imagen - Hardware IoT virtual y Raspberry Pi

En esta parte de la lección, enviarás la imagen capturada por la cámara al servicio Custom Vision para clasificarla.

## Enviar imágenes a Custom Vision

El servicio Custom Vision tiene un SDK de Python que puedes usar para clasificar imágenes.

### Tarea: enviar imágenes a Custom Vision

1. Abre la `fruit-quality-detector` carpeta en VS Code. Si usas un dispositivo IoT virtual, asegúrate de que el entorno virtual esté en ejecución en el terminal.

1. El SDK de Python para enviar imágenes a Custom Vision está disponible como paquete de Pip. Instálalo con el siguiente comando:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Añade las siguientes instrucciones de importación al principio del archivo `app.py` archivo:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Esto importa algunos módulos de las bibliotecas de Custom Vision: uno para autenticarse con la clave de predicción y otro que proporciona una clase de cliente de predicción que puede llamar a Custom Vision.

1. Añade el siguiente código al final del archivo:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Sustituye `<prediction_url>` por la URL que copiaste del cuadro de diálogo *URL de predicción* anteriormente en esta lección. Sustituye `<prediction key>` por la clave de predicción que copiaste del mismo cuadro de diálogo.

1. La URL de predicción proporcionada por el cuadro de diálogo *URL de predicción* está diseñada para usarse al llamar directamente al punto de conexión REST. El SDK de Python usa partes de la URL en distintos lugares. Añade el siguiente código para dividir esta URL en las partes necesarias:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Esto divide la URL y extrae el punto de conexión de `https://<location>.api.cognitive.microsoft.com`, el ID del proyecto y el nombre de la iteración publicada.

1. Crea un objeto predictor para realizar la predicción con el siguiente código:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Las `prediction_credentials` envuelven la clave de predicción. Luego se usan para crear un objeto cliente de predicción que apunta al punto de conexión.

1. Envía la imagen a Custom Vision con el siguiente código:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Esto devuelve la imagen al principio y luego la envía al cliente de predicción.

1. Por último, muestra los resultados con el siguiente código:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Esto recorrerá todas las predicciones devueltas y las mostrará en el terminal. Las probabilidades devueltas son números de coma flotante entre 0 y 1: 0 indica un 0 % de probabilidad de que coincida con la etiqueta, y 1 indica un 100 %.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Ejecuta el código con la cámara apuntando a algunas frutas, a un conjunto de imágenes apropiado o a frutas visibles en la cámara web si usas hardware IoT virtual. Verás el resultado en la consola:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Podrás ver la imagen capturada y estos valores en la pestaña **Predicciones** de Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/es/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Puedes encontrar este código en la carpeta [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) o en la carpeta [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 El programa clasificador de calidad de frutas se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->