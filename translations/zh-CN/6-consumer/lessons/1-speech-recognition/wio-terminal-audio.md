# 捕获音频 - Wio Terminal

在本课的这一部分，你将编写代码，在 Wio Terminal 上捕获音频。音频捕获将由 Wio Terminal 顶部的一个按钮控制。

## 编程配置设备以捕获音频

你可以使用 C++ 代码通过麦克风捕获音频。Wio Terminal 只有 192KB RAM，不足以捕获超过几秒钟的音频。它还有 4MB 闪存，因此可以改用闪存，将捕获的音频保存到其中。

内置麦克风会捕获模拟信号，并将其转换为 Wio Terminal 可用的数字信号。捕获音频时，必须在正确的时间捕获数据——例如，要以 16KHz 捕获音频，就必须每秒精确捕获 16,000 次音频，并确保每个样本之间的间隔相等。你可以使用直接存储器访问控制器来完成这项工作，而不是编写代码来实现 (DMAC)。这是一个电路，可以从某处捕获信号并将其写入内存，而不会中断处理器上运行的代码。

✅ 在 [维基百科的直接存储器访问页面](https://wikipedia.org/wiki/Direct_memory_access).

![麦克风的音频会传入 ADC，然后传到 DMAC。它会将数据写入一个缓冲区。缓冲区填满后，数据会被处理，同时 DMAC 会写入第二个缓冲区](../../../../../translated_images/zh-CN/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC 可以按固定间隔从 ADC 捕获音频，例如，为 16KHz 音频每秒捕获 16,000 次。它可以将捕获的数据写入预先分配的内存缓冲区；缓冲区填满后，就可以交由代码处理。使用这种内存可能会延迟音频捕获，但你可以设置多个缓冲区。DMAC 写入缓冲区 1；缓冲区填满后，它会通知代码处理缓冲区 1，同时 DMAC 写入缓冲区 2。缓冲区 2 填满后，它会通知代码，然后返回缓冲区 1 继续写入。这样，只要你处理每个缓冲区所需的时间少于填满一个缓冲区所需的时间，就不会丢失任何数据。

每个缓冲区捕获完成后，都可以将其写入闪存。写入闪存时，需要使用定义好的地址，指定写入位置和写入大小，这与更新内存中的字节数组类似。闪存具有粒度，因此擦除和写入操作不仅必须采用固定大小，还必须按该大小对齐。例如，如果粒度为 4096 字节，而你请求擦除地址 4200 处的数据，那么从地址 4096 到 8192 的所有数据都可能被擦除。这意味着将音频数据写入闪存时，必须按正确大小分块。

### 任务 - 配置闪存

1. 使用 PlatformIO 创建一个全新的 Wio Terminal 项目。将此项目命名为 `smart-timer`。在 `setup` 函数中添加代码以配置串行端口。

1. 将以下库依赖项添加到 `platformio.ini` 文件中，以便访问闪存：

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. 打开 `main.cpp` 文件，并在文件顶部添加以下闪存库的 include 指令：

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD 是 Serial Flash Universal Driver（串行闪存通用驱动程序）的缩写，是一个旨在适用于所有闪存芯片的库

1. 在 `setup` 函数中，添加以下代码以设置闪存存储库：

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    这段代码会循环等待，直到 SFUD 库完成初始化，然后启用快速读取。可以通过队列式串行外设接口访问内置闪存 (QSPI)，这是一种 SPI 控制器，可通过队列实现连续访问，同时尽量减少处理器的占用。这样可以加快闪存的读写速度。

1. 在 `src` 文件夹中创建一个新文件，命名为 `flash_writer.h`.

1. 在此文件顶部添加以下内容：

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    这会包含一些必需的头文件，其中包括用于与闪存交互的 SFUD 库头文件

1. 在这个新头文件中定义一个名为 `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. 的类。 `private` 在

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    部分中添加以下代码： `_sfudBuffer`这定义了一些字段，用于在将数据写入闪存之前暂存数据。这里有一个字节数组 `_sfudBufferPos` ，用于写入数据；数组填满时，数据就会写入闪存。字段 `_sfudBufferWritePos` 存储当前要写入此缓冲区的位置，而 `_flash` 存储闪存中的写入位置。字段

1. 是指向要写入的闪存的指针——有些微控制器有多个闪存芯片。 `public` 在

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

    部分添加以下方法以初始化此类： `init` 这会配置 Wio Terminal 上要写入的闪存，并根据闪存的粒度大小设置缓冲区。这是一个 `setup` 方法，而不是构造函数，因为必须在

1. 函数中设置好闪存后才能调用它。 `public` 在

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

    部分添加以下代码： `flushSfudBuffer` 这段代码定义了向闪存存储系统写入字节的方法。它会先将数据写入大小适合闪存的内存缓冲区；缓冲区填满后，便会将其写入闪存，并擦除该位置的任何现有数据。此外，还有一个

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### 方法，用于写入未填满的缓冲区，因为捕获的数据长度不会恰好是粒度大小的整数倍，所以需要写入数据末尾的剩余部分。

1. 任务 - 设置音频捕获 `src` 在 `config.h`.

1. 文件夹中创建一个新文件，命名为

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    在此文件顶部添加以下内容：

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. 这段代码为音频捕获设置了一些常量。 `src` 在 `mic.h`.

1. 文件夹中创建一个新文件，命名为

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    在此文件顶部添加以下内容： `config.h` 这会包含一些必需的头文件，包括 `FlashWriter` 和

1. 头文件。 `Mic` 添加以下内容，定义一个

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

    类，使其能够从麦克风捕获音频： `_isRecording` 此类目前只有几个字段，用于跟踪录音是否已开始，以及录音是否已准备好供使用。DMAC 设置完成后，会持续向内存缓冲区写入数据，因此 `_isRecordingReady` 标志用于决定是否处理这些数据。捕获到所需的 4 秒音频后，会设置 `_writer` 标志。字段

    A global variable is then declared for an instance of the `Mic` class.

1. 用于将音频数据保存到闪存。 `private` 在 `Mic` 部分中，为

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

    类添加以下代码： `configureDmaAdc` 这段代码定义了一个 `_adc_buf_0` 方法，用于配置 DMAC，将其连接到 ADC，并设置为交替填充两个不同的缓冲区， `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. 和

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

    。

1. 在这段代码下方添加以下代码：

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

    这段代码将 WAV 头定义为一个占用 44 字节内存的结构体。它会写入音频文件的采样率、大小和声道数等信息。随后，这个头会被写入闪存 (0-1023)在此代码下方添加以下内容，声明一个在音频缓冲区准备好处理时调用的方法：

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. 音频缓冲区是由 16 位整数构成的数组，其中包含来自 ADC 的音频数据。ADC 返回的是 12 位无符号值 `public` （0-1023） `Mic` ，因此需要将这些值转换为 16 位有符号值，然后再转换为 2 个字节，以原始二进制数据的形式存储。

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

    在 `audioCallback` 部分中，为

1. 类添加以下代码： `Mic mic;` DMAC 会调用这段代码，通知你的代码处理缓冲区。它会检查是否有数据需要处理，并使用相应的缓冲区调用

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    方法。 `DMAC_1_Handler` 在

1. 声明之后，在类外添加以下代码： `public` 当缓冲区准备好处理时，DMAC 会调用 `Mic` 。系统会按名称查找此函数，因此只需定义它即可供调用。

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

    在 `init` 部分中，为 `Mic` 类添加以下两个方法： `reset` 方法包含用于初始化

### 类的代码。此方法会为 Mic 引脚设置正确的电压、设置闪存写入器、写入 WAV 文件头并配置 DMAC。音频捕获并使用完成后，

1. 方法会重置闪存并重新写入文件头。 `main.cpp` 任务 - 捕获音频 `mic.h` 在

    ```cpp
    #include "mic.h"
    ```

1. 文件中，为 `setup` 头文件添加一条 include 指令：

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. 在

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. 函数中初始化 C 按钮。按下此按钮后将开始捕获音频，并持续 4 秒： `loop` 在此代码下方初始化麦克风，然后在控制台打印音频已准备好捕获的提示：

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. 在 `loop` 函数上方定义一个函数，用于处理捕获的音频。目前此函数不执行任何操作，但在本课后续部分中，它会发送语音以便转换为文本：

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

    将以下内容添加到 `_isRecording` 函数中： `Mic` 这段代码会检查 C 按钮；如果按下按钮且录音尚未开始，就会将 `audioCallback` 类的 `Mic` 字段设为 true。这会使 `_isRecording` 类的 `_isRecordingReady` 方法存储音频，直到捕获满 4 秒。捕获满 4 秒后， `loop` 字段会被设为 false，而 `processAudio` 字段会被设为 true。随后会在

1. 函数中检查此字段；如果为 true，就会调用 (函数，然后重置麦克风类。)编译此代码，将其上传到 Wio Terminal，并通过串行监视器进行测试。按下 C 按钮（左侧靠近电源开关的那个按钮），然后说话。系统将捕获 4 秒音频。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 你可以在 [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) 文件夹中找到这段代码。

😀 你的音频录制程序运行成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->