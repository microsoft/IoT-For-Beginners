# Compatibilidad con varios idiomas

![Resumen de la lección en forma de sketchnote](../../../../../translated_images/es/lesson-24.4246968ed058510a.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

Este video ofrece una descripción general de los servicios de voz de Azure. Abarca la conversión de voz a texto y de texto a voz de lecciones anteriores, así como la traducción de voz, tema que se trata en esta lección:

[![Reconocimiento de voz con unas pocas líneas de Python, de Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Haz clic en la imagen de arriba para ver el video

## Cuestionario previo a la clase

[Cuestionario previo a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introducción

En las últimas 3 lecciones aprendiste sobre la conversión de voz a texto, la comprensión del lenguaje y la conversión de texto a voz, todo ello gracias a la IA. Otra área de la comunicación humana en la que puede ayudar la IA es la traducción de idiomas: convertir de un idioma a otro, por ejemplo, del inglés al francés.

En esta lección aprenderás a usar la IA para traducir texto, lo que permitirá que tu temporizador inteligente interactúe con usuarios en varios idiomas.

En esta lección veremos:

* [Traducir texto](#translate-text)
* [Servicios de traducción](#translation-services)
* [Crear un recurso de Translator](#create-a-translator-resource)
* [Admitir varios idiomas en las aplicaciones mediante traducciones](#support-multiple-languages-in-applications-with-translations)
* [Traducir texto mediante un servicio de IA](#translate-text-using-an-ai-service)

> 🗑 Esta es la última lección del proyecto; por eso, después de terminar esta lección y la tarea, no olvides limpiar tus servicios en la nube. Necesitarás los servicios para completar la tarea, así que asegúrate de terminarla primero.
>
> Consulta [la guía para limpiar tu proyecto](../../../clean-up.md) si necesitas instrucciones para hacerlo.

## Traducir texto

La traducción de texto ha sido un problema de informática estudiado durante más de 70 años. Solo ahora, gracias a los avances de la IA y la potencia de procesamiento, está cerca de resolverse hasta el punto de ser casi tan buena como la traducción humana.

> 💁 Sus orígenes se remontan incluso más atrás, a [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), un criptógrafo árabe del siglo IX que desarrolló técnicas para la traducción de idiomas

### Traducción automática

La traducción de texto comenzó como una tecnología conocida como traducción automática (TA), que puede traducir entre distintos pares de idiomas. La traducción automática funciona sustituyendo palabras de un idioma por las de otro y añadiendo técnicas para elegir las formas correctas de traducir frases o partes de oraciones cuando una traducción sencilla palabra por palabra no tiene sentido.

> 🎓 Cuando los traductores permiten traducir de un idioma a otro, se habla de *pares de idiomas*. Las distintas herramientas admiten diferentes pares de idiomas, y es posible que no todos estén disponibles. Por ejemplo, un traductor puede admitir inglés y español como par de idiomas, y español e italiano como otro par, pero no inglés e italiano.

Por ejemplo, traducir «Hello world» del inglés al francés se puede hacer mediante sustituciones: «Bonjour» por «Hello» y «le monde» por «world», lo que da como resultado la traducción correcta «Bonjour le monde».

Las sustituciones no funcionan cuando distintos idiomas expresan lo mismo de diferentes maneras. Por ejemplo, la oración inglesa «My name is Jim» se traduce al francés como «Je m'appelle Jim», que literalmente significa «Me llamo Jim». «Je» significa «yo» en francés; «moi» significa «mí», pero se contrae con el verbo porque este empieza por una vocal, por lo que se convierte en «m'»; «appelle» significa llamar, y «Jim» no se traduce porque es un nombre, no una palabra que pueda traducirse. El orden de las palabras también supone un problema: una sustitución sencilla de «Je m'appelle Jim» sería «Yo me llamo Jim», con un orden de palabras diferente al del inglés.

> 💁 Algunas palabras nunca se traducen: mi nombre es Jim, independientemente del idioma que se use para presentarme. Al traducir a idiomas que usan alfabetos diferentes, o letras distintas para representar sonidos diferentes, las palabras se pueden *transliterar*, es decir, seleccionar letras o caracteres que produzcan un sonido adecuado y parecido al de la palabra original.

Los modismos también son un problema para la traducción. Son frases cuyo significado conocido es distinto de la interpretación literal de las palabras. Por ejemplo, el modismo inglés «I've got ants in my pants» no significa literalmente que haya hormigas en la ropa, sino que la persona está inquieta. Si lo tradujeras al alemán, confundirías a quien te escucha, ya que la versión alemana significa «Tengo abejorros en el trasero».

> 💁 Las diferencias regionales añaden otras complicaciones. Con el modismo «ants in your pants», en el inglés estadounidense «pants» se refiere a los pantalones, mientras que en el inglés británico significa ropa interior.

✅ Si hablas varios idiomas, piensa en algunas frases que no se traduzcan directamente

Los sistemas de traducción automática se basan en grandes bases de datos de reglas que describen cómo traducir determinadas frases y modismos, junto con métodos estadísticos para elegir las traducciones adecuadas entre las opciones posibles. Estos métodos estadísticos usan enormes bases de datos de obras traducidas por personas a varios idiomas para seleccionar la traducción más probable; esta técnica se denomina *traducción automática estadística*. Algunos de estos sistemas usan representaciones intermedias del idioma, lo que permite traducir de un idioma al idioma intermedio y luego del idioma intermedio a otro. De este modo, añadir más idiomas requiere traducciones hacia y desde el idioma intermedio, no hacia y desde todos los demás idiomas.

### Traducción neuronal

La traducción neuronal utiliza la potencia de la IA para traducir, normalmente oraciones enteras con un solo modelo. Estos modelos se entrenan con enormes conjuntos de datos traducidos por personas, como páginas web, libros y documentos de las Naciones Unidas.

Los modelos de traducción neuronal suelen ser más pequeños que los modelos de traducción automática, ya que no necesitan grandes bases de datos de frases y modismos. Los servicios modernos de IA que ofrecen traducciones suelen combinar varias técnicas, como la traducción automática estadística y la traducción neuronal.

No existe una traducción 1:1 para ningún par de idiomas. Los distintos modelos de traducción producen resultados ligeramente diferentes según los datos con los que se entrenaron. Las traducciones no siempre son simétricas: si traduces una oración de un idioma a otro y luego la vuelves a traducir al idioma inicial, es posible que obtengas una oración ligeramente diferente.

✅ Prueba distintos traductores en línea, como [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), o la aplicación Traducir de Apple. Compara las versiones traducidas de algunas oraciones. Prueba también a traducir una oración a un idioma y luego de vuelta con otro traductor.

## Servicios de traducción

Hay varios servicios de IA que puedes usar en tus aplicaciones para traducir voz y texto.

### Servicio de voz de Cognitive Services

![Logotipo del servicio de voz](../../../../../translated_images/es/azure-speech-logo.a1f08c4befb0159f.webp)

El servicio de voz que has estado usando durante las últimas lecciones tiene capacidades de traducción para el reconocimiento de voz. Cuando reconoces voz, puedes solicitar no solo el texto de lo que se dijo en el mismo idioma, sino también en otros idiomas.

> 💁 Esto solo está disponible en el SDK de voz; la API REST no incluye traducciones.

### Servicio Translator de Cognitive Services

![Logotipo del servicio Translator](../../../../../translated_images/es/azure-translator-logo.c6ed3a4a433edfd2.webp)

El servicio Translator es un servicio de traducción específico que puede traducir texto de un idioma a uno o varios idiomas de destino. Además de traducir, admite una amplia gama de funciones adicionales, como ocultar las palabras malsonantes. También permite proporcionar una traducción específica para una palabra o una oración determinada, trabajar con términos que no quieres que se traduzcan o usar una traducción conocida concreta.

Por ejemplo, al traducir la oración «I have a Raspberry Pi», que hace referencia al ordenador de placa única, a otro idioma como el francés, querrías conservar el nombre «Raspberry Pi» tal cual, sin traducirlo, y obtener «J’ai un Raspberry Pi» en lugar de «J’ai une pi aux framboises».

## Crear un recurso de Translator

Para esta lección necesitarás un recurso de Translator. Usarás la API REST para traducir texto.

### Tarea: crear un recurso de Translator

1. Desde la terminal o el símbolo del sistema, ejecuta el siguiente comando para crear un recurso de Translator en tu `smart-timer` grupo de recursos.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Reemplaza `<location>` por la ubicación que usaste al crear el grupo de recursos.

1. Obtén la clave del servicio Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copia una de las claves.

## Admitir varios idiomas en las aplicaciones mediante traducciones

En un mundo ideal, toda tu aplicación debería entender tantos idiomas diferentes como fuera posible: desde reconocer el habla y comprender el lenguaje hasta responder con voz. Esto requiere mucho trabajo, por lo que los servicios de traducción pueden acelerar la entrega de tu aplicación.

![Arquitectura de un temporizador inteligente que traduce del japonés al inglés, procesa en inglés y luego vuelve a traducir al japonés](../../../../../translated_images/es/translated-smart-timer.08ac20057fdc5c37.webp)

Imagina que estás creando un temporizador inteligente que funciona completamente en inglés: entiende el inglés hablado, lo convierte en texto, procesa la comprensión del lenguaje en inglés, elabora respuestas en inglés y responde con voz en inglés. Si quisieras añadir compatibilidad con el japonés, podrías empezar traduciendo el japonés hablado a texto en inglés, mantener igual el núcleo de la aplicación y luego traducir el texto de respuesta al japonés antes de reproducirlo. Así podrías añadir rápidamente compatibilidad con el japonés y, más adelante, ampliar la aplicación para que funcione íntegramente en japonés.

> 💁 La desventaja de depender de la traducción automática es que los distintos idiomas y culturas expresan las mismas ideas de maneras diferentes, por lo que la traducción quizá no coincida con la expresión que esperas.

La traducción automática también abre posibilidades para aplicaciones y dispositivos que pueden traducir el contenido creado por los usuarios a medida que se genera. La ciencia ficción suele presentar «traductores universales»: dispositivos que pueden traducir de idiomas extraterrestres a (normalmente) inglés estadounidense. Si ignoramos la parte extraterrestre, estos dispositivos son menos ciencia ficción y más realidad científica. Ya existen aplicaciones y dispositivos que ofrecen traducción en tiempo real de voz y texto escrito mediante combinaciones de servicios de voz y traducción.

Un ejemplo es la [aplicación móvil Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , que se muestra en acción en este video:

[![La función en directo de Microsoft Translator en acción](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Haz clic en la imagen de arriba para ver el video

Imagina que tuvieras un dispositivo así a tu disposición, sobre todo al viajar o interactuar con personas cuyo idioma no conoces. Tener dispositivos de traducción automática en aeropuertos u hospitales mejoraría considerablemente la accesibilidad.

✅ Investiga un poco: ¿Hay dispositivos IoT de traducción disponibles comercialmente? ¿Qué capacidades de traducción incluyen los dispositivos inteligentes?

> 👽 Aunque no existen verdaderos traductores universales que nos permitan hablar con extraterrestres, [Microsoft Translator sí admite el klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). ¡Qapla’!!

## Traducir texto mediante un servicio de IA

Puedes usar un servicio de IA para añadir esta capacidad de traducción a tu temporizador inteligente.

### Tarea: traducir texto mediante un servicio de IA

Sigue la guía correspondiente para traducir texto en tu dispositivo IoT:

* [Arduino: Wio Terminal](wio-terminal-translate-speech.md)
* [Ordenador de placa única: Raspberry Pi](pi-translate-speech.md)
* [Ordenador de placa única: dispositivo virtual](virtual-device-translate-speech.md)

---

## 🚀 Desafío

¿Cómo puede beneficiar la traducción automática a otras aplicaciones IoT además de los dispositivos inteligentes? Piensa en distintas maneras en que las traducciones pueden ayudar, no solo con palabras habladas, sino también con texto.

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Repaso y estudio autónomo

* Lee más sobre la traducción automática en la [página de Wikipedia sobre traducción automática](https://wikipedia.org/wiki/Machine_translation)
* Lee más sobre la traducción automática neuronal en la [página de Wikipedia sobre traducción automática neuronal](https://wikipedia.org/wiki/Neural_machine_translation)
* Consulta la lista de idiomas admitidos por los servicios de voz de Microsoft en la documentación [Compatibilidad con idiomas y voces del servicio de voz en Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Tarea

[Crea un traductor universal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->