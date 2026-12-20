# Cuenta las existencias desde tu dispositivo IoT - Hardware IoT virtual y Raspberry Pi

Se puede usar una combinación de las predicciones y sus cuadros delimitadores para contar las existencias en una imagen

## Mostrar cuadros delimitadores

Como paso útil de depuración, no solo puedes imprimir los cuadros delimitadores, sino también dibujarlos en la imagen que se guardó en el disco al capturarla.

### Tarea: imprimir los cuadros delimitadores

1. Asegúrate de que el `stock-counter` proyecto esté abierto en VS Code y de que el entorno virtual esté activado si estás usando un dispositivo IoT virtual.

1. Cambia la `print` instrucción `for` del bucle por la siguiente para imprimir los cuadros delimitadores en la consola:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Ejecuta la aplicación con la cámara apuntando a algunas existencias en un estante. Los cuadros delimitadores se imprimirán en la consola, con valores de izquierda, arriba, ancho y alto entre 0 y 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tarea: dibujar cuadros delimitadores en la imagen

1. El paquete Pip [Pillow](https://pypi.org/project/Pillow/) se puede usar para dibujar en imágenes. Instálalo con el siguiente comando:

    ```sh
    pip3 install pillow
    ```

    Si estás usando un dispositivo IoT virtual, asegúrate de ejecutar esto desde dentro del entorno virtual activado.

1. Añade la siguiente instrucción de importación al principio del `app.py` archivo:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Esto importa el código necesario para editar la imagen.

1. Añade el siguiente código al final del `app.py` archivo:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Este código abre la imagen que se guardó anteriormente para editarla. A continuación, recorre las predicciones, obtiene los cuadros delimitadores y calcula la coordenada inferior derecha usando los valores del cuadro delimitador entre 0 y 1. Luego, estos valores se convierten en coordenadas de la imagen multiplicándolos por la dimensión correspondiente de la imagen. Por ejemplo, si el valor de la izquierda fuera 0,5 en una imagen de 600 píxeles de ancho, se convertiría en 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Ejecuta la aplicación con la cámara apuntando a algunas existencias en un estante. Verás el archivo `image.jpg` en el explorador de VS Code y podrás seleccionarlo para ver los cuadros delimitadores.

    ![4 latas de concentrado de tomate con cuadros delimitadores alrededor de cada lata](../../../../../translated_images/es/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Contar las existencias

En la imagen de arriba, los cuadros delimitadores se superponen ligeramente. Si esta superposición fuera mucho mayor, los cuadros delimitadores podrían indicar el mismo objeto. Para contar los objetos correctamente, debes ignorar los cuadros que tengan una superposición considerable.

### Tarea: contar las existencias ignorando las superposiciones

1. El paquete Pip [Shapely](https://pypi.org/project/Shapely/) se puede usar para calcular la intersección. Si usas una Raspberry Pi, primero tendrás que instalar una dependencia de biblioteca:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Instala el paquete Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Si estás usando un dispositivo IoT virtual, asegúrate de ejecutar esto desde dentro del entorno virtual activado.

1. Añade la siguiente instrucción de importación al principio del `app.py` archivo:

    ```python
    from shapely.geometry import Polygon
    ```

    Esto importa el código necesario para crear polígonos y calcular la superposición.

1. Añade el siguiente código antes del código que dibuja los cuadros delimitadores:

    ```python
    overlap_threshold = 0.20
    ```

    Esto define el porcentaje de superposición permitido antes de que los cuadros delimitadores se consideren el mismo objeto. 0.20 define una superposición del 20 %.

1. Para calcular la superposición con Shapely, es necesario convertir los cuadros delimitadores en polígonos Shapely. Añade la siguiente función para hacerlo:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Esto crea un polígono usando el cuadro delimitador de una predicción.

1. La lógica para eliminar objetos superpuestos consiste en comparar todos los cuadros delimitadores y, si algún par de predicciones tiene cuadros delimitadores que se superponen por encima del umbral, eliminar una de las predicciones. Para comparar todas las predicciones, se compara la predicción 1 con la 2, la 3, la 4, etc.; luego la 2 con la 3, la 4, etc. El siguiente código hace esto:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    La superposición se calcula usando el método de Shapely `Polygon.intersection` que devuelve un polígono con la superposición. Luego se calcula el área de este polígono. Este umbral de superposición no es un valor absoluto: debe ser un porcentaje del cuadro delimitador, así que se busca el cuadro delimitador más pequeño y se usa el umbral de superposición para calcular el área que puede tener la superposición sin superar el porcentaje establecido para el cuadro delimitador más pequeño. Si la superposición supera este valor, la predicción se marca para eliminarla.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Ejecuta la aplicación con la cámara apuntando a algunas existencias en un estante. El resultado indicará el número de cuadros delimitadores sin superposiciones que superen el umbral. Prueba a ajustar el valor `overlap_threshold` para ver qué predicciones se ignoran.

> 💁 Puedes encontrar este código en la carpeta [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) o [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 El programa para contar tus existencias funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->