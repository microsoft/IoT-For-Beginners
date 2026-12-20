# Crear una luz nocturna - Raspberry Pi

En esta parte de la lección, añadirás un LED a tu Raspberry Pi y lo usarás para crear una luz nocturna.

## Hardware

La luz nocturna ahora necesita un actuador.

El actuador es un **LED**, un [diodo emisor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz cuando circula corriente por él. Este es un actuador digital con 2 estados: encendido y apagado. Enviar un valor de 1 enciende el LED y enviar un valor de 0 lo apaga. El LED es un actuador Grove externo y debe conectarse al Grove Base Hat de la Raspberry Pi.

La lógica de la luz nocturna en pseudocódigo es:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Conectar el LED

El LED Grove viene en forma de módulo con varios LED entre los que puedes elegir el color.

#### Tarea: conectar el LED

Conecta el LED.

![Un LED Grove](../../../../../translated_images/es/grove-led.6c853be93f473cf2.webp)

1. Elige tu LED favorito e inserta sus patas en los dos orificios del módulo LED.

    Los LED son diodos emisores de luz, y los diodos son dispositivos electrónicos por los que la corriente solo puede circular en un sentido. Esto significa que el LED debe conectarse con la polaridad correcta; de lo contrario, no funcionará.

    Una de las patas del LED es el pin positivo y la otra es el pin negativo. El LED no es perfectamente redondo y tiene un lado ligeramente más plano. El lado ligeramente más plano es el pin negativo. Cuando conectes el LED al módulo, asegúrate de que el pin del lado redondeado esté conectado a la toma marcada **+** en el exterior del módulo, y de que el lado más plano esté conectado a la toma más cercana al centro del módulo.

1. El módulo LED tiene una rueda que permite controlar el brillo. Para empezar, súbelo al máximo girándolo en sentido antihorario hasta el tope con un destornillador Phillips pequeño.

1. Inserta un extremo de un cable Grove en la toma del módulo LED. Solo encaja en una orientación.

1. Con la Raspberry Pi apagada, conecta el otro extremo del cable Grove a la toma digital marcada **D5** en el Grove Base Hat conectado a la Pi. Esta toma es la segunda empezando por la izquierda, en la fila de tomas junto a los pines GPIO.

![El LED Grove conectado a la toma D5](../../../../../translated_images/es/pi-led.97f1d474981dc35d.webp)

## Programar la luz nocturna

Ahora se puede programar la luz nocturna usando el sensor de luz Grove y el LED Grove.

### Tarea: programar la luz nocturna

Programa la luz nocturna.

1. Enciende la Pi y espera a que arranque

1. Abre en VS Code el proyecto de la luz nocturna que creaste en la parte anterior de esta tarea, ya sea ejecutándolo directamente en la Pi o conectándote mediante la extensión Remote SSH.

1. Añade el siguiente código al `app.py` archivo para importar una biblioteca necesaria. Debes añadirlo al principio, debajo de las otras `import` líneas.

    ```python
    from grove.grove_led import GroveLed
    ```

    La `from grove.grove_led import GroveLed` instrucción importa la `GroveLed` de las bibliotecas de Python de Grove. Esta biblioteca contiene código para interactuar con un LED Grove.

1. Añade el siguiente código después de la `light_sensor` declaración para crear una instancia de la clase que controla el LED:

    ```python
    led = GroveLed(5)
    ```

    La línea `led = GroveLed(5)` crea una instancia de la `GroveLed` clase conectada al pin **D5** : el pin Grove digital al que está conectado el LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Añade una comprobación dentro del `while` bucle y antes de la `time.sleep` para comprobar los niveles de luz y encender o apagar el LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Este código comprueba el valor de `light` . Si es inferior a 300, llama al método `on` de la clase `GroveLed` , que envía un valor digital de 1 al LED y lo enciende. Si el valor de luz es igual o superior a 300, llama al método `off` , que envía un valor digital de 0 al LED y lo apaga.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. En la terminal de VS Code, ejecuta lo siguiente para ejecutar tu aplicación de Python:

    ```sh
    python3 app.py
    ```

    Los valores de luz se mostrarán en la consola.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Tapa y destapa el sensor de luz. Observa cómo el LED se enciende si el nivel de luz es 300 o menos, y se apaga cuando el nivel de luz es superior a 300.

    > 💁 Si el LED no se enciende, asegúrate de que esté conectado con la polaridad correcta y de que la rueda esté ajustada al máximo.

![El LED conectado a la Pi se enciende y se apaga cuando cambia el nivel de luz](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Puedes encontrar este código en la carpeta [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 ¡Tu programa de luz nocturna funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->