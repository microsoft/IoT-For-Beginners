# Capturar una imagen - Hardware virtual de IoT

En esta parte de la lección, añadirás un sensor de cámara a tu dispositivo virtual de IoT y leerás imágenes desde él.

## Hardware

El dispositivo virtual de IoT usará una cámara simulada que envía imágenes desde archivos o desde tu cámara web.

### Añadir la cámara a CounterFit

Para usar una cámara virtual, tienes que añadir una a la aplicación CounterFit

#### Tarea: añadir la cámara a CounterFit

Añade la cámara a la aplicación CounterFit.

1. Crea una nueva aplicación Python en tu ordenador, en una carpeta llamada `fruit-quality-detector` con un único archivo llamado `app.py` y un entorno virtual de Python, y añade los paquetes pip de CounterFit.

    > ⚠️ Puedes consultar [las instrucciones para crear y configurar un proyecto Python de CounterFit en la lección 1, si lo necesitas](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instala un paquete Pip adicional para instalar un shim de CounterFit que pueda comunicarse con los sensores de cámara simulando parte del paquete [Picamera de Pip](https://pypi.org/project/picamera/). Asegúrate de instalarlo desde un terminal con el entorno virtual activado.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Asegúrate de que la aplicación web CounterFit esté en ejecución

1. Crea una cámara:

    1. En el cuadro *Crear sensor* del panel *Sensores* despliega el cuadro *Tipo de sensor* y selecciona *Cámara*.

    1. Establece *Nombre* en `Picamera`

    1. Selecciona el botón **Añadir** para crear la cámara

    ![La configuración de la cámara](../../../../../translated_images/es/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Se creará la cámara y aparecerá en la lista de sensores.

    ![La cámara creada](../../../../../translated_images/es/counterfit-camera.001ec52194c8ee5d.webp)

## Programar la cámara

Ahora se puede programar el dispositivo virtual de IoT para que use la cámara virtual.

### Tarea: programar la cámara

Programa el dispositivo.

1. Asegúrate de que la aplicación `fruit-quality-detector` esté abierta en VS Code

1. Abre el archivo `app.py` archivo

1. Añade el siguiente código al principio de `app.py` para conectar la aplicación a CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Añade el siguiente código a tu archivo `app.py` archivo:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Este código importa algunas bibliotecas necesarias, incluida la clase `PiCamera` de la biblioteca counterfit_shims_picamera biblioteca.

1. Añade el siguiente código debajo para inicializar la cámara:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Este código crea un objeto PiCamera y establece la resolución en 640x480. Aunque admite resoluciones más altas, el clasificador de imágenes funciona con imágenes mucho más pequeñas (227x227) por lo que no es necesario capturar y enviar imágenes más grandes.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Añade el siguiente código debajo para capturar la imagen como datos binarios:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Este código crea un objeto `BytesIO` para almacenar datos binarios. La imagen se lee de la cámara como un archivo JPEG y se almacena en este objeto. Este objeto tiene un indicador de posición para saber dónde se encuentra en los datos, de modo que se puedan escribir más datos al final si es necesario. Por eso, la línea `image.seek(0)` devuelve esta posición al principio para que todos los datos se puedan leer más adelante.

1. Debajo, añade lo siguiente para guardar la imagen en un archivo:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Este código abre un archivo llamado `image.jpg` para escritura y luego lee todos los datos del objeto `BytesIO` y los escribe en el archivo.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Configura la imagen que capturará la cámara en CounterFit. Puedes establecer *Origen* en *Archivo*, y luego cargar un archivo de imagen, o establecer *Origen* en *Cámara web*, y las imágenes se capturarán con tu cámara web. Asegúrate de seleccionar el botón **Establecer** después de seleccionar una imagen o tu cámara web.

    ![CounterFit con un archivo establecido como origen de la imagen y una cámara web configurada, que muestra en la vista previa a una persona sosteniendo un plátano](../../../../../translated_images/es/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Se capturará una imagen y se guardará como `image.jpg` en la carpeta actual. Verás este archivo en el explorador de VS Code. Selecciona el archivo para ver la imagen. Si hay que girarla, actualiza la línea `camera.rotation = 0` según sea necesario y toma otra foto.

> 💁 Puedes encontrar este código en la carpeta [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 El programa de la cámara funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->