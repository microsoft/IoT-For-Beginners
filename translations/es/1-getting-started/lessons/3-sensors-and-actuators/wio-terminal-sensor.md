# Añadir un sensor - Wio Terminal

En esta parte de la lección, usarás el sensor de luz de tu Wio Terminal.

## Hardware

El sensor de esta lección es un **sensor de luz** que usa un [fotodiodo](https://wikipedia.org/wiki/Photodiode) para convertir la luz en una señal eléctrica. Se trata de un sensor analógico que envía un valor entero de 0 a 1.023 para indicar una cantidad relativa de luz, que no corresponde a ninguna unidad de medida estándar, como [lux](https://wikipedia.org/wiki/Lux).

El sensor de luz está integrado en el Wio Terminal y se puede ver a través de la ventana de plástico transparente de la parte posterior.

![El sensor de luz en la parte posterior del Wio Terminal](../../../../../translated_images/es/wio-light-sensor.b1f529f3c95f5165.webp)

## Programar el sensor de luz

Ahora se puede programar el dispositivo para usar el sensor de luz integrado.

### Tarea

Programa el dispositivo.

1. Abre en VS Code el proyecto de luz nocturna que creaste en la parte anterior de esta tarea

1. Añade la siguiente línea al final de la `setup` función:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Esta línea configura los pines que se usan para comunicarse con el hardware del sensor.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Elimina el contenido de la `loop` función.

1. Añade el siguiente código a la `loop` función, que ahora está vacía.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Este código lee un valor analógico del `WIO_LIGHT` pin. Así se lee un valor de 0 a 1.023 del sensor de luz integrado. Luego, este valor se envía al puerto serie para que puedas leerlo en el Monitor serie mientras se ejecuta este código. `Serial.print` escribe el texto sin añadir un salto de línea al final, por lo que cada línea empezará con `Light value:` y terminará con el valor de luz real.

1. Añade una pequeña pausa de un segundo (1.000 ms) al final de la `loop` ya que no es necesario comprobar continuamente los niveles de luz. Una pausa reduce el consumo de energía del dispositivo.

    ```cpp
    delay(1000);
    ```

1. Vuelve a conectar el Wio Terminal a tu computadora y carga el nuevo código como lo hiciste antes.

1. Conecta el Monitor serie. Los valores de luz aparecerán en el terminal. Tapa y destapa el sensor de luz de la parte posterior del Wio Terminal y los valores cambiarán.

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

> 💁 Puedes encontrar este código en la carpeta [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

Añadir un sensor al programa de luz nocturna fue todo un éxito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->