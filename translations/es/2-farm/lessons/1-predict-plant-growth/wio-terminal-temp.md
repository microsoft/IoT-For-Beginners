# Medir la temperatura - Wio Terminal

En esta parte de la lección, añadirá un sensor de temperatura a su Wio Terminal y leerá los valores de temperatura.

## Hardware

El Wio Terminal necesita un sensor de temperatura.

El sensor que usará es un [sensor de humedad y temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), que combina 2 sensores en un solo componente. Es bastante popular; hay varios sensores disponibles comercialmente que combinan temperatura, humedad y, a veces, presión atmosférica. El componente del sensor de temperatura es un termistor de coeficiente de temperatura negativo (NTC) , un termistor cuya resistencia disminuye a medida que aumenta la temperatura.

Este es un sensor digital, por lo que tiene un ADC integrado que genera una señal digital con los datos de temperatura y humedad que puede leer el microcontrolador.

### Conectar el sensor de temperatura

El sensor de temperatura Grove se puede conectar al puerto digital del Wio Terminal.

#### Tarea: conectar el sensor de temperatura

Conecte el sensor de temperatura.

![Un sensor de temperatura Grove](../../../../../translated_images/es/grove-dht11.07f8eafceee17004.webp)

1. Inserte un extremo de un cable Grove en el conector del sensor de humedad y temperatura. Solo se puede insertar en una orientación.

1. Con el Wio Terminal desconectado de la computadora o de otra fuente de alimentación, conecte el otro extremo del cable Grove al conector Grove del lado derecho del Wio Terminal, visto de frente a la pantalla. Este es el conector más alejado del botón de encendido.

![El sensor de temperatura Grove conectado al conector del lado derecho](../../../../../translated_images/es/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programar el sensor de temperatura

Ahora se puede programar el Wio Terminal para que utilice el sensor de temperatura conectado.

### Tarea: programar el sensor de temperatura

Programe el dispositivo.

1. Cree un proyecto completamente nuevo de Wio Terminal con PlatformIO. Llame a este proyecto `temperature-sensor`. Añada código en la `setup` función para configurar el puerto serie.

    > ⚠️ Puede consultar [las instrucciones para crear un proyecto de PlatformIO en el proyecto 1, lección 1, si es necesario](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Añada una dependencia de biblioteca para la biblioteca Seeed Grove Humidity and Temperature sensor al archivo del proyecto `platformio.ini` archivo:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Puede consultar [las instrucciones para añadir bibliotecas a un proyecto de PlatformIO en el proyecto 1, lección 4, si es necesario](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Añada las siguientes `#include` directivas en la parte superior del archivo, debajo de las existentes `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Esto importa los archivos necesarios para interactuar con el sensor. El archivo de encabezado `DHT.h` contiene el código del propio sensor, y añadir el archivo de encabezado `SPI.h` garantiza que el código necesario para comunicarse con el sensor se vincule al compilar la aplicación.

1. Antes de la`setup` función, declare el sensor DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Esto declara una instancia de la clase `DHT` que gestiona el sensor de **D**igital **H**umedad y **T**emperatura. Está conectado al puerto `D0`, el conector Grove del lado derecho del Wio Terminal. El segundo parámetro indica al código qué sensor se está utilizando: el sensor *DHT11* ; la biblioteca que está utilizando admite otras variantes de este sensor.

1. En la `setup` función, añada código para configurar la conexión serie:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Al final de la `setup` función, después de la última `delay`, añada una llamada para iniciar el sensor DHT:

    ```cpp
    dht.begin();
    ```

1. En la `loop` función, añada código para llamar al sensor e imprimir la temperatura en el puerto serie:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Este código declara una matriz vacía de 2 números de punto flotante y la pasa a la llamada a `readTempAndHumidity` en la instancia `DHT` . Esta llamada llena la matriz con 2 valores: la humedad se almacena en el elemento 0 de la matriz (recuerde que en C++ las matrices empiezan en 0, así que el elemento 0 es el «primer» elemento de la matriz), y la temperatura se almacena en el elemento 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Compile y cargue el código en el Wio Terminal.

    > ⚠️ Puede consultar [las instrucciones para crear un proyecto de PlatformIO en el proyecto 1, lección 1, si es necesario](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Una vez cargado, puede supervisar la temperatura con el monitor serie:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Puede encontrar este código en la carpeta [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 El programa del sensor de temperatura se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->