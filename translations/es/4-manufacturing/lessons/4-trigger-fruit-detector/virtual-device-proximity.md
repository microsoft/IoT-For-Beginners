# Detectar proximidad - Hardware virtual de IoT

En esta parte de la lección, agregarás un sensor de proximidad a tu dispositivo IoT virtual y leerás la distancia que mide.

## Hardware

El dispositivo IoT virtual usará un sensor de distancia simulado.

En un dispositivo IoT físico, usarías un sensor con un módulo de medición láser para detectar la distancia.

### Agregar el sensor de distancia a CounterFit

Para usar un sensor de distancia virtual, debes agregar uno a la aplicación CounterFit

#### Tarea: agregar el sensor de distancia a CounterFit

Agrega el sensor de distancia a la aplicación CounterFit.

1. Abre el `fruit-quality-detector` código en VS Code y asegúrate de que el entorno virtual esté activado.

1. Instala un paquete Pip adicional para instalar un adaptador de CounterFit que pueda comunicarse con sensores de distancia simulando el [paquete Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), un paquete de Python que interactúa con [un sensor de distancia de tiempo de vuelo VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Asegúrate de instalarlo desde una terminal con el entorno virtual activado.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Asegúrate de que la aplicación web CounterFit esté en ejecución

1. Crea un sensor de distancia:

    1. En el *cuadro Crear sensor* cuadro *en el panel Sensores* despliega el *Tipo de sensor* cuadro y selecciona *Distancia*.

    1. Deja las *unidades* como `Millimeter`

    1. Este sensor es un sensor I<sup>2</sup>C, así que establece la dirección en `0x29`. Si usaras un sensor VL53L0X físico, estaría codificado de forma fija con esta dirección.

    1. Selecciona el botón **Agregar** para crear el sensor de distancia

    ![Configuración del sensor de distancia](../../../../../translated_images/es/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Se creará el sensor de distancia y aparecerá en la lista de sensores.

    ![El sensor de distancia creado](../../../../../translated_images/es/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programar el sensor de distancia

Ahora se puede programar el dispositivo IoT virtual para usar el sensor de distancia simulado.

### Tarea: programar el sensor de tiempo de vuelo

1. Crea un archivo nuevo en el `fruit-quality-detector` proyecto llamado `distance-sensor.py`.

    > 💁 Una forma sencilla de simular varios dispositivos IoT es usar un archivo Python diferente para cada uno y ejecutarlos al mismo tiempo.

1. Inicia una conexión a CounterFit con el siguiente código:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Agrega el siguiente código debajo:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Esto importa el adaptador de la biblioteca del sensor para el sensor de tiempo de vuelo VL53L0X.

1. Debajo, agrega el siguiente código para acceder al sensor:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Este código declara un sensor de distancia y luego lo inicia.

1. Por último, agrega un bucle infinito para leer las distancias:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Este código espera a que haya un valor listo para leer del sensor y luego lo imprime en la consola.

1. Ejecuta este código.

    > 💁 No olvides que este archivo se llama `distance-sensor.py`! Asegúrate de ejecutarlo con Python, no con `app.py`.

1. Verás aparecer mediciones de distancia en la consola. Cambia el valor en CounterFit para ver cómo cambia, o usa valores aleatorios.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Puedes encontrar este código en la carpeta [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 ¡El programa del sensor de proximidad funcionó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->