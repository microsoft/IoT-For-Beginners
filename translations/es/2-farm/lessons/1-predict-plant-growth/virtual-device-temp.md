# Medir la temperatura - Hardware IoT virtual

En esta parte de la lección, añadirás un sensor de temperatura a tu dispositivo IoT virtual.

## Hardware virtual

El dispositivo IoT virtual utilizará un sensor simulado Grove Digital Humidity and Temperature. Así, este laboratorio será igual que si se utilizara una Raspberry Pi con un sensor Grove DHT11 físico.

El sensor combina un **sensor de temperatura** con un **sensor de humedad**, pero en este laboratorio solo te interesa el componente del sensor de temperatura. En un dispositivo IoT físico, el sensor de temperatura sería un [termistor](https://wikipedia.org/wiki/Thermistor) que mide la temperatura detectando un cambio en la resistencia a medida que cambia la temperatura. Los sensores de temperatura suelen ser sensores digitales que convierten internamente la resistencia medida en una temperatura en grados Celsius (o Kelvin, o Fahrenheit).

### Añadir los sensores a CounterFit

Para utilizar un sensor virtual de humedad y temperatura, debes añadir los dos sensores a la aplicación CounterFit

#### Tarea: añadir los sensores a CounterFit

Añade los sensores de humedad y temperatura a la aplicación CounterFit.

1. Crea una nueva aplicación Python en tu ordenador, en una carpeta llamada `temperature-sensor` con un único archivo llamado `app.py` y un entorno virtual de Python, y añade los paquetes pip de CounterFit.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para crear y configurar un proyecto Python de CounterFit en la lección 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instala un paquete Pip adicional para instalar un shim de CounterFit para el sensor DHT11. Asegúrate de instalarlo desde un terminal con el entorno virtual activado.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Asegúrate de que la aplicación web CounterFit esté en ejecución

1. Crea un sensor de humedad:

    1. En el cuadro *Crear sensor* del panel *Sensores* despliega el cuadro *Tipo de sensor* y selecciona *Humedad*.

    1. Deja las *Unidades* configuradas como *Porcentaje*

    1. Asegúrate de que el *Pin* esté configurado como *5*

    1. Selecciona el botón **Añadir** para crear el sensor de humedad en el pin 5

    ![La configuración del sensor de humedad](../../../../../translated_images/es/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Se creará el sensor de humedad y aparecerá en la lista de sensores.

    ![El sensor de humedad creado](../../../../../translated_images/es/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Crea un sensor de temperatura:

    1. En el cuadro *Crear sensor* del panel *Sensores* despliega el cuadro *Tipo de sensor* y selecciona *Temperatura*.

    1. Deja las *Unidades* configuradas como *Celsius*

    1. Asegúrate de que el *Pin* esté configurado como *6*

    1. Selecciona el botón **Añadir** para crear el sensor de temperatura en el pin 6

    ![La configuración del sensor de temperatura](../../../../../translated_images/es/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Se creará el sensor de temperatura y aparecerá en la lista de sensores.

    ![El sensor de temperatura creado](../../../../../translated_images/es/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programar la aplicación del sensor de temperatura

Ahora se puede programar la aplicación del sensor de temperatura utilizando los sensores de CounterFit.

### Tarea: programar la aplicación del sensor de temperatura

Programa la aplicación del sensor de temperatura.

1. Asegúrate de que la aplicación `temperature-sensor` esté abierta en VS Code

1. Abre el archivo `app.py` archivo

1. Añade el siguiente código al principio de `app.py` para conectar la aplicación a CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Añade el siguiente código al `app.py` archivo para importar las bibliotecas necesarias:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    La `from seeed_dht import DHT` instrucción importa la `DHT` clase de sensor para interactuar con un sensor virtual de temperatura Grove mediante un shim del `counterfit_shims_seeed_python_dht` módulo.

1. Añade el siguiente código después del código anterior para crear una instancia de la clase que administra el sensor virtual de humedad y temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Esto declara una instancia de la `DHT` clase que administra el sensor virtual **D**igital **H**umidity and **T**emperature. El primer parámetro indica al código que el sensor que se está utilizando es un sensor virtual *DHT11* sensor. El segundo parámetro indica al código que el sensor está conectado al puerto `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Añade un bucle infinito después del código anterior para consultar el valor del sensor de temperatura e imprimirlo en la consola:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    La llamada a `sensor.read()` devuelve una tupla con la humedad y la temperatura. Solo necesitas el valor de la temperatura, así que se ignora la humedad. A continuación, se imprime el valor de la temperatura en la consola.

1. Añade una pequeña pausa de diez segundos al final de `loop` ya que no es necesario comprobar continuamente los niveles de temperatura. Una pausa reduce el consumo de energía del dispositivo.

    ```python
    time.sleep(10)
    ```

1. Desde el terminal de VS Code, con el entorno virtual activado, ejecuta lo siguiente para iniciar tu aplicación Python:

    ```sh
    python app.py
    ```

1. En la aplicación CounterFit, cambia el valor del sensor de temperatura que leerá la aplicación. Puedes hacerlo de dos maneras:

    * Introduce un número en el cuadro *Valor* del sensor de temperatura y, a continuación, selecciona el botón **Establecer** . El número que introduzcas será el valor devuelto por el sensor.

    * Marca la casilla *Aleatorio* e introduce un valor *Mín.* y *Máx.* y, a continuación, selecciona el botón **Establecer** . Cada vez que el sensor lea un valor, leerá un número aleatorio entre *Mín.* y *Máx.*.

    Deberías ver los valores que configuraste en la consola. Cambia la configuración de *Valor* o *Aleatorio* para ver cómo cambia el valor.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Puedes encontrar este código en la carpeta [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 ¡Tu programa del sensor de temperatura se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->