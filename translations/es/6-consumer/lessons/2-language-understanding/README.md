# Comprender el lenguaje

![Una descripción visual de esta lección](../../../../../translated_images/es/lesson-22.6148ea28500d9e00.webp)

> Descripción visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introducción

En la última lección convertiste voz en texto. Para usarlo para programar un temporizador inteligente, tu código deberá comprender lo que se dijo. Podrías suponer que el usuario dirá una frase fija, como «Pon un temporizador de 3 minutos», y analizarla para obtener la duración que debe tener el temporizador, pero esto no resulta muy práctico. Si un usuario dijera «Pon un temporizador para 3 minutos», tú o yo entenderíamos lo que quiere decir, pero tu código no: esperaría una frase fija.

Aquí es donde entra en juego la comprensión del lenguaje: se usan modelos de IA para interpretar el texto y devolver los detalles necesarios. Por ejemplo, el modelo puede entender tanto «Pon un temporizador de 3 minutos» como «Pon un temporizador para 3 minutos» y deducir que se necesita un temporizador de 3 minutos.

En esta lección aprenderás sobre los modelos de comprensión del lenguaje, cómo crearlos y entrenarlos, y cómo usarlos desde tu código.

En esta lección veremos:

* [Comprensión del lenguaje](#language-understanding)
* [Crear un modelo de comprensión del lenguaje](#create-a-language-understanding-model)
* [Intenciones y entidades](#intents-and-entities)
* [Usar el modelo de comprensión del lenguaje](#use-the-language-understanding-model)

## Comprensión del lenguaje

Los seres humanos han usado el lenguaje para comunicarse durante cientos de miles de años. Nos comunicamos con palabras, sonidos o acciones, y entendemos lo que se dice: tanto el significado de las palabras, sonidos o acciones como su contexto. Entendemos la sinceridad y el sarcasmo, lo que permite que las mismas palabras signifiquen cosas diferentes según el tono de voz.

✅ Piensa en algunas de las conversaciones que has tenido recientemente. ¿Qué parte de la conversación le resultaría difícil entender a una computadora porque necesita contexto?

La comprensión del lenguaje, también llamada comprensión del lenguaje natural, forma parte de un campo de la inteligencia artificial denominado procesamiento del lenguaje natural (o NLP), y se ocupa de la comprensión lectora y de intentar entender los detalles de las palabras o las oraciones. Si usas un asistente de voz como Alexa o Siri, has utilizado servicios de comprensión del lenguaje. Estos son los servicios de IA que funcionan entre bastidores y convierten «Alexa, pon el último álbum de Taylor Swift» en mi hija bailando por la sala al ritmo de sus canciones favoritas.

> 💁 A pesar de todos sus avances, las computadoras todavía tienen mucho camino por recorrer para comprender realmente el texto. Cuando hablamos de comprensión del lenguaje en las computadoras, no nos referimos a algo ni remotamente tan avanzado como la comunicación humana; nos referimos a tomar algunas palabras y extraer detalles clave.

Los seres humanos entendemos el lenguaje sin pensarlo demasiado. Si le pidiera a otra persona que «pusiera el último álbum de Taylor Swift», sabría instintivamente a qué me refiero. Para una computadora, esto es más difícil. Tendría que tomar las palabras, convertidas de voz a texto, y determinar la siguiente información:

* Hay que reproducir música
* La música es de la artista Taylor Swift
* La música en cuestión es un álbum completo con varias pistas en orden
* Taylor Swift tiene muchos álbumes, así que hay que ordenarlos cronológicamente y elegir el que se publicó más recientemente

✅ Piensa en algunas otras frases que hayas dicho al hacer solicitudes, como pedir un café o pedirle a un familiar que te pase algo. Intenta desglosarlas en la información que una computadora tendría que extraer para entender la frase.

Los modelos de comprensión del lenguaje son modelos de IA entrenados para extraer ciertos detalles del lenguaje y, después, se entrenan para tareas específicas mediante el aprendizaje por transferencia, del mismo modo que entrenaste un modelo de Custom Vision con un pequeño conjunto de imágenes. Puedes tomar un modelo y entrenarlo con el texto que quieres que comprenda.

## Crear un modelo de comprensión del lenguaje

![El logotipo de LUIS](../../../../../translated_images/es/luis-logo.5cb4f3e88c020ee6.webp)

Puedes crear modelos de comprensión del lenguaje con LUIS, un servicio de comprensión del lenguaje de Microsoft que forma parte de Cognitive Services.

### Tarea: crear un recurso de creación

Para usar LUIS, debes crear un recurso de creación.

1. Usa el siguiente comando para crear un recurso de creación en tu `smart-timer` grupo de recursos:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Reemplaza `<location>` por la ubicación que usaste al crear el grupo de recursos.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > elige otra región.

    This will create a free-tier LUIS authoring resource.

### Tarea: crear una aplicación de comprensión del lenguaje

1. Abre el portal de LUIS en [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) en tu navegador e inicia sesión con la misma cuenta que has estado usando para Azure.

1. Sigue las instrucciones del cuadro de diálogo para seleccionar tu suscripción de Azure y, a continuación, selecciona el `smart-timer-luis-authoring` recurso que acabas de crear.

1. En la lista *Aplicaciones de conversación* , selecciona el botón **Nueva aplicación** para crear una aplicación nueva. Ponle este nombre a la aplicación `smart-timer`y establece la *Configuración regional* en tu idioma.

    > 💁 Hay un campo para un recurso de predicción. Puedes crear un segundo recurso solo para la predicción, pero el recurso de creación gratuito permite 1000 predicciones al mes, lo que debería ser suficiente durante el desarrollo, así que puedes dejar este campo en blanco.

1. Lee la guía que aparece al crear la aplicación para comprender los pasos que debes seguir para entrenar el modelo de comprensión del lenguaje. Cierra la guía cuando termines.

## Intenciones y entidades

La comprensión del lenguaje se basa en las *intenciones* y las *entidades*. Las intenciones son lo que se pretende con las palabras; por ejemplo, reproducir música, poner un temporizador o pedir comida. Las entidades son aquello a lo que se refiere la intención, como el álbum, la duración del temporizador o el tipo de comida. Cada oración que interpreta el modelo debe tener al menos una intención y, de manera opcional, una o varias entidades.

Algunos ejemplos:

| Oración                                            | Intención           | Entidades                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| «Pon el último álbum de Taylor Swift»             | *reproducir música*     | *el último álbum de Taylor Swift*         |
| «Pon un temporizador de 3 minutos»                              | *poner un temporizador*    | *3 minutos*                                |
| «Cancela mi temporizador»                                   | *cancelar un temporizador* | Ninguna                                       |
| «Pide 3 pizzas grandes de piña y una ensalada César» | *pedir comida*     | *3 pizzas grandes de piña*, *ensalada César* |

✅ En las oraciones en las que pensaste antes, ¿cuál sería la intención y qué entidades habría en cada una?

Para entrenar LUIS, primero se definen las entidades. Estas pueden ser una lista fija de términos o aprenderse a partir del texto. Por ejemplo, podrías proporcionar una lista fija de los alimentos disponibles en tu menú, con variantes (o sinónimos) de cada palabra, como *berenjena* y *aubergine* como variantes de *aubergine*. LUIS también cuenta con entidades predefinidas que se pueden usar, como números y ubicaciones.

Para poner un temporizador, podrías tener una entidad que use las entidades predefinidas de número para el tiempo y otra para las unidades, como minutos y segundos. Cada unidad tendría varias variantes que abarcarían las formas singular y plural, como minuto y minutos.

Una vez definidas las entidades, se crean las intenciones. El modelo las aprende a partir de oraciones de ejemplo que proporcionas, (conocidas como expresiones). Por ejemplo, para una intención de *poner un temporizador* , podrías proporcionar las siguientes oraciones:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

A continuación, indícale a LUIS qué partes de estas oraciones corresponden a las entidades:

![La oración «pon un temporizador de 1 minuto y 12 segundos» dividida en entidades](../../../../../translated_images/es/sentence-as-intent-entities.301401696f992259.webp)

La oración `set a timer for 1 minute and 12 seconds` tiene la intención de `set timer`. También tiene 2 entidades con 2 valores cada una:

|            | tiempo | unidad   |
| ---------- | ---: | ------ |
| 1 minuto   | 1    | minuto |
| 12 segundos | 12   | segundo |

Para entrenar un buen modelo, necesitas varios ejemplos de oraciones diferentes que abarquen las distintas maneras en que alguien podría pedir lo mismo.

> 💁 Como sucede con cualquier modelo de IA, cuantos más datos y más precisos sean los datos que uses para entrenarlo, mejor será el modelo.

✅ Piensa en las distintas maneras de pedir lo mismo esperando que una persona te entienda.

### Tarea: agregar entidades a los modelos de comprensión del lenguaje

Para el temporizador, debes agregar 2 entidades: una para la unidad de tiempo (minutos o segundos), y otra para la cantidad de minutos o segundos.

Puedes encontrar instrucciones para usar el portal de LUIS en la documentación [Inicio rápido: Compilar la aplicación en el portal de LUIS, en Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. En el portal de LUIS, selecciona la pestaña *Entidades* y agrega la entidad predefinida de *número* seleccionando el botón **Agregar entidad predefinida** y, a continuación, selecciona *número* en la lista.

1. Crea una entidad nueva para la unidad de tiempo con el botón **Crear** . Asigna este nombre a la entidad: `time unit` y establece el tipo en *Lista*. Agrega valores para `minute` y `second` a la lista de *Valores normalizados* , y agrega las formas singular y plural a la lista de *sinónimos* . Pulsa `return` después de agregar cada sinónimo para añadirlo a la lista.

    | Valor normalizado | Sinónimos        |
    | ---------------- | --------------- |
    | minuto           | minuto, minutos |
    | segundo           | segundo, segundos |

### Tarea: agregar intenciones a los modelos de comprensión del lenguaje

1. En la pestaña *Intenciones* , selecciona el botón **Crear** para crear una intención nueva. Asígnale este nombre: `set timer`.

1. En los ejemplos, escribe distintas maneras de poner un temporizador usando minutos, segundos y una combinación de minutos y segundos. Algunos ejemplos podrían ser:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Alterna entre escribir los números con palabras y con cifras para que el modelo aprenda a manejar ambos casos.

1. A medida que introduces cada ejemplo, LUIS empezará a detectar entidades y subrayará y etiquetará las que encuentre.

    ![Los ejemplos con los números y las unidades de tiempo subrayados por LUIS](../../../../../translated_images/es/luis-intent-examples.25716580b2d2723c.webp)

### Tarea: entrenar y probar el modelo

1. Una vez configuradas las entidades y las intenciones, puedes entrenar el modelo con el botón **Entrenar** del menú superior. Selecciónalo y el modelo debería entrenarse en unos segundos. El botón aparecerá en gris durante el entrenamiento y se volverá a habilitar cuando termine.

1. Selecciona el botón **Probar** del menú superior para probar el modelo de comprensión del lenguaje. Escribe un texto como `set a timer for 5 minutes and 4 seconds` y pulsa Intro. La oración aparecerá en un cuadro debajo del cuadro de texto donde la escribiste; debajo estará la *intención principal*, o la intención detectada con la mayor probabilidad. Debería ser `set timer`. El nombre de la intención irá seguido de la probabilidad de que la intención detectada sea la correcta.

1. Selecciona la opción **Inspeccionar** para ver un desglose de los resultados. Verás la intención con la puntuación más alta y su porcentaje de probabilidad, junto con listas de las entidades detectadas.

1. Cierra el panel *Probar* cuando termines de probar.

### Tarea: publicar el modelo

Para usar este modelo desde el código, debes publicarlo. Al publicar desde LUIS, puedes hacerlo en un entorno de ensayo para probarlo o en un entorno de producción para una versión completa. Para esta lección, basta con un entorno de ensayo.

1. En el portal de LUIS, selecciona el botón **Publicar** del menú superior.

1. Asegúrate de que esté seleccionado *Espacio de ensayo* y, a continuación, selecciona **Listo**. Verás una notificación cuando se publique la aplicación.

1. Puedes probarlo con curl. Para crear el comando curl, necesitas tres valores: el punto de conexión, el ID de la aplicación (ID de aplicación) y una clave de API. Puedes acceder a ellos desde la pestaña **ADMINISTRAR** que se puede seleccionar en el menú superior.

    1. En la sección *Configuración* , copia el ID de aplicación

    1. En la sección *Recursos de Azure* , selecciona *Recurso de creación*, y copia la *Clave principal* y la *URL del punto de conexión*

1. Ejecuta el siguiente comando curl en el símbolo del sistema o en la terminal:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Reemplaza `<endpoint url>` por la URL del punto de conexión de la sección *Recursos de Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. La salida de esta llamada será un documento JSON que detalla la consulta, la intención principal y una lista de entidades desglosadas por tipo.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    El JSON anterior se obtuvo al realizar una consulta con `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Usar el modelo de comprensión del lenguaje

Una vez publicado, se puede llamar al modelo de LUIS desde el código. En lecciones anteriores, has usado un IoT Hub para gestionar la comunicación con los servicios en la nube, enviar telemetría y escuchar comandos. Esto es muy asíncrono: una vez enviada la telemetría, el código no espera una respuesta y, si el servicio en la nube no está disponible, no lo sabrás.

Para un temporizador inteligente, queremos obtener una respuesta de inmediato, para poder decirle al usuario que el temporizador está configurado o avisarle de que los servicios en la nube no están disponibles. Para ello, nuestro dispositivo IoT llamará directamente a un punto de conexión web, en lugar de depender de un IoT Hub.

En vez de llamar a LUIS desde el dispositivo IoT, puedes usar código sin servidor con otro tipo de desencadenador: un desencadenador HTTP. Esto permite que la aplicación de funciones escuche solicitudes REST y responda a ellas. Esta función será un punto de conexión REST al que podrá llamar tu dispositivo.

> 💁 Aunque puedes llamar directamente a LUIS desde tu dispositivo IoT, es mejor usar algo como código sin servidor. De esta forma, cuando quieras cambiar la aplicación de LUIS a la que llamas, por ejemplo, cuando entrenes un modelo mejor o entrenes un modelo en otro idioma, solo tendrás que actualizar el código en la nube, no volver a implementar código en potencialmente miles o millones de dispositivos IoT.

### Tarea: crear una aplicación de funciones sin servidor

1. Crea una aplicación de Azure Functions llamada `smart-timer-trigger`, y ábrela en VS Code

1. Añade a esta aplicación un desencadenador HTTP llamado `speech-trigger` con el siguiente comando desde el terminal de VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Esto creará un desencadenador HTTP llamado `text-to-timer`.

1. Prueba el desencadenador HTTP ejecutando la aplicación de funciones. Cuando se ejecute, verás el punto de conexión en la salida:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Pruébalo cargando el [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL en tu navegador.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Tarea: usar el modelo de comprensión del lenguaje

1. El SDK de LUIS está disponible mediante un paquete Pip. Añade la siguiente línea al `requirements.txt` archivo para añadir la dependencia de este paquete:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Asegúrate de que el terminal de VS Code tenga activado el entorno virtual y ejecuta el siguiente comando para instalar los paquetes Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Si aparecen errores, quizá tengas que actualizar pip con el siguiente comando:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Añade nuevas entradas al `local.settings.json` archivo para la clave de API de LUIS, la URL del punto de conexión y el ID de la aplicación, que encontrarás en la pestaña **ADMINISTRAR** del portal de LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Reemplaza `<endpoint url>` por la URL del punto de conexión de la sección *Recursos de Azure* de la pestaña **ADMINISTRAR** . Este será `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Añade las siguientes importaciones al `__init__.py` archivo:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Esto importa algunas bibliotecas del sistema, así como las bibliotecas necesarias para interactuar con LUIS.

1. Elimina el contenido del método `main` y añade el siguiente código:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Esto carga los valores que añadiste al `local.settings.json` archivo para tu aplicación de LUIS, crea un objeto de credenciales con tu clave de API y, a continuación, crea un objeto cliente de LUIS para interactuar con tu aplicación de LUIS.

1. Se llamará a este desencadenador HTTP pasando el texto que se debe comprender como JSON, con el texto en una propiedad llamada `text`. El siguiente código extrae el valor del cuerpo de la solicitud HTTP y lo registra en la consola. Añade este código a la función `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Se solicitan predicciones a LUIS enviando una solicitud de predicción, un documento JSON que contiene el texto que se debe predecir. Créala con el siguiente código:

    ```python
    prediction_request = { 'query' : text }
    ```

1. A continuación, esta solicitud se puede enviar a LUIS, usando el espacio de ensayo en el que se publicó tu aplicación:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. La respuesta de predicción contiene la intención principal —la intención con la puntuación de predicción más alta—, junto con las entidades. Si la intención principal es `set timer`, entonces se pueden leer las entidades para obtener el tiempo necesario para el temporizador:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Las `number` entidades serán una matriz de números. Por ejemplo, si dijeras *"Configura un temporizador de cuatro minutos y 17 segundos."*, entonces la `number` matriz contendrá 2 enteros: 4 y 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Este código también define un contador para el tiempo total del temporizador en segundos. Se asignarán valores a este contador a partir de las entidades.

1. Las entidades no están vinculadas entre sí, pero podemos hacer algunas suposiciones. Estarán en el orden en que se pronuncien, por lo que la posición en la matriz se puede usar para determinar qué número corresponde a cada unidad de tiempo. Por ejemplo:

    * *"Configura un temporizador de 30 segundos"* : tendrá un número, `30`, y una unidad de tiempo, `second` por lo que el único número corresponderá a la única unidad de tiempo.
    * *"Configura un temporizador de 2 minutos y 30 segundos"* : tendrá dos números, `2` y `30`, y dos unidades de tiempo, `minute` y `second` por lo que el primer número corresponderá a la primera unidad de tiempo (2 minutos), y el segundo número, a la segunda unidad de tiempo (30 segundos).

    El siguiente código obtiene la cantidad de elementos de las entidades numéricas y la usa para extraer el primer elemento de cada matriz, luego el segundo, y así sucesivamente. Añádelo dentro del bloque `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Para *"Configura un temporizador de cuatro minutos y 17 segundos."*, este bucle se ejecutará dos veces y proporcionará los siguientes valores:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Dentro de este bucle, usa el número y la unidad de tiempo para calcular el tiempo total del temporizador, añadiendo 60 segundos por cada minuto y el número de segundos correspondiente a los segundos.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Fuera de este bucle que recorre las entidades, registra el tiempo total del temporizador:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. El número de segundos debe devolverse desde la función como respuesta HTTP. Al final del bloque `if` , añade lo siguiente:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Este código crea una carga útil que contiene el número total de segundos del temporizador, la convierte en una cadena JSON y la devuelve como resultado HTTP con un código de estado 200, lo que significa que la llamada se realizó correctamente.

1. Por último, fuera del bloque `if` , gestiona el caso en que no se haya reconocido la intención devolviendo un código de error:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 es el código de estado para *no encontrado*.

1. Ejecuta la aplicación de funciones y pruébala con curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Reemplaza `<text>` por el texto de tu solicitud, por ejemplo `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    La llamada a curl devolverá lo siguiente:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    El número de segundos del temporizador está en el valor `"seconds"` .

> 💁 Puedes encontrar este código en la carpeta [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Tarea: hacer que la función esté disponible para tu dispositivo IoT

1. Para que tu dispositivo IoT llame a tu punto de conexión REST, necesitará conocer la URL. Cuando accediste a él antes, usaste `localhost`, que es un acceso directo para acceder a puntos de conexión REST en tu máquina local. Para que tu dispositivo IoT pueda acceder a él, tendrás que publicarlo en la nube u obtener tu dirección IP para acceder localmente.

    > ⚠️ Si usas un Wio Terminal, es más fácil ejecutar la aplicación de funciones localmente, ya que depende de bibliotecas que impiden implementarla de la misma manera que antes. Ejecuta la aplicación de funciones localmente y accede a ella mediante la dirección IP de tu computadora. Si quieres implementarla en la nube, en una lección posterior encontrarás información sobre cómo hacerlo.

    * Publica la aplicación de Functions: sigue las instrucciones de lecciones anteriores para publicar tu aplicación de funciones en la nube. Una vez publicada, la URL será `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, donde `<APP_NAME>` será el nombre de tu aplicación de funciones. Asegúrate de publicar también la configuración local.

      Al trabajar con desencadenadores HTTP, estos están protegidos de forma predeterminada con una clave de aplicación de funciones. Para obtener esta clave, ejecuta el siguiente comando:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Copia el valor de la entrada `default` del apartado `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Deberás añadir esta clave como parámetro de consulta a la URL, por lo que la URL final será `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, donde `<APP_NAME>` será el nombre de tu aplicación de funciones y  `<FUNCTION_KEY>` será la clave de función predeterminada.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Prueba el endpoint accediendo a él con curl.

---

## 🚀 Desafío

Hay muchas formas de pedir lo mismo, como programar un temporizador. Piensa en distintas maneras de hacerlo y úsalas como ejemplos en tu aplicación de LUIS. Pruébalas para ver qué tan bien puede manejar tu modelo distintas formas de pedir que se programe un temporizador.

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Repaso y estudio autónomo

* Lee más sobre LUIS y sus capacidades en la [Comprensión del lenguaje (LUIS) página de documentación en Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Lee más sobre la comprensión del lenguaje en la [página de comprensión del lenguaje natural en Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Lee más sobre los desencadenadores HTTP en la [documentación de los desencadenadores HTTP de Azure Functions en Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Tarea

[Cancelar el temporizador](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->