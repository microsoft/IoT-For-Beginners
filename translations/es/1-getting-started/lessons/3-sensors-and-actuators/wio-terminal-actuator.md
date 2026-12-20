# Crear una luz nocturna - Wio Terminal

En esta parte de la lección, añadirás un LED a tu Wio Terminal y lo usarás para crear una luz nocturna.

## Hardware

La luz nocturna ahora necesita un actuador.

El actuador es un **LED**, diodo [emisor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz cuando la corriente pasa a través de él. Este es un actuador digital que tiene 2 estados: encendido y apagado. Al enviar un valor de 1, se enciende el LED; al enviar un 0, se apaga. Se trata de un actuador Grove externo que debe conectarse al Wio Terminal.

La lógica de la luz nocturna en pseudocódigo es:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Conectar el LED

El LED Grove viene como un módulo con una selección de LED, para que puedas elegir el color.

#### Tarea: conectar el LED

Conecta el LED.

![Un LED Grove](../../../../../translated_images/es/grove-led.6c853be93f473cf2.webp)

1. Elige tu LED favorito e introduce las patas en los dos orificios del módulo LED.

    Los LED son diodos emisores de luz, y los diodos son dispositivos electrónicos que solo pueden conducir corriente en un sentido. Esto significa que el LED debe conectarse en la orientación correcta; de lo contrario, no funcionará.

    Una de las patas del LED es el pin positivo y la otra es el pin negativo. El LED no es perfectamente redondo y es ligeramente más plano en un lado. El lado ligeramente más plano corresponde al pin negativo. Al conectar el LED al módulo, asegúrate de que el pin del lado redondeado esté conectado a la toma marcada como **+** en el exterior del módulo, y que el lado más plano esté conectado a la toma más cercana al centro del módulo.

1. El módulo LED tiene un botón giratorio que permite controlar el brillo. Para empezar, súbelo al máximo girándolo en sentido antihorario todo lo que puedas con un destornillador Phillips pequeño.

1. Introduce un extremo de un cable Grove en la toma del módulo LED. Solo se puede insertar en una orientación.

1. Con el Wio Terminal desconectado de tu computadora o de otra fuente de alimentación, conecta el otro extremo del cable Grove a la toma Grove del lado derecho del Wio Terminal, al mirarlo de frente. Esta es la toma más alejada del botón de encendido.

    > 💁 La toma Grove del lado derecho se puede usar con sensores y actuadores analógicos o digitales. La toma del lado izquierdo es solo para sensores y actuadores I<sup>2</sup>C y digitales. La I<sup>2</sup>C se tratará en una lección posterior.

![El LED Grove conectado a la toma del lado derecho](../../../../../translated_images/es/wio-led.265a1897e72d7f21.webp)

## Programar la luz nocturna

Ahora se puede programar la luz nocturna usando el sensor de luz integrado y el LED Grove.

### Tarea: programar la luz nocturna

Programa la luz nocturna.

1. Abre en VS Code el proyecto de la luz nocturna que creaste en la parte anterior de esta tarea

1. Añade la siguiente línea al final de la `setup` función:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Esta línea configura el pin que se usa para comunicarse con el LED a través del puerto Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Añade el siguiente código justo antes de la `delay` en la función loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Este código comprueba el valor de `light` . Si es inferior a 300, envía un valor de `HIGH` al pin `D0` digital. Este `HIGH` es un valor de 1 que enciende el LED. Si la luz es superior o igual a 300, se envía un valor de `LOW` 0 al pin, lo que apaga el LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Vuelve a conectar el Wio Terminal a tu computadora y carga el nuevo código como hiciste antes.

1. Conecta el Monitor serie. Los valores de luz se mostrarán en la terminal.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Cubre y descubre el sensor de luz. Observa cómo se enciende el LED si el nivel de luz es de 300 o menos, y cómo se apaga cuando el nivel de luz es superior a 300.

![El LED conectado al Wio se enciende y se apaga cuando cambia el nivel de luz](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Puedes encontrar este código en la carpeta [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 El programa de luz nocturna funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->