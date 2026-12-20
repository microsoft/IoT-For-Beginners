# Capturar áudio - Wio Terminal

Nesta parte da lição, você escreverá código para capturar áudio no Wio Terminal. A captura de áudio será controlada por um dos botões na parte superior do Wio Terminal.

## Programar o dispositivo para capturar áudio

Você pode capturar áudio do microfone usando código C++. O Wio Terminal tem apenas 192 KB de RAM, o que não é suficiente para capturar mais do que alguns segundos de áudio. Ele também tem 4 MB de memória flash, que pode ser usada para salvar o áudio capturado.

O microfone integrado captura um sinal analógico, que é convertido em um sinal digital que o Wio Terminal pode usar. Ao capturar áudio, os dados precisam ser capturados no momento correto — por exemplo, para capturar áudio a 16 KHz, o áudio precisa ser capturado exatamente 16.000 vezes por segundo, com intervalos iguais entre cada amostra. Em vez de usar seu código para fazer isso, você pode usar o controlador de acesso direto à memória (DMAC). Esse circuito pode capturar um sinal de algum lugar e gravá-lo na memória sem interromper o código em execução no processador.

✅ Leia mais sobre DMA na [página sobre acesso direto à memória na Wikipédia](https://wikipedia.org/wiki/Direct_memory_access).

![O áudio do microfone vai para um ADC e, em seguida, para o DMAC. Ele grava os dados em um buffer. Quando esse buffer fica cheio, os dados são processados e o DMAC passa a gravar em um segundo buffer](../../../../../translated_images/pt-BR/dmac-adc-buffers.4509aee49145c90b.webp)

O DMAC pode capturar áudio do ADC em intervalos fixos, como 16.000 vezes por segundo para áudio a 16 KHz. Ele pode gravar os dados capturados em um buffer de memória pré-alocado e, quando ele estiver cheio, disponibilizá-lo para que seu código os processe. O uso dessa memória pode atrasar a captura de áudio, mas você pode configurar vários buffers. O DMAC grava no buffer 1 e, quando ele fica cheio, avisa seu código para processar o buffer 1 enquanto grava no buffer 2. Quando o buffer 2 fica cheio, ele avisa seu código e volta a gravar no buffer 1. Assim, desde que você processe cada buffer em menos tempo do que o necessário para preenchê-lo, nenhum dado será perdido.

Depois que cada buffer é capturado, ele pode ser gravado na memória flash. A gravação na memória flash precisa usar endereços definidos, especificando onde gravar e qual será o tamanho da gravação, de forma semelhante à atualização de um array de bytes na memória. A memória flash tem granularidade, o que significa que as operações de apagamento e gravação dependem não apenas de um tamanho fixo, mas também do alinhamento a esse tamanho. Por exemplo, se a granularidade for de 4096 bytes e você solicitar o apagamento no endereço 4200, todos os dados do endereço 4096 ao 8192 poderão ser apagados. Isso significa que, ao gravar os dados de áudio na memória flash, eles precisam ser divididos em blocos do tamanho correto.

### Tarefa - configurar a memória flash

1. Crie um projeto novo do Wio Terminal usando o PlatformIO. Dê a este projeto o nome `smart-timer`. Adicione código à função `setup` para configurar a porta serial.

1. Adicione as seguintes dependências de biblioteca ao arquivo `platformio.ini` para permitir o acesso à memória flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Abra o arquivo `main.cpp` e adicione a seguinte diretiva include da biblioteca de memória flash no início do arquivo:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD significa Serial Flash Universal Driver e é uma biblioteca projetada para funcionar com todos os chips de memória flash

1. Na função `setup` , adicione o seguinte código para configurar a biblioteca de armazenamento flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Esse código faz um loop até que a biblioteca SFUD seja inicializada e, em seguida, ativa as leituras rápidas. A memória flash integrada pode ser acessada por meio de uma interface serial periférica enfileirada (QSPI), um tipo de controlador SPI que permite acesso contínuo por meio de uma fila, com uso mínimo do processador. Isso torna a leitura e a gravação na memória flash mais rápidas.

1. Crie um novo arquivo na pasta `src` chamado `flash_writer.h`.

1. Adicione o seguinte ao início deste arquivo:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Isso inclui alguns arquivos de cabeçalho necessários, incluindo o arquivo de cabeçalho da biblioteca SFUD para interagir com a memória flash

1. Defina uma classe chamada `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. neste novo arquivo de cabeçalho `private` Na seção

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    adicione o seguinte código: `_sfudBuffer`Isso define alguns campos para o buffer usado para armazenar dados antes de gravá-los na memória flash. Há um array de bytes, `_sfudBufferPos` , no qual os dados serão gravados. Quando ele estiver cheio, os dados serão gravados na memória flash. O campo `_sfudBufferWritePos` armazena a posição atual de gravação nesse buffer, e o campo `_flash` armazena a posição na memória flash em que os dados serão gravados. O campo

1. é um ponteiro para a memória flash em que os dados serão gravados — alguns microcontroladores têm vários chips de memória flash. `public` Adicione o seguinte método à seção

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

    para inicializar esta classe: `init` Isso configura a memória flash do Wio Terminal na qual os dados serão gravados e configura os buffers com base no tamanho da granularidade da memória flash. Esse método está em um `setup` método, em vez de estar em um construtor, pois precisa ser chamado depois que a memória flash tiver sido configurada na função

1. . `public` Adicione o seguinte código à seção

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

    : `flushSfudBuffer` Esse código define métodos para gravar bytes no sistema de armazenamento flash. Ele funciona gravando em um buffer na memória com o tamanho adequado para a memória flash. Quando o buffer fica cheio, seu conteúdo é gravado na memória flash, apagando todos os dados existentes naquele local. Também há um método

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### para gravar um buffer incompleto, pois os dados capturados não terão um tamanho exatamente múltiplo da granularidade, então a parte final dos dados também precisa ser gravada.

1. Tarefa - configurar a captura de áudio `src` Crie um novo arquivo na pasta `config.h`.

1. chamado

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Adicione o seguinte ao início deste arquivo:

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Este código configura algumas constantes para a captura de áudio. `src` Crie um novo arquivo na pasta `mic.h`.

1. chamado

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Adicione o seguinte ao início deste arquivo: `config.h` Isso inclui alguns arquivos de cabeçalho necessários, incluindo os arquivos `FlashWriter` e

1. . `Mic` Adicione o seguinte para definir uma classe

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

    que possa capturar áudio do microfone: `_isRecording` No momento, esta classe tem apenas alguns campos para indicar se a gravação foi iniciada e se uma gravação está pronta para ser usada. Quando o DMAC é configurado, ele grava continuamente nos buffers de memória. Assim, a flag `_isRecordingReady` determina se esses dados devem ser processados ou ignorados. A flag `_writer` será definida quando os 4 segundos de áudio necessários tiverem sido capturados. O campo

    A global variable is then declared for an instance of the `Mic` class.

1. é usado para salvar os dados de áudio na memória flash. `private` Adicione o seguinte código à seção `Mic` da classe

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

    : `configureDmaAdc` Esse código define um método `_adc_buf_0` que configura o DMAC, conectando-o ao ADC e configurando-o para preencher dois buffers alternados diferentes, `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. e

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

    .

1. Abaixo, adicione o seguinte código:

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

    Esse código define o cabeçalho WAV como uma struct que ocupa 44 bytes de memória. Ele contém detalhes sobre a taxa do arquivo de áudio, o tamanho e o número de canais. Em seguida, esse cabeçalho é gravado na memória flash (0-1023)Abaixo desse código, adicione o seguinte para declarar um método a ser chamado quando os buffers de áudio estiverem prontos para ser processados:

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Os buffers de áudio são arrays de inteiros de 16 bits que contêm o áudio do ADC. O ADC retorna valores sem sinal de 12 bits `public` , então eles precisam ser convertidos em valores com sinal de 16 bits e, em seguida, em 2 bytes para serem armazenados como dados binários brutos. `Mic` Na seção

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

    da classe `audioCallback` , adicione o seguinte código:

1. O DMAC chamará esse código para avisar seu programa que deve processar os buffers. Ele verifica se há dados para processar e chama o método `Mic mic;` com o buffer correspondente.

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Fora da classe, após a declaração `DMAC_1_Handler` , adicione o seguinte código:

1. A função `public` será chamada pelo DMAC quando os buffers estiverem prontos para ser processados. Essa função é localizada pelo nome, então basta que exista para ser chamada. `Mic` Adicione os dois métodos a seguir à seção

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

    da classe `init` : `Mic` O método `reset` contém código para inicializar a classe

### . Esse método define a tensão correta para o pino Mic, configura o gravador de memória flash, grava o cabeçalho do arquivo WAV e configura o DMAC. O método

1. reinicializa a memória flash e grava novamente o cabeçalho depois que o áudio tiver sido capturado e usado. `main.cpp` Tarefa - capturar áudio `mic.h` No arquivo

    ```cpp
    #include "mic.h"
    ```

1. , adicione uma diretiva include para o arquivo de cabeçalho `setup` :

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Na função

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. , inicialize o botão C. A captura de áudio começará quando esse botão for pressionado e continuará por 4 segundos: `loop` Abaixo, inicialize o microfone e, em seguida, imprima no console que o áudio está pronto para ser capturado:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Acima da função `loop` , defina uma função para processar o áudio capturado. Por enquanto, ela não faz nada, mas mais adiante nesta lição enviará o áudio para que a fala seja convertida em texto:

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

    Adicione o seguinte à função `_isRecording` : `Mic` Esse código verifica o botão C e, se ele estiver pressionado e a gravação não tiver sido iniciada, o campo `audioCallback` da classe `Mic` será definido como true. Isso fará com que o método `_isRecording` da classe `_isRecordingReady` armazene o áudio até que 4 segundos tenham sido capturados. Depois que 4 segundos de áudio forem capturados, o campo `loop` será definido como false, e o campo `processAudio` será definido como true. Isso é verificado na função

1. e, quando o valor for true, a função (será chamada e, em seguida, a classe do microfone será reinicializada.)Compile este código, carregue-o no Wio Terminal e teste-o pelo monitor serial. Pressione o botão C (o que fica à esquerda, mais próximo do interruptor de energia) e fale. Serão capturados 4 segundos de áudio.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Você pode encontrar este código em [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) pasta.

😀 Seu programa de gravação de áudio foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->