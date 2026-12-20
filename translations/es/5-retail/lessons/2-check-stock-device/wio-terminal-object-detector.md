# Llama a tu detector de objetos desde tu dispositivo IoT - Wio Terminal

Una vez publicado el detector de objetos, puedes usarlo desde tu dispositivo IoT.

## Copia el proyecto del clasificador de imágenes

La mayor parte de tu detector de existencias es igual que el clasificador de imágenes que creaste en una lección anterior.

### Tarea: copia el proyecto del clasificador de imágenes

1. Conecta tu ArduCam a tu Wio Terminal siguiendo los pasos de [la lección 2 del proyecto de fabricación](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    También puedes fijar la cámara en una posición, por ejemplo, colgando el cable sobre una caja o una lata, o fijando la cámara a una caja con cinta de doble cara.

1. Crea un proyecto nuevo de Wio Terminal con PlatformIO. Llámalo `stock-counter`.

1. Repite los pasos de [la lección 2 del proyecto de fabricación](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) para capturar imágenes con la cámara.

1. Repite los pasos de [la lección 2 del proyecto de fabricación](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) para llamar al clasificador de imágenes. Se reutilizará la mayor parte de este código para detectar objetos.

## Cambia el código de clasificador a detector de imágenes

El código que usaste para clasificar imágenes es muy parecido al código para detectar objetos. La diferencia principal es la URL que se invoca, que obtuviste de Custom Vision, y los resultados de la llamada.

### Tarea: cambia el código de clasificador a detector de imágenes

1. Añade la siguiente directiva include al principio del `main.cpp` archivo:

    ```cpp
    #include <vector>
    ```

1. Cambia el nombre de la `classifyImage` función a `detectStock`, tanto el nombre de la función como la llamada en la `buttonPressed` función.

1. Encima de la `detectStock` función, declara un umbral para filtrar las detecciones con baja probabilidad:

    ```cpp
    const float threshold = 0.3f;
    ```

    A diferencia de un clasificador de imágenes, que solo devuelve un resultado por etiqueta, el detector de objetos devuelve varios resultados, por lo que hay que filtrar los que tengan baja probabilidad.

1. Encima de la `detectStock` función, declara una función para procesar las predicciones:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Esta función toma una lista de predicciones y las imprime en el monitor serie.

1. En la `detectStock` función, reemplaza el contenido del `for` bucle que recorre las predicciones por lo siguiente:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Esto recorre las predicciones y compara la probabilidad con el umbral. Todas las predicciones cuya probabilidad supere el umbral se añaden a una `list` y se pasan a la `processPredictions` función.

1. Sube y ejecuta el código. Apunta la cámara a objetos en una estantería y pulsa el botón C. Verás el resultado en el monitor serie:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Es posible que tengas que ajustar `threshold` a un valor adecuado para tus imágenes.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/es/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Puedes encontrar este código en la carpeta [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Tu programa para contar existencias funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->