# Entrenar un detector de objetos

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-19.cf6973cecadf080c.webp)

> Apuntes visuales de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en mayor tamaño.

Este video ofrece una descripción general de la detección de objetos con el servicio Azure Custom Vision, un servicio que se tratará en esta lección.

[![Custom Vision 2: detección de objetos fácil | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Haz clic en la imagen de arriba para ver el video

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introducción

En el proyecto anterior, usaste IA para entrenar un clasificador de imágenes, un modelo que puede determinar si una imagen contiene algo, como fruta madura o fruta verde. Otro tipo de modelo de IA que se puede usar con imágenes es la detección de objetos. Estos modelos no clasifican una imagen por etiquetas; en cambio, se entrenan para reconocer objetos y pueden encontrarlos en las imágenes. No solo detectan que el objeto está presente en la imagen, sino también dónde se encuentra. Esto te permite contar objetos en las imágenes.

En esta lección aprenderás sobre la detección de objetos, incluido cómo se puede usar en el comercio minorista. También aprenderás a entrenar un detector de objetos en la nube.

En esta lección trataremos lo siguiente:

* [Detección de objetos](#object-detection)
* [Usar la detección de objetos en el comercio minorista](#use-object-detection-in-retail)
* [Entrenar un detector de objetos](#train-an-object-detector)
* [Probar tu detector de objetos](#test-your-object-detector)
* [Volver a entrenar tu detector de objetos](#retrain-your-object-detector)

## Detección de objetos

La detección de objetos consiste en detectar objetos en imágenes mediante IA. A diferencia del clasificador de imágenes que entrenaste en el último proyecto, la detección de objetos no consiste en predecir la mejor etiqueta para toda una imagen, sino en encontrar uno o varios objetos en ella.

### Detección de objetos frente a clasificación de imágenes

La clasificación de imágenes consiste en clasificar una imagen en su conjunto: ¿cuáles son las probabilidades de que toda la imagen coincida con cada etiqueta? Obtienes las probabilidades correspondientes a todas las etiquetas usadas para entrenar el modelo.

![Clasificación de imágenes de anacardos y pasta de tomate](../../../../../translated_images/es/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

En el ejemplo anterior, se clasifican dos imágenes mediante un modelo entrenado para clasificar envases de anacardos o latas de pasta de tomate. La primera imagen muestra un envase de anacardos y el clasificador de imágenes devuelve dos resultados:

| Etiqueta            | Probabilidad |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

La segunda imagen muestra una lata de pasta de tomate y estos son los resultados:

| Etiqueta            | Probabilidad |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Podrías usar estos valores con un porcentaje de umbral para predecir qué contiene la imagen. Pero ¿qué pasa si una imagen contiene varias latas de pasta de tomate, o tanto anacardos como pasta de tomate? Probablemente, los resultados no serían los que buscas. Aquí es donde entra en juego la detección de objetos.

La detección de objetos consiste en entrenar un modelo para que reconozca objetos. En vez de proporcionarle imágenes que contienen el objeto e indicarle que cada imagen corresponde a una etiqueta u otra, marcas la sección de la imagen que contiene el objeto específico y le asignas una etiqueta. Puedes etiquetar uno o varios objetos en una imagen. De este modo, el modelo aprende cómo es el objeto en sí, y no solo cómo son las imágenes que lo contienen.

Cuando lo uses para predecir el contenido de imágenes, en lugar de obtener una lista de etiquetas y porcentajes, obtendrás una lista de objetos detectados, con su cuadro delimitador y la probabilidad de que el objeto coincida con la etiqueta asignada.

> 🎓 *Cuadros delimitadores* son los recuadros que rodean un objeto.

![Detección de objetos de anacardos y pasta de tomate](../../../../../translated_images/es/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

La imagen anterior contiene un envase de anacardos y tres latas de pasta de tomate. El detector de objetos detectó los anacardos y devolvió el cuadro delimitador que los contiene, junto con la probabilidad de que el cuadro delimitador contenga el objeto, que en este caso es del 97,6 %. El detector también detectó tres latas de pasta de tomate y proporcionó tres cuadros delimitadores independientes, uno para cada lata detectada, cada uno con la probabilidad de que el cuadro delimitador contenga una lata de pasta de tomate.

✅ Piensa en algunos escenarios distintos en los que te gustaría usar modelos de IA basados en imágenes. ¿Cuáles requerirían clasificación y cuáles detección de objetos?

### Cómo funciona la detección de objetos

La detección de objetos usa modelos de ML complejos. Estos modelos dividen la imagen en varias celdas y luego comprueban si el centro del cuadro delimitador coincide con el centro de una imagen que corresponda a alguna de las imágenes usadas para entrenar el modelo. Puedes imaginarlo como ejecutar un clasificador de imágenes en distintas partes de la imagen para buscar coincidencias.

> 💁 Esta es una simplificación muy drástica. Existen muchas técnicas de detección de objetos; puedes leer más sobre ellas en la [página de detección de objetos de Wikipedia](https://wikipedia.org/wiki/Object_detection).

Hay varios modelos diferentes que pueden detectar objetos. Un modelo especialmente conocido es [YOLO (Solo miras una vez)](https://pjreddie.com/darknet/yolo/), que es increíblemente rápido y puede detectar 20 clases de objetos diferentes, como personas, perros, botellas y automóviles.

✅ Lee sobre el modelo YOLO en [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Los modelos de detección de objetos se pueden volver a entrenar mediante el aprendizaje por transferencia para detectar objetos personalizados.

## Usar la detección de objetos en el comercio minorista

La detección de objetos tiene múltiples usos en el comercio minorista. Algunos son:

* **Control y recuento de existencias** : reconoce cuándo quedan pocas existencias en las estanterías. Si las existencias son escasas, se pueden enviar notificaciones al personal o a los robots para que repongan las estanterías.
* **Detección de mascarillas** : en las tiendas que exigen el uso de mascarillas durante emergencias de salud pública, la detección de objetos puede reconocer a las personas que llevan mascarilla y a las que no.
* **Facturación automatizada** : detecta los artículos que se retiran de las estanterías en tiendas automatizadas y cobra a los clientes de forma adecuada.
* **Detección de peligros** : reconoce artículos rotos en el suelo o líquidos derramados y avisa a los equipos de limpieza.

✅ Investiga un poco: ¿qué otros casos de uso podría tener la detección de objetos en el comercio minorista?

## Entrenar un detector de objetos

Puedes entrenar un detector de objetos con Custom Vision, de forma similar a como entrenaste un clasificador de imágenes.

### Tarea: crear un detector de objetos

1. Crea un grupo de recursos para este proyecto llamado `stock-detector`

1. Crea un recurso de entrenamiento gratuito de Custom Vision y un recurso de predicción gratuito de Custom Vision en el `stock-detector` grupo de recursos. Asígnales los nombres `stock-detector-training` y `stock-detector-prediction`.

    > 💁 Solo puedes tener un recurso gratuito de entrenamiento y otro de predicción, así que asegúrate de haber limpiado el proyecto de las lecciones anteriores.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para crear recursos de entrenamiento y predicción del proyecto 4, lección 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Abre el portal de Custom Vision en [CustomVision.ai](https://customvision.ai)e inicia sesión con la cuenta Microsoft que usaste para tu cuenta de Azure.

1. Sigue la sección [Crear un proyecto nuevo de la guía de inicio rápido Crear un detector de objetos en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) para crear un proyecto de Custom Vision. Es posible que la interfaz de usuario cambie; esta documentación es siempre la referencia más actualizada.

    Llama al proyecto `stock-detector`.

    Cuando crees el proyecto, asegúrate de usar el recurso que `stock-detector-training` creaste anteriormente. Usa el tipo de proyecto *Detección de objetos* y el dominio *Productos en estanterías* .

    ![Configuración del proyecto de Custom Vision: nombre fruit-quality-detector, sin descripción, recurso fruit-quality-detector-training, tipo de proyecto clasificación, tipos de clasificación multiclase y dominios alimentos](../../../../../translated_images/es/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ El dominio de productos en estanterías está específicamente destinado a detectar existencias en las estanterías de las tiendas. Obtén más información sobre los distintos dominios en la documentación [Seleccionar un dominio de Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Dedica un tiempo a explorar la interfaz de usuario de Custom Vision para tu detector de objetos.

### Tarea: entrenar tu detector de objetos

Para entrenar tu modelo, necesitarás un conjunto de imágenes que contengan los objetos que quieres detectar.

1. Reúne imágenes que contengan el objeto que quieres detectar. Necesitarás al menos 15 imágenes de cada objeto que quieras detectar, tomadas desde distintos ángulos y con diferentes condiciones de iluminación, aunque cuantas más, mejor. Este detector de objetos usa el dominio *Productos en estanterías* , así que intenta disponer los objetos como si estuvieran en una estantería de una tienda. También necesitarás algunas imágenes para probar el modelo. Si detectas más de un objeto, procura que algunas imágenes de prueba contengan todos los objetos.

    > 💁 Las imágenes con varios objetos diferentes cuentan para el mínimo de 15 imágenes de cada objeto que aparece en ellas.

    Tus imágenes deben ser PNG o JPEG y tener menos de 6 MB. Si, por ejemplo, las creas con un iPhone, podrían ser imágenes HEIC de alta resolución, por lo que tendrás que convertirlas y quizá reducir su tamaño. Cuantas más imágenes, mejor; además, debería haber una cantidad similar de imágenes de fruta madura y verde.

    El modelo está diseñado para productos en estanterías, así que intenta fotografiar los objetos en estanterías.

    Puedes encontrar algunas imágenes de ejemplo que puedes usar en la carpeta [images](../../../../../5-retail/lessons/1-train-stock-detector/images) de anacardos y pasta de tomate.

1. Sigue la sección [Cargar y etiquetar imágenes de la guía de inicio rápido Crear un detector de objetos en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) para cargar tus imágenes de entrenamiento. Crea etiquetas pertinentes según los tipos de objetos que quieras detectar.

    ![Cuadros de diálogo de carga que muestran la carga de imágenes de plátanos maduros y verdes](../../../../../translated_images/es/image-upload-object-detector.77c7892c3093cb59.webp)

    Cuando dibujes cuadros delimitadores alrededor de los objetos, procura que queden bien ajustados. Puede llevar un tiempo delinear todas las imágenes, pero la herramienta detectará los cuadros delimitadores que considera adecuados, lo que agiliza el proceso.

    ![Etiquetado de pasta de tomate](../../../../../translated_images/es/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Si tienes más de 15 imágenes de cada objeto, puedes entrenar el modelo después de las primeras 15 y luego usar la función **Etiquetas sugeridas** . Esta función usará el modelo entrenado para detectar los objetos en las imágenes sin etiquetar. Después puedes confirmar los objetos detectados o rechazarlos y volver a dibujar los cuadros delimitadores. Esto puede ahorrarte *mucho* tiempo.

1. Sigue la sección [Entrenar el detector de la guía de inicio rápido Crear un detector de objetos en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) para entrenar el detector de objetos con las imágenes etiquetadas.

    Se te ofrecerá elegir un tipo de entrenamiento. Selecciona **Entrenamiento rápido**.

A continuación, se entrenará el detector de objetos. El entrenamiento tardará unos minutos en completarse.

## Probar tu detector de objetos

Una vez entrenado el detector de objetos, puedes probarlo proporcionándole imágenes nuevas en las que detectar objetos.

### Tarea: probar tu detector de objetos

1. Usa el botón **Prueba rápida** para cargar imágenes de prueba y verificar que se detecten los objetos. Usa las imágenes de prueba que creaste anteriormente, no ninguna de las imágenes que usaste para el entrenamiento.

    ![3 latas de pasta de tomate detectadas con probabilidades del 38 %, 35,5 % y 34,6 %](../../../../../translated_images/es/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Prueba todas las imágenes de prueba a las que tengas acceso y observa las probabilidades.

## Volver a entrenar tu detector de objetos

Al probar el detector de objetos, es posible que no obtengas los resultados esperados, igual que ocurría con los clasificadores de imágenes del proyecto anterior. Puedes mejorar el detector de objetos volviéndolo a entrenar con imágenes que clasifica incorrectamente.

Cada vez que hagas una predicción con la opción de prueba rápida, se guardarán la imagen y los resultados. Puedes usar estas imágenes para volver a entrenar el modelo.

1. Usa la pestaña **Predicciones** para encontrar las imágenes que usaste para las pruebas

1. Confirma las detecciones correctas, elimina las incorrectas y añade los objetos que falten.

1. Vuelve a entrenar y probar el modelo.

---

## 🚀 Reto

¿Qué ocurriría si usaras el detector de objetos con artículos de aspecto similar, como latas de pasta de tomate y de tomate troceado de la misma marca?

Si tienes artículos de aspecto similar, pruébalo añadiendo imágenes de estos al detector de objetos.

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Repaso y estudio autónomo

* Al entrenar el detector de objetos, habrás visto valores de *Precisión*, *Exhaustividad*, y *mAP* que evalúan el modelo creado. Lee sobre el significado de estos valores en [la sección Evaluar el detector de la guía de inicio rápido Crear un detector de objetos en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Obtén más información sobre la detección de objetos en la [página de detección de objetos de Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Tarea

[Comparar dominios](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->