# Medir la humedad del suelo - Wio Terminal

En esta parte de la lección, añadirás un sensor capacitivo de humedad del suelo a tu Wio Terminal y leerás sus valores.

## Hardware

El Wio Terminal necesita un sensor capacitivo de humedad del suelo.

El sensor que usarás es un [sensor capacitivo de humedad del suelo](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), que mide la humedad del suelo detectando su capacitancia, una propiedad que cambia a medida que cambia la humedad del suelo. A medida que aumenta la humedad del suelo, disminuye el voltaje.

Este es un sensor analógico, por lo que se conecta a los pines analógicos del Wio Terminal y usa un ADC integrado para generar un valor de 0 a 1.023.

### Conectar el sensor de humedad del suelo

El sensor de humedad del suelo Grove se puede conectar al puerto analógico/digital configurable del Wio Terminal.

#### Tarea: conectar el sensor de humedad del suelo

Conecta el sensor de humedad del suelo.

![Un sensor de humedad del suelo Grove](../../../../../translated_images/es/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Inserta un extremo de un cable Grove en el conector del sensor de humedad del suelo. Solo se puede insertar en una posición.

1. Con el Wio Terminal desconectado de la computadora o de cualquier otra fuente de alimentación, conecta el otro extremo del cable Grove al conector Grove del lado derecho del Wio Terminal, mirando la pantalla. Es el conector más alejado del botón de encendido.

![El sensor de humedad del suelo Grove conectado al conector derecho](../../../../../translated_images/es/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Inserta el sensor de humedad del suelo en la tierra. Tiene una «línea de posición máxima»: una línea blanca que atraviesa el sensor. Inserta el sensor hasta esta línea, pero no más allá.

![El sensor de humedad del suelo Grove en la tierra](../../../../../translated_images/es/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Ahora puedes conectar el Wio Terminal a la computadora.

## Programar el sensor de humedad del suelo

Ahora puedes programar el Wio Terminal para que use el sensor de humedad del suelo conectado.

### Tarea: programar el sensor de humedad del suelo

Programa el dispositivo.

1. Crea un proyecto nuevo para Wio Terminal con PlatformIO. Llama a este proyecto `soil-moisture-sensor`. Añade código en la `setup` función para configurar el puerto serie.

    > ⚠️ Puedes consultar [las instrucciones para crear un proyecto de PlatformIO en el proyecto 1, lección 1, si es necesario](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. No hay una biblioteca para este sensor; en su lugar, puedes leer el pin analógico mediante la función integrada de Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . Empieza por configurar el pin analógico como entrada para poder leer sus valores; para ello, añade lo siguiente a la `setup` función.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Esto configura el `A0` pin, el pin analógico combinado/digital, como pin de entrada desde el que se puede leer el voltaje.

1. Añade lo siguiente a la `loop` función para leer el voltaje de este pin:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Debajo de este código, añade el siguiente código para imprimir el valor en el puerto serie:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Por último, añade un retardo de 10 segundos al final:

    ```cpp
    delay(10000);
    ```

1. Compila y carga el código en el Wio Terminal.

    > ⚠️ Puedes consultar [las instrucciones para crear un proyecto de PlatformIO en el proyecto 1, lección 1, si es necesario](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Una vez cargado, puedes supervisar la humedad del suelo con el monitor serie. Añade agua a la tierra o saca el sensor de la tierra, y observa cómo cambia el valor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    En el resultado de ejemplo anterior, puedes ver cómo disminuye el voltaje al añadir agua.

> 💁 Puedes encontrar este código en la carpeta [código/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) carpeta.

😀 ¡El programa del sensor de humedad del suelo funcionó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->