# Detectar proximidad - Wio Terminal

En esta parte de la lección, añadirás un sensor de proximidad a tu Wio Terminal y leerás la distancia que detecte.

## Hardware

Wio Terminal necesita un sensor de proximidad.

El sensor que usarás es un [sensor de distancia Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Este sensor utiliza un módulo de medición láser para detectar distancias. Tiene un alcance de 10 mm a 2000 mm (1 cm - 2 m), y proporciona valores bastante precisos dentro de ese rango. Para distancias superiores a 1000 mm, indica 8109 mm.

El telémetro láser se encuentra en la parte posterior del sensor, en el lado opuesto al conector Grove.

Este es un sensor I<sup>2</sup>C.

### Conectar el sensor Time of Flight

El sensor Grove Time of Flight se puede conectar a Wio Terminal.

#### Tarea: conectar el sensor Time of Flight

Conecta el sensor Time of Flight.

![Un sensor Grove Time of Flight](../../../../../translated_images/es/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Inserta un extremo de un cable Grove en el conector del sensor Time of Flight. Solo encaja en una orientación.

1. Con Wio Terminal desconectado de la computadora o de otra fuente de alimentación, conecta el otro extremo del cable Grove al conector Grove del lado izquierdo de Wio Terminal, mirando la pantalla. Es el conector más cercano al botón de encendido. Se trata de un conector combinado digital e I<sup>2</sup>C.

![El sensor Grove Time of Flight conectado al conector izquierdo](../../../../../translated_images/es/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Ahora puedes conectar Wio Terminal a la computadora.

## Programar el sensor Time of Flight

Ahora se puede programar Wio Terminal para que utilice el sensor Time of Flight conectado.

### Tarea: programar el sensor Time of Flight

1. Crea un proyecto nuevo de Wio Terminal con PlatformIO. Llama a este proyecto `distance-sensor`. Añade código en la `setup` función para configurar el puerto serie.

1. Añade una dependencia de biblioteca para la biblioteca del sensor de distancia Seeed Grove Time of Flight al archivo `platformio.ini` del proyecto:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. En `main.cpp`, añade lo siguiente debajo de las directivas include existentes para declarar una instancia de la `Seeed_vl53l0x` clase con la que interactuar con el sensor Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Añade lo siguiente al final de la `setup` función para inicializar el sensor:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. En la `loop` función, lee un valor del sensor:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Este código inicializa una estructura de datos para leer los datos y, a continuación, la pasa al `PerformSingleRangingMeasurement` método, donde se completará con la medición de distancia.

1. Debajo, escribe la medición de distancia y luego espera 1 segundo:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Compila, carga y ejecuta este código. Podrás ver las mediciones de distancia en el monitor serie. Coloca objetos cerca del sensor y verás la medición de distancia:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    El telémetro se encuentra en la parte posterior del sensor, así que asegúrate de usar el lado correcto para medir la distancia.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/es/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Puedes encontrar este código en la carpeta [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 El programa del sensor de proximidad se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->