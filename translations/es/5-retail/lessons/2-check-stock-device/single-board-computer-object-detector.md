# Llama a tu detector de objetos desde tu dispositivo IoT: hardware IoT virtual y Raspberry Pi

Una vez publicado, puedes usar el detector de objetos desde tu dispositivo IoT.

## Copiar el proyecto del clasificador de imágenes

La mayor parte del detector de existencias es igual que el clasificador de imágenes que creaste en una lección anterior.

### Tarea: copiar el proyecto del clasificador de imágenes

1. Crea una carpeta llamada `stock-counter` ya sea en tu ordenador, si usas un dispositivo IoT virtual, o en tu Raspberry Pi. Si usas un dispositivo IoT virtual, asegúrate de configurar un entorno virtual.

1. Configura el hardware de la cámara.

    * Si usas una Raspberry Pi, tendrás que instalar la PiCamera. También puedes fijar la cámara en una posición, por ejemplo, colgando el cable sobre una caja o una lata, o fijando la cámara a una caja con cinta adhesiva de doble cara.
    * Si usas un dispositivo IoT virtual, tendrás que instalar CounterFit y el adaptador PyCamera de CounterFit. Si vas a usar imágenes fijas, captura algunas imágenes que tu detector de objetos aún no haya visto. Si vas a usar tu cámara web, asegúrate de colocarla de forma que pueda ver las existencias que estás detectando.

1. Reproduce los pasos de la [lección 2 del proyecto de fabricación](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) para capturar imágenes de la cámara.

1. Reproduce los pasos de la [lección 2 del proyecto de fabricación](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) para llamar al clasificador de imágenes. Se reutilizará la mayor parte de este código para detectar objetos.

## Cambiar el código de clasificador a detector de imágenes

El código que usaste para clasificar imágenes es muy parecido al código para detectar objetos. La principal diferencia está en el método que se llama en el SDK de Custom Vision y en los resultados de la llamada.

### Tarea: cambiar el código de clasificador a detector de imágenes

1. Elimina las tres líneas de código que clasifican la imagen y procesan las predicciones:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Quita estas tres líneas.

1. Añade el siguiente código para detectar objetos en la imagen:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Este código llama al `detect_image` método del predictor para ejecutar el detector de objetos. Luego recopila todas las predicciones cuya probabilidad supere un umbral y las imprime en la consola.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Ejecuta este código para capturar una imagen, enviarla al detector de objetos e imprimir los objetos detectados. Si usas un dispositivo IoT virtual, asegúrate de que haya una imagen adecuada en CounterFit o de que esté seleccionada la cámara web. Si usas una Raspberry Pi, asegúrate de que la cámara apunte a los objetos de una estantería.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Puede que tengas que ajustar el `threshold` a un valor adecuado para tus imágenes.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/es/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Puedes encontrar este código en la carpeta [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) o [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Tu programa contador de existencias fue todo un éxito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->