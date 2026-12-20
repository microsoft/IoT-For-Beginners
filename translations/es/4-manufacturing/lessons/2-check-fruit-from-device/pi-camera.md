# Capturar una imagen - Raspberry Pi

En esta parte de la lección, añadirás un sensor de cámara a tu Raspberry Pi y leerás imágenes desde él.

## Hardware

La Raspberry Pi necesita una cámara.

La cámara que usarás es una [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Esta cámara está diseñada para funcionar con la Raspberry Pi y se conecta mediante un conector específico de la Pi.

> 💁 Esta cámara usa la [Camera Serial Interface, un protocolo de la Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), conocido como MIPI-CSI. Es un protocolo específico para enviar imágenes

## Conectar la cámara

La cámara se puede conectar a la Raspberry Pi mediante un cable plano.

### Tarea: conectar la cámara

![Una cámara Raspberry Pi](../../../../../translated_images/es/pi-camera-module.4278753c31bd6e75.webp)

1. Apaga la Pi.

1. Conecta a la cámara el cable plano que viene con ella. Para ello, tira suavemente de la pestaña de plástico negro del soporte para que salga un poco y luego desliza el cable dentro del conector, con el lado azul orientado en dirección contraria al objetivo y las tiras de contactos metálicos orientadas hacia el objetivo. Cuando esté completamente insertado, vuelve a colocar la pestaña de plástico negro en su sitio.

    Puedes encontrar una animación que muestra cómo abrir la pestaña e insertar el cable en la documentación de [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![El cable plano insertado en el módulo de cámara](../../../../../translated_images/es/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Retira el Grove Base Hat de la Pi.

1. Pasa el cable plano por la ranura de la cámara del Grove Base Hat. Asegúrate de que el lado azul del cable quede orientado hacia los puertos analógicos etiquetados **A0**, **A1** etc.

    ![El cable plano pasando por el Grove Base Hat](../../../../../translated_images/es/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Inserta el cable plano en el puerto de la cámara de la Pi. Una vez más, levanta la pestaña de plástico negro, inserta el cable y vuelve a bajar la pestaña. El lado azul del cable debe quedar orientado hacia los puertos USB y Ethernet.

    ![El cable plano conectado al conector de la cámara de la Pi](../../../../../translated_images/es/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Vuelve a colocar el Grove Base Hat

## Programar la cámara

Ahora se puede programar la Raspberry Pi para usar la cámara mediante la biblioteca de Python [PiCamera](https://pypi.org/project/picamera/) .

### Tarea: habilitar el modo de cámara heredado

Desafortunadamente, con el lanzamiento de Raspberry Pi OS Bullseye, el software de cámara incluido con el sistema operativo cambió, lo que significa que, de forma predeterminada, PiCamera ya no funciona. Se está desarrollando un reemplazo llamado PiCamera2, pero todavía no está listo para usarse.

Por ahora, puedes poner tu Pi en modo de cámara heredado para que PiCamera funcione. El conector de la cámara también está deshabilitado de forma predeterminada, pero al activar el software de cámara heredado se habilita automáticamente.

1. Enciende la Pi y espera a que arranque.

1. Inicia VS Code directamente en la Pi o conéctate mediante la extensión Remote SSH.

1. Ejecuta los siguientes comandos desde la terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Esto cambiará una configuración para habilitar el software de cámara heredado y luego reiniciará la Pi para que el cambio surta efecto.

1. Espera a que la Pi se reinicie y luego vuelve a iniciar VS Code.

### Tarea: programar la cámara

Programa el dispositivo.

1. Desde la terminal, crea una carpeta nueva en el `pi` directorio personal del usuario llamada `fruit-quality-detector`. Crea un archivo en esta carpeta llamado `app.py`.

1. Abre esta carpeta en VS Code.

1. Para interactuar con la cámara, puedes usar la biblioteca de Python PiCamera. Instala el paquete Pip con el siguiente comando:

    ```sh
    pip3 install picamera
    ```

1. Añade el siguiente código a tu `app.py` archivo:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Este código importa algunas bibliotecas necesarias, incluida la biblioteca `PiCamera` .

1. Añade el siguiente código debajo para inicializar la cámara:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Este código crea un objeto PiCamera y establece la resolución en 640x480. Aunque se admiten resoluciones más altas (de hasta 3280x2464), el clasificador de imágenes funciona con imágenes mucho más pequeñas (227x227) por lo que no es necesario capturar y enviar imágenes más grandes.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/es/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    La cámara tarda unos segundos en iniciarse; por eso, la `time.sleep(2)`

1. Añade el siguiente código debajo para capturar la imagen como datos binarios:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Este código crea un objeto `BytesIO` para almacenar datos binarios. La imagen se lee de la cámara como un archivo JPEG y se guarda en este objeto. Este objeto tiene un indicador de posición que permite saber en qué punto de los datos se encuentra, de modo que se puedan escribir más datos al final si es necesario; por eso, la `image.seek(0)` línea vuelve a colocar este indicador al principio para que más adelante se puedan leer todos los datos.

1. Debajo, añade lo siguiente para guardar la imagen en un archivo:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Este código abre un archivo llamado `image.jpg` para escribir y luego lee todos los datos del objeto `BytesIO` y los escribe en el archivo.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Apunta la cámara hacia algo y ejecuta este código.

1. Se capturará una imagen y se guardará como `image.jpg` en la carpeta actual. Verás este archivo en el explorador de VS Code. Selecciona el archivo para ver la imagen. Si hay que girarla, actualiza la `camera.rotation = 0` línea según sea necesario y toma otra foto.

> 💁 Puedes encontrar este código en la carpeta [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 El programa de la cámara se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->