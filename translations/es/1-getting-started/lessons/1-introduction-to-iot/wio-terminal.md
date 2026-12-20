# Wio Terminal

El [Wio Terminal de Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) es un microcontrolador compatible con Arduino, con WiFi y algunos sensores y actuadores integrados, además de puertos para añadir más sensores y actuadores mediante un ecosistema de hardware llamado [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Un Wio Terminal de Seeed Studios](../../../../../translated_images/es/wio-terminal.b8299ee16587db9a.webp)

## Configuración

Para usar tu Wio Terminal, tendrás que instalar software gratuito en tu computadora. También tendrás que actualizar el firmware del Wio Terminal antes de poder conectarlo a WiFi.

### Tarea: configuración

Instala el software necesario y actualiza el firmware.

1. Instala Visual Studio Code (VS Code). Este es el editor que usarás para escribir el código de tu dispositivo en C/C++. Consulta la [documentación de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para obtener instrucciones para instalar VS Code.

    > 💁 Otro IDE popular para desarrollar con Arduino es [Arduino IDE](https://www.arduino.cc/en/software). Si ya conoces esta herramienta, puedes usarla en lugar de VS Code y PlatformIO, pero en las lecciones se darán instrucciones basadas en el uso de VS Code.

1. Instala la extensión PlatformIO de VS Code. Esta extensión para VS Code permite programar microcontroladores en C/C++. Consulta la [documentación de la extensión PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) para obtener instrucciones para instalar esta extensión en VS Code. Esta extensión depende de la extensión Microsoft C/C++ para funcionar con código C y C++, y la extensión C/C++ se instala automáticamente al instalar PlatformIO.

1. Conecta tu Wio Terminal a tu computadora. El Wio Terminal tiene un puerto USB-C en la parte inferior, que debe conectarse a un puerto USB de tu computadora. El Wio Terminal incluye un cable USB-C a USB-A, pero si tu computadora solo tiene puertos USB-C, necesitarás un cable USB-C o un adaptador USB-A a USB-C.

1. Sigue las instrucciones de la [documentación WiFi Overview de la wiki de Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) para configurar tu Wio Terminal y actualizar el firmware.

## Hola, mundo

Al comenzar a usar un nuevo lenguaje de programación o una nueva tecnología, es tradicional crear una aplicación «Hello World»: una aplicación pequeña que muestra algo como el texto `"Hello World"` para demostrar que todas las herramientas están configuradas correctamente.

La aplicación Hello World para Wio Terminal te permitirá comprobar que Visual Studio Code está instalado correctamente con PlatformIO y configurado para desarrollar con microcontroladores.

### Crea un proyecto de PlatformIO

El primer paso es crear un proyecto nuevo con PlatformIO configurado para Wio Terminal.

#### Tarea: crear un proyecto de PlatformIO

Crea el proyecto de PlatformIO.

1. Conecta el Wio Terminal a tu computadora

1. Inicia VS Code

1. El icono de PlatformIO estará en la barra de menú lateral:

    ![La opción de menú PlatformIO](../../../../../translated_images/es/vscode-platformio-menu.297be26b9733e5c4.webp)

    Selecciona este elemento del menú y, a continuación, selecciona *Inicio de PIO -> Abrir*

    ![La opción Abrir de PlatformIO](../../../../../translated_images/es/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. En la pantalla de bienvenida, selecciona el botón **+ Nuevo proyecto** button

    ![El botón para crear un proyecto nuevo](../../../../../translated_images/es/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Configura el proyecto en el *Asistente para proyectos*:

    1. Ponle un nombre al proyecto `nightlight`

    1. En el menú desplegable *Placa* , escribe `WIO` para filtrar las placas y selecciona *Seeeduino Wio Terminal*

    1. Deja *Framework* como *Arduino*

    1. Deja marcada la casilla *Usar ubicación predeterminada* o desmárcala y selecciona una ubicación para tu proyecto

    1. Selecciona el botón **Finalizar** button

    ![El asistente para proyectos completado](../../../../../translated_images/es/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO descargará los componentes que necesita para compilar código para Wio Terminal y crear tu proyecto. Esto puede tardar unos minutos.

### Explora el proyecto de PlatformIO

El explorador de VS Code mostrará varios archivos y carpetas creados por el asistente de PlatformIO.

#### Carpetas

* `.pio` : esta carpeta contiene datos temporales que necesita PlatformIO, como bibliotecas o código compilado. Se vuelve a crear automáticamente si se elimina, y no es necesario añadirla al control de código fuente si compartes tu proyecto en sitios como GitHub.
* `.vscode` : esta carpeta contiene la configuración que usan PlatformIO y VS Code. Se vuelve a crear automáticamente si se elimina, y no es necesario añadirla al control de código fuente si compartes tu proyecto en sitios como GitHub.
* `include` : esta carpeta es para los archivos de encabezado externos que se necesitan al añadir bibliotecas adicionales al código. No usarás esta carpeta en ninguna de estas lecciones.
* `lib` : esta carpeta es para las bibliotecas externas que quieras llamar desde tu código. No usarás esta carpeta en ninguna de estas lecciones.
* `src` : esta carpeta contiene el código fuente principal de tu aplicación. Al principio, contendrá un solo archivo: `main.cpp`.
* `test` : esta carpeta es donde colocarías las pruebas unitarias de tu código

#### Archivos

* `main.cpp` : este archivo de la carpeta `src` contiene el punto de entrada de tu aplicación. Abre este archivo y contendrá el siguiente código:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Cuando se inicia el dispositivo, el framework Arduino ejecuta la función `setup` una vez y, después, ejecuta repetidamente la función `loop` hasta que se apaga el dispositivo.

* `.gitignore` : este archivo enumera los archivos y directorios que se deben ignorar al añadir tu código al control de código fuente de git, por ejemplo, al subirlo a un repositorio en GitHub.

* `platformio.ini` : este archivo contiene la configuración de tu dispositivo y aplicación. Abre este archivo y contendrá el siguiente código:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    La sección `[env:seeed_wio_terminal]` contiene la configuración de Wio Terminal. Puedes tener varias secciones `env` para compilar tu código para distintas placas.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` define el hardware que usa Wio Terminal (un microcontrolador basado en ATSAMD51)
  * `board = seeed_wio_terminal` define el tipo de placa del microcontrolador (Wio Terminal)
  * `framework = arduino` define que este proyecto usa el framework Arduino.

### Escribe la aplicación Hello World

Ya puedes escribir la aplicación Hello World.

#### Tarea: escribir la aplicación Hello World

Escribe la aplicación Hello World.

1. Abre el archivo `main.cpp` en VS Code

1. Cambia el código para que coincida con lo siguiente:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    La función `setup` inicializa una conexión al puerto serie; en este caso, el puerto USB que se usa para conectar Wio Terminal a tu computadora. El parámetro `9600` es la [velocidad en baudios](https://wikipedia.org/wiki/Symbol_rate) (también conocida como tasa de símbolos), o la velocidad a la que se enviarán los datos por el puerto serie, en bits por segundo. Este valor indica que se envían 9600 bits (0 y 1) de datos por segundo. Luego, espera a que el puerto serie esté listo.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Pon tu Wio Terminal en modo de carga. Tendrás que hacerlo cada vez que cargues código nuevo en el dispositivo:

    1. Baja el interruptor de encendido dos veces rápidamente; volverá a la posición de encendido cada vez.

    1. Comprueba que el LED de estado azul situado a la derecha del puerto USB esté pulsando.
    
    [![Un video que muestra cómo poner Wio Terminal en modo de carga](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Haz clic en la imagen de arriba para ver un video que muestra cómo hacerlo.

1. Compila y carga el código en Wio Terminal

    1. Abre la paleta de comandos de VS Code

    1. Escribe `PlatformIO Upload` para buscar la opción de carga y selecciona *PlatformIO: Upload*

        ![La opción de carga de PlatformIO en la paleta de comandos](../../../../../translated_images/es/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO compilará automáticamente el código si es necesario antes de cargarlo.

    1. El código se compilará y se cargará en Wio Terminal

        > 💁 Si usas macOS, aparecerá una notificación sobre *DISK NOT EJECTED PROPERLY* . Esto se debe a que Wio Terminal se monta como una unidad durante el proceso de grabación y se desconecta cuando se escribe el código compilado en el dispositivo. Puedes ignorar esta notificación.

    ⚠️ Si aparecen errores que indican que el puerto de carga no está disponible, primero asegúrate de que Wio Terminal esté conectado a tu computadora y encendido con el interruptor situado en el lado izquierdo de la pantalla, y de que esté en modo de carga. La luz verde de la parte inferior debería estar encendida y la luz azul debería estar pulsando. Si el error persiste, baja de nuevo el interruptor de encendido/apagado dos veces rápidamente para forzar Wio Terminal a entrar en modo de carga y vuelve a intentar cargar el programa.

PlatformIO tiene un Monitor serie que puede supervisar los datos enviados por el cable USB desde Wio Terminal. Esto te permite supervisar los datos que envía el comando `Serial.println("Hello World");` .

1. Abre la paleta de comandos de VS Code

1. Escribe `PlatformIO Serial` para buscar la opción Monitor serie y selecciona *PlatformIO: Serial Monitor*

    ![La opción Monitor serie de PlatformIO en la paleta de comandos](../../../../../translated_images/es/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Se abrirá un terminal nuevo y los datos enviados por el puerto serie se mostrarán en él:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` se mostrará en el monitor serie cada 5 segundos.

> 💁 Puedes encontrar este código en la carpeta [de código/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Tu programa «Hello World» funcionó!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->