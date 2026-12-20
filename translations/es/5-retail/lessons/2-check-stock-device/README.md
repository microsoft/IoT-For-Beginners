# Revisar las existencias desde un dispositivo IoT

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-20.0211df9551a8abb3.webp)

> Apuntes visuales de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño mayor.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introducción

En la lección anterior aprendiste sobre los distintos usos de la detección de objetos en el comercio minorista. También aprendiste a entrenar un detector de objetos para identificar existencias. En esta lección aprenderás a usar el detector de objetos desde tu dispositivo IoT para contar las existencias.

En esta lección veremos:

* [Conteo de existencias](#stock-counting)
* [Llamar al detector de objetos desde tu dispositivo IoT](#call-your-object-detector-from-your-iot-device)
* [Cuadros delimitadores](#bounding-boxes)
* [Volver a entrenar el modelo](#retrain-the-model)
* [Contar existencias](#count-stock)

> 🗑 Esta es la última lección de este proyecto, así que, después de completar esta lección y la tarea, no olvides limpiar tus servicios en la nube. Necesitarás los servicios para completar la tarea, así que asegúrate de terminarla primero.
>
> Consulta [la guía para limpiar el proyecto](../../../clean-up.md) si necesitas instrucciones sobre cómo hacerlo.

## Conteo de existencias

Los detectores de objetos se pueden usar para revisar las existencias, ya sea contándolas o comprobando que estén donde deberían. Se pueden instalar dispositivos IoT con cámaras por toda la tienda para supervisar las existencias, empezando por las zonas de mayor interés en las que es importante reponer los artículos, como las áreas donde se almacenan cantidades pequeñas de productos de alto valor.

Por ejemplo, si una cámara apunta a un conjunto de estantes en los que caben 8 latas de pasta de tomate y un detector de objetos solo detecta 7, falta una y hay que reponerla.

![7 latas de pasta de tomate en un estante, 4 en la fila superior y 3 encima](../../../../../translated_images/es/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

En la imagen anterior, un detector de objetos ha detectado 7 latas de pasta de tomate en un estante en el que caben 8. El dispositivo IoT no solo puede enviar una notificación de que hay que reponer existencias, sino que incluso puede indicar la ubicación del artículo que falta, un dato importante si se usan robots para reponer los estantes.

> 💁 Según la tienda y la popularidad del artículo, probablemente no se repondrían las existencias si solo faltara 1 lata. Tendrías que crear un algoritmo que determine cuándo reponerlas según tus productos, clientes y otros criterios.

✅ ¿En qué otros escenarios podrías combinar la detección de objetos y los robots?

A veces puede haber existencias equivocadas en los estantes. Esto podría deberse a un error humano al reponerlos o a que los clientes cambien de opinión sobre una compra y dejen un artículo en el primer espacio disponible. Si se trata de un artículo no perecedero, como los alimentos enlatados, esto solo es una molestia. Si es un producto perecedero, como un alimento congelado o refrigerado, podría significar que ya no se puede vender porque quizá sea imposible saber cuánto tiempo estuvo fuera del congelador.

La detección de objetos se puede usar para detectar artículos que no deberían estar allí y, de nuevo, avisar a una persona o a un robot para que los devuelva en cuanto se detecten.

![Una lata de maíz tierno colocada por error en el estante de la pasta de tomate](../../../../../translated_images/es/stock-rogue-corn.be1f3ada8c457854.webp)

En la imagen anterior, se ha colocado una lata de maíz tierno en el estante junto a la pasta de tomate. El detector de objetos la ha detectado, lo que permite que el dispositivo IoT avise a una persona o a un robot para que devuelva la lata a su lugar correcto.

## Llamar al detector de objetos desde tu dispositivo IoT

Se puede llamar desde tu dispositivo IoT al detector de objetos que entrenaste en la lección anterior.

### Tarea: publicar una iteración del detector de objetos

Las iteraciones se publican desde el portal de Custom Vision.

1. Abre el portal de Custom Vision en [CustomVision.ai](https://customvision.ai) e inicia sesión si todavía no lo has abierto. Luego, abre tu `stock-detector` proyecto.

1. Selecciona la pestaña **Rendimiento** entre las opciones de la parte superior

1. Selecciona la iteración más reciente de la lista de *Iteraciones* del lateral

1. Selecciona el botón **Publicar** de la iteración

    ![El botón Publicar](../../../../../translated_images/es/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. En el cuadro de diálogo *Publicar modelo* , configura el *recurso de predicción* como el `stock-detector-prediction` recurso que creaste en la lección anterior. Deja el nombre tal como está `Iteration2`y selecciona el botón **Publicar** .

1. Una vez publicada, selecciona el botón **URL de predicción** . Se mostrarán los detalles de la API de predicción, que necesitarás para llamar al modelo desde tu dispositivo IoT. La sección inferior se llama *Si tienes un archivo de imagen*, y estos son los detalles que necesitas. Copia la URL que se muestra; será parecida a esta:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Donde `<location>` será la ubicación que usaste al crear el recurso de Custom Vision, y `<id>` será un identificador largo compuesto por letras y números.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/es/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Cuando se publica una nueva iteración, esta tiene un nombre diferente. ¿Cómo crees que podrías cambiar la iteración que usa un dispositivo IoT?

### Tarea: llamar al detector de objetos desde tu dispositivo IoT

Sigue la guía correspondiente a continuación para usar el detector de objetos desde tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo virtual](single-board-computer-object-detector.md)

## Cuadros delimitadores

Al usar el detector de objetos, no solo obtienes los objetos detectados con sus etiquetas y probabilidades, sino también los cuadros delimitadores de los objetos. Estos definen dónde detectó el detector de objetos el objeto con la probabilidad indicada.

> 💁 Un cuadro delimitador es un recuadro que define el área que contiene el objeto detectado; es decir, delimita el objeto.

Los resultados de una predicción en la pestaña **Predicciones** de Custom Vision muestran los cuadros delimitadores dibujados sobre la imagen enviada para la predicción.

![4 latas de pasta de tomate en un estante, con predicciones para las 4 detecciones: 35,8 %, 33,5 %, 25,7 % y 16,6 %](../../../../../translated_images/es/custom-vision-stock-prediction.942266ab1bcca341.webp)

En la imagen anterior se detectaron 4 latas de pasta de tomate. En los resultados, se superpone un cuadrado rojo a cada objeto detectado en la imagen, que indica el cuadro delimitador del objeto.

✅ Abre las predicciones en Custom Vision y examina los cuadros delimitadores.

Los cuadros delimitadores se definen con 4 valores: superior, izquierda, altura y anchura. Estos valores están en una escala de 0 a 1 y representan las posiciones como porcentaje del tamaño de la imagen. El origen (la posición 0,0) está en la esquina superior izquierda de la imagen, por lo que el valor superior es la distancia desde la parte superior, y la parte inferior del cuadro delimitador corresponde al valor superior más la altura.

![Un cuadro delimitador alrededor de una lata de pasta de tomate](../../../../../translated_images/es/bounding-box.1420a7ea0d3d15f7.webp)

La imagen anterior tiene 600 píxeles de ancho y 800 de alto. El cuadro delimitador comienza a 320 píxeles desde arriba, lo que da una coordenada superior de 0.4 (800 x 0.4 = 320). Desde la izquierda, el cuadro delimitador comienza a 240 píxeles, lo que da una coordenada izquierda de 0.4 (600 x 0.4 = 240). La altura del cuadro delimitador es de 240 píxeles, lo que da un valor de altura de 0.3 (800 x 0.3 = 240). La anchura del cuadro delimitador es de 120 píxeles, lo que da un valor de anchura de 0.2 (600 x 0.2 = 120).

| Coordenada | Valor |
| ---------- | ----: |
| Superior        | 0.4   |
| Izquierda       | 0.4   |
| Altura     | 0.3   |
| Anchura      | 0.2   |

El uso de valores porcentuales de 0 a 1 significa que, independientemente del tamaño al que se escale la imagen, el cuadro delimitador comienza a 0.4 del ancho y de la altura, y mide 0.3 de la altura y 0.2 del ancho.

Puedes combinar los cuadros delimitadores con las probabilidades para evaluar la precisión de una detección. Por ejemplo, un detector de objetos puede detectar varios objetos que se superponen, como una lata dentro de otra. Tu código podría examinar los cuadros delimitadores, comprender que esto es imposible e ignorar los objetos que se superponen considerablemente con otros.

![Dos cuadros delimitadores superpuestos sobre una lata de pasta de tomate](../../../../../translated_images/es/overlap-object-detection.d431e03cae75072a.webp)

En el ejemplo anterior, un cuadro delimitador indicaba una lata de pasta de tomate predicha con una probabilidad del 78,3 %. Un segundo cuadro delimitador, ligeramente más pequeño, está dentro del primero y tiene una probabilidad del 64,3 %. Tu código puede comprobar los cuadros delimitadores, ver que se superponen por completo e ignorar la probabilidad más baja, ya que no es posible que una lata esté dentro de otra.

✅ ¿Se te ocurre alguna situación en la que sea válido detectar un objeto dentro de otro?

## Volver a entrenar el modelo

Al igual que con el clasificador de imágenes, puedes volver a entrenar el modelo con los datos capturados por tu dispositivo IoT. El uso de estos datos del mundo real garantizará que el modelo funcione bien cuando se use desde tu dispositivo IoT.

A diferencia del clasificador de imágenes, no basta con etiquetar una imagen. En su lugar, debes revisar cada cuadro delimitador detectado por el modelo. Si el cuadro rodea algo equivocado, hay que eliminarlo; si está en una ubicación incorrecta, hay que ajustarlo.

### Tarea: volver a entrenar el modelo

1. Asegúrate de haber capturado una variedad de imágenes con tu dispositivo IoT.

1. En la pestaña **Predicciones** , selecciona una imagen. Verás cuadros rojos que indican los cuadros delimitadores de los objetos detectados.

1. Revisa cada cuadro delimitador. Selecciónalo para ver una ventana emergente con la etiqueta. Si hace falta, usa los controles de las esquinas del cuadro delimitador para ajustar el tamaño. Si la etiqueta es incorrecta, elimínala con el botón **X** y agrega la etiqueta correcta. Si el cuadro delimitador no contiene ningún objeto, elimínalo con el botón de la papelera.

1. Cuando termines, cierra el editor y la imagen pasará de la pestaña **Predicciones** a la pestaña **Imágenes de entrenamiento** . Repite el proceso para todas las predicciones.

1. Usa el botón **Entrenar** para volver a entrenar el modelo. Cuando termine de entrenarse, publica la iteración y actualiza tu dispositivo IoT para que use la URL de la nueva iteración.

1. Vuelve a implementar el código y prueba tu dispositivo IoT.

## Contar existencias

Puedes contar las existencias de un estante combinando la cantidad de objetos detectados con los cuadros delimitadores.

### Tarea: contar existencias

Sigue la guía correspondiente a continuación para contar las existencias usando los resultados del detector de objetos de tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo virtual](single-board-computer-count-stock.md)

---

## 🚀 Desafío

¿Puedes detectar existencias incorrectas? Entrena el modelo con varios objetos y luego actualiza la aplicación para que te avise si se detectan existencias equivocadas.

Incluso podrías ir más allá y detectar existencias colocadas una al lado de otra en el mismo estante, y comprobar si algo está en el lugar equivocado definiendo límites para los cuadros delimitadores.

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Repaso y estudio autónomo

* Obtén más información sobre cómo diseñar un sistema integral de detección de existencias en la guía de patrones [Detección de productos agotados en el perímetro, en Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Descubre otras formas de crear soluciones integrales para el comercio minorista que combinen distintos servicios de IoT y en la nube viendo este [Detrás de escena de una solución para el comercio minorista - Práctica! video en YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Tarea

[Usa tu detector de objetos en el perímetro](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->