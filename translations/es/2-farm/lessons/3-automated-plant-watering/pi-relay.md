# Controlar un relé - Raspberry Pi

En esta parte de la lección, agregarás un relé a tu Raspberry Pi, además del sensor de humedad del suelo, y lo controlarás según el nivel de humedad del suelo.

## Hardware

La Raspberry Pi necesita un relé.

El relé que usarás es un [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), un relé normalmente abierto (lo que significa que el circuito de salida está abierto o desconectado cuando no se envía ninguna señal al relé) que puede manejar circuitos de salida de hasta 250 V y 10 A.

Este es un actuador digital, por lo que se conecta a un pin digital del Grove Base Hat.

### Conectar el relé

El relé Grove se puede conectar a la Raspberry Pi.

#### Tarea

Conecta el relé.

![Un relé Grove](../../../../../translated_images/es/grove-relay.d426958ca210fbd0.webp)

1. Inserta un extremo de un cable Grove en la toma del relé. Solo se puede insertar en una orientación.

1. Con la Raspberry Pi apagada, conecta el otro extremo del cable Grove a la toma digital marcada como **D5** en el Grove Base Hat conectado a la Pi. Esta toma es la segunda desde la izquierda, en la fila de tomas junto a los pines GPIO. Deja el sensor de humedad del suelo conectado a la toma **A0** .

![El relé Grove conectado a la toma D5 y el sensor de humedad del suelo conectado a la toma A0](../../../../../translated_images/es/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Inserta el sensor de humedad del suelo en la tierra, si aún no lo hiciste en la lección anterior.

## Programar el relé

Ahora se puede programar la Raspberry Pi para que use el relé conectado.

### Tarea

Programa el dispositivo.

1. Enciende la Pi y espera a que arranque

1. Abre el proyecto `soil-moisture-sensor` de la lección anterior en VS Code, si aún no está abierto. Vas a agregar código a este proyecto.

1. Agrega el siguiente código al archivo `app.py` debajo de las importaciones existentes:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Esta instrucción importa la clase `GroveRelay` de las bibliotecas Grove Python para interactuar con el relé Grove.

1. Agrega el siguiente código debajo de la declaración de la clase `ADC` para crear una instancia `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Esto crea un relé usando el pin **D5**, , el pin digital al que conectaste el relé.

1. Para probar que el relé funciona, agrega lo siguiente al `while True:` bucle:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    El código enciende el relé, espera 0,5 segundos y luego lo apaga.

1. Ejecuta la aplicación de Python. El relé se encenderá y apagará cada 10 segundos, con una pausa de medio segundo entre el encendido y el apagado. Oirás cómo el relé hace clic al encenderse y luego al apagarse. Un LED de la placa Grove se encenderá cuando el relé esté activado y se apagará cuando el relé esté desactivado.

    ![El relé encendiéndose y apagándose](../../../../../images/relay-turn-on-off.gif)

## Controlar el relé con la humedad del suelo

Ahora que el relé funciona, se puede controlar en respuesta a las lecturas de humedad del suelo.

### Tarea

Controla el relé.

1. Elimina las 3 líneas de código que agregaste para probar el relé. Reemplázalas con el siguiente código:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Este código comprueba el nivel de humedad del suelo que detecta el sensor. Si supera 450, enciende el relé y lo apaga cuando baja de 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Ejecuta la aplicación de Python. Verás que el relé se enciende o se apaga según el nivel de humedad del suelo. Pruébalo con tierra seca y luego agrégale agua.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Puedes encontrar este código en la carpeta [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 ¡Tu programa para controlar un relé con el sensor de humedad del suelo funcionó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->