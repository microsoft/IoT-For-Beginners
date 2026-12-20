# Leer datos GPS - Wio Terminal

En esta parte de la lección, añadirás un sensor GPS a tu Wio Terminal y leerás los valores que proporciona.

## Hardware

El Wio Terminal necesita un sensor GPS.

El sensor que usarás es un [sensor GPS Grove Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Este sensor puede conectarse a varios sistemas GPS para obtener una ubicación rápida y precisa. El sensor consta de 2 partes: el sistema electrónico principal del sensor y una antena externa conectada mediante un cable fino para captar las ondas de radio de los satélites.

Este es un sensor UART, por lo que envía datos GPS mediante UART.

### Conectar el sensor GPS

El sensor GPS Grove se puede conectar al Wio Terminal.

#### Tarea: conectar el sensor GPS

Conecta el sensor GPS.

![Un sensor GPS Grove](../../../../../translated_images/es/grove-gps-sensor.247943bf69b03f0d.webp)

1. Inserta un extremo de un cable Grove en el conector del sensor GPS. Solo encaja en una orientación.

1. Con el Wio Terminal desconectado del ordenador o de otra fuente de alimentación, conecta el otro extremo del cable Grove al conector Grove del lado izquierdo del Wio Terminal, mirando la pantalla. Este es el conector más cercano al botón de encendido.

    ![El sensor GPS Grove conectado al conector del lado izquierdo](../../../../../translated_images/es/wio-gps-sensor.19fd52b81ce58095.webp)

1. Coloca el sensor GPS de modo que la antena acoplada tenga visibilidad del cielo, idealmente junto a una ventana abierta o en el exterior. Es más fácil obtener una señal clara si no hay nada que obstruya la antena.

1. Ahora puedes conectar el Wio Terminal al ordenador.

1. El sensor GPS tiene 2 LED: uno azul que parpadea cuando se transmiten datos y uno verde que parpadea cada segundo cuando se reciben datos de los satélites. Asegúrate de que el LED azul parpadee al encender el Wio Terminal. Al cabo de unos minutos, el LED verde parpadeará; si no lo hace, quizá tengas que cambiar la posición de la antena.

## Programar el sensor GPS

Ahora se puede programar el Wio Terminal para que use el sensor GPS conectado.

### Tarea: programar el sensor GPS

Programa el dispositivo.

1. Crea un proyecto nuevo de Wio Terminal con PlatformIO. Llama a este proyecto `gps-sensor`. Añade código a la `setup` función para configurar el puerto serie.

1. Añade la siguiente directiva include al principio del `main.cpp` archivo. Esto incluye un archivo de encabezado con funciones para configurar el puerto Grove izquierdo para UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Debajo, añade la siguiente línea de código para declarar una conexión de puerto serie al puerto UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Debes añadir código para redirigir algunos controladores de señales internos a este puerto serie. Añade el siguiente código debajo de la `Serial3` declaración:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. En la `setup` función, debajo de donde se configura el puerto `Serial` , configura el puerto serie UART con el siguiente código:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Debajo de este código, en la `setup` función, añade el siguiente código para conectar el pin Grove al puerto serie:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Añade la siguiente función antes de la `loop` función para enviar los datos GPS al monitor serie:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. En la `loop` función, añade el siguiente código para leer del puerto serie UART e imprimir la salida en el monitor serie:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Este código lee del puerto serie UART. La `readStringUntil` función lee hasta encontrar un carácter terminador, en este caso, un salto de línea. De este modo se leerá una sentencia NMEA completa (Las sentencias NMEA terminan con un carácter de salto de línea). Mientras se puedan leer datos del puerto serie UART, se leen y se envían al monitor serie mediante la `printGPSData` función. Cuando ya no se puedan leer más datos, la `loop` espera 1 segundo (1.000 ms).

1. Compila y carga el código en el Wio Terminal.

1. Una vez cargado, puedes supervisar los datos GPS con el monitor serie.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Puedes encontrar este código en la carpeta [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 El programa del sensor GPS se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->