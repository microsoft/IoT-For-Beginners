# Cuenta el inventario desde tu dispositivo IoT - Wio Terminal

Se pueden usar una combinación de las predicciones y sus cuadros delimitadores para contar el inventario de una imagen.

## Cuenta el inventario

![4 latas de pasta de tomate con cuadros delimitadores alrededor de cada lata](../../../../../translated_images/es/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

En la imagen de arriba, los cuadros delimitadores se superponen un poco. Si esta superposición fuera mucho mayor, los cuadros delimitadores podrían indicar el mismo objeto. Para contar los objetos correctamente, debes ignorar los cuadros con una superposición considerable.

### Tarea: contar el inventario ignorando las superposiciones

1. Abre tu `stock-counter` proyecto si aún no está abierto.

1. Encima de la `processPredictions` función, añade el siguiente código:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Esto define el porcentaje de superposición permitido antes de que se considere que los cuadros delimitadores corresponden al mismo objeto. 0.20 define una superposición del 20 %.

1. Debajo de esto y encima de la `processPredictions` función, añade el siguiente código para calcular la superposición entre dos rectángulos:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    Este código define una `Point` struct para almacenar puntos en la imagen y una `Rect` struct para definir un rectángulo mediante las coordenadas superior izquierda e inferior derecha. Luego define una `area` función que calcula el área de un rectángulo a partir de las coordenadas superior izquierda e inferior derecha.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Debajo de la `overlappingArea` función, declara una función para convertir un cuadro delimitador en un `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    Esto toma una predicción del detector de objetos, extrae el cuadro delimitador y usa sus valores para definir un rectángulo. El lado derecho se calcula sumando el ancho al lado izquierdo. La parte inferior se calcula sumando la altura a la parte superior.

1. Las predicciones deben compararse entre sí y, si dos predicciones se superponen más que el umbral, hay que eliminar una de ellas. El umbral de superposición es un porcentaje, así que debe multiplicarse por el tamaño del cuadro delimitador más pequeño para comprobar que la superposición supera el porcentaje indicado del cuadro delimitador, no el porcentaje indicado de toda la imagen. Empieza por borrar el contenido de la `processPredictions` función.

1. Añade lo siguiente a la `processPredictions` función vacía:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    Este código declara un vector para almacenar las predicciones que no se superponen. Luego recorre todas las predicciones y crea un `Rect` a partir del cuadro delimitador.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Después, añade el siguiente código para enviar los detalles de las predicciones aprobadas al monitor serie:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    Este código recorre las predicciones aprobadas e imprime sus detalles en el monitor serie.

1. Debajo de esto, añade código para imprimir en el monitor serie el número de elementos contados:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Luego, esto podría enviarse a un servicio de IoT para alertar si los niveles de inventario son bajos.

1. Sube y ejecuta el código. Apunta la cámara a los objetos de un estante y pulsa el botón C. Prueba a ajustar el valor de `overlap_threshold` para ver cómo se ignoran las predicciones.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 Puedes encontrar este código en la carpeta [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 El programa para contar el inventario funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->