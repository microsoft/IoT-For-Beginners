# Capturar audio - Wio Terminal

En esta parte de la lección, escribirás código para capturar audio en tu Wio Terminal. La captura de audio se controlará con uno de los botones de la parte superior del Wio Terminal.

## Programar el dispositivo para capturar audio

Puedes capturar audio del micrófono usando código C++. El Wio Terminal solo tiene 192 KB de RAM, cantidad insuficiente para capturar más de un par de segundos de audio. También tiene 4 MB de memoria flash, que puedes usar en su lugar para guardar el audio capturado.

El micrófono integrado captura una señal analógica, que se convierte en una señal digital que el Wio Terminal puede usar. Al capturar audio, los datos deben capturarse en el momento adecuado; por ejemplo, para capturar audio a 16 KHz, el audio debe capturarse exactamente 16 000 veces por segundo, con intervalos iguales entre cada muestra. En lugar de usar tu código para hacerlo, puedes usar el controlador de acceso directo a memoria (DMAC). Se trata de un circuito que puede capturar una señal de algún lugar y escribirla en la memoria sin interrumpir el código que se ejecuta en el procesador.

✅ Obtén más información sobre DMA en la [página de acceso directo a memoria de Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![El audio del micrófono llega a un ADC y luego al DMAC. Este escribe en un búfer. Cuando el búfer está lleno, se procesa y el DMAC escribe en un segundo búfer](../../../../../translated_images/es/dmac-adc-buffers.4509aee49145c90b.webp)

El DMAC puede capturar audio del ADC a intervalos fijos, por ejemplo, 16 000 veces por segundo para audio de 16 KHz. Puede escribir los datos capturados en un búfer de memoria preasignado y, cuando este se llena, ponerlo a disposición de tu código para que lo procese. Usar esta memoria puede retrasar la captura de audio, pero puedes configurar varios búferes. El DMAC escribe en el búfer 1 y, cuando está lleno, notifica a tu código que procese el búfer 1, mientras el DMAC escribe en el búfer 2. Cuando el búfer 2 está lleno, notifica a tu código y vuelve a escribir en el búfer 1. De este modo, siempre que proceses cada búfer en menos tiempo del que se tarda en llenar uno, no perderás ningún dato.

Una vez capturado cada búfer, se puede escribir en la memoria flash. Para escribir en la memoria flash hay que usar direcciones definidas, especificando dónde escribir y cuántos datos escribir, de forma similar a actualizar una matriz de bytes en la memoria. La memoria flash tiene una granularidad, lo que significa que las operaciones de borrado y escritura dependen de que el tamaño sea fijo y de que esté alineado con ese tamaño. Por ejemplo, si la granularidad es de 4096 bytes y solicitas un borrado en la dirección 4200, se podrían borrar todos los datos desde la dirección 4096 hasta la 8192. Esto significa que, al escribir los datos de audio en la memoria flash, deben estar divididos en bloques del tamaño correcto.

### Tarea: configurar la memoria flash

1. Crea un proyecto nuevo de Wio Terminal con PlatformIO. Llama a este proyecto `smart-timer`. Añade código en la `setup` función para configurar el puerto serie.

1. Añade las siguientes dependencias de bibliotecas al `platformio.ini` archivo para acceder a la memoria flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Abre el `main.cpp` archivo y añade la siguiente directiva include para la biblioteca de memoria flash al principio del archivo:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD significa Serial Flash Universal Driver y es una biblioteca diseñada para funcionar con todos los chips de memoria flash

1. En la `setup` función, añade el siguiente código para configurar la biblioteca de almacenamiento flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Esto repite el proceso hasta que se inicializa la biblioteca SFUD y, a continuación, activa las lecturas rápidas. Se puede acceder a la memoria flash integrada mediante una interfaz periférica serie encolada (QSPI), un tipo de controlador SPI que permite el acceso continuo mediante una cola con un uso mínimo del procesador. Esto acelera la lectura y escritura en la memoria flash.

1. Crea un archivo nuevo en la carpeta `src` llamado `flash_writer.h`.

1. Añade lo siguiente al principio de este archivo:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Esto incluye algunos archivos de encabezado necesarios, incluido el archivo de encabezado de la biblioteca SFUD para interactuar con la memoria flash

1. Define una clase llamada `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. En la sección `private` , añade el siguiente código:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Esto define algunos campos para el búfer que se usará para almacenar datos antes de escribirlos en la memoria flash. Hay una matriz de bytes, `_sfudBuffer`, en la que se escriben los datos; cuando está llena, los datos se escriben en la memoria flash. El campo `_sfudBufferPos` almacena la ubicación actual donde se escribirá en este búfer, y el campo `_sfudBufferWritePos` almacena la ubicación de la memoria flash donde se escribirá. `_flash` es un puntero a la memoria flash en la que se escribirá; algunos microcontroladores tienen varios chips de memoria flash.

1. Añade el siguiente método a la sección `public` para inicializar esta clase:

    ```cpp
    void init()
    {
        _flash = sfud_get_device_table() + 0;
        _sfudBufferSize = _flash->chip.erase_gran;
        _sfudBuffer = new byte[_sfudBufferSize];
        _sfudBufferPos = 0;
        _sfudBufferWritePos = 0;
    }
    ```

    Esto configura la memoria flash del Wio Terminal para escribir en ella y configura los búferes según el tamaño de granularidad de la memoria flash. Esto está en un método `init` en lugar de en un constructor, ya que debe llamarse después de configurar la memoria flash en la función `setup` .

1. Añade el siguiente código a la sección `public` :

    ```cpp
    void writeSfudBuffer(byte b)
    {
        _sfudBuffer[_sfudBufferPos++] = b;
        if (_sfudBufferPos == _sfudBufferSize)
        {
            sfud_erase_write(_flash, _sfudBufferWritePos, _sfudBufferSize, _sfudBuffer);
            _sfudBufferWritePos += _sfudBufferSize;
            _sfudBufferPos = 0;
        }
    }

    void writeSfudBuffer(byte *b, size_t len)
    {
        for (size_t i = 0; i < len; ++i)
        {
            writeSfudBuffer(b[i]);
        }
    }

    void flushSfudBuffer()
    {
        if (_sfudBufferPos > 0)
        {
            sfud_erase_write(_flash, _sfudBufferWritePos, _sfudBufferSize, _sfudBuffer);
            _sfudBufferWritePos += _sfudBufferSize;
            _sfudBufferPos = 0;
        }
    }
    ```

    Este código define métodos para escribir bytes en el sistema de almacenamiento flash. Funciona escribiendo en un búfer en memoria del tamaño adecuado para la memoria flash y, cuando está lleno, se escribe en la memoria flash, borrando los datos existentes en esa ubicación. También hay un método `flushSfudBuffer` para escribir un búfer incompleto, ya que los datos capturados no tendrán un tamaño que sea un múltiplo exacto del tamaño de granularidad, por lo que es necesario escribir la parte final de los datos.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Tarea: configurar la captura de audio

1. Crea un archivo nuevo en la carpeta `src` llamado `config.h`.

1. Añade lo siguiente al principio de este archivo:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Este código configura algunas constantes para la captura de audio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Crea un archivo nuevo en la carpeta `src` llamado `mic.h`.

1. Añade lo siguiente al principio de este archivo:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Esto incluye algunos archivos de encabezado necesarios, incluidos los archivos de encabezado `config.h` y `FlashWriter` .

1. Añade lo siguiente para definir una clase `Mic` que pueda capturar audio del micrófono:

    ```cpp
    class Mic
    {
    public:
        Mic()
        {
            _isRecording = false;
            _isRecordingReady = false;
        }
    
        void startRecording()
        {
            _isRecording = true;
            _isRecordingReady = false;
        }
    
        bool isRecording()
        {
            return _isRecording;
        }
    
        bool isRecordingReady()
        {
            return _isRecordingReady;
        }
    
    private:
        volatile bool _isRecording;
        volatile bool _isRecordingReady;
        FlashWriter _writer;
    };
    
    Mic mic;
    ```

    Por ahora, esta clase solo tiene un par de campos para indicar si se ha iniciado la grabación y si hay una grabación lista para usarse. Cuando se configura el DMAC, este escribe continuamente en búferes de memoria, por lo que el indicador `_isRecording` determina si deben procesarse o ignorarse. El indicador `_isRecordingReady` se establecerá cuando se hayan capturado los 4 segundos de audio requeridos. El campo `_writer` se usa para guardar los datos de audio en la memoria flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Añade el siguiente código a la sección `private` de la clase `Mic` :

    ```cpp
    typedef struct
    {
        uint16_t btctrl;
        uint16_t btcnt;
        uint32_t srcaddr;
        uint32_t dstaddr;
        uint32_t descaddr;
    } dmacdescriptor;

    // Globals - DMA and ADC
    volatile dmacdescriptor _wrb[DMAC_CH_NUM] __attribute__((aligned(16)));
    dmacdescriptor _descriptor_section[DMAC_CH_NUM] __attribute__((aligned(16)));
    dmacdescriptor _descriptor __attribute__((aligned(16)));

    void configureDmaAdc()
    {
        // Configure DMA to sample from ADC at a regular interval (triggered by timer/counter)
        DMAC->BASEADDR.reg = (uint32_t)_descriptor_section;                    // Specify the location of the descriptors
        DMAC->WRBADDR.reg = (uint32_t)_wrb;                                    // Specify the location of the write back descriptors
        DMAC->CTRL.reg = DMAC_CTRL_DMAENABLE | DMAC_CTRL_LVLEN(0xf);           // Enable the DMAC peripheral
        DMAC->Channel[1].CHCTRLA.reg = DMAC_CHCTRLA_TRIGSRC(TC5_DMAC_ID_OVF) | // Set DMAC to trigger on TC5 timer overflow
                                        DMAC_CHCTRLA_TRIGACT_BURST;             // DMAC burst transfer

        _descriptor.descaddr = (uint32_t)&_descriptor_section[1];                    // Set up a circular descriptor
        _descriptor.srcaddr = (uint32_t)&ADC1->RESULT.reg;                           // Take the result from the ADC0 RESULT register
        _descriptor.dstaddr = (uint32_t)_adc_buf_0 + sizeof(uint16_t) * ADC_BUF_LEN; // Place it in the adc_buf_0 array
        _descriptor.btcnt = ADC_BUF_LEN;                                             // Beat count
        _descriptor.btctrl = DMAC_BTCTRL_BEATSIZE_HWORD |                            // Beat size is HWORD (16-bits)
                                DMAC_BTCTRL_DSTINC |                                    // Increment the destination address
                                DMAC_BTCTRL_VALID |                                     // Descriptor is valid
                                DMAC_BTCTRL_BLOCKACT_SUSPEND;                           // Suspend DMAC channel 0 after block transfer
        memcpy(&_descriptor_section[0], &_descriptor, sizeof(_descriptor));          // Copy the descriptor to the descriptor section

        _descriptor.descaddr = (uint32_t)&_descriptor_section[0];                    // Set up a circular descriptor
        _descriptor.srcaddr = (uint32_t)&ADC1->RESULT.reg;                           // Take the result from the ADC0 RESULT register
        _descriptor.dstaddr = (uint32_t)_adc_buf_1 + sizeof(uint16_t) * ADC_BUF_LEN; // Place it in the adc_buf_1 array
        _descriptor.btcnt = ADC_BUF_LEN;                                             // Beat count
        _descriptor.btctrl = DMAC_BTCTRL_BEATSIZE_HWORD |                            // Beat size is HWORD (16-bits)
                                DMAC_BTCTRL_DSTINC |                                    // Increment the destination address
                                DMAC_BTCTRL_VALID |                                     // Descriptor is valid
                                DMAC_BTCTRL_BLOCKACT_SUSPEND;                           // Suspend DMAC channel 0 after block transfer
        memcpy(&_descriptor_section[1], &_descriptor, sizeof(_descriptor));          // Copy the descriptor to the descriptor section

        // Configure NVIC
        NVIC_SetPriority(DMAC_1_IRQn, 0); // Set the Nested Vector Interrupt Controller (NVIC) priority for DMAC1 to 0 (highest)
        NVIC_EnableIRQ(DMAC_1_IRQn);      // Connect DMAC1 to Nested Vector Interrupt Controller (NVIC)

        // Activate the suspend (SUSP) interrupt on DMAC channel 1
        DMAC->Channel[1].CHINTENSET.reg = DMAC_CHINTENSET_SUSP;

        // Configure ADC
        ADC1->INPUTCTRL.bit.MUXPOS = ADC_INPUTCTRL_MUXPOS_AIN12_Val; // Set the analog input to ADC0/AIN2 (PB08 - A4 on Metro M4)
        while (ADC1->SYNCBUSY.bit.INPUTCTRL)
            ;                              // Wait for synchronization
        ADC1->SAMPCTRL.bit.SAMPLEN = 0x00; // Set max Sampling Time Length to half divided ADC clock pulse (2.66us)
        while (ADC1->SYNCBUSY.bit.SAMPCTRL)
            ;                                         // Wait for synchronization
        ADC1->CTRLA.reg = ADC_CTRLA_PRESCALER_DIV128; // Divide Clock ADC GCLK by 128 (48MHz/128 = 375kHz)
        ADC1->CTRLB.reg = ADC_CTRLB_RESSEL_12BIT |    // Set ADC resolution to 12 bits
                            ADC_CTRLB_FREERUN;          // Set ADC to free run mode
        while (ADC1->SYNCBUSY.bit.CTRLB)
            ;                       // Wait for synchronization
        ADC1->CTRLA.bit.ENABLE = 1; // Enable the ADC
        while (ADC1->SYNCBUSY.bit.ENABLE)
            ;                       // Wait for synchronization
        ADC1->SWTRIG.bit.START = 1; // Initiate a software trigger to start an ADC conversion
        while (ADC1->SYNCBUSY.bit.SWTRIG)
            ; // Wait for synchronization

        // Enable DMA channel 1
        DMAC->Channel[1].CHCTRLA.bit.ENABLE = 1;

        // Configure Timer/Counter 5
        GCLK->PCHCTRL[TC5_GCLK_ID].reg = GCLK_PCHCTRL_CHEN |     // Enable peripheral channel for TC5
                                            GCLK_PCHCTRL_GEN_GCLK1; // Connect generic clock 0 at 48MHz

        TC5->COUNT16.WAVE.reg = TC_WAVE_WAVEGEN_MFRQ; // Set TC5 to Match Frequency (MFRQ) mode
        TC5->COUNT16.CC[0].reg = 3000 - 1;            // Set the trigger to 16 kHz: (4Mhz / 16000) - 1
        while (TC5->COUNT16.SYNCBUSY.bit.CC0)
            ; // Wait for synchronization

        // Start Timer/Counter 5
        TC5->COUNT16.CTRLA.bit.ENABLE = 1; // Enable the TC5 timer
        while (TC5->COUNT16.SYNCBUSY.bit.ENABLE)
            ; // Wait for synchronization
    }

    uint16_t _adc_buf_0[ADC_BUF_LEN];
    uint16_t _adc_buf_1[ADC_BUF_LEN];
    ```

    Este código define un método `configureDmaAdc` que configura el DMAC, lo conecta al ADC y lo configura para llenar dos búferes alternos distintos, `_adc_buf_0` y `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Debajo de esto, añade el siguiente código:

    ```cpp
    // WAV files have a header. This struct defines that header
    struct wavFileHeader
    {
        char riff[4];         /* "RIFF"                                  */
        long flength;         /* file length in bytes                    */
        char wave[4];         /* "WAVE"                                  */
        char fmt[4];          /* "fmt "                                  */
        long chunk_size;      /* size of FMT chunk in bytes (usually 16) */
        short format_tag;     /* 1=PCM, 257=Mu-Law, 258=A-Law, 259=ADPCM */
        short num_chans;      /* 1=mono, 2=stereo                        */
        long srate;           /* Sampling rate in samples per second     */
        long bytes_per_sec;   /* bytes per second = srate*bytes_per_samp */
        short bytes_per_samp; /* 2=16-bit mono, 4=16-bit stereo          */
        short bits_per_samp;  /* Number of bits per sample               */
        char data[4];         /* "data"                                  */
        long dlength;         /* data length in bytes (filelength - 44)  */
    };

    void initBufferHeader()
    {
        wavFileHeader wavh;

        strncpy(wavh.riff, "RIFF", 4);
        strncpy(wavh.wave, "WAVE", 4);
        strncpy(wavh.fmt, "fmt ", 4);
        strncpy(wavh.data, "data", 4);

        wavh.chunk_size = 16;
        wavh.format_tag = 1; // PCM
        wavh.num_chans = 1;  // mono
        wavh.srate = RATE;
        wavh.bytes_per_sec = (RATE * 1 * 16 * 1) / 8;
        wavh.bytes_per_samp = 2;
        wavh.bits_per_samp = 16;
        wavh.dlength = RATE * 2 * 1 * 16 / 2;
        wavh.flength = wavh.dlength + 44;

        _writer.writeSfudBuffer((byte *)&wavh, 44);
    }
    ```

    Este código define el encabezado WAV como una estructura que ocupa 44 bytes de memoria. En él se escriben detalles sobre la frecuencia, el tamaño y el número de canales del archivo de audio. Luego, este encabezado se escribe en la memoria flash

1. Debajo de este código, añade lo siguiente para declarar un método que se llamará cuando los búferes de audio estén listos para procesarse:

    ```cpp
    void audioCallback(uint16_t *buf, uint32_t buf_len)
    {
        static uint32_t idx = 44;

        if (_isRecording)
        {
            for (uint32_t i = 0; i < buf_len; i++)
            {
                int16_t audio_value = ((int16_t)buf[i] - 2048) * 16;

                _writer.writeSfudBuffer(audio_value & 0xFF);
                _writer.writeSfudBuffer((audio_value >> 8) & 0xFF);
            }

            idx += buf_len;
                
            if (idx >= BUFFER_SIZE)
            {
                _writer.flushSfudBuffer();
                idx = 44;
                _isRecording = false;
                _isRecordingReady = true;
            }
        }
    }
    ```

    Los búferes de audio son matrices de enteros de 16 bits que contienen el audio del ADC. El ADC devuelve valores sin signo de 12 bits (0-1023), por lo que deben convertirse en valores con signo de 16 bits y luego en 2 bytes para almacenarlos como datos binarios sin procesar.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. En la sección `public` de la clase `Mic` , añade el siguiente código:

    ```cpp
    void dmaHandler()
    {
        static uint8_t count = 0;

        if (DMAC->Channel[1].CHINTFLAG.bit.SUSP)
        {
            DMAC->Channel[1].CHCTRLB.reg = DMAC_CHCTRLB_CMD_RESUME;
            DMAC->Channel[1].CHINTFLAG.bit.SUSP = 1;

            if (count)
            {
                audioCallback(_adc_buf_0, ADC_BUF_LEN);
            }
            else
            {
                audioCallback(_adc_buf_1, ADC_BUF_LEN);
            }

            count = (count + 1) % 2;
        }
    }
    ```

    El DMAC llamará a este código para indicar a tu código que procese los búferes. Comprueba si hay datos que procesar y llama al método `audioCallback` con el búfer correspondiente.

1. Fuera de la clase, después de la declaración `Mic mic;` , añade el siguiente código:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    El `DMAC_1_Handler` lo llamará el DMAC cuando los búferes estén listos para procesarse. Esta función se busca por nombre, así que solo tiene que existir para que se la pueda llamar.

1. Añade los dos métodos siguientes a la sección `public` de la clase `Mic` :

    ```cpp
    void init()
    {
        analogReference(AR_INTERNAL2V23);

        _writer.init();

        initBufferHeader();
        configureDmaAdc();
    }

    void reset()
    {
        _isRecordingReady = false;
        _isRecording = false;

        _writer.reset();

        initBufferHeader();
    }
    ```

    El método `init` contiene código para inicializar la clase `Mic` . Este método establece el voltaje correcto para el pin del micrófono, configura el escritor de memoria flash, escribe el encabezado del archivo WAV y configura el DMAC. El método `reset` restablece la memoria flash y vuelve a escribir el encabezado después de capturar y usar el audio.

### Tarea: capturar audio

1. En el archivo `main.cpp` , y una directiva include para el archivo de encabezado `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. En la función `setup` , inicializa el botón C. La captura de audio comenzará al pulsar este botón y continuará durante 4 segundos:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Debajo de esto, inicializa el micrófono y luego imprime en la consola que el audio está listo para capturarse:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Encima de la función `loop` , define una función para procesar el audio capturado. Por ahora no hace nada, pero más adelante en esta lección enviará el habla para convertirla en texto:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Añade lo siguiente a la función `loop` :

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW && !mic.isRecording())
        {
            Serial.println("Starting recording...");
            mic.startRecording();
        }
    
        if (!mic.isRecording() && mic.isRecordingReady())
        {
            Serial.println("Finished recording");
    
            processAudio();
    
            mic.reset();
        }
    }
    ```

    Este código comprueba el botón C y, si está pulsado y la grabación no se ha iniciado, establece en true el campo `_isRecording` de la clase `Mic` . Esto hará que el método `audioCallback` de la clase `Mic` almacene audio hasta que se hayan capturado 4 segundos. Una vez capturados los 4 segundos de audio, el campo `_isRecording` se establece en false y el campo `_isRecordingReady` se establece en true. Esto se comprueba luego en la función `loop` y, cuando es true, se llama a la función `processAudio` y luego se restablece la clase del micrófono.

1. Compila este código, súbelo a tu Wio Terminal y pruébalo con el monitor serie. Pulsa el botón C (el de la izquierda, el más cercano al interruptor de encendido)y habla. Se capturarán 4 segundos de audio.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Puedes encontrar este código en el [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) directorio.

😀 Tu programa de grabación de audio fue todo un éxito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->