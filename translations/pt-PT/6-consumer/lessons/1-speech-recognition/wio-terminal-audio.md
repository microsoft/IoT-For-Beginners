# Capturar áudio - Wio Terminal

Nesta parte da lição, irá escrever código para capturar áudio no Wio Terminal. A captura de áudio será controlada por um dos botões na parte superior do Wio Terminal.

## Programar o dispositivo para capturar áudio

Pode capturar áudio do microfone usando código C++. O Wio Terminal tem apenas 192 KB de RAM, o que não é suficiente para capturar mais do que alguns segundos de áudio. Também tem 4 MB de memória flash, que pode ser utilizada em alternativa, guardando o áudio capturado na memória flash.

O microfone integrado captura um sinal analógico, que é convertido num sinal digital que o Wio Terminal pode utilizar. Ao capturar áudio, os dados têm de ser capturados no momento certo — por exemplo, para capturar áudio a 16 kHz, o áudio tem de ser capturado exatamente 16 000 vezes por segundo, com intervalos iguais entre cada amostra. Em vez de utilizar o seu código para o fazer, pode utilizar o controlador de acesso direto à memória (DMAC). Este circuito pode capturar um sinal de um local e escrevê-lo na memória, sem interromper o código em execução no processador.

✅ Saiba mais sobre DMA na [página da Wikipedia sobre acesso direto à memória](https://wikipedia.org/wiki/Direct_memory_access).

![O áudio do microfone é enviado para um ADC e, em seguida, para o DMAC. Este grava os dados num buffer. Quando o buffer fica cheio, os dados são processados e o DMAC grava no segundo buffer](../../../../../translated_images/pt-PT/dmac-adc-buffers.4509aee49145c90b.webp)

O DMAC pode capturar áudio do ADC em intervalos fixos, por exemplo, 16 000 vezes por segundo para áudio a 16 kHz. Pode gravar os dados capturados num buffer de memória pré-alocado e, quando este fica cheio, disponibilizá-lo para o seu código processar. A utilização desta memória pode atrasar a captura de áudio, mas pode configurar vários buffers. O DMAC grava no buffer 1 e, quando este fica cheio, notifica o seu código para processar o buffer 1, enquanto o DMAC grava no buffer 2. Quando o buffer 2 fica cheio, notifica o seu código e volta a gravar no buffer 1. Assim, desde que processe cada buffer em menos tempo do que aquele que demora a encher um buffer, não perderá dados.

Depois de capturados, os dados de cada buffer podem ser gravados na memória flash. A gravação na memória flash tem de ser feita em endereços definidos, especificando onde gravar e a quantidade de dados a gravar, de forma semelhante à atualização de um array de bytes na memória. A memória flash tem uma granularidade, o que significa que as operações de apagamento e gravação dependem não só de um tamanho fixo, mas também do alinhamento com esse tamanho. Por exemplo, se a granularidade for de 4096 bytes e pedir para apagar dados no endereço 4200, podem ser apagados todos os dados entre os endereços 4096 e 8192. Isto significa que, ao gravar os dados de áudio na memória flash, estes têm de ser divididos em blocos do tamanho correto.

### Tarefa - configurar a memória flash

1. Crie um projeto Wio Terminal completamente novo com o PlatformIO. Dê ao projeto o nome `smart-timer`. Adicione código à `setup` função para configurar a porta série.

1. Adicione as seguintes dependências de bibliotecas ao `platformio.ini` ficheiro para permitir o acesso à memória flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Abra o `main.cpp` ficheiro e adicione a seguinte diretiva include para a biblioteca de memória flash no início do ficheiro:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD significa Serial Flash Universal Driver e é uma biblioteca concebida para funcionar com todos os chips de memória flash

1. Na `setup` função, adicione o seguinte código para configurar a biblioteca de armazenamento flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Este ciclo continua até a biblioteca SFUD ser inicializada e, em seguida, ativa as leituras rápidas. É possível aceder à memória flash integrada através de uma interface periférica série em fila (QSPI), um tipo de controlador SPI que permite o acesso contínuo através de uma fila, com uma utilização mínima do processador. Isto torna mais rápida a leitura e a gravação na memória flash.

1. Crie um novo ficheiro na `src` pasta com o nome `flash_writer.h`.

1. Adicione o seguinte no início deste ficheiro:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Isto inclui alguns ficheiros de cabeçalho necessários, incluindo o ficheiro de cabeçalho da biblioteca SFUD para interagir com a memória flash

1. Defina uma classe neste novo ficheiro de cabeçalho com o nome `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Na `private` secção, adicione o seguinte código:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Isto define alguns campos para o buffer utilizado para armazenar dados antes de os gravar na memória flash. Existe um array de bytes, `_sfudBuffer`, no qual os dados são gravados; quando este fica cheio, os dados são gravados na memória flash. O campo `_sfudBufferPos` armazena a posição atual onde gravar neste buffer, e o campo `_sfudBufferWritePos` armazena a posição na memória flash onde gravar. `_flash` é um ponteiro para a memória flash onde gravar — alguns microcontroladores têm vários chips de memória flash.

1. Adicione o seguinte método à `public` secção para inicializar esta classe:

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

    Isto configura a memória flash do Wio Terminal para gravação e configura os buffers com base no tamanho de granularidade da memória flash. Este código está num método `init` em vez de estar num construtor, pois tem de ser chamado depois de a memória flash ter sido configurada na `setup` função.

1. Adicione o seguinte código à `public` secção:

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

    Este código define métodos para gravar bytes no sistema de armazenamento flash. Funciona gravando os dados num buffer em memória do tamanho adequado à memória flash; quando este fica cheio, os dados são gravados na memória flash, apagando quaisquer dados existentes nessa posição. Existe também um método `flushSfudBuffer` para gravar um buffer incompleto, uma vez que os dados capturados não corresponderão a múltiplos exatos do tamanho de granularidade, pelo que a parte final dos dados também tem de ser gravada.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Tarefa - configurar a captura de áudio

1. Crie um novo ficheiro na `src` pasta com o nome `config.h`.

1. Adicione o seguinte no início deste ficheiro:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Este código configura algumas constantes para a captura de áudio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Crie um novo ficheiro na `src` pasta com o nome `mic.h`.

1. Adicione o seguinte no início deste ficheiro:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Isto inclui alguns ficheiros de cabeçalho necessários, incluindo os ficheiros de cabeçalho `config.h` e `FlashWriter` .

1. Adicione o seguinte para definir uma classe `Mic` que possa capturar áudio do microfone:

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

    Atualmente, esta classe tem apenas alguns campos para registar se a gravação foi iniciada e se uma gravação está pronta a ser utilizada. Quando o DMAC é configurado, grava continuamente em buffers de memória; por isso, o sinalizador `_isRecording` determina se estes devem ser processados ou ignorados. O sinalizador `_isRecordingReady` é ativado quando forem capturados os 4 segundos de áudio necessários. O campo `_writer` é utilizado para guardar os dados de áudio na memória flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Adicione o seguinte código à `private` secção da `Mic` classe:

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

    Este código define um método `configureDmaAdc` que configura o DMAC, ligando-o ao ADC e configurando-o para preencher alternadamente dois buffers diferentes, `_adc_buf_0` e `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Adicione o seguinte código abaixo:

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

    Este código define o cabeçalho WAV como uma estrutura que ocupa 44 bytes de memória. O cabeçalho contém informações sobre a frequência, o tamanho e o número de canais do ficheiro de áudio. Em seguida, é gravado na memória flash

1. Abaixo deste código, adicione o seguinte para declarar um método a chamar quando os buffers de áudio estiverem prontos para serem processados:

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

    Os buffers de áudio são arrays de inteiros de 16 bits que contêm o áudio proveniente do ADC. O ADC devolve valores sem sinal de 12 bits (0-1023), pelo que estes têm de ser convertidos em valores com sinal de 16 bits e, em seguida, em 2 bytes para serem armazenados como dados binários em bruto.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Na `public` secção da `Mic` classe, adicione o seguinte código:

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

    Este código será chamado pelo DMAC para indicar ao seu código que deve processar os buffers. Verifica se existem dados para processar e chama o método `audioCallback` com o buffer correspondente.

1. Fora da classe, após a declaração `Mic mic;` , adicione o seguinte código:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    A função `DMAC_1_Handler` será chamada pelo DMAC quando os buffers estiverem prontos para serem processados. Esta função é localizada pelo nome, pelo que basta existir para poder ser chamada.

1. Adicione os dois métodos seguintes à `public` secção da `Mic` classe:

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

    O método `init` contém código para inicializar a classe `Mic` . Este método define a tensão correta para o pino Mic, configura o gravador de memória flash, grava o cabeçalho do ficheiro WAV e configura o DMAC. O método `reset` repõe a memória flash e grava novamente o cabeçalho depois de o áudio ter sido capturado e utilizado.

### Tarefa - capturar áudio

1. No `main.cpp` ficheiro, adicione uma diretiva include para o ficheiro de cabeçalho `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Na `setup` função, inicialize o botão C. A captura de áudio começará quando este botão for premido e continuará durante 4 segundos:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Abaixo disto, inicialize o microfone e, em seguida, escreva na consola que o áudio está pronto para ser capturado:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Acima da função `loop` , defina uma função para processar o áudio capturado. Por enquanto, esta função não faz nada, mas mais tarde nesta lição enviará a fala para ser convertida em texto:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Adicione o seguinte à `loop` função:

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

    Este código verifica o botão C; se este for premido e a gravação ainda não tiver sido iniciada, o campo `_isRecording` da classe `Mic` é definido como true. Isto fará com que o método `audioCallback` da classe `Mic` armazene áudio até terem sido capturados 4 segundos. Depois de capturados 4 segundos de áudio, o campo `_isRecording` é definido como false e o campo `_isRecordingReady` é definido como true. Em seguida, este valor é verificado na `loop` função e, quando é true, é chamada a função `processAudio` e, em seguida, a classe do microfone é reposta.

1. Compile este código, carregue-o para o Wio Terminal e teste-o através do monitor série. Prima o botão C (o botão do lado esquerdo, mais próximo do interruptor de alimentação)e fale. Serão capturados 4 segundos de áudio.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Pode encontrar este código na [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) pasta.

😀 O seu programa de gravação de áudio foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->