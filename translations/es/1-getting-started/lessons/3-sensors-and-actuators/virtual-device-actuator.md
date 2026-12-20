# Crear una luz nocturna - Hardware IoT virtual

En esta parte de la lección, añadirás un LED a tu dispositivo IoT virtual y lo usarás para crear una luz nocturna.

## Hardware virtual

La luz nocturna necesita un actuador, que se crea en la aplicación CounterFit.

El actuador es un **LED**. En un dispositivo IoT físico, sería un [diodo emisor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz cuando la corriente pasa por él. Es un actuador digital que tiene 2 estados: encendido y apagado. Al enviar un valor de 1, se enciende el LED; al enviar un 0, se apaga.

La lógica de la luz nocturna en pseudocódigo es:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Añadir el actuador a CounterFit

Para usar un LED virtual, debes añadirlo a la aplicación CounterFit

#### Tarea: añadir el actuador a CounterFit

Añade el LED a la aplicación CounterFit.

1. Asegúrate de que la aplicación web CounterFit siga ejecutándose desde la parte anterior de esta tarea. Si no es así, iníciala y vuelve a añadir el sensor de luz.

1. Crea un LED:

    1. En el cuadro *Crear actuador* del panel *Actuador* , despliega el cuadro *Tipo de actuador* y selecciona *LED*.

    1. Establece el *Pin* en *5*

    1. Selecciona el botón **Añadir** para crear el LED en el pin 5

    ![La configuración del LED](../../../../../translated_images/es/counterfit-create-led.ba9db1c9b8c622a6.webp)

    Se creará el LED y aparecerá en la lista de actuadores.

    ![El LED creado](../../../../../translated_images/es/counterfit-led.c0ab02de6d256ad8.webp)

    Una vez creado el LED, puedes cambiar el color con el *selector de* color. Selecciona el botón **Establecer** para cambiar el color después de seleccionarlo.

### Programar la luz nocturna

Ahora se puede programar la luz nocturna con el sensor de luz CounterFit y el LED.

#### Tarea: programar la luz nocturna

Programa la luz nocturna.

1. Abre en VS Code el proyecto de la luz nocturna que creaste en la parte anterior de esta tarea. Si es necesario, cierra y vuelve a crear el terminal para asegurarte de que se esté ejecutando en el entorno virtual.

1. Abre el `app.py` archivo

1. Añade el siguiente código al `app.py` archivo para conectarte e importar una biblioteca necesaria. Debe añadirse al principio, debajo de las demás `import` líneas.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    La `from counterfit_shims_grove.grove_led import GroveLed` instrucción `GroveLed` importa la biblioteca de las bibliotecas Python shim de CounterFit Grove. Esta biblioteca contiene código para interactuar con un LED creado en la aplicación CounterFit.

1. Añade el siguiente código después de la declaración `light_sensor` para crear una instancia de la clase que controla el LED:

    ```python
    led = GroveLed(5)
    ```

    La línea `led = GroveLed(5)` crea una instancia de la clase `GroveLed` que se conecta al pin **5** : el pin de CounterFit Grove al que está conectado el LED.

1. Añade una comprobación dentro del bucle `while` y antes de la instrucción `time.sleep` para comprobar los niveles de luz y encender o apagar el LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Este código comprueba el valor de `light` . Si es inferior a 300, llama al método `on` de la clase `GroveLed` , que envía un valor digital de 1 al LED y lo enciende. Si el valor de luz es mayor o igual que 300, llama al método `off` , que envía un valor digital de 0 al LED y lo apaga.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. En el terminal de VS Code, ejecuta lo siguiente para ejecutar tu aplicación Python:

    ```sh
    python3 app.py
    ```

    Los valores de luz se mostrarán en la consola.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Cambia el ajuste *Valor* o el ajuste *Aleatorio* para variar el nivel de luz por encima y por debajo de 300. El LED se encenderá y apagará.

![El LED de la aplicación CounterFit se enciende y se apaga a medida que cambia el nivel de luz](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Puedes encontrar este código en la carpeta [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 ¡El programa de la luz nocturna funcionó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->