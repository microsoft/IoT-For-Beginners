# Entrenar un detector de calidad de frutas

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-15.843d21afdc6fb2bb.webp)

> Apunte visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla más grande.

Este video ofrece una descripción general del servicio Azure Custom Vision, un servicio que se abordará en esta lección.

[![Custom Vision: aprendizaje automático fácil | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Haz clic en la imagen de arriba para ver el video

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introducción

El reciente auge de la inteligencia artificial (AI) y el aprendizaje automático (ML) está proporcionando una amplia gama de capacidades a los desarrolladores actuales. Los modelos de ML se pueden entrenar para reconocer distintas cosas en las imágenes, incluidas las frutas verdes, y esto se puede utilizar en dispositivos IoT para ayudar a clasificar los productos, ya sea durante la cosecha o durante su procesamiento en fábricas o almacenes.

En esta lección aprenderás sobre la clasificación de imágenes: el uso de modelos de ML para distinguir imágenes de diferentes cosas. Aprenderás a entrenar un clasificador de imágenes para distinguir entre frutas buenas y frutas en mal estado, ya sean inmaduras, demasiado maduras, magulladas o podridas.

En esta lección veremos:

* [Usar IA y ML para clasificar alimentos](#using-ai-and-ml-to-sort-food)
* [Clasificación de imágenes mediante aprendizaje automático](#image-classification-via-machine-learning)
* [Entrenar un clasificador de imágenes](#train-an-image-classifier)
* [Probar el clasificador de imágenes](#test-your-image-classifier)
* [Volver a entrenar el clasificador de imágenes](#retrain-your-image-classifier)

## Usar IA y ML para clasificar alimentos

Alimentar a la población mundial es difícil, especialmente a un precio que haga que los alimentos sean asequibles para todos. Uno de los mayores costos es la mano de obra, por lo que los agricultores recurren cada vez más a la automatización y a herramientas como IoT para reducir sus costos laborales. La cosecha manual requiere mucho trabajo (y suele ser agotadora), y está siendo reemplazada por maquinaria, especialmente en los países más ricos. A pesar del ahorro que supone el uso de maquinaria para cosechar, hay una desventaja: la capacidad de clasificar los alimentos mientras se cosechan.

No todos los cultivos maduran de manera uniforme. Los tomates, por ejemplo, pueden tener todavía algunos frutos verdes en la planta cuando la mayoría está lista para la cosecha. Aunque cosecharlos temprano es un desperdicio, para el agricultor es más barato y fácil cosechar todo con maquinaria y desechar después los productos inmaduros.

✅ Observa distintas frutas o verduras, ya sea que crezcan cerca de ti en granjas o en tu jardín, o en tiendas. ¿Están todas igual de maduras o ves variaciones?

El auge de la cosecha automatizada trasladó la clasificación de los productos de la cosecha a la fábrica. Los alimentos recorrían largas cintas transportadoras mientras equipos de personas los revisaban y retiraban todo lo que no cumplía con los estándares de calidad requeridos. La maquinaria abarató la cosecha, pero todavía costaba dinero clasificar los alimentos manualmente.

![Si se detecta un tomate rojo, continúa su recorrido sin interrupciones. Si se detecta uno verde, una palanca lo desvía y lo arroja a un contenedor de residuos](../../../../../translated_images/es/optical-tomato-sorting.61aa134bdda4e5b1.webp)

La siguiente evolución consistió en usar máquinas para clasificar, ya sea integradas en la cosechadora o en las plantas de procesamiento. La primera generación de estas máquinas utilizaba sensores ópticos para detectar colores y controlaba actuadores que empujaban los tomates verdes hacia un contenedor de residuos mediante palancas o chorros de aire, mientras los tomates rojos seguían por una red de cintas transportadoras.

En este video, mientras los tomates caen de una cinta transportadora a otra, se detectan los tomates verdes y se desvían hacia un contenedor mediante palancas.

✅ ¿Qué condiciones necesitarías en una fábrica o en un campo para que estos sensores ópticos funcionaran correctamente?

Las últimas generaciones de estas máquinas de clasificación aprovechan la IA y el ML, mediante modelos entrenados para distinguir los productos buenos de los malos, no solo por diferencias de color evidentes, como entre tomates verdes y rojos, sino también por diferencias más sutiles de apariencia que pueden indicar enfermedades o magulladuras.

## Clasificación de imágenes mediante aprendizaje automático

La programación tradicional consiste en tomar datos, aplicarles un algoritmo y obtener un resultado. Por ejemplo, en el proyecto anterior, tomaste coordenadas GPS y una geocerca, aplicaste un algoritmo proporcionado por Azure Maps y obtuviste un resultado que indicaba si el punto estaba dentro o fuera de la geocerca. Introduces más datos y obtienes más resultados.

![El desarrollo tradicional toma una entrada y un algoritmo y produce una salida. El aprendizaje automático usa datos de entrada y salida para entrenar un modelo, que puede tomar nuevos datos de entrada para generar nuevos resultados](../../../../../translated_images/es/traditional-vs-ml.5c20c169621fa539.webp)

El aprendizaje automático invierte este proceso: empiezas con datos y resultados conocidos, y el algoritmo de aprendizaje automático aprende de los datos. Después puedes tomar ese algoritmo entrenado, llamado *modelo de aprendizaje automático* o *modelo*, e introducir nuevos datos para obtener nuevos resultados.

> 🎓 El proceso por el que un algoritmo de aprendizaje automático aprende de los datos se llama *entrenamiento*. Las entradas y los resultados conocidos se llaman *datos de entrenamiento*.

Por ejemplo, podrías proporcionar a un modelo millones de imágenes de plátanos verdes como datos de entrenamiento de entrada, con la salida de entrenamiento establecida en `unripe`, y millones de imágenes de plátanos maduros como datos de entrenamiento, con la salida establecida en `ripe`. A continuación, el algoritmo de ML creará un modelo a partir de estos datos. Luego le das al modelo una nueva imagen de un plátano y predecirá si es un plátano maduro o inmaduro.

> 🎓 Los resultados de los modelos de ML se llaman *predicciones*

![Dos plátanos: uno maduro, con una predicción de 99,7 % de madurez y 0,3 % de inmadurez; y uno inmaduro, con una predicción de 1,4 % de madurez y 98,6 % de inmadurez](../../../../../translated_images/es/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Los modelos de ML no dan una respuesta binaria, sino que proporcionan probabilidades. Por ejemplo, se puede dar al modelo una imagen de un plátano y este puede predecir que está `ripe` con un 99,7 % de probabilidad y `unripe` con un 0,3 %. Entonces, tu código elegiría la mejor predicción y determinaría que el plátano está maduro.

El modelo de ML que se usa para detectar imágenes como esta se llama *clasificador de imágenes* : se le proporcionan imágenes etiquetadas y, a continuación, clasifica imágenes nuevas basándose en esas etiquetas.

> 💁 Esto es una simplificación excesiva, y hay muchas otras formas de entrenar modelos que no siempre necesitan resultados etiquetados, como el aprendizaje no supervisado. Si quieres aprender más sobre ML, consulta [ML para principiantes, un plan de estudios de 24 lecciones sobre aprendizaje automático](https://aka.ms/ML-beginners).

## Entrenar un clasificador de imágenes

Para entrenar correctamente un clasificador de imágenes se necesitan millones de imágenes. Resulta que, una vez que tienes un clasificador de imágenes entrenado con millones o miles de millones de imágenes variadas, puedes reutilizarlo y volver a entrenarlo con un conjunto pequeño de imágenes para obtener excelentes resultados, mediante un proceso llamado *aprendizaje por transferencia*.

> 🎓 El aprendizaje por transferencia consiste en transferir el aprendizaje de un modelo de ML existente a un modelo nuevo, basado en datos nuevos.

Una vez que se ha entrenado un clasificador de imágenes con una amplia variedad de imágenes, sus componentes internos son muy buenos para reconocer formas, colores y patrones. El aprendizaje por transferencia permite que el modelo aproveche lo que ya ha aprendido al reconocer partes de imágenes para reconocer imágenes nuevas.

![Una vez que reconoces las formas, puedes combinarlas de distintas maneras para crear un barco o un gato](../../../../../translated_images/es/shapes-to-images.1a309f0ea88dd66f.webp)

Puedes imaginarlo como los libros infantiles de figuras: cuando puedes reconocer un semicírculo, un rectángulo y un triángulo, puedes reconocer un velero o un gato según cómo se combinen esas formas. El clasificador de imágenes puede reconocer las formas y el aprendizaje por transferencia le enseña qué combinación forma un barco, un gato o un plátano maduro.

Hay una amplia variedad de herramientas que pueden ayudarte con esto, incluidos servicios basados en la nube que te permiten entrenar tu modelo y luego utilizarlo mediante API web.

> 💁 Entrenar estos modelos requiere mucha potencia informática, normalmente mediante unidades de procesamiento gráfico o GPU. El mismo hardware especializado que hace que los juegos de tu Xbox se vean increíbles también se puede usar para entrenar modelos de aprendizaje automático. Al usar la nube, puedes alquilar tiempo en equipos potentes con GPU para entrenar estos modelos y obtener la potencia de cálculo que necesitas, solo durante el tiempo que la necesites.

## Custom Vision

Custom Vision es una herramienta en la nube para entrenar clasificadores de imágenes. Permite entrenar un clasificador usando solo unas pocas imágenes. Puedes cargar imágenes a través de un portal web, una API web o un SDK, y asignar a cada imagen una *etiqueta* que indique su clasificación. A continuación, entrenas el modelo y lo pruebas para ver qué tan bien funciona. Cuando estés satisfecho con el modelo, puedes publicar versiones a las que se puede acceder mediante una API web o un SDK.

![El logotipo de Azure Custom Vision](../../../../../translated_images/es/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Puedes entrenar un modelo de Custom Vision con apenas 5 imágenes por clasificación, pero cuantas más, mejor. Puedes obtener mejores resultados con al menos 30 imágenes.

Custom Vision forma parte de un conjunto de herramientas de IA de Microsoft llamado Cognitive Services. Estas herramientas de IA se pueden usar sin ningún entrenamiento o con una pequeña cantidad de entrenamiento. Incluyen reconocimiento y traducción de voz, comprensión del lenguaje y análisis de imágenes. Están disponibles como servicios de Azure en un nivel gratuito.

> 💁 El nivel gratuito es más que suficiente para crear un modelo, entrenarlo y luego usarlo durante el desarrollo. Puedes consultar los límites del nivel gratuito en la página de [Límites y cuotas de Custom Vision en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Tarea: crear un recurso de Cognitive Services

Para usar Custom Vision, primero debes crear dos recursos de Cognitive Services en Azure mediante la CLI de Azure: uno para el entrenamiento de Custom Vision y otro para sus predicciones.

1. Crea un grupo de recursos para este proyecto llamado `fruit-quality-detector`

1. Usa el siguiente comando para crear un recurso gratuito de entrenamiento de Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sustituye `<location>` por la ubicación que usaste al crear el grupo de recursos.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Usa `S0` sku si ya tienes una cuenta gratuita con alguno de los Cognitive Services.

1. Usa el siguiente comando para crear un recurso gratuito de predicción de Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sustituye `<location>` por la ubicación que usaste al crear el grupo de recursos.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Tarea: crear un proyecto de clasificador de imágenes

1. Abre el portal de Custom Vision en [CustomVision.ai](https://customvision.ai)e inicia sesión con la cuenta Microsoft que usaste para tu cuenta de Azure.

1. Sigue la sección [Crear un proyecto nuevo de la guía de inicio rápido para crear un clasificador en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) para crear un proyecto nuevo de Custom Vision. La interfaz puede cambiar y esta documentación siempre es la referencia más actualizada.

    Llama a tu proyecto `fruit-quality-detector`.

    Al crear el proyecto, asegúrate de usar el `fruit-quality-detector-training` recurso que creaste anteriormente. Elige un tipo de proyecto de *Clasificación* , un tipo de clasificación *multiclase* y el dominio *Food* .

    ![La configuración del proyecto de Custom Vision: el nombre es fruit-quality-detector, no hay descripción, el recurso es fruit-quality-detector-training, el tipo de proyecto es clasificación, el tipo de clasificación es multiclase y el dominio es Food](../../../../../translated_images/es/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Dedica un tiempo a explorar la interfaz de usuario de Custom Vision para tu clasificador de imágenes.

### Tarea: entrenar el proyecto del clasificador de imágenes

Para entrenar un clasificador de imágenes, necesitarás varias fotos de frutas de buena y mala calidad que puedas etiquetar como buenas o malas, por ejemplo, un plátano maduro y otro demasiado maduro.

> 💁 Estos clasificadores pueden clasificar imágenes de cualquier cosa; así que, si no tienes a mano frutas de distintas calidades, puedes usar dos tipos diferentes de frutas, o gatos y perros!

Lo ideal es que cada imagen muestre solo la fruta, con un fondo uniforme o con una amplia variedad de fondos. Asegúrate de que no haya nada en el fondo que sea específico de las frutas maduras o inmaduras.

> 💁 Es importante evitar fondos específicos o elementos que no estén relacionados con lo que se clasifica en cada etiqueta; de lo contrario, el clasificador podría basarse únicamente en el fondo. Se entrenó un clasificador para detectar cáncer de piel con lunares normales y cancerosos, y todas las imágenes de los cancerosos tenían reglas al lado para medir su tamaño. Resultó que el clasificador tenía una precisión de casi el 100 % al identificar reglas en las imágenes, no lunares cancerosos.

Los clasificadores de imágenes funcionan con una resolución muy baja. Por ejemplo, Custom Vision puede aceptar imágenes de entrenamiento y predicción de hasta 10240x10240, pero entrena y ejecuta el modelo con imágenes de 227x227. Las imágenes más grandes se reducen a este tamaño, así que asegúrate de que aquello que estás clasificando ocupe una gran parte de la imagen; de lo contrario, podría ser demasiado pequeño en la imagen reducida que utiliza el clasificador.

1. Reúne imágenes para tu clasificador. Necesitarás al menos 5 imágenes por etiqueta para entrenarlo, aunque cuantas más, mejor. También necesitarás algunas imágenes adicionales para probarlo. Todas estas imágenes deben ser diferentes imágenes del mismo objeto. Por ejemplo:

    * Con 2 bananas maduras, toma varias fotos de cada una desde distintos ángulos, haciendo al menos 7 fotos (5 para entrenar y 2 para probar), aunque lo ideal es tener más.

        ![Fotos de 2 bananas diferentes](../../../../../translated_images/es/banana-training-images.530eb203346d73bc.webp)

    * Repite el mismo proceso con 2 bananas verdes

    Deberías tener al menos 10 imágenes de entrenamiento, con al menos 5 maduras y 5 verdes, y 4 imágenes de prueba: 2 maduras y 2 verdes. Las imágenes deben ser PNG o JPEG y pesar menos de 6 MB. Si las creas, por ejemplo, con un iPhone, podrían ser imágenes HEIC de alta resolución, por lo que tendrás que convertirlas y quizá reducir su tamaño. Cuantas más imágenes, mejor, y deberías tener una cantidad similar de bananas maduras y verdes.

    Si no tienes fruta madura y verde, puedes usar frutas diferentes o dos objetos cualesquiera que tengas a mano. También puedes encontrar algunas imágenes de ejemplo en la carpeta [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) de bananas maduras y verdes que puedes usar.

1. Sigue la sección [Cargar y etiquetar imágenes de la guía de inicio rápido para crear un clasificador en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) para cargar tus imágenes de entrenamiento. Etiqueta la fruta madura como `ripe`, y la fruta verde como `unripe`.

    ![Cuadros de diálogo de carga que muestran la carga de fotos de bananas maduras y verdes](../../../../../translated_images/es/image-upload-bananas.0751639f3815e0ec.webp)

1. Sigue la sección [Entrenar el clasificador de la guía de inicio rápido para crear un clasificador en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) para entrenar el clasificador de imágenes con las imágenes que cargaste.

    Se te ofrecerá elegir un tipo de entrenamiento. Selecciona **Entrenamiento rápido**.

A continuación, se entrenará el clasificador. El entrenamiento tardará unos minutos en completarse.

> 🍌 Si decides comerte la fruta mientras se entrena el clasificador, asegúrate primero de tener suficientes imágenes para probarlo!

## Probar tu clasificador de imágenes

Una vez entrenado el clasificador, puedes probarlo proporcionándole una imagen nueva para clasificar.

### Tarea: prueba tu clasificador de imágenes

1. Sigue la documentación de [Probar el modelo en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) para probar tu clasificador de imágenes. Usa las imágenes de prueba que creaste antes, no las que usaste para el entrenamiento.

    ![Una banana verde se clasificó como verde con una probabilidad del 98,9 % y como madura con una probabilidad del 1,1 %](../../../../../translated_images/es/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Prueba todas las imágenes de prueba disponibles y observa las probabilidades.

## Volver a entrenar tu clasificador de imágenes

Al probar tu clasificador, puede que no obtengas los resultados esperados. Los clasificadores de imágenes usan aprendizaje automático para hacer predicciones sobre lo que aparece en una imagen, basándose en probabilidades de que determinadas características de la imagen indiquen que coincide con una etiqueta concreta. No entienden lo que hay en la imagen: no saben qué es una banana ni entienden qué hace que una banana sea una banana y no un barco. Puedes mejorar tu clasificador volviendo a entrenarlo con imágenes que clasifique incorrectamente.

Cada vez que haces una predicción con la opción de prueba rápida, se guardan la imagen y los resultados. Puedes usar estas imágenes para volver a entrenar el modelo.

### Tarea: vuelve a entrenar tu clasificador de imágenes

1. Sigue la documentación [Usar la imagen predicha para el entrenamiento en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) para volver a entrenar tu modelo, usando la etiqueta correcta para cada imagen.

1. Una vez que hayas vuelto a entrenar el modelo, pruébalo con imágenes nuevas.

---

## 🚀 Desafío

¿Qué crees que pasaría si usaras una imagen de una fresa con un modelo entrenado con bananas, o una imagen de una banana inflable, o de una persona con un disfraz de banana, o incluso de un personaje de dibujos animados amarillo, como alguno de Los Simpson?

Pruébalo y observa cuáles son las predicciones. Puedes encontrar imágenes para probar con [la búsqueda de imágenes de Bing](https://www.bing.com/images/trending).

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Repaso y estudio autónomo

* Al entrenar el clasificador, habrás visto valores de *precisión*, *recuperación*, y *AP* que evalúan el modelo creado. Infórmate sobre estos valores en [la sección Evaluar el clasificador de la guía de inicio rápido para crear un clasificador en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Infórmate sobre cómo mejorar tu clasificador en [Cómo mejorar tu modelo de Custom Vision en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Tarea

[Entrena tu clasificador con varias frutas y verduras](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->