# Una mirada más profunda al IoT

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-2.324b0580d620c25e.webp)

> Resumen visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño más grande.

Esta lección se impartió como parte de la serie [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lección se impartió en 2 videos: una lección de 1 hora y una sesión de consulta de 1 hora para profundizar en partes de la lección y responder preguntas.

[![Lección 2: Una mirada más profunda al IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lección 2: Una mirada más profunda al IoT - sesión de consulta](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Haz clic en las imágenes de arriba para ver los videos

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introducción

En esta lección profundizaremos en algunos de los conceptos tratados en la lección anterior.

En esta lección veremos:

* [Componentes de una aplicación de IoT](#components-of-an-iot-application)
* [Una mirada más profunda a los microcontroladores](#deeper-dive-into-microcontrollers)
* [Una mirada más profunda a las computadoras de placa única](#deeper-dive-into-single-board-computers)

## Componentes de una aplicación de IoT

Los dos componentes de una aplicación de IoT son el *Internet* y la *cosa*. Veamos estos dos componentes con un poco más de detalle.

### La cosa

![Una Raspberry Pi 4](../../../../../translated_images/es/raspberry-pi-4.fd4590d308c3d456.webp)

La parte de la **cosa** del IoT se refiere a un dispositivo que puede interactuar con el mundo físico. Por lo general, estos dispositivos son computadoras pequeñas y económicas, que funcionan a baja velocidad y consumen poca energía; por ejemplo, microcontroladores sencillos con kilobytes de RAM (en lugar de gigabytes como en una PC) que funcionan a solo unos cientos de megahercios (en lugar de gigahercios como en una PC), pero que a veces consumen tan poca energía que pueden funcionar durante semanas, meses o incluso años con pilas.

Estos dispositivos interactúan con el mundo físico, ya sea mediante sensores que recopilan datos de su entorno o controlando salidas o actuadores para producir cambios físicos. Un ejemplo típico es un termostato inteligente: un dispositivo que tiene un sensor de temperatura, un medio para establecer la temperatura deseada, como un dial o una pantalla táctil, y una conexión a un sistema de calefacción o refrigeración que puede encenderse cuando la temperatura detectada está fuera del rango deseado. El sensor de temperatura detecta que la habitación está demasiado fría y un actuador enciende la calefacción.

![Diagrama que muestra la temperatura y un dial como entradas a un dispositivo IoT, y el control de un calefactor como salida](../../../../../translated_images/es/basic-thermostat.a923217fd1f37e5a.webp)

Existe una enorme variedad de dispositivos que pueden funcionar como dispositivos IoT, desde hardware dedicado a detectar una sola cosa hasta dispositivos de uso general, e incluso tu teléfono inteligente! Un teléfono inteligente puede usar sensores para detectar el mundo que lo rodea y actuadores para interactuar con él; por ejemplo, puede usar un sensor GPS para detectar tu ubicación y un altavoz para darte indicaciones para llegar a un destino.

✅ Piensa en otros sistemas que tengas a tu alrededor que lean datos de un sensor y los usen para tomar decisiones. Un ejemplo sería el termostato de un horno. ¿Se te ocurren otros?

### Internet

El lado de **Internet** de una aplicación de IoT consta de aplicaciones a las que el dispositivo IoT puede conectarse para enviar y recibir datos, así como de otras aplicaciones que pueden procesar los datos del dispositivo IoT y ayudar a decidir qué solicitudes enviar a los actuadores de los dispositivos IoT.

Una configuración típica podría incluir algún tipo de servicio en la nube al que se conecte el dispositivo IoT. Este servicio en la nube se encarga de aspectos como la seguridad, además de recibir mensajes del dispositivo IoT y enviarle mensajes. Luego, este servicio en la nube se conectaría a otras aplicaciones que puedan procesar o almacenar los datos de los sensores, o usar esos datos junto con información de otros sistemas para tomar decisiones.

Los dispositivos tampoco siempre se conectan directamente a Internet mediante Wi-Fi o conexiones cableadas. Algunos usan redes en malla para comunicarse entre sí mediante tecnologías como Bluetooth y se conectan a través de un dispositivo concentrador que sí tiene conexión a Internet.

En el ejemplo de un termostato inteligente, el termostato se conectaría mediante la red Wi-Fi doméstica a un servicio en la nube. Enviaría los datos de temperatura a este servicio, que luego los escribiría en algún tipo de base de datos para que el propietario pudiera consultar las temperaturas actuales y pasadas mediante una aplicación del teléfono. Otro servicio en la nube conocería la temperatura deseada por el propietario y enviaría mensajes al dispositivo IoT a través del servicio en la nube para indicarle al sistema de calefacción que se encienda o se apague.

![Diagrama que muestra la temperatura y un dial como entradas a un dispositivo IoT, el dispositivo IoT con comunicación bidireccional con la nube, que a su vez tiene comunicación bidireccional con un teléfono, y el control de un calefactor como salida del dispositivo IoT](../../../../../translated_images/es/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Una versión aún más inteligente podría usar IA en la nube con datos de otros sensores conectados a otros dispositivos IoT, como sensores de ocupación que detectan qué habitaciones se están usando, además de datos como el tiempo e incluso tu calendario, para decidir cómo ajustar la temperatura de forma inteligente. Por ejemplo, podría apagar la calefacción si detecta en tu calendario que estás de vacaciones, o apagarla habitación por habitación según cuáles uses, aprendiendo de los datos para ser cada vez más precisa.

![Diagrama que muestra varios sensores de temperatura y un dial como entradas a un dispositivo IoT, el dispositivo IoT con comunicación bidireccional con la nube, que a su vez tiene comunicación bidireccional con un teléfono, un calendario y un servicio meteorológico, y el control de un calefactor como salida del dispositivo IoT](../../../../../translated_images/es/smarter-thermostat.a75855f15d2d9e63.webp)

✅ ¿Qué otros datos podrían ayudar a que un termostato conectado a Internet fuera más inteligente?

### IoT en el borde

Aunque la I de IoT significa Internet, estos dispositivos no tienen que conectarse a Internet. En algunos casos, pueden conectarse a dispositivos de borde: dispositivos de puerta de enlace que funcionan en tu red local y te permiten procesar datos sin hacer una llamada a través de Internet. Esto puede ser más rápido cuando tienes muchos datos o una conexión lenta a Internet; permite trabajar sin conexión cuando no es posible conectarse a Internet, por ejemplo, en un barco o en una zona afectada por un desastre mientras se responde a una crisis humanitaria; y permite mantener la privacidad de los datos. Algunos dispositivos contienen código de procesamiento creado con herramientas en la nube y lo ejecutan localmente para recopilar datos y responder a ellos sin necesitar una conexión a Internet para tomar decisiones.

Un ejemplo de esto es un dispositivo doméstico inteligente como Apple HomePod, Amazon Alexa o Google Home, que escucha tu voz mediante modelos de IA entrenados en la nube, pero que se ejecutan localmente en el dispositivo. Estos dispositivos se «activan» cuando se pronuncia una palabra o frase determinada y solo entonces envían tu voz por Internet para procesarla. El dispositivo deja de enviar audio en un momento adecuado, como cuando detecta una pausa en tu habla. Todo lo que digas antes de activar el dispositivo con la palabra de activación, y todo lo que digas después de que deje de escuchar, no se enviará por Internet al proveedor del dispositivo y, por lo tanto, será privado.

✅ Piensa en otras situaciones en las que la privacidad sea importante y en las que, por eso, sería mejor procesar los datos en el borde en lugar de en la nube. Una pista: piensa en dispositivos IoT que tengan cámaras u otros dispositivos de captura de imágenes.

### Seguridad del IoT

Al conectarse a Internet, la seguridad es un aspecto importante. Hay un viejo chiste que dice que la S de IoT significa seguridad («Security» en inglés): no hay ninguna «S» en IoT, lo que implica que no es seguro.

Los dispositivos IoT se conectan a un servicio en la nube y, por lo tanto, su seguridad depende de la seguridad de ese servicio. Si tu servicio en la nube permite que se conecte cualquier dispositivo, se pueden enviar datos maliciosos o se pueden producir ataques de virus. Esto puede tener consecuencias muy reales, ya que los dispositivos IoT interactúan con otros dispositivos y los controlan. Por ejemplo, el [gusano Stuxnet](https://wikipedia.org/wiki/Stuxnet) manipuló válvulas en centrifugadoras para dañarlas. Los piratas informáticos también han aprovechado la [escasa seguridad para acceder a monitores para bebés](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) y otros dispositivos de vigilancia doméstica.

> 💁 A veces, los dispositivos IoT y los dispositivos de borde funcionan en una red completamente aislada de Internet para mantener los datos privados y seguros. Esto se conoce como [aislamiento físico de la red](https://wikipedia.org/wiki/Air_gap_(networking)).

## Una mirada más profunda a los microcontroladores

En la lección anterior presentamos los microcontroladores. Ahora los veremos con más detalle.

### CPU

La CPU es el «cerebro» del microcontrolador. Es el procesador que ejecuta tu código y puede enviar y recibir datos de cualquier dispositivo conectado. Las CPU pueden tener uno o varios núcleos; en esencia, una o varias CPU que pueden trabajar juntas para ejecutar tu código.

Las CPU dependen de un reloj que marca el tiempo millones o miles de millones de veces por segundo. Cada marca, o ciclo, sincroniza las acciones que puede realizar la CPU. En cada marca, la CPU puede ejecutar una instrucción de un programa, como recuperar datos de un dispositivo externo o realizar un cálculo matemático. Este ciclo regular permite completar todas las acciones antes de procesar la siguiente instrucción.

Cuanto más rápido sea el ciclo de reloj, más instrucciones se podrán procesar por segundo y, por lo tanto, más rápida será la CPU. La velocidad de las CPU se mide en [hercios (Hz)](https://wikipedia.org/wiki/Hertz), una unidad estándar en la que 1 Hz significa un ciclo o una marca del reloj por segundo.

> 🎓 La velocidad de las CPU suele expresarse en MHz o GHz. 1 MHz equivale a 1 millón de Hz y 1 GHz equivale a 1.000 millones de Hz.

> 💁 Las CPU ejecutan programas mediante el [ciclo de búsqueda, decodificación y ejecución](https://wikipedia.org/wiki/Instruction_cycle). En cada marca del reloj, la CPU busca la siguiente instrucción en la memoria, la decodifica y luego la ejecuta, por ejemplo, usando una unidad aritmético-lógica (ALU) para sumar 2 números. Algunas ejecuciones necesitan varias marcas para completarse, así que el siguiente ciclo se ejecutará en la marca posterior a la finalización de la instrucción.

![Los ciclos de búsqueda, decodificación y ejecución muestran cómo se obtiene una instrucción del programa almacenado en la RAM, y luego se decodifica y ejecuta en una CPU](../../../../../translated_images/es/fetch-decode-execute.2fd6f150f6280392.webp)

Los microcontroladores tienen velocidades de reloj mucho menores que las computadoras de escritorio o portátiles, e incluso que la mayoría de los teléfonos inteligentes. Por ejemplo, el Wio Terminal tiene una CPU que funciona a 120 MHz, o 120.000.000 de ciclos por segundo.

✅ Una PC o Mac promedio tiene una CPU multinúcleo que funciona a varios gigahercios, lo que significa que el reloj marca miles de millones de veces por segundo. Investiga la velocidad de reloj de tu computadora y compara cuántas veces más rápida es que el Wio Terminal.

Cada ciclo de reloj consume energía y genera calor. Cuanto más rápidas sean las marcas, más energía se consume y más calor se genera. Las PC tienen disipadores y ventiladores para eliminar el calor; sin ellos, se sobrecalentarían y se apagarían en cuestión de segundos. Los microcontroladores a menudo no tienen ninguno de los dos, ya que funcionan mucho más fríos y, por lo tanto, mucho más despacio. Las PC funcionan conectadas a la red eléctrica o con baterías grandes durante unas horas; los microcontroladores pueden funcionar durante días, meses o incluso años con baterías pequeñas. Los microcontroladores también pueden tener núcleos que funcionen a distintas velocidades y cambiar a núcleos más lentos y de bajo consumo cuando la demanda de la CPU sea baja, para reducir el consumo de energía.

> 💁 Algunas PC y Mac están adoptando la misma combinación de núcleos rápidos y de alto consumo con núcleos más lentos y de bajo consumo, alternando entre ellos para ahorrar batería. Por ejemplo, el chip M1 de las últimas computadoras portátiles de Apple puede alternar entre 4 núcleos de rendimiento y 4 núcleos de eficiencia para optimizar la duración de la batería o la velocidad, según la tarea que se esté realizando.

✅ Investiga un poco: lee sobre las CPU en el [artículo sobre la CPU de Wikipedia](https://wikipedia.org/wiki/Central_processing_unit)

#### Tarea

Investiga el Wio Terminal.

Si usas un Wio Terminal en estas lecciones, intenta encontrar la CPU. Busca la sección *Descripción general del hardware* de la [página del producto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) para ver una imagen de los componentes internos, e intenta localizar la CPU a través de la ventana de plástico transparente de la parte posterior.

### Memoria

Los microcontroladores suelen tener dos tipos de memoria: memoria de programa y memoria de acceso aleatorio (RAM).

La memoria de programa es no volátil, lo que significa que lo que se escribe en ella permanece cuando el dispositivo no tiene alimentación. Esta memoria almacena el código de tu programa.

La RAM es la memoria que usa el programa para ejecutarse y contiene las variables asignadas por el programa y los datos recopilados de los periféricos. La RAM es volátil: cuando se corta la alimentación, se pierde su contenido y, en la práctica, el programa se reinicia.

> 🎓 La memoria de programa almacena tu código y lo conserva cuando no hay alimentación.

> 🎓 La RAM se usa para ejecutar tu programa y se reinicia cuando no hay alimentación.

Al igual que la CPU, la memoria de un microcontrolador es varios órdenes de magnitud menor que la de un PC o Mac. Un PC típico podría tener 8 Gigabytes (GB) de RAM, o 8.000.000.000 bytes, y cada byte tiene espacio suficiente para almacenar una sola letra o un número del 0 al 255. Un microcontrolador tendría solo Kilobytes (KB) de RAM, donde un kilobyte equivale a 1.000 bytes. El Wio Terminal mencionado anteriormente tiene 192 KB de RAM, o 192.000 bytes: más de 40.000 veces menos que un PC promedio!

El diagrama de abajo muestra la diferencia de tamaño relativa entre 192 KB y 8 GB: el pequeño punto del centro representa 192 KB.

![Comparación entre 192 KB y 8 GB: más de 40.000 veces más grande](../../../../../translated_images/es/ram-comparison.6beb73541b42ac6f.webp)

El almacenamiento de programas también es menor que el de un PC. Un PC típico podría tener un disco duro de 500 GB para almacenar programas, mientras que un microcontrolador quizá solo tenga kilobytes o unos pocos megabytes (MB) de almacenamiento (1 MB equivale a 1.000 KB, o 1.000.000 bytes). El Wio Terminal tiene 4 MB de almacenamiento para programas.

✅ Investiga un poco: ¿Cuánta RAM y almacenamiento tiene el ordenador que usas para leer esto? ¿Cómo se compara con un microcontrolador?

### Entrada/Salida

Los microcontroladores necesitan conexiones de entrada y salida (E/S) para leer datos de sensores y enviar señales de control a actuadores. Suelen contener varias patillas de entrada/y salida (GPIO) . Estas patillas se pueden configurar mediante software como entradas (es decir, reciben una señal), o como salidas (es decir, envían una señal).

🧠⬅️ Las patillas de entrada se usan para leer valores de los sensores

🧠➡️ Las patillas de salida envían instrucciones a los actuadores

✅ Aprenderás más sobre esto en una lección posterior.

#### Tarea

Investiga el Wio Terminal.

Si estás usando un Wio Terminal para estas lecciones, localiza las patillas GPIO. Busca la sección *Diagrama de pines* de la [página del producto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) para averiguar qué patilla es cada una. El Wio Terminal incluye una pegatina que puedes colocar en la parte posterior con los números de las patillas; ponla ahora si aún no lo has hecho.

### Tamaño físico

Los microcontroladores suelen ser pequeños; el más pequeño, un [MCU Freescale Kinetis KL03, es lo bastante pequeño como para caber en el hoyuelo de una pelota de golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). La CPU de un PC puede medir 40 mm x 40 mm, sin contar los disipadores térmicos y ventiladores necesarios para que funcione durante más de unos segundos sin sobrecalentarse; es mucho más grande que un microcontrolador completo. El kit de desarrollo Wio Terminal, con microcontrolador, carcasa, pantalla y diversas conexiones y componentes, no es mucho más grande que una CPU Intel i9 sin accesorios, y es considerablemente más pequeño que la CPU con un disipador térmico y un ventilador!

| Dispositivo                          | Tamaño                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| CPU Intel i9, disipador térmico y ventilador | 136 mm x 145 mm x 103 mm |

### Frameworks y sistemas operativos

Debido a su baja velocidad y poca memoria, los microcontroladores no ejecutan un sistema operativo (SO) en el sentido que se le da a la palabra en un ordenador de escritorio. El sistema operativo que hace funcionar tu ordenador (Windows, Linux o macOS) necesita mucha memoria y capacidad de procesamiento para ejecutar tareas que son completamente innecesarias en un microcontrolador. Recuerda que los microcontroladores suelen programarse para realizar una o varias tareas muy específicas, a diferencia de un ordenador de propósito general, como un PC o Mac, que debe admitir una interfaz de usuario, reproducir música o películas, ofrecer herramientas para escribir documentos o código, ejecutar juegos o navegar por Internet.

Para programar un microcontrolador sin un SO, necesitas herramientas que te permitan compilar el código de manera que el microcontrolador pueda ejecutarlo, mediante API capaces de comunicarse con los periféricos. Cada microcontrolador es diferente, por lo que los fabricantes suelen ofrecer compatibilidad con frameworks estándar que te permiten seguir una «receta» estándar para compilar el código y ejecutarlo en cualquier microcontrolador compatible con ese framework.

Puedes programar microcontroladores usando un SO, a menudo denominado sistema operativo en tiempo real (RTOS), ya que está diseñado para gestionar el envío de datos hacia y desde los periféricos en tiempo real. Estos sistemas operativos son muy ligeros y ofrecen funciones como:

* Multitarea, que permite que el código ejecute más de un bloque a la vez, ya sea en varios núcleos o alternando entre tareas en un solo núcleo
* Conexión en red para permitir la comunicación segura por Internet
* Componentes de interfaz gráfica de usuario (GUI) para crear interfaces de usuario (IU) en dispositivos con pantalla.

✅ Infórmate sobre distintos RTOS: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![El logotipo de Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) es probablemente el framework para microcontroladores más popular, especialmente entre estudiantes, aficionados y creadores. Arduino es una plataforma de electrónica de código abierto que combina software y hardware. Puedes comprar placas compatibles con Arduino directamente a Arduino o a otros fabricantes y luego programarlas con el framework Arduino.

Las placas Arduino se programan en C o C++. Usar C/C++ permite compilar el código para que ocupe muy poco y se ejecute rápidamente, algo necesario en un dispositivo con recursos limitados, como un microcontrolador. El núcleo de una aplicación Arduino se denomina sketch y es código C/C++ con 2 funciones: `setup` y `loop`. Cuando la placa se inicia, el código del framework Arduino ejecuta la `setup` función una vez y, después, ejecuta la `loop` función una y otra vez, de forma continua hasta que se apaga el dispositivo.

Escribirías el código de configuración en la `setup` función, por ejemplo, para conectarte a WiFi y a servicios en la nube o inicializar las patillas de entrada y salida. El código del bucle contendría el procesamiento, como leer un sensor y enviar su valor a la nube. Normalmente incluirías una pausa en cada iteración del bucle; por ejemplo, si solo quieres enviar los datos del sensor cada 10 segundos, añadirías una pausa de 10 segundos al final del bucle para que el microcontrolador pueda entrar en reposo y ahorrar energía, y luego volvería a ejecutar el bucle cuando transcurran esos 10 segundos.

![Un sketch de Arduino que ejecuta primero setup y luego ejecuta loop repetidamente](../../../../../translated_images/es/arduino-sketch.79590cb837ff7a7c.webp)

✅ Esta arquitectura de programa se conoce como *bucle de eventos* o *bucle de mensajes*. Muchas aplicaciones utilizan esta arquitectura internamente y es el estándar de la mayoría de las aplicaciones de escritorio que se ejecutan en sistemas operativos como Windows, macOS o Linux. El `loop` escucha los mensajes de componentes de la interfaz de usuario, como botones, o de dispositivos como el teclado, y responde a ellos. Puedes leer más en este [artículo sobre el bucle de eventos](https://wikipedia.org/wiki/Event_loop).

Arduino proporciona bibliotecas estándar para interactuar con microcontroladores y las patillas de E/S, con distintas implementaciones internas para funcionar en distintos microcontroladores. Por ejemplo, la [`delay` función](https://www.arduino.cc/reference/en/language/functions/time/delay/) pausa el programa durante un periodo determinado; la [`digitalRead` función](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) lee un valor de `HIGH` o `LOW` de la patilla indicada, independientemente de la placa en la que se ejecute el código. Gracias a estas bibliotecas estándar, el código Arduino escrito para una placa se puede volver a compilar para cualquier otra placa Arduino y funcionará, siempre que las patillas coincidan y ambas placas admitan las mismas funciones.

Existe un amplio ecosistema de bibliotecas Arduino de terceros que te permiten añadir funciones a tus proyectos Arduino, como usar sensores y actuadores o conectarte a servicios IoT en la nube.

##### Tarea

Investiga el Wio Terminal.

Si estás usando un Wio Terminal para estas lecciones, vuelve a leer el código que escribiste en la lección anterior. Busca las funciones `setup` y `loop` . Observa la salida serie para comprobar que la función loop se llama repetidamente. Intenta añadir código a la `setup` función para escribir en el puerto serie y observa que ese código solo se llama una vez cada vez que reinicias el dispositivo. Reinicia el dispositivo con el interruptor de encendido lateral para comprobar que se llama cada vez que se reinicia.

## Profundización en los ordenadores de placa única

En la última lección presentamos los ordenadores de placa única. Ahora vamos a examinarlos más a fondo.

### Raspberry Pi

![El logotipo de Raspberry Pi](../../../../../translated_images/es/raspberry-pi-logo.4efaa16605cee054.webp)

La [Fundación Raspberry Pi](https://www.raspberrypi.org) es una organización benéfica del Reino Unido, fundada en 2009 para promover el estudio de la informática, especialmente en las escuelas. Como parte de esta misión, desarrolló un ordenador de placa única llamado Raspberry Pi. Actualmente, Raspberry Pi está disponible en 3 variantes: una versión de tamaño completo, la Pi Zero, más pequeña, y un módulo de cómputo que se puede integrar en el dispositivo IoT final.

![Una Raspberry Pi 4](../../../../../translated_images/es/raspberry-pi-4.fd4590d308c3d456.webp)

La versión más reciente de la Raspberry Pi de tamaño completo es la Raspberry Pi 4B. Tiene una CPU de cuatro núcleos (4 núcleos) que funciona a 1,5 GHz, 2, 4 u 8 GB de RAM, Ethernet gigabit, WiFi, 2 puertos HDMI compatibles con pantallas 4K, un puerto de salida de audio y vídeo compuesto y puertos USB (2 USB 2.0 y 2 USB 3.0), 40 patillas GPIO, un conector para el módulo de cámara Raspberry Pi y una ranura para tarjeta SD. Todo esto en una placa de 88 mm x 58 mm x 19,5 mm, alimentada por una fuente USB-C de 3 A. Su precio inicial es de US$35, mucho menos que un PC o Mac.

> 💁 También existe la Pi400, un ordenador todo en uno con una Pi4 integrada en un teclado.

![Una Raspberry Pi Zero](../../../../../translated_images/es/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

La Pi Zero es mucho más pequeña y consume menos energía. Tiene una CPU de un solo núcleo a 1 GHz, 512 MB de RAM y WiFi (en el modelo Zero W), un único puerto HDMI, un puerto micro-USB, 40 patillas GPIO, un conector para el módulo de cámara Raspberry Pi y una ranura para tarjeta SD. Mide 65 mm x 30 mm x 5 mm y consume muy poca energía. La Zero cuesta US$5, y la versión W con WiFi cuesta US$10.

> 🎓 Las CPU de ambos dispositivos son procesadores ARM, en lugar de los procesadores Intel/AMD x86 o x64 que encontrarás en la mayoría de los PC y Mac. Son similares a las CPU de algunos microcontroladores y también a las de casi todos los teléfonos móviles, Microsoft Surface X y los nuevos Mac de Apple basados en Apple Silicon.

Todas las variantes de Raspberry Pi ejecutan una versión de Debian Linux llamada Raspberry Pi OS. Está disponible en una versión ligera sin escritorio, perfecta para proyectos «sin pantalla» en los que no necesitas una, o en una versión completa con un entorno de escritorio completo, navegador web, aplicaciones ofimáticas, herramientas de programación y juegos. Como el SO es una versión de Debian Linux, puedes instalar cualquier aplicación o herramienta que se ejecute en Debian y esté compilada para el procesador ARM de la Pi.

#### Tarea

Investiga la Raspberry Pi.

Si estás usando una Raspberry Pi para estas lecciones, infórmate sobre los distintos componentes de hardware de la placa.

* Puedes encontrar información sobre los procesadores usados en la [página de documentación del hardware de Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Infórmate sobre el procesador de la Pi que estás usando.
* Localiza las patillas GPIO. Lee más sobre ellas en la [documentación GPIO de Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Usa la [guía de uso de las patillas GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) para identificar las distintas patillas de tu Pi.

### Programación de ordenadores de placa única

Los ordenadores de placa única son ordenadores completos que ejecutan un SO completo. Esto significa que puedes usar una gran variedad de lenguajes de programación, frameworks y herramientas para programarlos, a diferencia de los microcontroladores, que dependen de la compatibilidad de frameworks como Arduino con la placa. La mayoría de los lenguajes de programación cuentan con bibliotecas capaces de acceder a las patillas GPIO para enviar y recibir datos de sensores y actuadores.

✅ ¿Qué lenguajes de programación conoces? ¿Son compatibles con Linux?

El lenguaje de programación más habitual para crear aplicaciones IoT en una Raspberry Pi es Python. Existe un enorme ecosistema de hardware diseñado para la Pi y casi todos estos dispositivos incluyen el código necesario para utilizarlos como bibliotecas de Python. Algunos de estos ecosistemas se basan en «hats», llamados así porque se colocan sobre la Pi como un sombrero y se conectan mediante un conector grande a las 40 patillas GPIO. Estos hats ofrecen funciones adicionales, como pantallas, sensores, coches teledirigidos o adaptadores que permiten conectar sensores mediante cables estandarizados

### Uso de ordenadores de placa única en implementaciones profesionales de IoT

Los ordenadores de placa única se utilizan en implementaciones profesionales de IoT, no solo como kits para desarrolladores. Pueden ofrecer una forma potente de controlar hardware y ejecutar tareas complejas, como ejecutar modelos de aprendizaje automático. Por ejemplo, existe un [módulo de cómputo Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) que ofrece toda la potencia de una Raspberry Pi 4, pero en un formato compacto y más económico, sin la mayoría de los puertos y diseñado para instalarse en hardware personalizado.

---

## 🚀 Desafío

El desafío de la última lección consistía en enumerar tantos dispositivos IoT como pudieras que hubiera en tu casa, escuela o lugar de trabajo. Para cada dispositivo de esta lista, ¿crees que está construido con microcontroladores, ordenadores de placa única o incluso una combinación de ambos?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Repaso y estudio autónomo

* Lee la [guía de inicio de Arduino](https://www.arduino.cc/en/Guide/Introduction) para comprender mejor la plataforma Arduino.
* Lee la [introducción a Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) para aprender más sobre las Raspberry Pi.
* Aprende más sobre algunos de los conceptos y acrónimos del artículo [Qué son las CPU, MPU, MCU y GPU, de Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Usa estas guías, junto con los costos que se muestran al seguir los enlaces de la [guía de hardware](../../../hardware.md) para decidir qué plataforma de hardware quieres usar o si prefieres usar un dispositivo virtual.

## Tarea

[Compara y contrasta los microcontroladores y los ordenadores de placa única](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->