# Seguimiento de ubicación

![Descripción general de esta lección en forma de sketchnote](../../../../../translated_images/es/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

## Cuestionario previo a la clase

[Cuestionario previo a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introducción

El proceso principal para llevar los alimentos de un agricultor a un consumidor consiste en cargar cajas de productos agrícolas en camiones, barcos, aviones u otros vehículos de transporte comercial y entregar los alimentos en algún lugar, ya sea directamente a un cliente o a un centro o almacén para su procesamiento. Todo el proceso, de principio a fin, desde la granja hasta el consumidor, forma parte de un proceso llamado *cadena de suministro*. El siguiente video de la Escuela de Negocios W. P. Carey de la Universidad Estatal de Arizona explica con más detalle la idea de la cadena de suministro y cómo se gestiona.

[![¿Qué es la gestión de la cadena de suministro? Un video de la Escuela de Negocios W. P. Carey de la Universidad Estatal de Arizona](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Haz clic en la imagen de arriba para ver un video

Agregar dispositivos IoT puede mejorar drásticamente tu cadena de suministro, permitiéndote gestionar dónde están los artículos, planificar mejor el transporte y la manipulación de mercancías y responder más rápidamente a los problemas.

Al gestionar una flota de vehículos, como camiones, es útil saber dónde está cada vehículo en un momento determinado. Los vehículos pueden equiparse con sensores GPS que envían su ubicación a sistemas IoT, lo que permite a sus propietarios localizarlos, ver la ruta que han recorrido y saber cuándo llegarán a su destino. La mayoría de los vehículos circulan fuera de la cobertura Wi-Fi, por lo que utilizan redes móviles para enviar este tipo de datos. A veces, el sensor GPS está integrado en dispositivos IoT más complejos, como libros de registro electrónicos. Estos dispositivos hacen un seguimiento del tiempo que un camión ha estado en tránsito para garantizar que los conductores cumplan las leyes locales sobre horas de trabajo.

En esta lección aprenderás a rastrear la ubicación de un vehículo mediante un sistema de posicionamiento global (GPS) sensor.

En esta lección veremos:

* [Vehículos conectados](#connected-vehicles)
* [Coordenadas geoespaciales](#geospatial-coordinates)
* [Sistemas de posicionamiento global (GPS)](#global-positioning-systems-gps)
* [Leer los datos del sensor GPS](#read-gps-sensor-data)
* [Datos GPS NMEA](#nmea-gps-data)
* [Decodificar los datos del sensor GPS](#decode-gps-sensor-data)

## Vehículos conectados

El IoT está transformando la forma en que se transportan las mercancías mediante la creación de flotas de *vehículos conectados*. Estos vehículos están conectados a sistemas informáticos centrales que informan sobre su ubicación y otros datos de los sensores. Contar con una flota de vehículos conectados ofrece una amplia gama de ventajas:

* Seguimiento de ubicación: puedes localizar un vehículo en cualquier momento, lo que te permite:

  * Recibir alertas cuando un vehículo está a punto de llegar a su destino para preparar un equipo para descargarlo
  * Localizar vehículos robados
  * Combinar los datos de ubicación y ruta con la información sobre problemas de tráfico para permitir cambiar la ruta de los vehículos durante el trayecto
  * Cumplir con las obligaciones fiscales. Algunos países cobran a los vehículos según la distancia recorrida por vías públicas (como [el RUC de Nueva Zelanda](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), por lo que saber cuándo un vehículo circula por vías públicas y cuándo por vías privadas facilita calcular los impuestos adeudados.
  * Saber dónde enviar equipos de mantenimiento en caso de avería

* Telemetría del conductor: permite garantizar que los conductores respeten los límites de velocidad, tomen las curvas a velocidades adecuadas, frenen temprano y de manera eficiente y conduzcan de forma segura. Los vehículos conectados también pueden tener cámaras para grabar incidentes. Esto puede vincularse con el seguro y ofrecer tarifas reducidas a los buenos conductores.

* Cumplimiento de las horas de conducción: garantizar que los conductores conduzcan únicamente durante las horas permitidas por ley, según las horas a las que encienden y apagan el motor.

Estas ventajas se pueden combinar; por ejemplo, se puede combinar el cumplimiento de las horas de conducción con el seguimiento de ubicación para cambiar la ruta de los conductores si no pueden llegar a su destino dentro del tiempo de conducción permitido. También se pueden combinar con otros datos de telemetría específicos del vehículo, como los datos de temperatura de los camiones refrigerados, para cambiar la ruta de los vehículos si la ruta actual impide mantener la mercancía a la temperatura adecuada.

> 🎓 La logística es el proceso de transportar mercancías de un lugar a otro, por ejemplo, de una granja a un supermercado pasando por uno o más almacenes. Un agricultor empaca cajas de tomates que se cargan en un camión, se entregan en un almacén central y se cargan en un segundo camión, que puede contener una mezcla de distintos tipos de productos agrícolas que luego se entregan en un supermercado.

El componente fundamental del seguimiento de vehículos es el GPS: sensores capaces de localizar su posición en cualquier lugar de la Tierra. En esta lección aprenderás a utilizar un sensor GPS, empezando por aprender a definir una ubicación en la Tierra.

## Coordenadas geoespaciales

Las coordenadas geoespaciales se utilizan para definir puntos en la superficie terrestre, de manera similar a como se usan las coordenadas para dibujar un píxel en la pantalla de una computadora o para ubicar puntadas en el punto de cruz. Para un solo punto, se utiliza un par de coordenadas. Por ejemplo, el campus de Microsoft en Redmond, Washington, EE. UU., está ubicado en 47.6423109, -122.1390293.

### Latitud y longitud

La Tierra es una esfera, es decir, un círculo tridimensional. Por eso, los puntos se definen dividiéndola en 360 grados, como en la geometría de los círculos. La latitud mide los grados de norte a sur, y la longitud mide los grados de este a oeste.

> 💁 En realidad, nadie sabe por qué originalmente se dividieron los círculos en 360 grados. La página de Wikipedia sobre el [ángulo (de) grado](https://wikipedia.org/wiki/Degree_(angle)) expone algunas de las posibles razones.

![Líneas de latitud desde los 90° en el polo norte, 45° a mitad de camino entre el polo norte y el ecuador, 0° en el ecuador, -45° a mitad de camino entre el ecuador y el polo sur, y -90° en el polo sur](../../../../../translated_images/es/latitude-lines.11d8d91dfb2014a5.webp)

La latitud se mide usando líneas que rodean la Tierra y son paralelas al ecuador, dividiendo los hemisferios norte y sur en secciones de 90° cada uno. El ecuador está a 0°, el polo norte está a 90°, también conocido como 90° norte, y el polo sur está a -90°, o 90° sur.

La longitud se mide como el número de grados hacia el este y el oeste. El origen de longitud de 0° se llama *meridiano de Greenwich*, y se definió en 1884 como una línea que va del polo norte al polo sur y pasa por el [Observatorio Real de Greenwich, Inglaterra](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Líneas de longitud que van desde -180° al oeste del meridiano de Greenwich, hasta 0° en el meridiano de Greenwich y 180° al este del meridiano de Greenwich](../../../../../translated_images/es/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Un meridiano es una línea recta imaginaria que va del polo norte al polo sur y forma un semicírculo.

Para medir la longitud de un punto, se mide el número de grados alrededor del ecuador desde el meridiano de Greenwich hasta el meridiano que pasa por ese punto. La longitud va desde -180°, o 180° oeste, pasa por 0° en el meridiano de Greenwich y llega hasta 180°, o 180° este. 180° y -180° se refieren al mismo punto: el antimeridiano o meridiano 180. Este es un meridiano situado en el lado opuesto de la Tierra respecto al meridiano de Greenwich.

> 💁 No hay que confundir el antimeridiano con la línea internacional de cambio de fecha, que está aproximadamente en la misma posición, pero no es una línea recta y varía para adaptarse a las fronteras geopolíticas.

✅ Investiga un poco: intenta averiguar la latitud y la longitud de tu ubicación actual.

### Grados, minutos y segundos frente a grados decimales

Tradicionalmente, las mediciones de grados de latitud y longitud se hacían usando el sistema sexagesimal, o de base 60, un sistema de numeración utilizado por los antiguos babilonios, quienes realizaron las primeras mediciones y anotaciones del tiempo y la distancia. Probablemente usas el sistema sexagesimal todos los días sin siquiera darte cuenta: divides las horas en 60 minutos y los minutos en 60 segundos.

La longitud y la latitud se miden en grados, minutos y segundos; un minuto equivale a 1/60 de un grado, y 1 segundo equivale a 1/60 de minuto.

Por ejemplo, en el ecuador:

* 1° de latitud equivale a **111,3 kilómetros**
* 1 minuto de latitud equivale a 111,3/60 = **1,855 kilómetros**
* 1 segundo de latitud equivale a 1,855/60 = **0,031 kilómetros**

El símbolo de un minuto es una comilla simple y el de un segundo es una comilla doble. Por ejemplo, 2 grados, 17 minutos y 43 segundos se escribirían como 2°17'43". Las fracciones de segundo se expresan con decimales; por ejemplo, medio segundo es 0°0'0.5".

Las computadoras no trabajan en base 60, por lo que, al usar datos GPS en la mayoría de los sistemas informáticos, estas coordenadas se expresan en grados decimales. Por ejemplo, 2°17'43" equivale a 2.295277. Normalmente se omite el símbolo de grado.

Las coordenadas de un punto siempre se expresan como `latitude, longitude`, así que el ejemplo anterior del campus de Microsoft en 47.6423109,-122.117198 tiene:

* Una latitud de 47.6423109 (47.6423109 grados al norte del ecuador)
* Una longitud de -122.1390293 (122.1390293 grados al oeste del meridiano de Greenwich).

![El campus de Microsoft en 47.6423109,-122.117198](../../../../../translated_images/es/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sistemas de posicionamiento global (GPS)

Los sistemas GPS utilizan varios satélites que orbitan la Tierra para localizar tu posición. Probablemente has usado sistemas GPS sin siquiera saberlo: para encontrar tu ubicación en una aplicación de mapas de tu teléfono, como Apple Maps o Google Maps; para ver dónde está tu vehículo en una aplicación de transporte con conductor, como Uber o Lyft; o al usar un sistema de navegación por satélite (navegación satelital) en tu coche.

> 🎓 Los satélites de los sistemas de navegación por satélite son satélites GPS!

Los sistemas GPS funcionan gracias a varios satélites que envían una señal con la posición actual de cada uno y una marca de tiempo precisa. Estas señales se envían mediante ondas de radio y las detecta una antena del sensor GPS. El sensor GPS detecta estas señales y, usando la hora actual, mide cuánto tardó la señal en llegar desde el satélite hasta el sensor. Como la velocidad de las ondas de radio es constante, el sensor GPS puede usar la marca de tiempo enviada para calcular a qué distancia está del satélite. Al combinar los datos de al menos 3 satélites con las posiciones transmitidas, el sensor GPS puede determinar con precisión su ubicación en la Tierra.

> 💁 Los sensores GPS necesitan antenas para detectar ondas de radio. Las antenas integradas en camiones y coches con GPS incorporado están colocadas para recibir una buena señal, normalmente en el parabrisas o el techo. Si utilizas un sistema GPS independiente, como un teléfono inteligente o un dispositivo IoT, debes asegurarte de que la antena integrada en el sistema GPS o el teléfono tenga una vista despejada del cielo, por ejemplo, si está montado en el parabrisas.

![Al conocer la distancia entre el sensor y varios satélites, se puede calcular la ubicación](../../../../../translated_images/es/gps-satellites.04acf1148fe25fbf.webp)

Los satélites GPS giran alrededor de la Tierra y no permanecen en un punto fijo sobre el sensor, por lo que los datos de ubicación incluyen la altitud sobre el nivel del mar, además de la latitud y la longitud.

El ejército de EE. UU. solía imponer limitaciones a la precisión del GPS, restringiéndola a unos 5 metros. Esta limitación se eliminó en 2000, lo que permitió una precisión de 30 centímetros. No siempre es posible alcanzar esta precisión debido a las interferencias en las señales.

✅ Si tienes un teléfono inteligente, abre la aplicación de mapas y comprueba la precisión de tu ubicación. Es posible que tu teléfono tarde un poco en detectar varios satélites y obtener una ubicación más precisa.

> 💁 Los satélites tienen relojes atómicos increíblemente precisos, pero estos se desajustan 38 microsegundos (0.0000038 segundos) al día en comparación con los relojes atómicos de la Tierra, debido a que el tiempo se ralentiza al aumentar la velocidad, como predicen las teorías de la relatividad especial y general de Einstein: los satélites viajan más rápido que la rotación de la Tierra. Este desfase se ha utilizado para demostrar las predicciones de la relatividad especial y general, y debe corregirse en el diseño de los sistemas GPS. Literalmente, el tiempo transcurre más lentamente en un satélite GPS.

Varios países y uniones políticas han desarrollado y puesto en funcionamiento sistemas GPS, entre ellos EE. UU., Rusia, Japón, India, la UE y China. Los sensores GPS modernos pueden conectarse a la mayoría de estos sistemas para obtener localizaciones más rápidas y precisas.

> 🎓 Los grupos de satélites de cada sistema se denominan constelaciones.

## Leer los datos del sensor GPS

La mayoría de los sensores GPS envían datos GPS a través de UART.

> ⚠️ UART se explicó en [el proyecto 2, la lección 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Si es necesario, consulta de nuevo esa lección.

Puedes usar un sensor GPS en tu dispositivo IoT para obtener datos GPS.

### Tarea: conectar un sensor GPS y leer datos GPS

Sigue la guía correspondiente para leer datos GPS con tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Computadora de placa única - Raspberry Pi](pi-gps-sensor.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-gps-sensor.md)

## Datos GPS NMEA

Al ejecutar el código, es posible que hayas visto en la salida algo que parecía un galimatías. En realidad, son datos GPS estándar, y todo tiene un significado.

Los sensores GPS envían datos mediante mensajes NMEA, que utilizan el estándar NMEA 0183. NMEA es un acrónimo de la [Asociación Nacional de Electrónica Marina](https://www.nmea.org), una organización comercial con sede en EE. UU. que establece estándares de comunicación entre dispositivos electrónicos marinos.

> 💁 Este estándar es propietario y cuesta al menos US$2,000, pero hay suficiente información sobre él en el dominio público como para que la mayor parte del estándar se haya obtenido mediante ingeniería inversa y pueda utilizarse en código abierto y en otros tipos de código no comercial.

Estos mensajes se basan en texto. Cada mensaje consta de una *oración* que comienza con un `$` carácter, seguido de 2 caracteres que indican el origen del mensaje (por ejemplo, GP para el sistema GPS de EE. UU., GN para GLONASS, el sistema GPS ruso), y 3 caracteres que indican el tipo de mensaje. El resto del mensaje consta de campos separados por comas y termina con un carácter de nueva línea.

Algunos de los tipos de mensajes que se pueden recibir son:

| Tipo | Descripción |
| ---- | ----------- |
| GGA | Datos de posición GPS, incluida la latitud, la longitud y la altitud del sensor GPS, junto con el número de satélites visibles utilizados para calcular esta posición. |
| ZDA | La fecha y hora actuales, incluida la zona horaria local |
| GSV | Detalles de los satélites visibles: se consideran visibles aquellos de los que el sensor GPS puede detectar señales |

> 💁 Los datos GPS incluyen marcas de tiempo, por lo que, si es necesario, tu dispositivo IoT puede obtener la hora de un sensor GPS en lugar de depender de un servidor NTP o de un reloj interno en tiempo real.

El mensaje GGA incluye la ubicación actual usando el formato `(dd)dmm.mmmm` , junto con un único carácter que indica la dirección. El `d` del formato son grados, los `m` son minutos, con los segundos expresados como decimales de minutos. Por ejemplo, 2°17'43" sería 217.716666667: 2 grados y 17.716666667 minutos.

El carácter de dirección puede ser `N` o `S` para indicar norte o sur en la latitud, y `E` o `W` para indicar este u oeste en la longitud. Por ejemplo, una latitud de 2°17'43" tendría como carácter de dirección `N`, mientras que -2°17'43" tendría como carácter de dirección `S`.

Por ejemplo, la oración NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* La parte de la latitud es `4738.538654,N`, que se convierte en 47.6423109 grados decimales. `4738.538654` es 47.6423109, y la dirección es `N` (norte), por lo que la latitud es positiva.

* La parte de la longitud es `12208.341758,W`, que se convierte en -122.1390293 grados decimales. `12208.341758` es 122.1390293°, y la dirección es `W` (oeste), por lo que la longitud es negativa.

## Decodificar los datos del sensor GPS

En lugar de utilizar los datos NMEA sin procesar, es mejor decodificarlos y convertirlos a un formato más útil. Hay varias bibliotecas de código abierto que puedes usar para extraer datos útiles de los mensajes NMEA sin procesar.

### Tarea: decodificar los datos del sensor GPS

Sigue la guía correspondiente para decodificar los datos del sensor GPS usando tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-gps-decode.md)

---

## 🚀 Desafío

Escribe tu propio decodificador NMEA! En lugar de depender de bibliotecas de terceros para decodificar oraciones NMEA, ¿puedes escribir tu propio decodificador para extraer la latitud y la longitud de las oraciones NMEA?

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Repaso y estudio autónomo

* Lee más sobre las coordenadas geoespaciales en la [página del sistema de coordenadas geográficas en Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Infórmate sobre los meridianos principales de otros cuerpos celestes además de la Tierra en la [página del meridiano principal en Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Investiga los distintos sistemas GPS de varios gobiernos y uniones políticas del mundo, como los de la UE, Japón, Rusia, India y EE. UU.

## Tarea

[Investiga otros datos GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->