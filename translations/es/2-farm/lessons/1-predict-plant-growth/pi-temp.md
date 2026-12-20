# Medir la temperatura - Raspberry Pi

En esta parte de la lección, añadirás un sensor de temperatura a tu Raspberry Pi.

## Hardware

El sensor que usarás es un [sensor de humedad y temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), que combina 2 sensores en un solo paquete. Es bastante popular, y hay varios sensores disponibles comercialmente que combinan temperatura, humedad y, a veces, presión atmosférica. El componente del sensor de temperatura es un termistor de coeficiente de temperatura negativo (NTC) , un termistor cuya resistencia disminuye a medida que aumenta la temperatura.

Este es un sensor digital, por lo que tiene un ADC integrado para generar una señal digital con los datos de temperatura y humedad que puede leer el microcontrolador.

### Conectar el sensor de temperatura

El sensor de temperatura Grove se puede conectar a la Raspberry Pi.

#### Tarea

Conecta el sensor de temperatura

![Un sensor de temperatura Grove](../../../../../translated_images/es/grove-dht11.07f8eafceee17004.webp)

1. Inserta un extremo de un cable Grove en el conector del sensor de humedad y temperatura. Solo se puede insertar en una orientación.

1. Con la Raspberry Pi apagada, conecta el otro extremo del cable Grove al conector digital marcado **D5** en la placa Grove Base conectada a la Pi. Este conector es el segundo empezando por la izquierda, en la fila de conectores junto a los pines GPIO.

![El sensor de temperatura Grove conectado al conector A0](../../../../../translated_images/es/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programar el sensor de temperatura

Ahora se puede programar el dispositivo para que use el sensor de temperatura conectado.

### Tarea

Programa el dispositivo.

1. Enciende la Pi y espera a que arranque

1. Inicia VS Code directamente en la Pi o conéctate mediante la extensión Remote SSH.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para configurar e iniciar VS Code en la lección 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Desde la terminal, crea una carpeta nueva en el `pi` directorio de inicio del usuario llamada `temperature-sensor`. Crea un archivo en esta carpeta llamado `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Abre esta carpeta en VS Code

1. Para usar el sensor de temperatura y humedad, es necesario instalar un paquete Pip adicional. En la Terminal de VS Code, ejecuta el siguiente comando para instalar este paquete Pip en la Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Añade el siguiente código al archivo `app.py` para importar las bibliotecas necesarias:

    ```python
    import time
    from seeed_dht import DHT
    ```

    La `from seeed_dht import DHT` instrucción importa la `DHT` clase del sensor para interactuar con un sensor de temperatura Grove desde el `seeed_dht` módulo.

1. Añade el siguiente código después del código anterior para crear una instancia de la clase que administra el sensor de temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Esto declara una instancia de la clase `DHT` que administra el sensor de **D**igital **H**umedad y **T**emperatura. El primer parámetro indica al código que el sensor utilizado es el *DHT11* sensor; la biblioteca que usas admite otras variantes de este sensor. El segundo parámetro indica al código que el sensor está conectado al puerto digital `D5` de la placa Grove Base.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Añade un bucle infinito después del código anterior para consultar el valor del sensor de temperatura e imprimirlo en la consola:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    La llamada a `sensor.read()` devuelve una tupla de humedad y temperatura. Solo necesitas el valor de temperatura, así que se ignora la humedad. Luego, el valor de temperatura se imprime en la consola.

1. Añade una pausa breve de diez segundos al final de `loop` ya que no es necesario comprobar continuamente los niveles de temperatura. Una pausa reduce el consumo de energía del dispositivo.

    ```python
    time.sleep(10)
    ```

1. Desde la Terminal de VS Code, ejecuta lo siguiente para ejecutar tu aplicación de Python:

    ```sh
    python3 app.py
    ```

    Deberías ver los valores de temperatura en la consola. Usa algo para calentar el sensor, como presionarlo con el pulgar o usar un ventilador, para ver cómo cambian los valores:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Puedes encontrar este código en la carpeta [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 El programa del sensor de temperatura funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->