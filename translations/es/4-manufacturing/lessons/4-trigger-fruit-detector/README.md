# Activar la detección de la calidad de la fruta mediante un sensor

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-18.92c32ed1d354caa5.webp)

> Resumen visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño más grande.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introducción

Una aplicación de IoT no es simplemente un único dispositivo que captura datos y los envía a la nube; la mayoría de las veces consta de varios dispositivos que trabajan en conjunto para capturar datos del mundo físico mediante sensores, tomar decisiones a partir de esos datos e interactuar con el mundo físico mediante actuadores o visualizaciones.

En esta lección aprenderás más sobre cómo diseñar arquitecturas para aplicaciones complejas de IoT que incorporan varios sensores y servicios en la nube para analizar y almacenar datos, y mostrar una respuesta mediante un actuador. Aprenderás a diseñar el prototipo de un sistema de control de calidad de la fruta, incluido el uso de sensores de proximidad para activar la aplicación de IoT y la arquitectura que tendría este prototipo.

En esta lección veremos:

* [Diseñar arquitecturas para aplicaciones complejas de IoT](#architect-complex-iot-applications)
* [Diseñar un sistema de control de calidad de la fruta](#design-a-fruit-quality-control-system)
* [Activar el control de calidad de la fruta mediante un sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Datos utilizados por un detector de calidad de la fruta](#data-used-for-a-fruit-quality-detector)
* [Usar dispositivos de desarrollo para simular varios dispositivos de IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Pasar a producción](#moving-to-production)

> 🗑 Esta es la última lección de este proyecto, así que, después de completarla y entregar la tarea, no olvides limpiar tus servicios en la nube. Necesitarás los servicios para completar la tarea, así que asegúrate de hacerlo primero.
>
> Consulta [la guía para limpiar tu proyecto](../../../clean-up.md) si necesitas instrucciones para hacerlo.

## Diseñar arquitecturas para aplicaciones complejas de IoT

Las aplicaciones de IoT se componen de muchos elementos, entre ellos una variedad de dispositivos y servicios de Internet.

Las aplicaciones de IoT se pueden describir como *dispositivos físicos* (dispositivos) que envían datos y generan *información útil*. Esta *información útil* genera *acciones* para mejorar una empresa o un proceso. Un ejemplo es un motor, (el dispositivo físico,) que envía datos de temperatura. Estos datos se utilizan para evaluar si el motor funciona según lo previsto, (la información útil.)Esta información se utiliza para priorizar de forma proactiva el programa de mantenimiento del motor, (la acción.).

* Cada dispositivo físico recopila distintos datos.
* Los servicios de IoT extraen información útil de esos datos y, en ocasiones, los complementan con datos de otras fuentes.
* Esta información útil impulsa acciones, como controlar los actuadores de los dispositivos o visualizar datos.

### Arquitectura de referencia de IoT

![Una arquitectura de referencia de IoT](../../../../../translated_images/es/iot-reference-architecture.2278b98b55c6d4e8.webp)

El diagrama anterior muestra una arquitectura de referencia de IoT.

> 🎓 Una *arquitectura de referencia* es una arquitectura de ejemplo que puedes usar como referencia al diseñar sistemas nuevos. En este caso, si estuvieras creando un nuevo sistema de IoT, podrías seguir la arquitectura de referencia y sustituir los dispositivos y servicios por los tuyos cuando corresponda.

* **Dispositivos físicos** son dispositivos que recopilan datos de sensores y que quizá interactúan con servicios perimetrales para interpretar esos datos, como clasificadores de imágenes que interpretan datos de imágenes. Los datos de los dispositivos se envían a un servicio de IoT.
* **La información útil** se obtiene de aplicaciones sin servidor o de análisis realizados sobre datos almacenados.
* **Las acciones** pueden ser comandos enviados a los dispositivos o visualizaciones de datos que permiten a las personas tomar decisiones.

![Una arquitectura de referencia de IoT](../../../../../translated_images/es/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

El diagrama anterior muestra algunos de los componentes y servicios abordados en estas lecciones y cómo se conectan dentro de una arquitectura de referencia de IoT.

* **Dispositivos físicos** : has escrito código para dispositivos que captura datos de sensores y analiza imágenes mediante Custom Vision, tanto en la nube como en un dispositivo perimetral. Estos datos se enviaron a IoT Hub.
* **Información útil** : has usado Azure Functions para responder a los mensajes enviados a IoT Hub y has almacenado datos en Azure Storage para analizarlos más adelante.
* **Acciones** : has controlado actuadores según las decisiones tomadas en la nube y los comandos enviados a los dispositivos, y has visualizado datos mediante Azure Maps.


✅ Piensa en otros dispositivos de IoT que hayas usado, como los electrodomésticos inteligentes. ¿Qué dispositivos físicos, información útil y acciones intervienen en ese dispositivo y su software?

Este patrón se puede ampliar tanto como necesites, añadiendo más dispositivos y servicios.

### Datos y seguridad

Al definir la arquitectura de tu sistema, debes tener siempre en cuenta los datos y la seguridad.

* ¿Qué datos envía y recibe tu dispositivo?
* ¿Cómo se deben proteger esos datos?
* ¿Cómo se debe controlar el acceso al dispositivo y al servicio en la nube?

✅ Piensa en la seguridad de los datos de cualquier dispositivo de IoT que tengas. ¿Cuántos de esos datos son personales y deberían mantenerse privados, tanto durante la transmisión como cuando se almacenan? ¿Qué datos no se deberían almacenar?

## Diseñar un sistema de control de calidad de la fruta

Ahora apliquemos la idea de dispositivos físicos, información útil y acciones a nuestro detector de calidad de la fruta para diseñar una aplicación integral más amplia.

Imagina que te han encargado crear un detector de calidad de la fruta para una planta de procesamiento. La fruta se desplaza por una cinta transportadora y, actualmente, los empleados dedican tiempo a revisarla a mano y a retirar la fruta que aún no está madura a medida que llega. Para reducir los costos, el propietario de la planta quiere automatizar el proceso.

✅ Una de las tendencias asociadas al auge de IoT (y la tecnología en general) es que las máquinas están sustituyendo los trabajos manuales. Investiga: ¿Cuántos puestos de trabajo se calcula que se perderán a causa de IoT? ¿Cuántos puestos nuevos se crearán para fabricar dispositivos de IoT?

Debes crear un sistema que detecte la fruta cuando llega a la cinta transportadora, le tome una fotografía y la examine mediante un modelo de IA que se ejecuta en el perímetro. Luego, los resultados se envían a la nube para almacenarlos y, si la fruta no está madura, se envía una notificación para que se pueda retirar.

|   |   |
| - | - |
| **Dispositivos físicos** | Detector de la fruta que llega a la cinta transportadora<br>Cámara para fotografiar y clasificar la fruta<br>Dispositivo perimetral que ejecuta el clasificador<br>Dispositivo para notificar que la fruta no está madura |
| **Información útil** | Decidir si se debe comprobar la madurez de la fruta<br>Almacenar los resultados de la clasificación de madurez<br>Determinar si es necesario alertar sobre fruta que no está madura |
| **Acciones** | Enviar un comando a un dispositivo para que fotografíe la fruta y la examine con un clasificador de imágenes<br>Enviar un comando a un dispositivo para que avise que la fruta no está madura |

### Crear un prototipo de la aplicación

![Una arquitectura de referencia de IoT para comprobar la calidad de la fruta](../../../../../translated_images/es/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

El diagrama anterior muestra una arquitectura de referencia para esta aplicación prototipo.

* Un dispositivo de IoT con un sensor de proximidad detecta la llegada de la fruta. Envía un mensaje a la nube para indicar que se ha detectado fruta.
* Una aplicación sin servidor en la nube envía un comando a otro dispositivo para que tome una fotografía y clasifique la imagen.
* Un dispositivo de IoT con una cámara toma una fotografía y la envía a un clasificador de imágenes que se ejecuta en el perímetro. Luego, los resultados se envían a la nube.
* Una aplicación sin servidor en la nube almacena esta información para analizarla más adelante y averiguar qué porcentaje de la fruta no está madura. Si la fruta no está madura, envía un comando a otro dispositivo de IoT para que avise a los trabajadores de la fábrica mediante un LED.

> 💁 Toda esta aplicación de IoT podría implementarse en un solo dispositivo, con toda la lógica necesaria para iniciar la clasificación de imágenes y controlar el LED integrada. Podría usar IoT Hub únicamente para llevar la cuenta de las frutas que no están maduras y configurar el dispositivo. En esta lección se amplía el ejemplo para mostrar los conceptos de las aplicaciones de IoT a gran escala.

Para el prototipo, implementarás todo esto en un solo dispositivo. Si usas un microcontrolador, utilizarás un dispositivo perimetral independiente para ejecutar el clasificador de imágenes. Ya has aprendido la mayoría de los conceptos que necesitarás para crear este sistema.

## Activar el control de calidad de la fruta mediante un sensor

El dispositivo de IoT necesita algún tipo de activador que indique cuándo la fruta está lista para clasificarse. Una forma de hacerlo sería medir cuándo la fruta está en la posición adecuada de la cinta transportadora, midiendo la distancia hasta un sensor.

![Los sensores de proximidad envían haces láser hacia objetos, como los plátanos, y miden cuánto tarda el haz en rebotar](../../../../../translated_images/es/proximity-sensor.f5cd752c77fb62fe.webp)

Los sensores de proximidad se pueden usar para medir la distancia entre el sensor y un objeto. Por lo general, transmiten un haz de radiación electromagnética, como un haz láser o luz infrarroja, y luego detectan la radiación que rebota en un objeto. El tiempo transcurrido entre la emisión del haz láser y el rebote de la señal se puede utilizar para calcular la distancia hasta el sensor.

> 💁 Probablemente hayas usado sensores de proximidad sin darte cuenta. La pantalla de la mayoría de los teléfonos inteligentes se apaga cuando te los acercas al oído, para evitar que termines una llamada accidentalmente con el lóbulo de la oreja. Esto funciona mediante un sensor de proximidad, que detecta un objeto cerca de la pantalla durante una llamada y desactiva las funciones táctiles hasta que el teléfono está a cierta distancia.

### Tarea: activar la detección de la calidad de la fruta mediante un sensor de distancia

Sigue la guía correspondiente para usar un sensor de proximidad y detectar un objeto con tu dispositivo de IoT:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Computadora de placa única - Raspberry Pi](pi-proximity.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-proximity.md)

## Datos utilizados por un detector de calidad de la fruta

El prototipo del detector de fruta tiene varios componentes que se comunican entre sí.

![Los componentes que se comunican entre sí](../../../../../translated_images/es/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Un sensor de proximidad mide la distancia hasta una pieza de fruta y envía los datos a IoT Hub
* El comando para controlar la cámara se envía desde IoT Hub al dispositivo con cámara
* Los resultados de la clasificación de imágenes se envían a IoT Hub
* El comando para controlar un LED y avisar cuando la fruta no está madura se envía desde IoT Hub al dispositivo con el LED

Conviene definir de antemano la estructura de estos mensajes, antes de desarrollar la aplicación.

> 💁 Casi todos los desarrolladores con experiencia han dedicado en algún momento de su carrera horas, días o incluso semanas a buscar errores causados por diferencias entre los datos enviados y los datos esperados.

Por ejemplo, si envías información sobre la temperatura, ¿cómo definirías el JSON? Podrías tener un campo llamado `temperature`, o podrías usar la abreviatura habitual `temp`.

```json
{
    "temperature": 20.7
}
```

en comparación con:

```json
{
    "temp": 20.7
}
```

También debes tener en cuenta las unidades: ¿la temperatura está en °C o en °F? Si mides la temperatura con un dispositivo de consumo y cambias las unidades que muestra, debes asegurarte de que las unidades enviadas a la nube sigan siendo coherentes.

✅ Investiga: ¿Cómo provocaron los problemas con las unidades que el $Mars Climate Orbiter de 125 millones de dólares se estrellara?

Piensa en los datos que se envían para el detector de calidad de la fruta. ¿Cómo definirías cada mensaje? ¿Dónde analizarías los datos y decidirías qué datos enviar?

Por ejemplo, activar la clasificación de imágenes mediante el sensor de proximidad. El dispositivo de IoT mide la distancia, pero ¿dónde se toma la decisión? ¿El dispositivo decide que la fruta está lo bastante cerca y envía un mensaje a IoT Hub para activar la clasificación? ¿O envía las mediciones de proximidad y deja que IoT Hub decida?

La respuesta a preguntas como esta es: depende. Cada caso de uso es distinto, por lo que, como desarrollador de IoT, debes comprender el sistema que estás creando, cómo se utiliza y qué datos se detectan.

* Si la decisión se toma en IoT Hub, debes enviar varias mediciones de distancia.
* Si envías demasiados mensajes, aumentarán el costo de IoT Hub y el ancho de banda que necesitan tus dispositivos de IoT (especialmente en una fábrica con millones de dispositivos). También puede ralentizar tu dispositivo.
* Si tomas la decisión en el dispositivo, tendrás que proporcionar una forma de configurarlo para ajustar con precisión la máquina.

## Usar dispositivos de desarrollo para simular varios dispositivos de IoT

Para crear el prototipo, necesitarás que tu kit de desarrollo de IoT actúe como varios dispositivos, enviando telemetría y respondiendo a comandos.

### Simular varios dispositivos de IoT en una Raspberry Pi o hardware virtual de IoT

Al usar una computadora de placa única, como una Raspberry Pi, puedes ejecutar varias aplicaciones a la vez. Esto significa que puedes simular varios dispositivos de IoT creando varias aplicaciones, una por cada «dispositivo de IoT». Por ejemplo, puedes implementar cada dispositivo como un archivo Python independiente y ejecutarlos en distintas sesiones de terminal.

> 💁 Ten en cuenta que algunos componentes de hardware no funcionarán si varias aplicaciones acceden a ellos al mismo tiempo.

### Simular varios dispositivos en un microcontrolador

Simular varios dispositivos en microcontroladores es más complicado. A diferencia de las computadoras de placa única, no puedes ejecutar varias aplicaciones a la vez; debes incluir toda la lógica de cada dispositivo de IoT independiente en una sola aplicación.

Algunas sugerencias para facilitar este proceso:

* Crea una o varias clases por dispositivo IoT; por ejemplo, clases llamadas `DistanceSensor`, `ClassifierCamera`, `LEDController`. Cada una puede tener sus propias `setup` y `loop` métodos a los que llaman las funciones principales `setup` y `loop` .
* Gestiona los comandos en un solo lugar y dirígelos a la clase del dispositivo correspondiente según sea necesario.
* En la función principal `loop` tendrás que tener en cuenta el intervalo de cada dispositivo. Por ejemplo, si tienes una clase de dispositivo que debe procesar datos cada 10 segundos y otra que debe hacerlo cada segundo, en tu función principal `loop` usa un retraso de 1 segundo. Cada llamada a `loop` activa el código correspondiente al dispositivo que debe procesar datos cada segundo. Usa un contador para contar cada iteración y procesa el otro dispositivo cuando el contador llegue a 10 (; después, restablece el contador).

## Paso a producción

El prototipo servirá de base para un sistema de producción final. Algunas diferencias al pasar a producción serían:

* Componentes robustos: uso de hardware diseñado para soportar el ruido, el calor, las vibraciones y las tensiones de una fábrica.
* Uso de comunicaciones internas: algunos componentes se comunicarían directamente, evitando el salto a la nube y enviando a esta solo los datos que deban almacenarse. La forma de hacerlo depende de la configuración de la fábrica: se pueden usar comunicaciones directas o ejecutar parte del servicio de IoT en el borde mediante un dispositivo de puerta de enlace.
* Opciones de configuración: cada fábrica y cada caso de uso son diferentes, así que el hardware tendría que ser configurable. Por ejemplo, el sensor de proximidad podría tener que detectar distintos tipos de fruta a distintas distancias. En lugar de codificar la distancia a la que se activa la clasificación, convendría que se pudiera configurar a través de la nube, por ejemplo, mediante un gemelo de dispositivo.
* Retirada automatizada de fruta: en lugar de usar un LED para avisar de que una fruta no está madura, unos dispositivos automatizados la retirarían.

✅ Investiga: ¿De qué otras maneras serían distintos los dispositivos de producción de los kits para desarrolladores?

---

## 🚀 Desafío

En esta lección has aprendido algunos de los conceptos que necesitas conocer para diseñar la arquitectura de un sistema de IoT. Piensa en los proyectos anteriores. ¿Cómo encajarían en la arquitectura de referencia que se muestra arriba?

Elige uno de los proyectos que has realizado hasta ahora y piensa cómo sería el diseño de una solución más compleja que reúna varias capacidades, más allá de lo que se cubrió en los proyectos. Dibuja la arquitectura y piensa en todos los dispositivos y servicios que necesitarías.

Por ejemplo, un dispositivo de seguimiento de vehículos que combine GPS con sensores para monitorizar aspectos como la temperatura de un camión refrigerado, las horas de encendido y apagado del motor y la identidad del conductor. ¿Qué dispositivos y servicios intervienen? ¿Qué datos se transmiten? ¿Qué aspectos de seguridad y privacidad hay que tener en cuenta?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Repaso y estudio autónomo

* Lee más sobre la arquitectura de IoT en la [documentación sobre la arquitectura de referencia de Azure IoT en Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Lee más sobre los gemelos de dispositivo en la documentación [sobre cómo comprender y usar los gemelos de dispositivo en IoT Hub en Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Lee sobre OPC-UA, un protocolo de comunicación de máquina a máquina usado en la automatización industrial, en la [página de OPC-UA en Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Tarea

[Crea un detector de calidad de la fruta](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->