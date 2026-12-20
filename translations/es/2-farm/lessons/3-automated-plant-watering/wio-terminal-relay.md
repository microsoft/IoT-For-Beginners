# Controlar un relé - Wio Terminal

En esta parte de la lección, añadirás un relé a tu Wio Terminal, además del sensor de humedad del suelo, y lo controlarás en función del nivel de humedad del suelo.

## Hardware

Wio Terminal necesita un relé.

El relé que usarás es un [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), un relé normalmente abierto (lo que significa que el circuito de salida está abierto o desconectado cuando no se envía ninguna señal al relé) y que puede manejar circuitos de salida de hasta 250 V y 10 A.

Este es un actuador digital, por lo que se conecta a los pines digitales de Wio Terminal. El puerto analógico/digital combinado ya está en uso con el sensor de humedad del suelo, así que este se conecta al otro puerto, que es un puerto combinado I<sub>2</sub>C y digital.

### Conectar el relé

El relé Grove se puede conectar al puerto digital de Wio Terminal.

#### Tarea

Conecta el relé.

![Un relé Grove](../../../../../translated_images/es/grove-relay.d426958ca210fbd0.webp)

1. Inserta un extremo de un cable Grove en el conector del relé. Solo encaja en una orientación.

1. Con Wio Terminal desconectado del ordenador o de otra fuente de alimentación, conecta el otro extremo del cable Grove al conector Grove del lado izquierdo de Wio Terminal, mirando la pantalla. Deja el sensor de humedad del suelo conectado al conector del lado derecho.

![El relé Grove conectado al conector del lado izquierdo y el sensor de humedad del suelo conectado al conector del lado derecho](../../../../../translated_images/es/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Inserta el sensor de humedad del suelo en la tierra, si aún no lo hiciste en la lección anterior.

## Programar el relé

Ahora se puede programar Wio Terminal para que use el relé conectado.

### Tarea

Programa el dispositivo.

1. Abre el `soil-moisture-sensor` proyecto de la lección anterior en VS Code si aún no está abierto. Añadirás contenido a este proyecto.

2. No hay ninguna biblioteca para este actuador: es un actuador digital que se controla con una señal alta o baja. Para encenderlo, envía una señal alta al pin (3,3 V), y para apagarlo, envía una señal baja (0 V). Puedes hacerlo con la función integrada de Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Para empezar, añade lo siguiente al final de la `setup` función para configurar el puerto combinado I<sub>2</sub>C/y digital como pin de salida para enviar un voltaje al relé:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` es el número de puerto del puerto combinado I<sub>2</sub>C/y digital.

1. Para comprobar que el relé funciona, añade lo siguiente a la `loop` función, debajo de la última `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    El código escribe una señal alta en el pin al que está conectado el relé para encenderlo, espera 500 ms (medio segundo)y luego escribe una señal baja para apagar el relé.

1. Compila y carga el código en Wio Terminal.

1. Una vez cargado, el relé se encenderá y apagará cada 10 segundos, con un retraso de medio segundo entre el encendido y el apagado. Oirás cómo el relé hace clic al encenderse y luego al apagarse. Se encenderá un LED de la placa Grove cuando el relé esté encendido y se apagará cuando el relé esté apagado.

    ![El relé encendiéndose y apagándose](../../../../../images/relay-turn-on-off.gif)

## Controlar el relé con la humedad del suelo

Ahora que el relé funciona, se puede controlar en respuesta a las lecturas de humedad del suelo.

### Tarea

Controla el relé.

1. Elimina las 3 líneas de código que añadiste para probar el relé. Sustitúyelas por el siguiente código:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Este código comprueba el nivel de humedad del suelo medido por el sensor de humedad del suelo. Si supera 450, enciende el relé; cuando baja de 450, lo apaga.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Compila y carga el código en Wio Terminal.

1. Supervisa el dispositivo mediante el monitor serie. Verás que el relé se enciende o se apaga según el nivel de humedad del suelo. Pruébalo en tierra seca y luego añade agua.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Puedes encontrar este código en la carpeta [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 El programa para controlar un relé con el sensor de humedad del suelo funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->