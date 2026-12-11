# Medir la humedad del suelo - Raspberry Pi

En esta parte de la lección, añadirás un sensor capacitivo de humedad del suelo a tu Raspberry Pi y leerás sus valores.

## Hardware

La Raspberry Pi necesita un sensor capacitivo de humedad del suelo.

El sensor que usarás es un [sensor capacitivo de humedad del suelo](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), que mide la humedad del suelo detectando su capacitancia, una propiedad que cambia a medida que cambia la humedad del suelo. A medida que aumenta la humedad del suelo, disminuye el voltaje.

Este es un sensor analógico, por lo que utiliza un pin analógico y el ADC de 10 bits del Grove Base Hat en la Pi para convertir el voltaje en una señal digital de 1 a 1.023. Luego, esta se envía mediante I<sup>2</sup>C a través de los pines GPIO de la Pi.

### Conectar el sensor de humedad del suelo

El sensor de humedad del suelo Grove se puede conectar a la Raspberry Pi.

#### Tarea: conectar el sensor de humedad del suelo

Conecta el sensor de humedad del suelo.

![Un sensor de humedad del suelo Grove](../../../../../translated_images/es/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Inserta un extremo de un cable Grove en el conector del sensor de humedad del suelo. Solo encaja en una orientación.

1. Con la Raspberry Pi apagada, conecta el otro extremo del cable Grove al conector analógico marcado **A0** en el Grove Base Hat conectado a la Pi. Este conector es el segundo desde la derecha, en la fila de conectores junto a los pines GPIO.

![El sensor de humedad del suelo Grove conectado al conector A0](../../../../../translated_images/es/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Inserta el sensor de humedad del suelo en la tierra. Tiene una «línea de posición máxima»: una línea blanca que cruza el sensor. Inserta el sensor hasta esta línea, pero no la sobrepases.

![El sensor de humedad del suelo Grove en la tierra](../../../../../translated_images/es/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programar el sensor de humedad del suelo

Ahora se puede programar la Raspberry Pi para usar el sensor de humedad del suelo conectado.

### Tarea: programar el sensor de humedad del suelo

Programa el dispositivo.

1. Enciende la Pi y espera a que arranque

1. Inicia VS Code, directamente en la Pi o conectándote mediante la extensión Remote SSH.

    > ⚠️ Puedes consultar [las instrucciones para configurar e iniciar VS Code en la lección 1 de nightlight si lo necesitas](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. En la terminal, crea una carpeta nueva en el `pi` directorio de inicio del usuario llamada `soil-moisture-sensor`. Crea un archivo en esta carpeta llamado `app.py`.

1. Abre esta carpeta en VS Code

1. Añade el siguiente código al archivo `app.py` para importar algunas bibliotecas necesarias:

    ```python
    import time
    from grove.adc import ADC
    ```

    La `import time` instrucción importa el `time` módulo que se usará más adelante en esta tarea.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Añade el siguiente código debajo para crear una instancia de la clase `ADC` :

    ```python
    adc = ADC()
    ```

1. Añade un bucle infinito que lea datos de este ADC en el pin A0 y escriba el resultado en la consola. Después, este bucle puede esperar 10 segundos entre lecturas.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Ejecuta la aplicación de Python. Verás las mediciones de humedad del suelo escritas en la consola. Añade agua a la tierra o retira el sensor de ella y observa cómo cambia el valor.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    En el resultado de ejemplo anterior, puedes ver cómo disminuye el voltaje al añadir agua.

> 💁 Puedes encontrar este código en la carpeta [de código/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 El programa del sensor de humedad del suelo funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->