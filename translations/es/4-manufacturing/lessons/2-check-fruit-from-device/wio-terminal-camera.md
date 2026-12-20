# Capturar una imagen - Wio Terminal

En esta parte de la lección, añadirás una cámara a tu Wio Terminal y capturarás imágenes con ella.

## Hardware

El Wio Terminal necesita una cámara.

La cámara que usarás es una [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Es una cámara de 2 megapíxeles basada en el sensor de imagen OV2640. Se comunica mediante una interfaz SPI para capturar imágenes y utiliza I<sup>2</sup>C para configurar el sensor.

## Conectar la cámara

La ArduCam no tiene un conector Grove; en su lugar, se conecta a los buses SPI e I<sup>2</sup>C a través de los pines GPIO del Wio Terminal.

### Tarea: conectar la cámara

Conecta la cámara.

![Un sensor ArduCam](../../../../../translated_images/es/arducam.20e4e4cbb2682965.webp)

1. Los pines de la base de la ArduCam deben conectarse a los pines GPIO del Wio Terminal. Para que te resulte más fácil encontrar los pines correctos, coloca la pegatina de pines GPIO que viene con el Wio Terminal alrededor de los pines:

    ![El Wio Terminal con la pegatina de pines GPIO](../../../../../translated_images/es/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Con cables puente, realiza las siguientes conexiones:

    | Pin de ArduCAM | Pin del Wio Terminal | Descripción                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Selección de chip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Salida del controlador SPI, entrada del periférico |
    | MISO        | 21 (SPI_MISO)    | Entrada del controlador SPI, salida del periférico |
    | SCK         | 23 (SPI_SCLK)    | Reloj serie SPI                        |
    | GND         | 6 (GND)          | Tierra - 0 V                             |
    | VCC         | 4 (5V)           | Alimentación de 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>Datos serie de C              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>Reloj serie de C             |

    ![El Wio Terminal conectado a la ArduCam con cables puente](../../../../../translated_images/es/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Las conexiones GND y VCC proporcionan una alimentación de 5 V a la ArduCam. Funciona a 5 V, a diferencia de los sensores Grove, que funcionan a 3 V. Esta alimentación procede directamente de la conexión USB-C que alimenta el dispositivo.

    > 💁 Para la conexión SPI, las etiquetas de los pines de la ArduCam y los nombres de los pines del Wio Terminal que se usan en el código todavía siguen la convención de nomenclatura antigua. Las instrucciones de esta lección usarán la nueva convención de nomenclatura, excepto cuando los nombres de los pines se utilicen en el código.

1. Ahora puedes conectar el Wio Terminal a tu computadora.

## Programar el dispositivo para conectarlo a la cámara

Ahora se puede programar el Wio Terminal para usar la cámara ArduCAM conectada.

### Tarea: programar el dispositivo para conectarlo a la cámara

1. Crea un proyecto nuevo para Wio Terminal con PlatformIO. Llámalo `fruit-quality-detector`. Añade código en la `setup` función para configurar el puerto serie.

1. Añade código para conectarte a WiFi, con tus credenciales de WiFi en un archivo llamado `config.h`. No olvides añadir las bibliotecas necesarias al `platformio.ini` archivo.

1. La biblioteca ArduCam no está disponible como una biblioteca de Arduino que se pueda instalar desde el `platformio.ini` archivo. En su lugar, tendrás que instalarla desde el código fuente de su página de GitHub. Puedes hacerlo de cualquiera de estas maneras:

    * Clonando el repositorio desde [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Accediendo al repositorio de GitHub en [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) y descargando el código como archivo ZIP desde el botón **Code** .

1. Solo necesitas la carpeta `ArduCAM` de este código. Copia toda la carpeta en la carpeta `lib` de tu proyecto.

    > ⚠️ Debes copiar toda la carpeta, de modo que el código esté en `lib/ArduCam`. No copies solo el contenido de la carpeta `ArduCam` a la carpeta `lib` : copia toda la carpeta.

1. El código de la biblioteca ArduCam funciona con varios tipos de cámara. El tipo de cámara que quieras usar se configura mediante indicadores del compilador; esto mantiene la biblioteca compilada lo más pequeña posible al eliminar el código de las cámaras que no utilizas. Para configurar la biblioteca para la cámara OV2640, añade lo siguiente al final del `platformio.ini` archivo:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Esto establece dos indicadores del compilador:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Añade un archivo de encabezado a la carpeta `src` llamado `camera.h`. Este contendrá el código para comunicarse con la cámara. Añade el siguiente código a este archivo:

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    Este es un código de bajo nivel que configura la cámara mediante las bibliotecas ArduCam y extrae las imágenes cuando es necesario usando el bus SPI. Este código es muy específico para ArduCam, así que por ahora no tienes que preocuparte por cómo funciona.

1. En `main.cpp`, añade el siguiente código debajo de las otras instrucciones `include` para incluir este nuevo archivo y crear una instancia de la clase de cámara:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Esto crea una `Camera` que guarda las imágenes como JPEG con una resolución de 640 por 480. Aunque se admiten resoluciones más altas (de hasta 3280x2464), el clasificador de imágenes funciona con imágenes mucho más pequeñas (de 227x227) así que no hace falta capturar ni enviar imágenes más grandes.

1. Añade el siguiente código debajo para definir una función que configure la cámara:

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    Esta `setupCamera` función comienza configurando el pin de selección de chip SPI (`PIN_SPI_SS`) en alto, convirtiendo al Wio Terminal en el controlador SPI. Luego inicia los buses I<sup>2</sup>C y SPI. Por último, inicializa la clase de cámara, que configura los ajustes del sensor de la cámara y comprueba que todo esté conectado correctamente.

1. Llama a esta función al final de la `setup` función:

    ```cpp
    setupCamera();
    ```

1. Compila y carga este código, y comprueba la salida del monitor serie. Si ves `Error setting up the camera!` comprueba el cableado para asegurarte de que todos los cables conecten los pines correctos de la ArduCam con los pines GPIO correctos del Wio Terminal y de que todos los cables puente estén bien conectados.

## Capturar una imagen

Ahora se puede programar el Wio Terminal para capturar una imagen al pulsar un botón.

### Tarea: capturar una imagen

1. Los microcontroladores ejecutan el código continuamente, así que no es fácil activar algo como tomar una foto sin reaccionar a un sensor. El Wio Terminal tiene botones, por lo que se puede configurar la cámara para activarla con uno de ellos. Añade el siguiente código al final de la `setup` función para configurar el botón C (uno de los tres botones de la parte superior, el más cercano al interruptor de encendido).

    ![El botón C de la parte superior, más cercano al interruptor de encendido](../../../../../translated_images/es/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    El modo de `INPUT_PULLUP` invierte esencialmente una entrada. Por ejemplo, normalmente un botón enviaría una señal baja cuando no se pulsa y una señal alta cuando se pulsa. Cuando se establece en `INPUT_PULLUP`, envían una señal alta cuando no se pulsan y una señal baja cuando se pulsan.

1. Añade una función vacía para responder a la pulsación del botón antes de la `loop` función:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Llama a esta función en el `loop` método cuando se pulse el botón:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    Esta comprobación permite saber si se ha pulsado el botón. Si se ha pulsado, se llama a la función `buttonPressed` y el bucle se pausa durante 2 segundos. Esto da tiempo para soltar el botón y evita que una pulsación prolongada se registre dos veces.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Añade el siguiente código a la `buttonPressed` función:

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    Este código inicia la captura de la cámara llamando a `startCapture`. El hardware de la cámara no devuelve los datos cuando los solicitas; en su lugar, envías una instrucción para empezar a capturar y la cámara trabaja en segundo plano para capturar la imagen, convertirla a JPEG y almacenarla en un búfer local de la propia cámara. La llamada `captureReady` comprueba entonces si la captura de la imagen ha terminado.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Compila y carga este código, y comprueba la salida del monitor serie. Cada vez que pulses el botón C, se capturará una imagen y verás el tamaño de la imagen enviado al monitor serie.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Las distintas imágenes tendrán tamaños diferentes. Se comprimen como JPEG, y el tamaño de un archivo JPEG con una resolución determinada depende de lo que aparezca en la imagen.

> 💁 Puedes encontrar este código en la carpeta [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Has capturado imágenes correctamente con tu Wio Terminal.

## Opcional: verificar las imágenes de la cámara con una tarjeta SD

La forma más fácil de ver las imágenes capturadas por la cámara es guardarlas en una tarjeta SD del Wio Terminal y luego verlas en tu computadora. Haz este paso si tienes una tarjeta microSD de repuesto y una ranura para tarjetas microSD en tu computadora, o un adaptador.

El Wio Terminal solo admite tarjetas microSD de hasta 16 GB. Si tienes una tarjeta SD de mayor capacidad, no funcionará.

### Tarea: verificar las imágenes de la cámara con una tarjeta SD

1. Formatea una tarjeta microSD como FAT32 o exFAT usando las aplicaciones adecuadas de tu computadora (Utilidad de Discos en macOS, Explorador de archivos en Windows o herramientas de línea de comandos en Linux)

1. Inserta la tarjeta microSD en la ranura que está justo debajo del interruptor de encendido. Asegúrate de introducirla hasta el fondo, hasta que haga clic y quede en su sitio. Quizá tengas que empujarla con una uña o una herramienta fina.

1. Añade las siguientes instrucciones include en la parte superior del `main.cpp` archivo:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Añade la siguiente función antes de la `setup` función:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Esto configura la tarjeta SD usando el bus SPI.

1. Llama a esto desde la `setup` función:

    ```cpp
    setupSDCard();
    ```

1. Añade el siguiente código encima de la `buttonPressed` función:

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    Esto define una variable global para el contador de archivos. Se utiliza para los nombres de los archivos de imagen, de modo que se puedan capturar varias imágenes con nombres de archivo incrementales: `1.jpg`, `2.jpg` y así sucesivamente.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Llama a la función `saveToSDCard` desde la función `buttonPressed` . La llamada debe ir **antes de que** se elimine el búfer:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Compila y carga este código, y comprueba la salida del monitor serie. Cada vez que pulses el botón C, se capturará una imagen y se guardará en la tarjeta SD.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. Apaga el dispositivo, expulsa la tarjeta microSD empujándola ligeramente y soltándola; saldrá hacia fuera. Puede que tengas que usar una herramienta fina para hacerlo. Inserta la tarjeta microSD en tu computadora para ver las imágenes.

    ![Una foto de un plátano capturada con la ArduCam](../../../../../translated_images/es/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Es posible que la cámara necesite capturar algunas imágenes para ajustar el balance de blancos. Lo notarás por el color de las imágenes capturadas; las primeras podrían tener colores extraños. Siempre puedes solucionarlo modificando el código para capturar algunas imágenes que se ignoren en la `setup` función.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->