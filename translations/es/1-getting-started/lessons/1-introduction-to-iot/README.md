# Introducción al IoT

![Un resumen visual de esta lección](../../../../../translated_images/es/lesson-1.2606670fa61ee904.webp)

> Apunte visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

Esta lección se impartió como parte de la [serie Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lección se impartió en 2 videos: una lección de 1 hora y una sesión de preguntas de 1 hora para profundizar en partes de la lección y responder preguntas.

[![Lección 1: Introducción al IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lección 1: Introducción al IoT - Sesión de preguntas](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Haz clic en las imágenes de arriba para ver los videos

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introducción

Esta lección aborda algunos temas introductorios sobre el Internet de las cosas y te ayudará a comenzar a configurar tu hardware.

En esta lección veremos:

* [¿Qué es el «Internet de las cosas»?](#what-is-the-internet-of-things)
* [Dispositivos IoT](#iot-devices)
* [Configura tu dispositivo](#set-up-your-device)
* [Aplicaciones del IoT](#applications-of-iot)
* [Ejemplos de dispositivos IoT que podrías tener a tu alrededor](#examples-of-iot-devices-you-may-have-around-you)

## ¿Qué es el «Internet de las cosas»?

El término «Internet de las cosas» fue acuñado por [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) en 1999 para referirse a la conexión de Internet con el mundo físico mediante sensores. Desde entonces, el término se ha usado para describir cualquier dispositivo que interactúe con el mundo físico que lo rodea, ya sea recopilando datos de sensores o proporcionando interacciones con el mundo real mediante actuadores (dispositivos que hacen algo, como accionar un interruptor o encender un LED), por lo general conectados a otros dispositivos o a Internet.

> **Los sensores** recopilan información del mundo, como la velocidad, la temperatura o la ubicación.
>
> **Los actuadores** convierten señales eléctricas en interacciones con el mundo real, como accionar un interruptor, encender luces, emitir sonidos o enviar señales de control a otro hardware; por ejemplo, para encender una toma de corriente.

El IoT como área tecnológica es mucho más que dispositivos: incluye servicios en la nube que pueden procesar los datos de los sensores o enviar solicitudes a actuadores conectados a dispositivos IoT. También incluye dispositivos que no tienen o no necesitan conectividad a Internet, a menudo denominados dispositivos periféricos. Estos dispositivos pueden procesar los datos de los sensores y responder a ellos por sí mismos, normalmente mediante modelos de IA entrenados en la nube.

El IoT es un campo tecnológico en rápido crecimiento. Se calcula que, a finales de 2020, había 30 mil millones de dispositivos IoT implementados y conectados a Internet. De cara al futuro, se calcula que, para 2025, los dispositivos IoT recopilarán casi 80 zettabytes de datos, o 80 billones de gigabytes. Es una gran cantidad de datos!

![Gráfico que muestra la cantidad de dispositivos IoT activos a lo largo del tiempo, con una tendencia ascendente desde menos de 5 mil millones en 2015 hasta más de 30 mil millones en 2025](../../../../../images/connected-iot-devices.svg)

✅ Investiga un poco: ¿Qué cantidad de los datos generados por los dispositivos IoT se utiliza realmente y cuánta se desperdicia? ¿Por qué se ignoran tantos datos?

Estos datos son la clave del éxito del IoT. Para tener éxito como desarrollador de IoT, debes entender qué datos necesitas recopilar, cómo recopilarlos, cómo tomar decisiones a partir de ellos y cómo usar esas decisiones para interactuar con el mundo físico, si es necesario.

## Dispositivos IoT

La **T** en IoT corresponde a **cosas** : dispositivos que interactúan con el mundo físico que los rodea, ya sea recopilando datos de sensores o proporcionando interacciones con el mundo real mediante actuadores.

Los dispositivos destinados a la producción o al uso comercial, como las pulseras de actividad para consumidores o los controladores de máquinas industriales, suelen fabricarse a medida. Utilizan placas de circuitos personalizadas y quizá incluso procesadores diseñados para satisfacer las necesidades de una tarea concreta, ya sea ser lo bastante pequeños para llevarlos en la muñeca o lo bastante resistentes para funcionar en una fábrica con altas temperaturas, mucho estrés o vibraciones intensas.

Como desarrollador que está aprendiendo sobre IoT o creando un prototipo de dispositivo, tendrás que empezar con un kit de desarrollo. Estos son dispositivos IoT de uso general diseñados para desarrolladores y suelen incluir características que no encontrarías en un dispositivo de producción, como un conjunto de pines externos para conectar sensores o actuadores, hardware compatible con la depuración o recursos adicionales que añadirían un costo innecesario en una producción a gran escala.

Estos kits de desarrollo suelen pertenecer a una de dos categorías: microcontroladores y computadoras de placa única. Aquí los presentaremos y profundizaremos en ellos en la próxima lección.

> 💁 También se puede considerar que tu teléfono es un dispositivo IoT de uso general, con sensores y actuadores integrados. Las distintas aplicaciones utilizan los sensores y actuadores de diferentes maneras y con distintos servicios en la nube. Incluso puedes encontrar tutoriales de IoT que utilizan una aplicación de teléfono como dispositivo IoT.

### Microcontroladores

Un microcontrolador (también denominado MCU, abreviatura de unidad de microcontrolador) es una computadora pequeña que consta de:

🧠 Una o más unidades centrales de procesamiento (CPU) : el «cerebro» del microcontrolador que ejecuta tu programa

💾 Memoria (RAM y memoria de programa) : donde se almacenan tu programa, tus datos y tus variables

🔌 Conexiones de entrada/y salida programables (E/S) : para comunicarse con periféricos externos (dispositivos conectados) como sensores y actuadores

Los microcontroladores suelen ser dispositivos informáticos de bajo costo. El precio promedio de los que se utilizan en hardware personalizado ha bajado hasta aproximadamente$0.50, y algunos dispositivos cuestan apenas$0.03. Los kits de desarrollo pueden costar desde$4, y el precio aumenta a medida que se añaden más funciones. El [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), un kit de desarrollo de microcontroladores de [Seeed studios](https://www.seeedstudio.com) que incluye sensores, actuadores, WiFi y una pantalla cuesta alrededor de$30.

![Un Wio Terminal](../../../../../translated_images/es/wio-terminal.b8299ee16587db9a.webp)

> 💁 Cuando busques microcontroladores en Internet, ten cuidado al buscar el término **MCU** porque encontrarás muchos resultados sobre el Universo cinematográfico de Marvel, no sobre microcontroladores.

Los microcontroladores se diseñan para programarse y realizar un número limitado de tareas muy específicas, en lugar de funcionar como computadoras de uso general, como una PC o una Mac. Salvo en situaciones muy concretas, no puedes conectarles un monitor, un teclado y un ratón para usarlos en tareas de propósito general.

Los kits de desarrollo de microcontroladores suelen incluir sensores y actuadores adicionales. La mayoría de las placas tienen uno o varios LED que puedes programar, además de otros dispositivos, como conectores estándar para añadir sensores o actuadores de distintos ecosistemas de fabricantes, o sensores integrados (normalmente los más populares, como los sensores de temperatura). Algunos microcontroladores tienen conectividad inalámbrica integrada, como Bluetooth o WiFi, o incluyen microcontroladores adicionales en la placa para incorporar esta conectividad.

> 💁 Los microcontroladores suelen programarse en/C++.

### Computadoras de placa única

Una computadora de placa única es un pequeño dispositivo informático que reúne todos los componentes de una computadora completa en una sola placa pequeña. Estos dispositivos tienen especificaciones similares a las de una PC o Mac de escritorio o portátil y ejecutan un sistema operativo completo, pero son pequeños, consumen menos energía y son considerablemente más económicos.

![Una Raspberry Pi 4](../../../../../translated_images/es/raspberry-pi-4.fd4590d308c3d456.webp)

La Raspberry Pi es una de las computadoras de placa única más populares.

Al igual que los microcontroladores, las computadoras de placa única tienen una CPU, memoria y pines de entrada/y salida, pero también ofrecen funciones adicionales, como un chip gráfico que permite conectar monitores, salidas de audio y puertos USB para conectar teclados, ratones y otros dispositivos USB estándar, como cámaras web o almacenamiento externo. Los programas se almacenan en tarjetas SD o discos duros junto con un sistema operativo, en lugar de hacerlo en un chip de memoria integrado en la placa.

> 🎓 Puedes pensar en una computadora de placa única como una versión más pequeña y económica de la PC o Mac desde la que estás leyendo esto, con el añadido de pines GPIO de (entrada de uso general/y salida) para interactuar con sensores y actuadores.

Las computadoras de placa única son computadoras con todas las funciones, por lo que se pueden programar en cualquier lenguaje. Los dispositivos IoT suelen programarse en Python.

### Opciones de hardware para el resto de las lecciones

Todas las lecciones siguientes incluyen tareas que utilizan un dispositivo IoT para interactuar con el mundo físico y comunicarse con la nube. Cada lección admite 3 opciones de dispositivo: Arduino (con un Wio Terminal de Seeed Studios), o una computadora de placa única, ya sea un dispositivo físico (una Raspberry Pi 4) o una computadora de placa única virtual que se ejecuta en tu PC o Mac.

Puedes consultar la guía de [hardware](../../../hardware.md).

> 💁 No necesitas comprar ningún hardware IoT para completar las tareas; puedes hacerlo todo con una computadora de placa única virtual.

La elección del hardware depende de ti: de lo que tengas disponible en casa o en la escuela, y del lenguaje de programación que conozcas o quieras aprender. Ambas variantes de hardware utilizarán el mismo ecosistema de sensores, así que, si empiezas con una opción, puedes cambiar a la otra sin tener que reemplazar la mayor parte del kit. La computadora de placa única virtual te permitirá aprender como si usaras una Raspberry Pi, y la mayor parte del código se podrá transferir a la Pi si finalmente consigues un dispositivo y sensores.

### Kit de desarrollo Arduino

Si te interesa aprender a desarrollar con microcontroladores, puedes completar las tareas usando un dispositivo Arduino. Necesitarás conocimientos básicos de programación en/C/C++, ya que las lecciones solo enseñarán el código pertinente al framework de Arduino, a los sensores y actuadores que se utilizan y a las bibliotecas que interactúan con la nube.

Las tareas utilizarán [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) con la [extensión PlatformIO para el desarrollo de microcontroladores](https://platformio.org). También puedes usar el IDE de Arduino si tienes experiencia con esta herramienta, ya que no se proporcionarán instrucciones.

### Kit de desarrollo para computadoras de placa única

Si te interesa aprender a desarrollar para IoT con computadoras de placa única, puedes completar las tareas con una Raspberry Pi o con un dispositivo virtual que se ejecute en tu PC o Mac.

Necesitarás conocimientos básicos de programación en Python, ya que las lecciones solo enseñarán el código pertinente a los sensores y actuadores que se utilizan y a las bibliotecas que interactúan con la nube.

> 💁 Si quieres aprender a programar en Python, consulta estas dos series de videos:
>
> * [Python para principiantes](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Más Python para principiantes](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Las tareas utilizarán [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Si utilizas una Raspberry Pi, puedes ejecutarla con la versión de escritorio completa de Raspberry Pi OS y programar directamente en la Pi usando [la versión de VS Code para Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), o ejecutar la Pi como dispositivo sin monitor ni periféricos y programar desde tu PC o Mac con VS Code y la [extensión Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) que te permite conectarte a la Pi y editar, depurar y ejecutar código como si estuvieras programando directamente en ella.

Si optas por el dispositivo virtual, programarás directamente en tu computadora. En lugar de acceder a sensores y actuadores, utilizarás una herramienta para simular este hardware, que proporcionará valores de sensores que podrás definir y mostrará en pantalla los resultados de los actuadores.

## Configura tu dispositivo

Antes de empezar a programar tu dispositivo IoT, tendrás que realizar una pequeña configuración. Sigue las instrucciones correspondientes según el dispositivo que vayas a utilizar.

> 💁 Si aún no tienes un dispositivo, consulta la [guía de hardware](../../../hardware.md) para decidir qué dispositivo vas a utilizar y qué hardware adicional tendrás que comprar. No necesitas comprar hardware, ya que todos los proyectos se pueden ejecutar con hardware virtual.

Estas instrucciones incluyen enlaces a sitios web de terceros, pertenecientes a los creadores del hardware o las herramientas que utilizarás. Así te aseguras de seguir siempre las instrucciones más actualizadas para las distintas herramientas y el hardware.

Sigue la guía correspondiente para configurar tu dispositivo y completar un proyecto «Hello World». Este será el primer paso para crear una luz nocturna IoT a lo largo de las 4 lecciones de esta parte introductoria.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Computadora de placa única - Raspberry Pi](pi.md)
* [Computadora de placa única - Dispositivo virtual](virtual-device.md)

✅ Usarás VS Code tanto para Arduino como para las computadoras de placa única. Si no lo has utilizado antes, encontrarás más información en el [sitio de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Aplicaciones del IoT

El IoT abarca una gran variedad de casos de uso, agrupados en unas pocas categorías generales:

* IoT de consumo
* IoT comercial
* IoT industrial
* IoT de infraestructura

✅ Investiga un poco: Para cada una de las áreas que se describen a continuación, busca un ejemplo concreto que no aparezca en el texto.

### Internet de las cosas de consumo

El Internet de las cosas de consumo se refiere a los dispositivos IoT que los consumidores compran y usan en casa. Algunos de estos dispositivos son increíblemente útiles, como los altavoces inteligentes, los sistemas inteligentes de calefacción y las aspiradoras robóticas. La utilidad de otros es cuestionable, como los grifos controlados por voz, que luego no se pueden cerrar porque el sistema de control por voz no puede oírte por encima del sonido del agua corriente.

Los dispositivos IoT de consumo permiten a las personas hacer más en su entorno, especialmente a los mil millones de personas con discapacidad. Las aspiradoras robóticas pueden mantener limpios los suelos de las personas con problemas de movilidad que no pueden aspirar por sí mismas; los hornos controlados por voz permiten a las personas con visión o control motor limitados calentarlos con solo dar una orden de voz; y los monitores de salud permiten a los pacientes controlar sus enfermedades crónicas por sí mismos, con actualizaciones más frecuentes y detalladas sobre su estado. Estos dispositivos se están volviendo tan omnipresentes que incluso los niños pequeños los usan como parte de su vida cotidiana. Por ejemplo, durante la pandemia de COVID, estudiantes que asistían a clases virtuales programaban temporizadores en dispositivos domésticos inteligentes para organizar sus tareas escolares o alarmas para recordar las próximas clases.

✅ ¿Qué dispositivos IoT de consumo llevas contigo o tienes en casa?

### Internet de las cosas comercial

El Internet de las cosas comercial abarca el uso de IoT en el lugar de trabajo. En una oficina, puede haber sensores de ocupación y detectores de movimiento para controlar la iluminación y la calefacción, de modo que las luces y la calefacción solo estén encendidas cuando se necesiten, lo que reduce los costos y las emisiones de carbono. En una fábrica, los dispositivos IoT pueden detectar riesgos para la seguridad, como trabajadores que no llevan casco o niveles de ruido peligrosos. En el comercio minorista, los dispositivos IoT pueden medir la temperatura de las cámaras frigoríficas y avisar al dueño de la tienda si un refrigerador o congelador está fuera del rango de temperatura requerido; también pueden supervisar los productos en los estantes para indicar a los empleados que repongan los que se han vendido. El sector del transporte depende cada vez más de IoT para supervisar la ubicación de los vehículos, registrar el kilometraje en carretera para cobrar por su uso, controlar las horas de conducción y el cumplimiento de los descansos, o avisar al personal cuando un vehículo se acerca a un depósito para preparar la carga o descarga.

✅ ¿Qué dispositivos IoT comerciales hay en tu escuela o lugar de trabajo?

### Internet de las cosas industrial (IIoT)

El Internet de las cosas industrial, o IIoT, consiste en usar dispositivos IoT para controlar y gestionar maquinaria a gran escala. Abarca una gran variedad de casos de uso, desde las fábricas hasta la agricultura digital.

Las fábricas usan dispositivos IoT de muchas maneras distintas. Se puede supervisar la maquinaria con varios sensores para controlar aspectos como la temperatura, la vibración y la velocidad de rotación. Luego se pueden analizar estos datos para detener la máquina si supera ciertos límites; por ejemplo, si se calienta demasiado, se apaga. También se pueden recopilar y analizar estos datos a lo largo del tiempo para realizar mantenimiento predictivo: los modelos de IA examinan los datos previos a una falla y los utilizan para predecir otras fallas antes de que ocurran.

La agricultura digital es importante para que el planeta pueda alimentar a una población cada vez mayor, especialmente a los 2.000 millones de personas de 500 millones de hogares que sobreviven gracias a la [agricultura de subsistencia](https://wikipedia.org/wiki/Subsistence_agriculture). La agricultura digital puede abarcar desde unos pocos sensores de bajo costo hasta instalaciones comerciales enormes. Un agricultor puede empezar controlando las temperaturas y utilizando los [grados-día de crecimiento](https://wikipedia.org/wiki/Growing_degree-day) para predecir cuándo estará listo un cultivo para la cosecha. Puede conectar sensores de humedad del suelo a sistemas de riego automatizados para proporcionar a las plantas toda el agua que necesitan, pero no más, y así evitar que los cultivos se sequen sin desperdiciar agua. Los agricultores incluso están yendo más allá y utilizan drones, datos satelitales e IA para supervisar el crecimiento de los cultivos, las enfermedades y la calidad del suelo en enormes extensiones de terreno agrícola.

✅ ¿Qué otros dispositivos IoT podrían ayudar a los agricultores?

### Internet de las cosas para infraestructuras

El Internet de las cosas para infraestructuras permite supervisar y controlar las infraestructuras locales y mundiales que las personas usan a diario.

[Las ciudades inteligentes](https://wikipedia.org/wiki/Smart_city) son zonas urbanas que usan dispositivos IoT para recopilar datos sobre la ciudad y aprovecharlos para mejorar su funcionamiento. Estas ciudades suelen gestionarse mediante colaboraciones entre gobiernos locales, instituciones académicas y empresas locales, y se ocupan de supervisar y gestionar aspectos que van desde el transporte hasta el estacionamiento y la contaminación. Por ejemplo, en Copenhague, Dinamarca, la contaminación del aire es una preocupación importante para los residentes, así que se mide y se utilizan los datos para identificar las rutas más limpias para ir en bicicleta o correr.

[Las redes eléctricas inteligentes](https://wikipedia.org/wiki/Smart_grid) permiten analizar mejor la demanda de energía al recopilar datos de consumo de cada hogar. Estos datos pueden orientar decisiones a nivel nacional, como dónde construir nuevas centrales eléctricas, y también a nivel personal, ya que permiten a los usuarios saber cuánta energía consumen, cuándo la consumen e incluso recibir sugerencias para reducir costos, como cargar los autos eléctricos por la noche.

✅ Si pudieras añadir dispositivos IoT para medir cualquier cosa en el lugar donde vives, ¿qué medirías?

## Ejemplos de dispositivos IoT que podrías tener a tu alrededor

Te sorprendería saber cuántos dispositivos IoT tienes a tu alrededor. Estoy escribiendo esto desde casa y tengo los siguientes dispositivos conectados a Internet, con funciones inteligentes como el control mediante una aplicación o por voz, o la capacidad de enviarme datos al teléfono:

* Varios altavoces inteligentes
* Refrigerador, lavavajillas, horno y microondas
* Monitor de electricidad para paneles solares
* Enchufes inteligentes
* Timbre con video y cámaras de seguridad
* Termostato inteligente con varios sensores inteligentes para las habitaciones
* Abridor de puerta de garaje
* Sistemas de entretenimiento doméstico y televisores controlados por voz
* Luces
* Monitores de actividad física y salud

Todos estos tipos de dispositivos tienen sensores y//o actuadores, y se comunican con Internet. Puedo comprobar desde mi teléfono si la puerta del garaje está abierta y pedirle a mi altavoz inteligente que la cierre. Incluso puedo programarlo para que, si sigue abierta por la noche, se cierre automáticamente. Cuando suena el timbre, puedo ver desde el teléfono quién está ahí, esté donde esté en el mundo, y hablar con esa persona mediante el altavoz y el micrófono integrados en el timbre. Puedo controlar mi glucosa en sangre, mi frecuencia cardíaca y mis patrones de sueño, y buscar tendencias en los datos para mejorar mi salud. Puedo controlar las luces a través de la nube y quedarme a oscuras cuando se cae mi conexión a Internet.

---

## 🚀 Desafío

Haz una lista de tantos dispositivos IoT como puedas que haya en tu casa, escuela o lugar de trabajo: puede que haya más de los que crees!

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Repaso y estudio autónomo

Lee sobre los beneficios y los fracasos de los proyectos de IoT de consumo. Busca artículos en sitios de noticias sobre casos en los que algo salió mal, como problemas de privacidad, problemas de hardware o problemas causados por la falta de conectividad.

Algunos ejemplos:

* Visita la cuenta de Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(advertencia: lenguaje obsceno)* para ver buenos ejemplos de fallas de IoT de consumo.
* [c|net - Mi Apple Watch me salvó la vida: 5 personas comparten sus historias](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Un técnico de ADT se declara culpable de espiar durante años las cámaras de los clientes](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(advertencia: voyeurismo sin consentimiento)*

## Tarea

[Investiga un proyecto de IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->