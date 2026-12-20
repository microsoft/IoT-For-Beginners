# Detectar la proximidad - Raspberry Pi

En esta parte de la lección, añadirás un sensor de proximidad a tu Raspberry Pi y leerás la distancia que mide.

## Hardware

La Raspberry Pi necesita un sensor de proximidad.

El sensor que usarás es un [sensor de distancia Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Este sensor usa un módulo de medición láser para detectar distancias. Tiene un alcance de 10 mm a 2000 mm (1 cm - 2 m), y mide las distancias de ese rango con bastante precisión; las distancias superiores a 1000 mm se indican como 8109 mm.

El telémetro láser está en la parte posterior del sensor, en el lado opuesto al conector Grove.

Este es un sensor I<sup>2</sup>C.

### Conectar el sensor Time of Flight

El sensor Grove Time of Flight se puede conectar a la Raspberry Pi.

#### Tarea: conectar el sensor Time of Flight

Conecta el sensor Time of Flight.

![Un sensor Grove Time of Flight](../../../../../translated_images/es/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Inserta un extremo de un cable Grove en el conector del sensor Time of Flight. Solo se puede insertar en una orientación.

1. Con la Raspberry Pi apagada, conecta el otro extremo del cable Grove a uno de los conectores I<sup>2</sup>C marcados **I<sup>2</sup>C** en la placa Grove Base Hat conectada a la Pi. Estos conectores están en la fila inferior, en el extremo opuesto a los pines GPI y junto a la ranura para el cable de la cámara.

![El sensor Grove Time of Flight conectado al conector I cuadrado C](../../../../../translated_images/es/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programar el sensor Time of Flight

Ahora se puede programar la Raspberry Pi para que use el sensor Time of Flight conectado.

### Tarea: programar el sensor Time of Flight

Programa el dispositivo.

1. Enciende la Pi y espera a que arranque.

1. Abre el `fruit-quality-detector` código en VS Code, directamente en la Pi o conectándote mediante la extensión Remote SSH.

1. Instala el paquete Pip rpi-vl53l0x, un paquete de Python que interactúa con un sensor de distancia Time-of-Flight VL53L0X. Instálalo con este comando pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Crea un archivo nuevo en este proyecto llamado `distance-sensor.py`.

    > 💁 Una forma sencilla de simular varios dispositivos IoT es crear un archivo Python distinto para cada uno y ejecutarlos al mismo tiempo.

1. Añade el siguiente código a este archivo:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Esto importa la biblioteca del bus I<sup>2</sup>C de Grove y una biblioteca de sensores para el hardware principal integrado en el sensor Grove Time of Flight.

1. Debajo, añade el siguiente código para acceder al sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Este código declara un sensor de distancia mediante el bus I<sup>2</sup>C de Grove y, a continuación, inicia el sensor.

1. Por último, añade un bucle infinito para leer las distancias:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Este código espera a que haya un valor listo para leerse del sensor y, después, lo imprime en la consola.

1. Ejecuta este código.

    > 💁 No olvides que este archivo se llama `distance-sensor.py`! Asegúrate de ejecutarlo con Python, no `app.py`.

1. Verás las mediciones de distancia en la consola. Coloca objetos cerca del sensor y verás la medición de distancia:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    El telémetro está en la parte posterior del sensor, así que asegúrate de usar el lado correcto para medir la distancia.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/es/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Puedes encontrar este código en la carpeta [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 El programa del sensor de proximidad se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->