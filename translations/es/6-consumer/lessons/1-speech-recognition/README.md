# Reconocer el habla con un dispositivo IoT

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-21.e34de51354d6606f.webp)

> Nota visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

Este video ofrece una descripción general del servicio de voz de Azure, un tema que se tratará en esta lección:

[![Cómo empezar a usar tu recurso de Voz de Cognitive Services del canal de YouTube de Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Haz clic en la imagen de arriba para ver un video

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introducción

'Alexa, configura un temporizador de 12 minutos'

'Alexa, estado del temporizador'

'Alexa, configura un temporizador de 8 minutos llamado brócoli al vapor'

Los dispositivos inteligentes son cada vez más omnipresentes. No solo como altavoces inteligentes, como HomePods, Echos y Google Homes, sino también integrados en nuestros teléfonos, relojes e incluso en las lámparas y los termostatos.

> 💁 En mi casa tengo al menos 19 dispositivos con asistentes de voz, y esos son solo los que conozco!

El control por voz mejora la accesibilidad al permitir que las personas con movilidad reducida interactúen con los dispositivos. Tanto si se trata de una discapacidad permanente, como haber nacido sin brazos, como de una discapacidad temporal, como tener los brazos rotos, o simplemente tener las manos ocupadas con las compras o con niños pequeños, poder controlar nuestras casas con la voz en lugar de con las manos abre todo un mundo de posibilidades. Gritar «Oye, Siri, cierra la puerta del garaje» mientras cambias a un bebé y te ocupas de un niño revoltoso puede ser una pequeña pero eficaz mejora en la vida cotidiana.

Uno de los usos más populares de los asistentes de voz es configurar temporizadores, sobre todo en la cocina. Poder configurar varios temporizadores solo con la voz es de gran ayuda en la cocina: no hace falta dejar de amasar, remover la sopa o limpiarse de las manos el relleno de los dumplings para usar un temporizador físico.

En esta lección aprenderás a incorporar el reconocimiento de voz a los dispositivos IoT. Aprenderás sobre los micrófonos como sensores, cómo capturar audio desde un micrófono conectado a un dispositivo IoT y cómo usar la IA para convertir en texto lo que se oye. Durante el resto de este proyecto crearás un temporizador de cocina inteligente que podrá configurar temporizadores con la voz en varios idiomas.

En esta lección veremos:

* [Micrófonos](#microphones)
* [Capturar audio desde tu dispositivo IoT](#capture-audio-from-your-iot-device)
* [Voz a texto](#speech-to-text)
* [Convertir voz en texto](#convert-speech-to-text)

## Micrófonos

Los micrófonos son sensores analógicos que convierten las ondas sonoras en señales eléctricas. Las vibraciones del aire hacen que los componentes del micrófono se muevan ligeramente, lo que provoca pequeños cambios en las señales eléctricas. Estos cambios se amplifican para generar una salida eléctrica.

### Tipos de micrófonos

Hay varios tipos de micrófonos:

* Dinámicos: los micrófonos dinámicos tienen un imán conectado a un diafragma móvil que se desplaza dentro de una bobina de alambre y genera una corriente eléctrica. Esto es lo contrario de lo que ocurre en la mayoría de los altavoces, que usan una corriente eléctrica para mover un imán dentro de una bobina de alambre, desplazando un diafragma para producir sonido. Esto significa que los altavoces pueden usarse como micrófonos dinámicos y los micrófonos dinámicos pueden usarse como altavoces. En dispositivos como los interfonos, donde el usuario escucha o habla, pero no ambas cosas a la vez, un mismo dispositivo puede funcionar como altavoz y micrófono.

    Los micrófonos dinámicos no necesitan alimentación para funcionar; la señal eléctrica se genera íntegramente en el micrófono.

    ![Patti Smith cantando con un Shure SM58 (de tipo cardioide dinámico) micrófono](../../../../../translated_images/es/dynamic-mic.8babac890a2d80df.webp)

* De cinta: los micrófonos de cinta son similares a los dinámicos, pero tienen una cinta metálica en lugar de un diafragma. La cinta se mueve en un campo magnético y genera una corriente eléctrica. Al igual que los micrófonos dinámicos, los de cinta no necesitan alimentación para funcionar.

    ![Edmund Lowe, actor estadounidense, de pie ante un micrófono de radio (identificado como (NBC) Blue Network), sosteniendo un guion, 1942](../../../../../translated_images/es/ribbon-mic.eacc8e092c7441ca.webp)

* De condensador: los micrófonos de condensador tienen un diafragma metálico delgado y una placa posterior metálica fija. Se aplica electricidad a ambos y, cuando vibra el diafragma, cambia la carga estática entre las placas y se genera una señal. Los micrófonos de condensador necesitan alimentación para funcionar, llamada *alimentación phantom*.

    ![Micrófono de condensador de diafragma pequeño C451B de AKG Acoustics](../../../../../translated_images/es/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS: los micrófonos de sistemas microelectromecánicos, o MEMS, son micrófonos integrados en un chip. Tienen un diafragma sensible a la presión grabado en un chip de silicio y funcionan de manera similar a un micrófono de condensador. Estos micrófonos pueden ser diminutos e integrarse en circuitos.

    ![Un micrófono MEMS en una placa de circuito](../../../../../translated_images/es/mems-microphone.80574019e1f5e4d9.webp)

    En la imagen de arriba, el chip etiquetado como **IZQUIERDA** es un micrófono MEMS, con un diafragma diminuto de menos de un milímetro de ancho.

✅ Investiga un poco: ¿Qué micrófonos tienes cerca, ya sea en el ordenador, el teléfono, los auriculares u otros dispositivos? ¿Qué tipo de micrófonos son?

### Audio digital

El audio es una señal analógica que contiene información muy detallada. Para convertir esta señal a formato digital, hay que muestrear el audio miles de veces por segundo.

> 🎓 El muestreo consiste en convertir la señal de audio en un valor digital que representa la señal en ese instante.

![Gráfico lineal que muestra una señal con puntos discretos a intervalos fijos](../../../../../translated_images/es/sampling.6f4fadb3f2d9dfe7.webp)

El audio digital se muestrea mediante modulación por impulsos codificados, o PCM. La PCM consiste en leer el voltaje de la señal y seleccionar el valor discreto más cercano a ese voltaje, utilizando un tamaño definido.

> 💁 Puedes pensar en la PCM como la versión para sensores de la modulación por ancho de pulsos, o PWM (La PWM se explicó en [la lección 3 del proyecto de introducción](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). La PCM convierte una señal analógica en digital; la PWM convierte una señal digital en analógica.

Por ejemplo, la mayoría de los servicios de música en streaming ofrecen audio de 16 o 24 bits. Esto significa que convierten el voltaje en un valor que cabe en un entero de 16 o de 24 bits. El audio de 16 bits representa el valor con un número entre -32,768 y 32,767; el de 24 bits, con uno entre −8,388,608 y 8,388,607. Cuantos más bits, más se aproxima la muestra a lo que realmente oyen nuestros oídos.

> 💁 Quizás hayas oído hablar del audio de 8 bits, a menudo llamado LoFi. Se trata de audio muestreado usando solo 8 bits, es decir, de -128 a 127. El audio de las primeras computadoras estaba limitado a 8 bits debido a las limitaciones del hardware, por lo que suele aparecer en los videojuegos retro.

Estas muestras se toman miles de veces por segundo, usando frecuencias de muestreo bien definidas y medidas en KHz (miles de lecturas por segundo). Los servicios de música en streaming usan 48 KHz para la mayoría del audio, aunque algunos formatos de audio «sin pérdida» llegan a 96 KHz o incluso a 192 KHz. Cuanto mayor sea la frecuencia de muestreo, más se acercará el audio al original, hasta cierto punto. Se debate si los seres humanos pueden notar la diferencia por encima de los 48 KHz.

✅ Investiga un poco: Si usas un servicio de música en streaming, ¿qué frecuencia y tamaño de muestreo utiliza? Si usas CD, ¿cuáles son la frecuencia y el tamaño de muestreo del audio de un CD?

Hay varios formatos distintos para los datos de audio. Probablemente hayas oído hablar de los archivos mp3: datos de audio comprimidos para reducir su tamaño sin perder calidad. El audio sin comprimir suele almacenarse en archivos WAV, que contienen 44 bytes de información de encabezado seguidos de datos de audio sin procesar. El encabezado contiene información como la frecuencia de muestreo (por ejemplo, 16000 para 16 KHz) y el tamaño de muestra (16 para 16 bits), así como el número de canales. Después del encabezado, el archivo WAV contiene los datos de audio sin procesar.

> 🎓 Los canales indican cuántos flujos de audio distintos componen el audio. Por ejemplo, el audio estéreo, con canales izquierdo y derecho, tendría 2 canales. El sonido envolvente 7.1 para un sistema de cine en casa tendría 8.

### Tamaño de los datos de audio

Los datos de audio ocupan bastante espacio. Por ejemplo, capturar audio sin comprimir de 16 bits a 16 KHz (una frecuencia suficientemente buena para usar con un modelo de voz a texto), requiere 32 KB de datos por cada segundo de audio:

* 16 bits equivalen a 2 bytes por muestra (1 byte equivale a 8 bits).
* 16 KHz equivalen a 16 000 muestras por segundo.
* 16 000 x 2 bytes = 32 000 bytes por segundo.

Parece una cantidad pequeña de datos, pero puede ser mucha si usas un microcontrolador con memoria limitada. Por ejemplo, el Wio Terminal tiene 192 KB de memoria, que también debe almacenar el código del programa y las variables. Aunque el código del programa fuera diminuto, no podrías capturar más de 5 segundos de audio.

Los microcontroladores pueden acceder a almacenamiento adicional, como tarjetas SD o memoria flash. Al crear un dispositivo IoT que capture audio, debes asegurarte no solo de contar con almacenamiento adicional, sino también de que tu código escriba directamente allí el audio capturado por el micrófono y, al enviarlo a la nube, lo transmita desde el almacenamiento a la solicitud web. Así evitarás quedarte sin memoria al intentar mantener todo el bloque de datos de audio en la memoria al mismo tiempo.

## Capturar audio desde tu dispositivo IoT

Puedes conectar un micrófono a tu dispositivo IoT para capturar audio y prepararlo para convertirlo en texto. También puedes conectarle altavoces para emitir audio. En lecciones posteriores se usarán para ofrecer comentarios de audio, pero conviene configurar los altavoces ahora para probar el micrófono.

### Tarea: configurar el micrófono y los altavoces

Sigue la guía correspondiente para configurar el micrófono y los altavoces de tu dispositivo IoT:

* [Arduino: Wio Terminal](wio-terminal-microphone.md)
* [Computadora de placa única: Raspberry Pi](pi-microphone.md)
* [Computadora de placa única: dispositivo virtual](virtual-device-microphone.md)

### Tarea: capturar audio

Sigue la guía correspondiente para capturar audio en tu dispositivo IoT:

* [Arduino: Wio Terminal](wio-terminal-audio.md)
* [Computadora de placa única: Raspberry Pi](pi-audio.md)
* [Computadora de placa única: dispositivo virtual](virtual-device-audio.md)

## Voz a texto

La conversión de voz a texto, o reconocimiento de voz, consiste en usar IA para convertir en texto las palabras de una señal de audio.

### Modelos de reconocimiento de voz

Para convertir voz en texto, las muestras de la señal de audio se agrupan y se introducen en un modelo de aprendizaje automático basado en una red neuronal recurrente (RNN). Este tipo de modelo de aprendizaje automático puede usar datos anteriores para tomar decisiones sobre los datos que recibe. Por ejemplo, la RNN podría detectar que un bloque de muestras de audio suena como «Hel» y, al recibir otro que cree que suena como «lo», combinarlo con el sonido anterior, reconocer que «Hello» es una palabra válida y seleccionarla como resultado.

Los modelos de aprendizaje automático siempre aceptan datos del mismo tamaño. El clasificador de imágenes que creaste en una lección anterior cambia el tamaño de las imágenes a uno fijo y las procesa. Lo mismo ocurre con los modelos de voz: deben procesar fragmentos de audio de tamaño fijo. Los modelos de voz deben poder combinar los resultados de varias predicciones para obtener la respuesta, lo que les permite distinguir entre «Hi» y «Highway», o entre «flock» y «floccinaucinihilipilification».

Los modelos de voz también son lo bastante avanzados como para entender el contexto y corregir las palabras que detectan a medida que procesan más sonidos. Por ejemplo, en la frase «I went to the shops to get two bananas and an apple too», se usan tres palabras que suenan igual, pero se escriben de manera diferente: to, two y too. Los modelos de voz pueden entender el contexto y usar la ortografía adecuada.

> 💁 Algunos servicios de voz permiten personalizar los modelos para que funcionen mejor en entornos ruidosos, como fábricas, o con palabras específicas de una industria, como nombres de sustancias químicas. Estas personalizaciones se entrenan con muestras de audio y una transcripción, y usan el aprendizaje por transferencia, igual que cuando entrenaste un clasificador de imágenes con solo unas pocas imágenes en una lección anterior.

### Privacidad

Al usar la conversión de voz a texto en un dispositivo IoT de consumo, la privacidad es sumamente importante. Estos dispositivos escuchan audio continuamente, por lo que, como usuario, no querrás que todo lo que dices se envíe a la nube y se convierta en texto. Esto no solo consumirá mucho ancho de banda de Internet, sino que también tendrá graves implicaciones para la privacidad, sobre todo cuando algunos fabricantes de dispositivos inteligentes seleccionan aleatoriamente audio para que [personas lo validen comparándolo con el texto generado, a fin de ayudar a mejorar su modelo](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Solo quieres que tu dispositivo inteligente envíe audio a la nube para procesarlo cuando lo estés usando, no cuando oiga audio en tu casa, que podría incluir reuniones privadas o momentos íntimos. La mayoría de los dispositivos inteligentes funcionan con una *palabra de activación*, una frase clave, como «Alexa», «Oye, Siri» u «OK Google», que hace que el dispositivo se «active» y escuche lo que dices hasta que detecte una pausa en tu habla, lo que indica que has terminado de hablarle.

> 🎓 La detección de palabras de activación también se conoce como *Detección de palabras clave* o *Reconocimiento de palabras clave*.

Estas palabras de activación se detectan en el dispositivo, no en la nube. Estos dispositivos inteligentes tienen pequeños modelos de IA que se ejecutan en el dispositivo y escuchan la palabra de activación; cuando la detectan, comienzan a transmitir el audio a la nube para su reconocimiento. Estos modelos son muy especializados y solo escuchan la palabra de activación.

> 💁 Algunas empresas tecnológicas están incorporando más privacidad a sus dispositivos y realizan parte de la conversión de voz a texto en el propio dispositivo. Apple anunció que, como parte de sus actualizaciones de iOS y macOS de 2021, admitirá la conversión de voz a texto en el dispositivo y podrá gestionar muchas solicitudes sin necesidad de usar la nube. Esto es posible gracias a los potentes procesadores de sus dispositivos, capaces de ejecutar modelos de ML.

✅ ¿Cuáles crees que son las implicaciones éticas y para la privacidad de almacenar el audio que se envía a la nube? ¿Debería almacenarse ese audio y, de ser así, cómo? ¿Crees que el uso de grabaciones por parte de las fuerzas del orden compensa la pérdida de privacidad?

La detección de palabras de activación suele utilizar una técnica conocida como TinyML, que consiste en convertir modelos de ML para que puedan ejecutarse en microcontroladores. Estos modelos son pequeños y consumen muy poca energía al ejecutarse.

Para evitar la complejidad de entrenar y usar un modelo de palabras de activación, el temporizador inteligente que vas a construir en esta lección usará un botón para activar el reconocimiento de voz.

> 💁 Si quieres probar a crear un modelo de detección de palabras de activación para ejecutarlo en Wio Terminal o Raspberry Pi, consulta este [tutorial de Edge Impulse sobre cómo responder a tu voz](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Si quieres usar tu computadora para esto, puedes probar el [inicio rápido de reconocimiento de palabras clave personalizadas en la documentación de Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Convertir voz a texto

![Logotipo de Speech Services](../../../../../translated_images/es/azure-speech-logo.a1f08c4befb0159f.webp)

Al igual que ocurre con la clasificación de imágenes en un proyecto anterior, existen servicios de IA prediseñados que pueden tomar una voz como archivo de audio y convertirla en texto. Uno de esos servicios es Speech Service, que forma parte de Cognitive Services: servicios de IA prediseñados que puedes usar en tus aplicaciones.

### Tarea: configurar un recurso de IA para voz

1. Crea un grupo de recursos para este proyecto llamado `smart-timer`

1. Usa el siguiente comando para crear un recurso de voz gratuito:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Sustituye `<location>` por la ubicación que usaste al crear el grupo de recursos.

1. Necesitarás una clave de API para acceder al recurso de voz desde tu código. Ejecuta el siguiente comando para obtener la clave:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copia una de las claves.

### Tarea: convertir voz a texto

Sigue la guía correspondiente para convertir voz a texto en tu dispositivo IoT:

* [Arduino: Wio Terminal](wio-terminal-speech-to-text.md)
* [Computadora de placa única: Raspberry Pi](pi-speech-to-text.md)
* [Computadora de placa única: dispositivo virtual](virtual-device-speech-to-text.md)

---

## 🚀 Desafío

El reconocimiento de voz existe desde hace mucho tiempo y mejora continuamente. Investiga sus capacidades actuales y compara cómo han evolucionado con el tiempo, incluida la precisión de las transcripciones automáticas en comparación con las realizadas por personas.

¿Qué crees que le depara el futuro al reconocimiento de voz?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Repaso y estudio autónomo

* Lee sobre los distintos tipos de micrófonos y cómo funcionan en el [artículo de Musician's HQ sobre las diferencias entre micrófonos dinámicos y de condensador](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Lee más sobre el servicio de voz de Cognitive Services en la [documentación de Speech Service en Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Lee sobre la detección de palabras clave en la [documentación sobre el reconocimiento de palabras clave en Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Tarea

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->