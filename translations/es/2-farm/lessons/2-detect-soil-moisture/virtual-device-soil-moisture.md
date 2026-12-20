# Medir la humedad del suelo: hardware virtual para IoT

En esta parte de la lección, añadirás un sensor capacitivo de humedad del suelo a tu dispositivo IoT virtual y leerás sus valores.

## Hardware virtual

El dispositivo IoT virtual utilizará un sensor capacitivo de humedad del suelo Grove simulado. Así, este laboratorio será igual que usar una Raspberry Pi con un sensor capacitivo de humedad del suelo Grove físico.

En un dispositivo IoT físico, el sensor de humedad del suelo sería un sensor capacitivo que mide la humedad detectando la capacitancia del suelo, una propiedad que cambia a medida que cambia la humedad del suelo. Cuando aumenta la humedad del suelo, el voltaje disminuye.

Este es un sensor analógico, por lo que utiliza un ADC simulado de 10 bits para informar un valor de 1 a 1.023.

### Añadir el sensor de humedad del suelo a CounterFit

Para usar un sensor virtual de humedad del suelo, debes añadirlo a la aplicación CounterFit

#### Tarea: añadir el sensor de humedad del suelo a CounterFit

Añade el sensor de humedad del suelo a la aplicación CounterFit.

1. Crea una nueva aplicación Python en tu computadora, en una carpeta llamada `soil-moisture-sensor` con un solo archivo llamado `app.py` y un entorno virtual de Python, y añade los paquetes pip de CounterFit.

    > ⚠️ Puedes consultar [las instrucciones para crear y configurar un proyecto de Python de CounterFit en la lección 1, si es necesario](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Asegúrate de que la aplicación web CounterFit esté en ejecución

1. Crea un sensor de humedad del suelo:

    1. En el cuadro *Crear sensor* del panel *Sensores* despliega el cuadro *Tipo de sensor* y selecciona *Humedad del suelo*.

    1. Deja las *Unidades* configuradas como *NoUnits*

    1. Asegúrate de que el *Pin* esté configurado como *0*

    1. Selecciona el botón **Añadir** para crear el sensor de *Humedad del suelo* en el pin 0

    ![La configuración del sensor de humedad del suelo](../../../../../translated_images/es/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Se creará el sensor de humedad del suelo y aparecerá en la lista de sensores.

    ![El sensor de humedad del suelo creado](../../../../../translated_images/es/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programar la aplicación del sensor de humedad del suelo

Ahora se puede programar la aplicación del sensor de humedad del suelo usando los sensores de CounterFit.

### Tarea: programar la aplicación del sensor de humedad del suelo

Programa la aplicación del sensor de humedad del suelo.

1. Asegúrate de que la aplicación `soil-moisture-sensor` esté abierta en VS Code

1. Abre el archivo `app.py` archivo

1. Añade el siguiente código al principio de `app.py` para conectar la aplicación a CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Añade el siguiente código al archivo `app.py` para importar algunas bibliotecas necesarias:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    La instrucción `import time` importa el módulo `time` que se utilizará más adelante en esta tarea.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Añade el siguiente código debajo para crear una instancia de la clase `ADC` :

    ```python
    adc = ADC()
    ```

1. Añade un bucle infinito que lea de este ADC en el pin 0 y escriba el resultado en la consola. Después, el bucle puede esperar 10 segundos entre lecturas.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. En la aplicación CounterFit, cambia el valor del sensor de humedad del suelo que leerá la aplicación. Puedes hacerlo de dos maneras:

    * Introduce un número en el cuadro *Valor* del sensor de humedad del suelo y selecciona el botón **Establecer** . El número que introduzcas será el valor que devuelva el sensor.

    * Marca la casilla *Aleatorio* e introduce un valor *Mín.* y *Máx.* , luego selecciona el botón **Establecer** . Cada vez que el sensor lea un valor, obtendrá un número aleatorio entre *Mín.* y *Máx.*.

1. Ejecuta la aplicación Python. Verás las mediciones de humedad del suelo escritas en la consola. Cambia la configuración de *Valor* o *Aleatorio* para ver cómo cambia el valor.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Puedes encontrar este código en la carpeta [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 ¡El programa del sensor de humedad del suelo se ejecutó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->