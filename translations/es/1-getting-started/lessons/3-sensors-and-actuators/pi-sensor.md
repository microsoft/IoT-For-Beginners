# Crear una luz nocturna - Raspberry Pi

En esta parte de la lección, añadirá un sensor de luz a su Raspberry Pi.

## Hardware

El sensor de esta lección es un **sensor de luz** que utiliza un [fotodiodo](https://wikipedia.org/wiki/Photodiode) para convertir la luz en una señal eléctrica. Se trata de un sensor analógico que envía un valor entero de 0 a 1.000 que indica la cantidad relativa de luz, sin corresponder a ninguna unidad de medida estándar como los [lux](https://wikipedia.org/wiki/Lux).

El sensor de luz es un sensor Grove externo y debe conectarse al Grove Base Hat de la Raspberry Pi.

### Conectar el sensor de luz

El sensor de luz Grove que se utiliza para detectar los niveles de luz debe conectarse a la Raspberry Pi.

#### Tarea: conectar el sensor de luz

Conecte el sensor de luz

![Un sensor de luz Grove](../../../../../translated_images/es/grove-light-sensor.b8127b7c434e632d.webp)

1. Inserte un extremo de un cable Grove en el conector del módulo del sensor de luz. Solo se puede insertar en una orientación.

1. Con la Raspberry Pi apagada, conecte el otro extremo del cable Grove al conector analógico marcado como **A0** en el Grove Base Hat conectado a la Pi. Este conector es el segundo desde la derecha, en la fila de conectores junto a los pines GPIO.

![El sensor de luz Grove conectado al conector A0](../../../../../translated_images/es/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programar el sensor de luz

Ahora se puede programar el dispositivo usando el sensor de luz Grove.

### Tarea: programar el sensor de luz

Programe el dispositivo.

1. Encienda la Pi y espere a que arranque

1. Abra en VS Code el proyecto de luz nocturna que creó en la parte anterior de esta tarea, ya sea ejecutándolo directamente en la Pi o conectándose mediante la extensión Remote SSH.

1. Abra el `app.py` y elimine todo el código

1. Añada el siguiente código al `app.py` para importar algunas bibliotecas necesarias:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    La `import time` instrucción importa el `time` módulo que se usará más adelante en esta tarea.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Añada el siguiente código después del código anterior para crear una instancia de la clase que gestiona el sensor de luz:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    La línea `light_sensor = GroveLightSensor(0)` crea una instancia de la `GroveLightSensor` clase conectada al pin **A0** : el pin analógico Grove al que está conectado el sensor de luz.

1. Añada un bucle infinito después del código anterior para consultar el valor del sensor de luz e imprimirlo en la consola:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Esto leerá el nivel de luz actual en una escala de 0 a 1.023 usando la `light` propiedad de la `GroveLightSensor` clase. Esta propiedad lee el valor analógico del pin. Luego, este valor se imprime en la consola.

1. Añada una breve pausa de un segundo al final del `loop` porque no es necesario comprobar los niveles de luz continuamente. Una pausa reduce el consumo de energía del dispositivo.

    ```python
    time.sleep(1)
    ```

1. Desde el terminal de VS Code, ejecute lo siguiente para ejecutar su aplicación de Python:

    ```sh
    python3 app.py
    ```

    Los valores de luz aparecerán en la consola. Cubra y descubra el sensor de luz, y los valores cambiarán:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Puede encontrar este código en la carpeta [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Ha logrado añadir un sensor al programa de luz nocturna!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->