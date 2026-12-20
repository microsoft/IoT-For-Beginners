# Controlar un relé - Hardware IoT virtual

En esta parte de la lección, añadirás un relé a tu dispositivo IoT virtual, además del sensor de humedad del suelo, y lo controlarás en función del nivel de humedad del suelo.

## Hardware virtual

El dispositivo IoT virtual utilizará un relé Grove simulado. Así, este laboratorio será igual que si usaras una Raspberry Pi con un relé Grove físico.

En un dispositivo IoT físico, el relé sería normalmente abierto (lo que significa que el circuito de salida está abierto o desconectado cuando no se envía ninguna señal al relé). Un relé como este puede manejar circuitos de salida de hasta 250 V y 10 A.

### Añadir el relé a CounterFit

Para usar un relé virtual, debes añadirlo a la aplicación CounterFit

#### Tarea

Añade el relé a la aplicación CounterFit.

1. Abre el `soil-moisture-sensor` proyecto de la lección anterior en VS Code si aún no está abierto. Añadirás contenido a este proyecto.

1. Asegúrate de que la aplicación web CounterFit esté en ejecución

1. Crea un relé:

    1. En el cuadro *Crear actuador* del panel *Actuadores* , despliega el cuadro *Tipo de actuador* y selecciona *Relé*.

    1. Establece el *Pin* en *5*

    1. Selecciona el botón **Añadir** para crear el relé en el pin 5

    ![La configuración del relé](../../../../../translated_images/es/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Se creará el relé y aparecerá en la lista de actuadores.

    ![El relé creado](../../../../../translated_images/es/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programar el relé

Ahora se puede programar la aplicación del sensor de humedad del suelo para que use el relé virtual.

### Tarea

Programa el dispositivo virtual.

1. Abre el `soil-moisture-sensor` proyecto de la lección anterior en VS Code si aún no está abierto. Añadirás contenido a este proyecto.

1. Añade el siguiente código al `app.py` archivo, debajo de las importaciones existentes:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Esta instrucción importa el `GroveRelay` de las bibliotecas de compatibilidad de Grove para interactuar con el relé Grove virtual.

1. Añade el siguiente código debajo de la declaración de la `ADC` clase para crear una instancia de `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Esto crea un relé usando el pin **5**, , el pin al que conectaste el relé.

1. Para comprobar que el relé funciona, añade lo siguiente al `while True:` bucle:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    El código enciende el relé, espera 0,5 segundos y luego lo apaga.

1. Ejecuta la aplicación de Python. El relé se encenderá y apagará cada 10 segundos, con un retraso de medio segundo entre el encendido y el apagado. Verás cómo el relé virtual de la aplicación CounterFit se cierra y se abre cuando el relé se enciende y se apaga.

    ![El relé virtual encendiéndose y apagándose](../../../../../images/virtual-relay-turn-on-off.gif)

## Controlar el relé según la humedad del suelo

Ahora que el relé funciona, se puede controlar en respuesta a las lecturas de humedad del suelo.

### Tarea

Controla el relé.

1. Elimina las 3 líneas de código que añadiste para probar el relé. Sustitúyelas por el siguiente código:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Este código comprueba el nivel de humedad del suelo que indica el sensor. Si supera 450, enciende el relé; si baja de 450, lo apaga.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Ejecuta la aplicación de Python. Verás que el relé se enciende o se apaga según los niveles de humedad del suelo. Cambia el *Valor* o la configuración *Aleatoria* del sensor de humedad del suelo para ver cómo cambia el valor.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Puedes encontrar este código en la carpeta [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 ¡Has creado correctamente un programa en el que el sensor virtual de humedad del suelo controla un relé!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->