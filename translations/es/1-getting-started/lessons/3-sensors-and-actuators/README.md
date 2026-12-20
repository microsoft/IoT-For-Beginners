# Interactúa con el mundo físico mediante sensores y actuadores

![Resumen de esta lección en forma de apunte visual](../../../../../translated_images/es/lesson-3.cc3b7b4cd646de59.webp)

> Apunte visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño mayor.

Esta lección se impartió como parte de la [serie Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La lección se impartió en 2 videos: una lección de 1 hora y una sesión de preguntas y respuestas de 1 hora, en la que se profundizó en partes de la lección y se respondieron preguntas.

[![Lección 3: Interactúa con el mundo físico mediante sensores y actuadores](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lección 3: Interactúa con el mundo físico mediante sensores y actuadores: sesión de preguntas y respuestas](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Haz clic en las imágenes de arriba para ver los videos

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introducción

En esta lección conocerás dos conceptos importantes para tu dispositivo IoT: los sensores y los actuadores. También trabajarás con ambos: añadirás un sensor de luz a tu proyecto IoT y, después, un LED controlado por los niveles de luz para crear una luz nocturna.

En esta lección veremos:

* [¿Qué son los sensores?](#what-are-sensors)
* [Usar un sensor](#use-a-sensor)
* [Tipos de sensores](#sensor-types)
* [¿Qué son los actuadores?](#what-are-actuators)
* [Usar un actuador](#use-an-actuator)
* [Tipos de actuadores](#actuator-types)

## ¿Qué son los sensores?

Los sensores son dispositivos de hardware que perciben el mundo físico; es decir, miden una o más propiedades de su entorno y envían la información a un dispositivo IoT. Existe una enorme variedad de sensores, ya que se pueden medir muchísimas cosas: desde propiedades naturales, como la temperatura del aire, hasta interacciones físicas, como el movimiento.

Algunos sensores comunes son:

* Sensores de temperatura: detectan la temperatura del aire o la temperatura del medio en el que están sumergidos. Para aficionados y desarrolladores, suelen combinarse con sensores de presión del aire y humedad en un solo dispositivo.
* Botones: detectan cuándo se pulsan.
* Sensores de luz: detectan los niveles de luz y pueden medir colores específicos, luz UV, luz IR o luz visible en general.
* Cámaras: perciben una representación visual del mundo al tomar una fotografía o transmitir video.
* Acelerómetros: detectan el movimiento en varias direcciones.
* Micrófonos: detectan el sonido, ya sea el nivel general de sonido o el sonido direccional.

✅ Investiga un poco. ¿Qué sensores tiene tu teléfono?

Todos los sensores tienen algo en común: convierten lo que perciben en una señal eléctrica que puede interpretar un dispositivo IoT. La forma de interpretar esta señal eléctrica depende del sensor y del protocolo de comunicación que se use para comunicarse con el dispositivo IoT.

## Usar un sensor

Sigue la guía correspondiente para añadir un sensor a tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Computadora de placa única - Raspberry Pi](pi-sensor.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-sensor.md)

## Tipos de sensores

Los sensores son analógicos o digitales.

### Sensores analógicos

Algunos de los sensores más básicos son los sensores analógicos. Estos reciben un voltaje del dispositivo IoT; los componentes del sensor modifican este voltaje y se mide el voltaje que devuelve el sensor para obtener su valor.

> 🎓 El voltaje mide cuánta fuerza hay para mover electricidad de un lugar a otro, por ejemplo, del terminal positivo de una batería al negativo. Por ejemplo, una pila AA estándar tiene 1.5 V (V es el símbolo de los voltios) y puede impulsar la electricidad con una fuerza de 1.5 V desde su terminal positivo hasta el negativo. Los distintos componentes eléctricos requieren voltajes diferentes para funcionar. Por ejemplo, un LED puede encenderse con entre 2 y 3 V, pero una bombilla incandescente de 100 W necesitaría 240 V. Puedes leer más sobre el voltaje en la [página de Wikipedia sobre el voltaje](https://wikipedia.org/wiki/Voltage).

Un ejemplo de esto es un potenciómetro. Es un dial que puedes girar entre dos posiciones y cuyo giro mide el sensor.

![Un potenciómetro ajustado en un punto intermedio recibe 5 voltios y devuelve 3.8 voltios](../../../../../translated_images/es/potentiometer.35a348b9ce22f6ec.webp)

El dispositivo IoT enviará una señal eléctrica al potenciómetro con un voltaje, como (5 V). Al ajustar el potenciómetro, cambia el voltaje que sale por el otro lado. Imagina que el potenciómetro tiene un dial que va de 0 a [11](https://wikipedia.org/wiki/Up_to_eleven), como el control de volumen de un amplificador. Cuando el potenciómetro está completamente apagado, (0) entonces saldrán 0 V (0 voltios) saldrán. Cuando está completamente encendido, (11), saldrán 5 V (5 voltios) saldrán.

> 🎓 Esta es una simplificación excesiva. Puedes leer más sobre potenciómetros y resistencias variables en la [página de Wikipedia sobre el potenciómetro](https://wikipedia.org/wiki/Potentiometer).

El dispositivo IoT lee el voltaje que sale del sensor y puede responder a él. Según el sensor, este voltaje puede ser un valor arbitrario o corresponder a una unidad estándar. Por ejemplo, un sensor de temperatura analógico basado en un [termistor](https://wikipedia.org/wiki/Thermistor) cambia su resistencia según la temperatura. El voltaje de salida puede convertirse a una temperatura en Kelvin y, mediante cálculos en el código, expresarse también en °C o °F.

✅ ¿Qué crees que ocurre si el sensor devuelve un voltaje superior al que recibió (por ejemplo, si procede de una fuente de alimentación externa)? ⛔️ NO hagas la prueba.

#### Conversión de analógico a digital

Los dispositivos IoT son digitales: no pueden trabajar con valores analógicos, solo con 0 y 1. Esto significa que los valores de los sensores analógicos deben convertirse en una señal digital antes de procesarse. Muchos dispositivos IoT tienen convertidores de analógico a digital (ADC) para convertir las entradas analógicas en representaciones digitales de sus valores. Los sensores también pueden funcionar con ADC mediante una placa adaptadora. Por ejemplo, en el ecosistema Seeed Grove con una Raspberry Pi, los sensores analógicos se conectan a puertos específicos de una «hat» colocada sobre la Pi y conectada a sus pines GPIO. Esta hat tiene un ADC que convierte el voltaje en una señal digital que puede enviarse desde los pines GPIO de la Pi.

Imagina que tienes un sensor de luz analógico conectado a un dispositivo IoT que usa 3.3 V y devuelve un valor de 1 V. Ese 1 V no significa nada en el mundo digital, así que hay que convertirlo. El voltaje se convertirá en un valor analógico usando una escala que depende del dispositivo y del sensor. Un ejemplo es el sensor de luz Seeed Grove, que genera valores de 0 a 1,023. Para este sensor, que funciona a 3.3 V, una salida de 1 V equivaldría a un valor de 300. Un dispositivo IoT no puede manejar 300 como valor analógico, así que el valor se convertiría en `0000000100101100`, la representación binaria de 300 que genera la hat Grove. Luego, el dispositivo IoT procesaría este valor.

✅ Si no sabes qué es el sistema binario, investiga un poco para aprender cómo se representan los números con 0 y 1. La [lección introductoria sobre el sistema binario de BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) es un buen punto de partida.

Desde la perspectiva de la programación, todo esto suele gestionarse mediante las bibliotecas que vienen con los sensores, así que no tienes que preocuparte por hacer la conversión. Para el sensor de luz Grove, usarías la biblioteca de Python y llamarías a la propiedad `light` o usarías la biblioteca de Arduino y llamarías a `analogRead` para obtener un valor de 300.

### Sensores digitales

Los sensores digitales, al igual que los analógicos, detectan el mundo que los rodea mediante cambios en el voltaje eléctrico. La diferencia es que generan una señal digital, ya sea midiendo solo dos estados o usando un ADC integrado. Los sensores digitales son cada vez más comunes para evitar la necesidad de usar un ADC en una placa adaptadora o en el propio dispositivo IoT.

El sensor digital más sencillo es un botón o interruptor. Tiene dos estados: encendido y apagado.

![Se aplican 5 voltios a un botón. Cuando no está pulsado, devuelve 0 voltios; cuando se pulsa, devuelve 5 voltios](../../../../../translated_images/es/button.eadb560b77ac45e5.webp)

Los pines de los dispositivos IoT, como los pines GPIO, pueden medir esta señal directamente como un 0 o un 1. Si el voltaje enviado es igual al voltaje devuelto, el valor leído es 1; de lo contrario, es 0. No es necesario convertir la señal: solo puede ser 1 o 0.

> 💁 Los voltajes nunca son exactos, especialmente porque los componentes de un sensor ofrecen cierta resistencia, por lo que suele haber un margen de tolerancia. Por ejemplo, los pines GPIO de una Raspberry Pi funcionan a 3.3 V y leen como 1 una señal devuelta superior a 1.8 V, y como 0 una inferior a 1.8 V.

* Se aplican 3.3 V al botón. El botón está apagado, así que salen 0 V y el valor obtenido es 0
* Se aplican 3.3 V al botón. El botón está encendido, así que salen 3.3 V y el valor obtenido es 1

Los sensores digitales más avanzados leen valores analógicos y luego los convierten en señales digitales mediante ADC integrados. Por ejemplo, un sensor de temperatura digital sigue usando un termopar del mismo modo que un sensor analógico y sigue midiendo el cambio de voltaje causado por la resistencia del termopar a la temperatura actual. En lugar de devolver un valor analógico y depender del dispositivo o de la placa adaptadora para convertirlo en una señal digital, un ADC integrado en el sensor convierte el valor y lo envía al dispositivo IoT como una serie de 0 y 1. Estos 0 y 1 se envían del mismo modo que la señal digital de un botón: 1 representa el voltaje máximo y 0 representa 0 V.

![Un sensor de temperatura digital convierte una lectura analógica en datos binarios, donde 0 equivale a 0 voltios y 1 a 5 voltios, antes de enviarlos a un dispositivo IoT](../../../../../translated_images/es/temperature-as-digital.85004491b977bae1.webp)

El envío de datos digitales permite que los sensores sean más complejos y envíen datos más detallados, incluso datos cifrados en el caso de los sensores seguros. Un ejemplo es una cámara. Este sensor captura una imagen y la envía como datos digitales que la contienen, normalmente en un formato comprimido como JPEG, para que el dispositivo IoT la lea. Incluso puede transmitir video: captura imágenes y envía cada fotograma completo o una transmisión de video comprimida.

## ¿Qué son los actuadores?

Los actuadores son lo contrario de los sensores: convierten una señal eléctrica del dispositivo IoT en una interacción con el mundo físico, como emitir luz o sonido, o mover un motor.

Algunos actuadores comunes son:

* LED: emiten luz al encenderse
* Altavoz: emite sonidos según la señal que recibe, desde un zumbador básico hasta un altavoz que reproduce música
* Motor paso a paso: convierte una señal en una cantidad definida de rotación, como girar un dial 90°
* Relé: es un interruptor que puede encenderse o apagarse mediante una señal eléctrica. Permite que un voltaje bajo de un dispositivo IoT active voltajes más altos.
* Pantallas: son actuadores más complejos que muestran información en una pantalla de varios segmentos. Las hay desde simples pantallas LED hasta monitores de video de alta resolución.

✅ Investiga un poco. ¿Qué actuadores tiene tu teléfono?

## Usar un actuador

Sigue la guía correspondiente para añadir a tu dispositivo IoT un actuador controlado por el sensor y crear una luz nocturna IoT. El dispositivo obtendrá los niveles de luz del sensor de luz y usará un LED como actuador para emitir luz cuando el nivel detectado sea demasiado bajo.

![Diagrama de flujo de la tarea: se leen y comprueban los niveles de luz y se enciende el LED](../../../../../translated_images/es/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Computadora de placa única - Raspberry Pi](pi-actuator.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-actuator.md)

## Tipos de actuadores

Al igual que los sensores, los actuadores son analógicos o digitales.

### Actuadores analógicos

Los actuadores analógicos reciben una señal analógica y la convierten en algún tipo de interacción, que cambia según el voltaje suministrado.

Un ejemplo es una luz regulable, como las que podrías tener en casa. La cantidad de voltaje suministrado determina su brillo.

![Una luz atenuada con un voltaje bajo y más brillante con un voltaje más alto](../../../../../translated_images/es/dimmable-light.9ceffeb195dec1a8.webp)

Al igual que ocurre con los sensores, el dispositivo IoT real funciona con señales digitales, no analógicas. Esto significa que, para enviar una señal analógica, el dispositivo IoT necesita un convertidor digital-analógico (DAC), ya sea integrado directamente en el dispositivo IoT o en una placa de conexión. Esto convertirá los 0 y 1 del dispositivo IoT en un voltaje analógico que el actuador pueda usar.

✅ ¿Qué crees que ocurre si el dispositivo IoT envía un voltaje superior al que puede soportar el actuador?
⛔️ NO lo pruebes.

#### Modulación por ancho de pulso

Otra opción para convertir las señales digitales de un dispositivo IoT en una señal analógica es la modulación por ancho de pulso. Consiste en enviar muchos pulsos digitales cortos que actúan como si fueran una señal analógica.

Por ejemplo, puedes usar PWM para controlar la velocidad de un motor.

Imagina que controlas un motor con una fuente de 5 V. Envías un pulso corto al motor y pones el voltaje en nivel alto (5 V) durante dos centésimas de segundo (0,02 s). Durante ese tiempo, el motor puede girar una décima de vuelta, o 36°. Luego, la señal hace una pausa de dos centésimas de segundo (0,02 s), enviando una señal baja (0 V). Cada ciclo de encendido y apagado dura 0,04 s. Luego, el ciclo se repite.

![Rotación de un motor a 150 RPM mediante modulación por ancho de pulso](../../../../../translated_images/es/pwm-motor-150rpm.83347ac04ca38482.webp)

Esto significa que en un segundo tienes 25 pulsos de 5 V de 0,02 s que hacen girar el motor, cada uno seguido de una pausa de 0,02 s con 0 V, durante la cual el motor no gira. Cada pulso hace girar el motor una décima de vuelta, por lo que completa 2,5 vueltas por segundo. Has usado una señal digital para hacer girar el motor a 2,5 vueltas por segundo, o a 150 [revoluciones por minuto](https://wikipedia.org/wiki/Revolutions_per_minute) (una medida no estándar de la velocidad de rotación).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Cuando una señal PWM está encendida la mitad del tiempo y apagada la otra mitad, se dice que tiene un [ciclo de trabajo del 50 %](https://wikipedia.org/wiki/Duty_cycle). Los ciclos de trabajo se miden como el porcentaje de tiempo que la señal está en estado encendido, en relación con el tiempo que está apagada.

![Rotación de un motor a 75 RPM mediante modulación por ancho de pulso](../../../../../translated_images/es/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Puedes cambiar la velocidad del motor modificando la duración de los pulsos. Por ejemplo, con el mismo motor puedes mantener el tiempo de ciclo en 0,04 s, reducir a la mitad el pulso de encendido a 0,01 s y aumentar el pulso de apagado a 0,03 s. Tendrás la misma cantidad de pulsos por segundo (25), pero cada pulso de encendido durará la mitad. Un pulso de la mitad de duración solo hace girar el motor una vigésima parte de una vuelta y, con 25 pulsos por segundo, completará 1,25 vueltas por segundo, o 75 rpm. Al cambiar la velocidad de los pulsos de una señal digital, has reducido a la mitad la velocidad de un motor analógico.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ ¿Cómo mantendrías constante la rotación del motor, sobre todo a bajas velocidades? ¿Usarías pocos pulsos largos con pausas largas o muchos pulsos muy cortos con pausas muy cortas?

> 💁 Algunos sensores también usan PWM para convertir señales analógicas en señales digitales.

> 🎓 Puedes leer más sobre la modulación por ancho de pulso en la [página sobre modulación por ancho de pulso de Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Actuadores digitales

Los actuadores digitales, al igual que los sensores digitales, tienen dos estados controlados por un voltaje alto o bajo, o bien incorporan un DAC para convertir una señal digital en una analógica.

Un actuador digital sencillo es un LED. Cuando un dispositivo envía una señal digital de 1, se envía un voltaje alto que enciende el LED. Cuando se envía una señal digital de 0, el voltaje baja a 0 V y el LED se apaga.

![Un LED está apagado a 0 voltios y encendido a 5 V](../../../../../translated_images/es/led.ec6d94f66676a174.webp)

✅ ¿Qué otros actuadores sencillos de dos estados se te ocurren? Un ejemplo es un solenoide, que es un electroimán que puede activarse para realizar acciones como mover el pestillo de una puerta y/desbloquear una puerta.

Los actuadores digitales más avanzados, como las pantallas, requieren que los datos digitales se envíen en formatos determinados. Suelen incluir bibliotecas que facilitan el envío de los datos correctos para controlarlos.

---

## 🚀 Desafío

El desafío de las dos últimas lecciones consistía en enumerar tantos dispositivos IoT como pudieras encontrar en tu casa, escuela o lugar de trabajo y decidir si están basados en microcontroladores, en computadoras de placa única o incluso en una combinación de ambos.

Para cada dispositivo de tu lista, ¿a qué sensores y actuadores está conectado? ¿Cuál es la función de cada sensor y actuador conectado a esos dispositivos?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Repaso y estudio autónomo

* Lee sobre electricidad y circuitos en [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Lee sobre los distintos tipos de sensores de temperatura en la [guía de sensores de temperatura de Seeed Studio](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Lee sobre los LED en la [página de Wikipedia sobre LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Tarea

[Investiga sobre sensores y actuadores](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->