# Crear una luz nocturna - Hardware virtual de IoT

En esta parte de la lección, añadirás un sensor de luz a tu dispositivo IoT virtual.

## Hardware virtual

La luz nocturna necesita un sensor, creado en la aplicación CounterFit.

El sensor es un **sensor de luz**. En un dispositivo IoT físico, sería un [fotodiodo](https://wikipedia.org/wiki/Photodiode) que convierte la luz en una señal eléctrica. Los sensores de luz son sensores analógicos que envían un valor entero que indica una cantidad relativa de luz, que no corresponde a ninguna unidad de medida estándar, como [lux](https://wikipedia.org/wiki/Lux).

### Añadir los sensores a CounterFit

Para usar un sensor de luz virtual, debes añadirlo a la aplicación CounterFit

#### Tarea: añadir los sensores a CounterFit

Añade el sensor de luz a la aplicación CounterFit.

1. Asegúrate de que la aplicación web CounterFit se esté ejecutando desde la parte anterior de esta tarea. Si no es así, iníciala.

1. Crea un sensor de luz:

    1. En el *Crear sensor* cuadro del *panel* despliega el *cuadro* y selecciona *Luz*.

    1. Deja las *unidades* configuradas como *NoUnits*

    1. Asegúrate de que el *pin* esté configurado como *0*

    1. Selecciona el botón **Añadir** para crear el sensor de luz en el pin 0

    ![La configuración del sensor de luz](../../../../../translated_images/es/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Se creará el sensor de luz y aparecerá en la lista de sensores.

    ![El sensor de luz creado](../../../../../translated_images/es/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programar el sensor de luz

Ahora se puede programar el dispositivo para que use el sensor de luz integrado.

### Tarea: programar el sensor de luz

Programa el dispositivo.

1. Abre en VS Code el proyecto de luz nocturna que creaste en la parte anterior de esta tarea. Si es necesario, termina y vuelve a crear el terminal para asegurarte de que se esté ejecutando en el entorno virtual.

1. Abre el `app.py` archivo correspondiente

1. Añade el siguiente código al principio del `app.py` archivo, junto con el resto de las instrucciones `import` para importar algunas bibliotecas necesarias:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    La instrucción `import time` importa el módulo de Python `time` que se utilizará más adelante en esta tarea.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Añade el siguiente código al final del archivo para crear instancias de las clases que gestionan el sensor de luz:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    La línea `light_sensor = GroveLightSensor(0)` crea una instancia de la clase `GroveLightSensor` conectada al pin **0** : el pin Grove de CounterFit al que está conectado el sensor de luz.

1. Añade un bucle infinito después del código anterior para consultar el valor del sensor de luz e imprimirlo en la consola:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Esto leerá el nivel de luz actual usando la propiedad `light` de la clase `GroveLightSensor` . Esta propiedad lee el valor analógico del pin. Luego, este valor se imprime en la consola.

1. Añade una breve pausa de un segundo al final del bucle `while` porque no es necesario comprobar continuamente los niveles de luz. Una pausa reduce el consumo de energía del dispositivo.

    ```python
    time.sleep(1)
    ```

1. Desde el terminal de VS Code, ejecuta lo siguiente para ejecutar tu aplicación Python:

    ```sh
    python3 app.py
    ```

    Los valores de luz se mostrarán en la consola. Inicialmente, este valor será 0.

1. En la aplicación CounterFit, cambia el valor del sensor de luz que leerá la aplicación. Puedes hacerlo de dos maneras:

    * Introduce un número en el cuadro *Valor* del sensor de luz y después selecciona el botón **Establecer** . El número que introduzcas será el valor que devuelva el sensor.

    * Marca la casilla *Aleatorio* e introduce un valor *mínimo* y *máximo* ; después, selecciona el botón **Establecer** . Cada vez que el sensor lea un valor, leerá un número aleatorio entre *Mínimo* y *Máximo*.

    Los valores que configures se mostrarán en la consola. Cambia la configuración de *Valor* o *Aleatorio* para que cambie el valor.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Puedes encontrar este código en la carpeta [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 El programa de luz nocturna se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->