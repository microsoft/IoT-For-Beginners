# Detectar la humedad del suelo

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-6.3e493b60eee85adc.webp)

> Resumen visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para ver una versión más grande.

Esta lección se impartió como parte de la [serie IoT para principiantes, proyecto 2: Agricultura digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Sensores de humedad del suelo y agricultura digital](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introducción

En la última lección vimos cómo medir una propiedad ambiental y usarla para predecir el crecimiento de las plantas. La temperatura se puede controlar, pero hacerlo es costoso y requiere entornos controlados. La propiedad ambiental más fácil de controlar para las plantas es el agua: algo que se controla a diario, desde sistemas de riego a gran escala hasta niños pequeños que riegan sus jardines con regaderas.

![Un niño regando un jardín](../../../../../translated_images/es/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

En esta lección aprenderás a medir la humedad del suelo, y en la siguiente aprenderás a controlar un sistema de riego automatizado. Esta lección presenta un tercer sensor; ya has usado un sensor de luz y un sensor de temperatura, así que en esta lección también aprenderás más sobre cómo se comunican los sensores y actuadores con los dispositivos IoT para comprender mejor cómo un sensor de humedad del suelo puede enviar datos a un dispositivo IoT.

En esta lección veremos:

* [Humedad del suelo](#soil-moisture)
* [Cómo se comunican los sensores con los dispositivos IoT](#how-sensors-communicate-with-iot-devices)
* [Medir los niveles de humedad del suelo](#measure-the-moisture-levels-in-soil)
* [Calibración de sensores](#sensor-calibration)

## Humedad del suelo

Las plantas necesitan agua para crecer. Absorben agua por toda la planta, y la mayor parte se absorbe a través del sistema radicular. La planta utiliza el agua para tres cosas:

* [Fotosíntesis](https://wikipedia.org/wiki/Photosynthesis) - las plantas generan una reacción química con agua, dióxido de carbono y luz para producir carbohidratos y oxígeno.
* [Transpiración](https://wikipedia.org/wiki/Transpiration) - las plantas utilizan el agua para difundir el dióxido de carbono del aire hacia el interior de la planta a través de los poros de las hojas. Este proceso también transporta nutrientes por toda la planta y la enfría, de forma similar a como los humanos sudan.
* Estructura - las plantas también necesitan agua para mantener su estructura: están compuestas por un 90 % de agua (frente a los humanos, que solo tienen un 60 %), y esta agua mantiene rígidas las células. Si una planta no tiene suficiente agua, se marchitará y finalmente morirá.

![El agua se absorbe a través de las raíces de las plantas y luego se transporta por toda la planta, donde se utiliza para la fotosíntesis y la estructura vegetal](../../../../../translated_images/es/transpiration.b735aa34e4372e65.webp)

✅ Investiga un poco: ¿cuánta agua se pierde por transpiración?

El sistema radicular obtiene agua de la humedad del suelo donde crece la planta. Si hay muy poca agua en el suelo, la planta no puede absorber la suficiente para crecer; si hay demasiada agua, las raíces no pueden absorber suficiente oxígeno para funcionar. Esto hace que las raíces mueran y que la planta no pueda obtener suficientes nutrientes para sobrevivir.

Para que un agricultor consiga el mejor crecimiento de las plantas, el suelo no debe estar ni demasiado húmedo ni demasiado seco. Los dispositivos IoT pueden ayudar a lograrlo midiendo la humedad del suelo y permitiendo que el agricultor riegue solo cuando sea necesario.

### Formas de medir la humedad del suelo

Hay diversos tipos de sensores que se pueden usar para medir la humedad del suelo:

* Resistivos - un sensor resistivo tiene 2 sondas que se introducen en el suelo. Se envía una corriente eléctrica a una sonda y se recibe en la otra. A continuación, el sensor mide la resistencia del suelo, es decir, cuánto disminuye la corriente en la segunda sonda. El agua es un buen conductor de electricidad, por lo que, cuanto mayor sea el contenido de agua del suelo, menor será la resistencia.

    ![Un sensor resistivo de humedad del suelo](../../../../../translated_images/es/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Puedes construir un sensor resistivo de humedad del suelo con dos piezas de metal, como clavos, separadas por un par de centímetros, y medir la resistencia entre ellas con un multímetro.

* Capacitivos - un sensor capacitivo de humedad mide la cantidad de carga eléctrica que puede almacenarse entre una placa eléctrica positiva y una negativa, es decir, la [capacitancia](https://wikipedia.org/wiki/Capacitance). La capacitancia del suelo cambia a medida que cambia el nivel de humedad, y esto se puede convertir en un voltaje que puede medir un dispositivo IoT. Cuanto más húmedo esté el suelo, menor será el voltaje de salida.

    ![Un sensor capacitivo de humedad del suelo](../../../../../translated_images/es/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Ambos son sensores analógicos que devuelven un voltaje para indicar la humedad del suelo. Entonces, ¿cómo llega este voltaje a tu código? Antes de seguir con estos sensores, veamos cómo se comunican los sensores y actuadores con los dispositivos IoT.

## Cómo se comunican los sensores con los dispositivos IoT

Hasta ahora, en estas lecciones has aprendido sobre varios sensores y actuadores, y estos se han estado comunicando con tu kit de desarrollo IoT si has realizado los laboratorios de hardware físico. Pero ¿cómo funciona esta comunicación? ¿Cómo se convierte una medición de resistencia de un sensor de humedad del suelo en un número que puedes usar en el código?

Para comunicarte con la mayoría de los sensores y actuadores, necesitas cierto hardware y un protocolo de comunicación, es decir, una forma bien definida de enviar y recibir datos. Por ejemplo, considera un sensor capacitivo de humedad del suelo:

* ¿Cómo se conecta este sensor al dispositivo IoT?
* Si mide un voltaje, que es una señal analógica, necesitará un ADC para crear una representación digital del valor, y este valor se envía como un voltaje alterno para enviar 0 y 1; pero ¿durante cuánto tiempo se envía cada bit?
* Si el sensor devuelve un valor digital, será un flujo de 0 y 1; de nuevo, ¿durante cuánto tiempo se envía cada bit?
* Si el voltaje es alto durante 0.1 s, ¿eso es un solo bit 1, o 2 bits 1 consecutivos, o 10?
* ¿En qué momento empieza el número? ¿`00001101` es 25, o los primeros 5 bits son el final del valor anterior?

El hardware proporciona la conectividad física por la que se envían los datos; los distintos protocolos de comunicación garantizan que los datos se envíen o reciban de la forma correcta para que puedan interpretarse.

### Pines de entrada/salida de propósito general (GPIO)

GPIO es un conjunto de pines que puedes usar para conectar hardware a tu dispositivo IoT, y suelen estar disponibles en kits de desarrollo IoT como Raspberry Pi o Wio Terminal. Puedes usar los distintos protocolos de comunicación que se describen en esta sección a través de los pines GPIO. Algunos pines GPIO proporcionan un voltaje, normalmente de 3.3V o 5V; algunos son tierra, y otros se pueden configurar mediante programación para enviar un voltaje (salida) o recibir un voltaje (entrada).

> 💁 Un circuito eléctrico necesita conectar un voltaje a tierra a través de los componentes que estés utilizando. Puedes pensar en el voltaje como el terminal positivo (+ve) de una batería y en la tierra como el terminal negativo (-ve).

Puedes usar pines GPIO directamente con algunos sensores y actuadores digitales cuando solo te interesen los valores de encendido o apagado: encendido se denomina alto y apagado, bajo. Algunos ejemplos son:

* Botón. Puedes conectar un botón entre un pin de 5V y un pin configurado como entrada. Al pulsar el botón, se completa un circuito entre el pin de 5V, a través del botón, hasta el pin de entrada. Desde el código puedes leer el voltaje en el pin de entrada; si está alto (5V), el botón está pulsado; si está bajo (0v), el botón no está pulsado. Recuerda que no se lee el voltaje en sí, sino que se obtiene una señal digital de 1 o 0, según si el voltaje está por encima de un umbral o no.

    ![Se envían 5 voltios a un botón. Cuando no está pulsado, devuelve 0 voltios, o 0; cuando está pulsado, devuelve 5 voltios, o 1](../../../../../translated_images/es/button-with-digital.3749edea8eb885af.webp)

* LED. Puedes conectar un LED entre un pin de salida y un pin de tierra (usando una resistencia, de lo contrario quemarás el LED). Desde el código puedes poner el pin de salida en alto y enviará 3.3V, creando un circuito desde el pin de 3.3V, a través del LED, hasta el pin de tierra. Esto encenderá el LED.

    ![Se envía una señal de 0 (3.3V) a un LED, lo que lo enciende. Si se le envía 0 (0v), el LED no se enciende.](../../../../../translated_images/es/led-digital-control.13b9be14077ea49f.webp)

Para sensores más avanzados, puedes usar pines GPIO para enviar y recibir datos digitales directamente con sensores y actuadores digitales, o a través de placas controladoras con ADC y DAC para comunicarse con sensores y actuadores analógicos.

> 💁 Si utilizas una Raspberry Pi para estos laboratorios, la Grove Base Hat tiene hardware para convertir señales de sensores analógicos a digitales y enviarlas a través de GPIO.

✅ Si tienes un dispositivo IoT con pines GPIO, localiza estos pines y busca un diagrama que indique qué pines son de voltaje, de tierra o programables.

### Pines analógicos

Algunos dispositivos, como los dispositivos Arduino, proporcionan pines analógicos. Son iguales que los pines GPIO, pero en lugar de admitir solo una señal digital, tienen un ADC que convierte rangos de voltaje en valores numéricos. Normalmente, el ADC tiene una resolución de 10 bits, lo que significa que convierte los voltajes en un valor de 0 a 1,023.

Por ejemplo, en una placa de 3.3V, si el sensor devuelve 3.3V, el valor devuelto sería 1,023. Si el voltaje devuelto fuera 1.65v, el valor devuelto sería 511.

![Un sensor de humedad del suelo envía 3.3V y devuelve 1.65v, es decir, una lectura de 511](../../../../../translated_images/es/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 En nightlight - lección 3, el sensor de luz devolvía un valor de 0 a 1,023. Si utilizas un Wio Terminal, el sensor estaba conectado a un pin analógico. Si utilizas una Raspberry Pi, el sensor estaba conectado a un pin analógico de la base hat que tiene un ADC integrado para comunicarse a través de los pines GPIO. El dispositivo virtual se configuró para enviar un valor de 0 a 1,023 para simular un pin analógico.

Los sensores de humedad del suelo dependen de los voltajes, así que utilizan pines analógicos y dan valores de 0 a 1,023.

### Circuito interintegrado (I<sup>2</sup>C)

I<sup>2</sup>C, pronunciado *I-cuadrado-C*, es un protocolo de múltiples controladores y múltiples periféricos, en el que cualquier dispositivo conectado puede actuar como controlador o periférico y comunicarse a través del bus I<sup>2</sup>C (nombre que recibe un sistema de comunicación que transfiere datos). Los datos se envían en paquetes direccionados, cada uno de los cuales contiene la dirección del dispositivo conectado al que va destinado.

> 💁 Este modelo solía denominarse maestro/esclavo, pero esta terminología se está abandonando debido a su asociación con la esclavitud. La [Open Source Hardware Association ha adoptado los términos controlador/periférico](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), aunque todavía puedes encontrar referencias a la terminología anterior.

Los dispositivos tienen una dirección que se utiliza al conectarse al bus I<sup>2</sup>C, y normalmente está codificada en el dispositivo. Por ejemplo, cada tipo de sensor Grove de Seeed tiene la misma dirección, así que todos los sensores de luz tienen la misma dirección y todos los botones tienen la misma dirección, distinta de la de los sensores de luz. Algunos dispositivos permiten cambiar la dirección modificando la configuración de los puentes o soldando pines entre sí.

I<sup>2</sup>C tiene un bus formado por 2 cables principales y 2 cables de alimentación:

| Cable | Nombre | Descripción |
| ---- | --------- | ----------- |
| SDA | Datos en serie | Este cable se utiliza para enviar datos entre dispositivos. |
| SCL | Reloj en serie | Este cable envía una señal de reloj a una velocidad establecida por el controlador. |
| VCC | Colector común de voltaje | La fuente de alimentación de los dispositivos. Está conectado a los cables SDA y SCL para suministrarles energía mediante una resistencia pull-up que desactiva la señal cuando ningún dispositivo actúa como controlador. |
| GND | Tierra | Proporciona una tierra común para el circuito eléctrico. |

![Bus I2C con 3 dispositivos conectados a los cables SDA y SCL que comparten un cable de tierra común](../../../../../translated_images/es/i2c.83da845dde02256b.webp)

Para enviar datos, un dispositivo emitirá una condición de inicio para indicar que está listo para enviarlos. A continuación, se convertirá en el controlador. El controlador enviará entonces la dirección del dispositivo con el que quiere comunicarse, junto con la indicación de si desea leer o escribir datos. Una vez transmitidos los datos, el controlador enviará una condición de parada para indicar que ha terminado. Después, otro dispositivo puede convertirse en el controlador y enviar o recibir datos.

I<sup>2</sup>C tiene límites de velocidad y cuenta con 3 modos diferentes que funcionan a velocidades fijas. El más rápido es el modo de alta velocidad, con una velocidad máxima de 3.4Mbps (megabits por segundo), aunque muy pocos dispositivos admiten esa velocidad. Por ejemplo, Raspberry Pi está limitada al modo rápido, a 400Kbps (kilobits por segundo). El modo estándar funciona a 100Kbps.

> 💁 Si utilizas una Raspberry Pi con una placa Grove Base como hardware de IoT, podrás ver varias tomas I<sup>2</sup>C en la placa que puedes usar para comunicarte con sensores I<sup>2</sup>C. Los sensores Grove analógicos también usan I<sup>2</sup>C con un ADC para enviar valores analógicos como datos digitales, así que el sensor de luz que usaste simulaba un pin analógico, cuyo valor se enviaba a través de I<sup>2</sup>C, ya que la Raspberry Pi solo admite pines digitales.

### Receptor-transmisor asíncrono universal (UART)

UART implica circuitos físicos que permiten que dos dispositivos se comuniquen. Cada dispositivo tiene 2 pines de comunicación: transmisión (Tx) y recepción (Rx). El pin Tx del primer dispositivo se conecta al pin Rx del segundo, y el pin Tx del segundo dispositivo se conecta al pin Rx del primero. Esto permite enviar datos en ambas direcciones.

* El dispositivo 1 transmite datos desde su pin Tx, que el dispositivo 2 recibe en su pin Rx
* El dispositivo 1 recibe datos en su pin Rx, que transmite el dispositivo 2 desde su pin Tx

![UART con el pin Tx de un chip conectado al pin Rx de otro y viceversa](../../../../../translated_images/es/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Los datos se envían un bit a la vez; esto se conoce como comunicación *en serie*. La mayoría de los sistemas operativos y microcontroladores tienen *puertos serie*, es decir, conexiones que pueden enviar y recibir datos en serie y que están disponibles para tu código.

Los dispositivos UART tienen una [velocidad en baudios](https://wikipedia.org/wiki/Symbol_rate) (también conocida como tasa de símbolos), que es la velocidad a la que se enviarán y recibirán datos en bits por segundo. Una velocidad en baudios común es 9,600, lo que significa que cada segundo se envían 9,600 bits (0 y 1) de datos.

UART usa bits de inicio y de parada; es decir, envía un bit de inicio para indicar que está a punto de enviar un byte (8 bits) de datos, y luego un bit de parada después de enviar los 8 bits.

La velocidad de UART depende del hardware, pero ni siquiera las implementaciones más rápidas superan los 6.5 Mbps (megabits por segundo, o millones de bits, 0 o 1, enviados por segundo).

Puedes usar UART a través de pines GPIO: puedes configurar un pin como Tx y otro como Rx, y luego conectarlos a otro dispositivo.

> 💁 Si utilizas una Raspberry Pi con una placa Grove Base como hardware de IoT, podrás ver una toma UART en la placa que puedes usar para comunicarte con sensores que usan el protocolo UART.

### Interfaz periférica en serie (SPI)

SPI está diseñado para comunicarse a distancias cortas, por ejemplo, para que un microcontrolador se comunique con un dispositivo de almacenamiento, como una memoria flash. Se basa en un modelo controlador/periférico en el que un único controlador (normalmente el procesador del dispositivo IoT) interactúa con varios periféricos. El controlador lo controla todo seleccionando un periférico y enviando o solicitando datos.

> 💁 Al igual que con I<sup>2</sup>C, los términos controlador y periférico son cambios recientes, así que quizá todavía veas los términos anteriores.

Los controladores SPI usan 3 cables, además de 1 cable adicional por cada periférico. Los periféricos usan 4 cables. Estos cables son:

| Cable | Nombre | Descripción |
| ---- | --------- | ----------- |
| COPI | Salida del controlador, entrada del periférico | Este cable sirve para enviar datos del controlador al periférico. |
| CIPO | Entrada del controlador, salida del periférico | Este cable sirve para enviar datos del periférico al controlador. |
| SCLK | Reloj en serie | Este cable envía una señal de reloj a una velocidad establecida por el controlador. |
| CS   | Selección de chip | El controlador tiene varios cables, uno por periférico, y cada cable se conecta al cable CS del periférico correspondiente. |

![SPI con un controlador y dos periféricos](../../../../../translated_images/es/spi.297431d6f98b386b.webp)

El cable CS se usa para activar un periférico a la vez, que se comunica a través de los cables COPI y CIPO. Cuando el controlador necesita cambiar de periférico, desactiva el cable CS conectado al periférico activo en ese momento y luego activa el cable conectado al periférico con el que quiere comunicarse a continuación.

SPI es *dúplex completo*, lo que significa que el controlador puede enviar y recibir datos al mismo tiempo desde el mismo periférico mediante los cables COPI y CIPO. SPI utiliza una señal de reloj en el cable SCLK para mantener sincronizados los dispositivos, así que, a diferencia del envío directo mediante UART, no necesita bits de inicio y de parada.

SPI no tiene límites de velocidad definidos, y sus implementaciones suelen poder transmitir varios megabytes de datos por segundo.

Los kits de desarrollo de IoT suelen admitir SPI en algunos de los pines GPIO. Por ejemplo, en una Raspberry Pi puedes usar los pines GPIO 19, 21, 23, 24 y 26 para SPI.

### Inalámbrico

Algunos sensores pueden comunicarse mediante protocolos inalámbricos estándar, como Bluetooth (principalmente Bluetooth de baja energía, o BLE), LoRaWAN (un protocolo de red de baja potencia y **lar**go **al**cance) o WiFi. Estos permiten usar sensores remotos que no están conectados físicamente a un dispositivo IoT.

Un ejemplo son los sensores comerciales de humedad del suelo. Miden la humedad del suelo en un campo y luego envían los datos mediante LoRaWan a un dispositivo concentrador, que los procesa o los envía a través de Internet. Esto permite que el sensor esté alejado del dispositivo IoT que gestiona los datos, lo que reduce el consumo de energía y la necesidad de grandes redes WiFi o cables largos.

BLE es popular para sensores avanzados, como los rastreadores de actividad física que se llevan en la muñeca. Estos combinan varios sensores y envían los datos de los sensores a un dispositivo IoT, como tu teléfono, mediante BLE.

✅ ¿Tienes sensores Bluetooth contigo, en tu casa o en tu escuela? Pueden ser sensores de temperatura, sensores de ocupación, rastreadores de dispositivos y dispositivos de actividad física.

Una forma popular de conexión para los dispositivos comerciales es Zigbee. Zigbee usa WiFi para formar redes de malla entre dispositivos, en las que cada dispositivo se conecta a tantos dispositivos cercanos como sea posible, formando una gran cantidad de conexiones como una telaraña. Cuando un dispositivo quiere enviar un mensaje a Internet, puede enviarlo a los dispositivos más cercanos, que luego lo reenvían a otros dispositivos cercanos y así sucesivamente, hasta que llega a un coordinador y puede enviarse a Internet.

> 🐝 El nombre Zigbee hace referencia a la danza del meneo de las abejas melíferas cuando regresan a la colmena.

## Medir los niveles de humedad del suelo

Puedes medir el nivel de humedad del suelo con un sensor de humedad del suelo, un dispositivo IoT y una planta de interior o una parcela de suelo cercana.

### Tarea: medir la humedad del suelo

Sigue la guía correspondiente para medir la humedad del suelo con tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Computadora de placa única - Raspberry Pi](pi-soil-moisture.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-soil-moisture.md)

## Calibración de sensores

Los sensores dependen de la medición de propiedades eléctricas como la resistencia o la capacitancia.

> 🎓 La resistencia, medida en ohmios (Ω), indica cuánta oposición ofrece algo al paso de la corriente eléctrica. Cuando se aplica un voltaje a un material, la cantidad de corriente que lo atraviesa depende de la resistencia del material. Puedes obtener más información en la [página de Wikipedia sobre la resistencia eléctrica](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 La capacitancia, medida en faradios (F), es la capacidad de un componente o circuito para acumular y almacenar energía eléctrica. Puedes obtener más información sobre la capacitancia en la [página de Wikipedia sobre la capacitancia](https://wikipedia.org/wiki/Capacitance).

Estas mediciones no siempre son útiles: imagina un sensor de temperatura que te diera una medición de 22.5KΩ. En cambio, el valor medido debe convertirse a una unidad útil mediante la calibración, es decir, relacionando los valores medidos con la magnitud medida para poder convertir las nuevas mediciones a la unidad correcta.

Algunos sensores vienen precalibrados. Por ejemplo, el sensor de temperatura que usaste en la lección anterior ya estaba calibrado para que pudiera dar una medición de temperatura en °C. En la fábrica, el primer sensor fabricado se expondría a un rango de temperaturas conocidas y se mediría su resistencia. Luego, esto se usaría para elaborar un cálculo que permitiera convertir el valor medido en Ω (la unidad de resistencia) a °C.

> 💁 La fórmula para calcular la resistencia a partir de la temperatura se llama [ecuación de Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Calibración del sensor de humedad del suelo

La humedad del suelo se mide mediante el contenido de agua gravimétrico o volumétrico.

* El contenido gravimétrico es el peso del agua en una unidad de peso de suelo medido, expresado como el número de kilogramos de agua por kilogramo de suelo seco
* El contenido volumétrico es el volumen de agua en una unidad de volumen de suelo medido, expresado como el número de metros cúbicos de agua por metro cúbico de suelo seco

> 🇺🇸 Para los estadounidenses, debido a la coherencia de las unidades, estas mediciones se pueden expresar en libras en lugar de kilogramos o en pies cúbicos en lugar de metros cúbicos.

Los sensores de humedad del suelo miden la resistencia eléctrica o la capacitancia. Estas no solo varían según la humedad del suelo, sino también según el tipo de suelo, ya que sus componentes pueden alterar sus características eléctricas. Lo ideal es calibrar los sensores; es decir, tomar lecturas del sensor y compararlas con mediciones obtenidas mediante un método más científico. Por ejemplo, un laboratorio puede calcular la humedad gravimétrica del suelo usando muestras de un campo específico tomadas varias veces al año y utilizar esas cifras para calibrar el sensor, haciendo que sus lecturas coincidan con la humedad gravimétrica del suelo.

![Gráfico de voltaje frente al contenido de humedad del suelo](../../../../../translated_images/es/soil-moisture-to-voltage.df86d80cda158700.webp)

El gráfico anterior muestra cómo calibrar un sensor. Se registra el voltaje de una muestra de suelo que luego se mide en un laboratorio comparando el peso húmedo con el peso seco (se mide el peso en húmedo, luego se seca la muestra en un horno y se mide en seco). Una vez tomadas algunas lecturas, se pueden representar en un gráfico y trazar una línea que se ajuste a los puntos. Esta línea se puede usar para convertir las lecturas del sensor de humedad del suelo tomadas por un dispositivo IoT en mediciones reales de la humedad del suelo.

💁 En los sensores resistivos de humedad del suelo, el voltaje aumenta a medida que aumenta la humedad del suelo. En los sensores capacitivos de humedad del suelo, el voltaje disminuye a medida que aumenta la humedad, por lo que los gráficos de estos sensores tendrían una pendiente descendente, no ascendente.

![Valor de humedad del suelo interpolado a partir del gráfico](../../../../../translated_images/es/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

El gráfico anterior muestra una lectura de voltaje de un sensor de humedad del suelo; siguiendo esa lectura hasta la línea del gráfico, se puede calcular la humedad real del suelo.

Este método significa que el agricultor solo necesita obtener unas pocas mediciones de laboratorio para un campo; luego puede usar dispositivos IoT para medir la humedad del suelo, lo que acelera enormemente la toma de mediciones.

---

## 🚀 Desafío

Los sensores resistivos y capacitivos de humedad del suelo presentan varias diferencias. ¿Cuáles son estas diferencias y qué tipo (si lo hay) es el mejor para que lo use un agricultor? ¿Cambia la respuesta entre los países en desarrollo y los países desarrollados?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Repaso y estudio autodidacta

Lee sobre el hardware y los protocolos que usan los sensores y actuadores:

* [Página de Wikipedia sobre GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Página de Wikipedia sobre UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Página de Wikipedia sobre SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Página de Wikipedia sobre I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Página de Wikipedia sobre Zigbee](https://wikipedia.org/wiki/Zigbee)

## Tarea

[Calibra tu sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->