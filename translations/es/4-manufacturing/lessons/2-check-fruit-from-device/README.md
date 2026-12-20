# Comprobar la calidad de la fruta desde un dispositivo IoT

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-16.215daf18b00631fb.webp)

> Apuntes visuales de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para ver una versión más grande.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introducción

En la última lección aprendiste sobre los clasificadores de imágenes y cómo entrenarlos para detectar fruta buena y mala. Para usar este clasificador de imágenes en una aplicación IoT, necesitas poder capturar una imagen con algún tipo de cámara y enviarla a la nube para clasificarla.

En esta lección aprenderás sobre los sensores de cámara y cómo usarlos con un dispositivo IoT para capturar una imagen. También aprenderás a llamar al clasificador de imágenes desde tu dispositivo IoT.

En esta lección veremos:

* [Sensores de cámara](#camera-sensors)
* [Capturar una imagen con un dispositivo IoT](#capture-an-image-using-an-iot-device)
* [Publicar tu clasificador de imágenes](#publish-your-image-classifier)
* [Clasificar imágenes desde tu dispositivo IoT](#classify-images-from-your-iot-device)
* [Mejorar el modelo](#Improve-the-model)

## Sensores de cámara

Los sensores de cámara, como su nombre indica, son cámaras que puedes conectar a tu dispositivo IoT. Pueden tomar imágenes fijas o capturar vídeo en streaming. Algunas devuelven datos de imagen sin procesar; otras los comprimen en un archivo de imagen, como JPEG o PNG. Normalmente, las cámaras que funcionan con dispositivos IoT son mucho más pequeñas y tienen menor resolución que las que quizá estés acostumbrado a usar, pero puedes conseguir cámaras de alta resolución que rivalizan con los teléfonos de gama alta. Puedes encontrar todo tipo de lentes intercambiables, configuraciones con varias cámaras, cámaras térmicas infrarrojas o cámaras UV.

![La luz de una escena pasa a través de una lente y se enfoca en un sensor CMOS](../../../../../translated_images/es/cmos-sensor.75f9cd74decb1371.webp)

La mayoría de los sensores de cámara usan sensores de imagen en los que cada píxel es un fotodiodo. Una lente enfoca la imagen sobre el sensor de imagen, y miles o millones de fotodiodos detectan la luz que incide en cada uno y la registran como datos de píxeles.

> 💁 Las lentes invierten las imágenes; luego, el sensor de la cámara vuelve a invertir la imagen para ponerla del lado correcto. Lo mismo ocurre con tus ojos: lo que ves se detecta al revés en la parte posterior del ojo y el cerebro lo corrige.

> 🎓 El sensor de imagen se conoce como sensor de píxeles activos (APS), y el tipo más popular de APS es un sensor semiconductor complementario de óxido metálico, o CMOS. Es posible que hayas oído el término sensor CMOS para referirse a los sensores de cámara.

Los sensores de cámara son sensores digitales que envían datos de imagen en formato digital, normalmente con la ayuda de una biblioteca que proporciona la comunicación. Las cámaras se conectan mediante protocolos como SPI para poder enviar grandes cantidades de datos; las imágenes son considerablemente más grandes que los valores individuales de un sensor, como un sensor de temperatura.

✅ ¿Qué limitaciones hay en cuanto al tamaño de las imágenes en los dispositivos IoT? Piensa especialmente en las restricciones del hardware de los microcontroladores.

## Capturar una imagen con un dispositivo IoT

Puedes usar tu dispositivo IoT para capturar una imagen y clasificarla.

### Tarea: capturar una imagen con un dispositivo IoT

Sigue la guía pertinente para capturar una imagen con tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Computadora de placa única - Raspberry Pi](pi-camera.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-camera.md)

## Publicar tu clasificador de imágenes

Entrenaste tu clasificador de imágenes en la última lección. Antes de poder usarlo desde tu dispositivo IoT, tienes que publicar el modelo.

### Iteraciones del modelo

Cuando entrenaste el modelo en la última lección, quizá hayas notado que la **pestaña Rendimiento** muestra las iteraciones en el lateral. Cuando entrenaste el modelo por primera vez, habrás visto la *Iteración 1* en el entrenamiento. Cuando mejoraste el modelo con las imágenes de predicción, habrás visto la *Iteración 2* en el entrenamiento.

Cada vez que entrenas el modelo, obtienes una nueva iteración. Esta es una forma de llevar un registro de las distintas versiones del modelo entrenadas con diferentes conjuntos de datos. Al hacer una **Prueba rápida**, hay un menú desplegable que puedes usar para seleccionar la iteración y comparar los resultados de varias iteraciones.

Cuando estés satisfecho con una iteración, puedes publicarla para que esté disponible para su uso desde aplicaciones externas. De este modo, puedes tener una versión publicada que usen tus dispositivos y, luego, trabajar en una nueva versión a lo largo de varias iteraciones y publicarla cuando estés satisfecho con ella.

### Tarea: publicar una iteración

Las iteraciones se publican desde el portal de Custom Vision.

1. Abre el portal de Custom Vision en [CustomVision.ai](https://customvision.ai) e inicia sesión si aún no lo has hecho. Luego, abre tu `fruit-quality-detector` proyecto.

1. Selecciona la **pestaña Rendimiento** entre las opciones de la parte superior

1. Selecciona la iteración más reciente de la lista de *iteraciones* del lateral

1. Selecciona el botón **Publicar** de la iteración

    ![El botón Publicar](../../../../../translated_images/es/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. En el cuadro de diálogo *Publicar modelo* , establece el *recurso de predicción* como el `fruit-quality-detector-prediction` recurso que creaste en la última lección. Deja el nombre como `Iteration2`y selecciona el botón **Publicar** .

1. Una vez publicado, selecciona el botón **URL de predicción** . Se mostrarán los detalles de la API de predicción, que necesitarás para llamar al modelo desde tu dispositivo IoT. La sección inferior se titula *Si tienes un archivo de imagen*, y estos son los detalles que necesitas. Copia la URL que se muestra; tendrá un aspecto similar a este:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Donde `<location>` será la ubicación que usaste al crear el recurso de Custom Vision y `<id>` será un identificador largo compuesto por letras y números.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/es/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Cuando se publica una nueva iteración, esta tiene un nombre diferente. ¿Cómo crees que podrías cambiar la iteración que usa un dispositivo IoT?

## Clasificar imágenes desde tu dispositivo IoT

Ahora puedes usar estos detalles de conexión para llamar al clasificador de imágenes desde tu dispositivo IoT.

### Tarea: clasificar imágenes desde tu dispositivo IoT

Sigue la guía pertinente para clasificar imágenes con tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-classify-image.md)

## Mejorar el modelo

Quizá descubras que los resultados obtenidos al usar la cámara conectada a tu dispositivo IoT no coinciden con lo que esperabas. Las predicciones no siempre son tan precisas como cuando se usan imágenes cargadas desde tu computadora. Esto se debe a que el modelo se entrenó con datos diferentes de los que se usan para hacer predicciones.

Para obtener los mejores resultados con un clasificador de imágenes, debes entrenar el modelo con imágenes que sean lo más parecidas posible a las que se usarán para hacer predicciones. Por ejemplo, si usaste la cámara de tu teléfono para capturar imágenes de entrenamiento, la calidad, la nitidez y el color de la imagen serán diferentes a los de una cámara conectada a un dispositivo IoT.

![Dos imágenes de plátanos: una de baja resolución y con poca luz, tomada con un dispositivo IoT, y otra de alta resolución y con buena luz, tomada con un teléfono](../../../../../translated_images/es/banana-picture-compare.174df164dc326a42.webp)

En la imagen de arriba, la foto del plátano de la izquierda se tomó con una Raspberry Pi Camera; la de la derecha muestra el mismo plátano en el mismo lugar, fotografiado con un iPhone. La diferencia de calidad es evidente: la foto del iPhone es más nítida, tiene colores más vivos y más contraste.

✅ ¿Qué más podría causar predicciones incorrectas en las imágenes capturadas por tu dispositivo IoT? Piensa en el entorno en el que podría usarse un dispositivo IoT y en los factores que pueden afectar a la imagen capturada.

Para mejorar el modelo, puedes volver a entrenarlo con las imágenes capturadas desde el dispositivo IoT.

### Tarea: mejorar el modelo

1. Clasifica varias imágenes de fruta madura y sin madurar con tu dispositivo IoT.

1. En el portal de Custom Vision, vuelve a entrenar el modelo usando las imágenes de la pestaña *Predicciones* .

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para volver a entrenar tu clasificador en la lección 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Si tus imágenes son muy distintas de las originales usadas para entrenar, puedes eliminar todas las imágenes originales seleccionándolas en la pestaña *Imágenes de entrenamiento* y seleccionando el botón **Eliminar** . Para seleccionar una imagen, coloca el cursor sobre ella y aparecerá una marca de verificación; selecciónala para marcar o desmarcar la imagen.

1. Entrena una nueva iteración del modelo y publícala siguiendo los pasos anteriores.

1. Actualiza la URL del punto de conexión en tu código y vuelve a ejecutar la aplicación.

1. Repite estos pasos hasta que estés satisfecho con los resultados de las predicciones.

---

## 🚀 Desafío

¿Cuánto afectan la resolución de la imagen y la iluminación a la predicción?

Prueba a cambiar la resolución de las imágenes en el código de tu dispositivo y comprueba si eso afecta a la calidad de las imágenes. Prueba también a cambiar la iluminación.

Si fueras a crear un dispositivo de producción para venderlo a granjas o fábricas, ¿cómo te asegurarías de que siempre ofrezca resultados coherentes?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Repaso y estudio autónomo

Entrenaste tu modelo de Custom Vision usando el portal. Para ello se necesitan imágenes disponibles, y en el mundo real quizá no puedas obtener datos de entrenamiento que coincidan con lo que captura la cámara de tu dispositivo. Puedes solucionar esto entrenando directamente desde tu dispositivo mediante la API de entrenamiento, para entrenar un modelo con imágenes capturadas desde tu dispositivo IoT.

* Lee sobre la API de entrenamiento en [el inicio rápido del SDK de Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Tarea

[Responder a los resultados de clasificación](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->