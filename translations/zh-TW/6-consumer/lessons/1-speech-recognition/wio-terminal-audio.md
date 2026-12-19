# 擷取音訊 - Wio Terminal

在本課程的這個部分，您將撰寫程式碼，在 Wio Terminal 上擷取音訊。音訊擷取會由 Wio Terminal 頂端其中一個按鈕控制。

## 設定裝置以擷取音訊

您可以使用 C++ 程式碼從麥克風擷取音訊。Wio Terminal 只有 192 KB 的 RAM，不足以擷取超過幾秒的音訊。它也有 4 MB 的快閃記憶體，因此可以改用快閃記憶體，將擷取的音訊儲存其中。

內建麥克風會擷取類比訊號，並將其轉換成 Wio Terminal 可使用的數位訊號。擷取音訊時，必須在正確的時間點擷取資料；例如，要以 16 KHz 擷取音訊，就必須每秒精確擷取 16,000 次，且每個取樣之間的間隔相同。您不必用程式碼執行這項工作，而是可以使用直接記憶體存取控制器 (DMAC)。這是一種電路，可在不中斷處理器上執行的程式碼的情況下，從某處擷取訊號並寫入記憶體。

✅ 深入了解 DMA，請參閱 [維基百科上的直接記憶體存取頁面](https://wikipedia.org/wiki/Direct_memory_access).

![麥克風的音訊會傳送至 ADC，再傳送至 DMAC。DMAC 會將資料寫入其中一個緩衝區。緩衝區填滿後，會進行處理，而 DMAC 則會改寫入第二個緩衝區](../../../../../translated_images/zh-TW/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC 可以按照固定間隔從 ADC 擷取音訊，例如，擷取 16 KHz 音訊時，每秒擷取 16,000 次。它可以將擷取的資料寫入預先配置的記憶體緩衝區，緩衝區填滿後，就會讓您的程式碼取得資料並進行處理。使用這種記憶體可能會延遲音訊擷取，但您可以設定多個緩衝區。DMAC 會寫入緩衝區 1；緩衝區填滿後，就會通知您的程式碼處理緩衝區 1，同時 DMAC 會寫入緩衝區 2。緩衝區 2 填滿後，DMAC 會通知您的程式碼，並回頭寫入緩衝區 1。只要您能在填滿一個緩衝區所需的時間內處理完每個緩衝區，就不會遺失任何資料。

每個緩衝區擷取完成後，就可以寫入快閃記憶體。寫入快閃記憶體時，必須使用明確定義的位址，指定寫入位置和資料大小，這和更新記憶體中的位元組陣列類似。快閃記憶體有粒度限制，也就是說，抹除和寫入作業不僅必須採用固定大小，還必須符合該大小的對齊方式。例如，如果粒度是 4096 位元組，而您要求抹除位址 4200 的資料，則可能會抹除位址 4096 到 8192 的所有資料。這表示將音訊資料寫入快閃記憶體時，必須以正確大小的區塊寫入。

### 工作 - 設定快閃記憶體

1. 使用 PlatformIO 建立全新的 Wio Terminal 專案。將此專案命名為 `smart-timer`。在 `setup` 函式中加入程式碼以設定序列埠。

1. 將下列程式庫相依項目新增至 `platformio.ini` 檔案，以便存取快閃記憶體：

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. 開啟 `main.cpp` 檔案，並在檔案頂端加入下列快閃記憶體程式庫的 include 指示詞：

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD 是 Serial Flash Universal Driver（序列式快閃記憶體通用驅動程式）的縮寫，這個程式庫旨在支援各種快閃記憶體晶片

1. 在 `setup` 函式中，加入下列程式碼以設定快閃記憶體儲存程式庫：

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    這會持續執行，直到 SFUD 程式庫初始化完成，然後啟用快速讀取。內建快閃記憶體可透過佇列式序列周邊介面 (QSPI)存取；這是一種 SPI 控制器，可透過佇列持續存取，且只需使用極少的處理器資源。因此，讀寫快閃記憶體的速度會更快。

1. 在 `src` 資料夾中建立名為 `flash_writer.h`.

1. 的新檔案，並在檔案頂端加入下列內容：

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    這會引入所需的標頭檔案，包括用來透過 SFUD 程式庫存取快閃記憶體的標頭檔案

1. 在這個新的標頭檔案中定義一個名為 `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. 的類別 `private` 區段中加入下列程式碼：

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    這會定義一些欄位，用來在資料寫入快閃記憶體前暫存資料。其中有一個位元組陣列 `_sfudBuffer`，用來寫入資料；陣列填滿時，資料就會寫入快閃記憶體。 `_sfudBufferPos` 欄位會儲存此緩衝區目前的寫入位置，而 `_sfudBufferWritePos` 則會儲存快閃記憶體中的寫入位置。 `_flash` 是指向要寫入的快閃記憶體的指標；有些微控制器具有多個快閃記憶體晶片。

1. 將下列方法新增至 `public` 區段，以初始化這個類別：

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

    這會設定 Wio Terminal 上要寫入資料的快閃記憶體，並根據快閃記憶體的粒度大小設定緩衝區。這個方法位於 `init` 方法中，而不是建構函式中，因為必須在 `setup` 函式中設定快閃記憶體後，才能呼叫此方法。

1. 將下列程式碼新增至 `public` 區段：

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

    這段程式碼定義了將位元組寫入快閃記憶體儲存系統的方法。它會先寫入大小符合快閃記憶體需求的記憶體內緩衝區；緩衝區填滿後，再將資料寫入快閃記憶體，並抹除該位置上已有的資料。此外還有一個 `flushSfudBuffer` 方法可用來寫入未填滿的緩衝區，因為擷取的資料大小不會剛好是粒度大小的倍數，因此必須寫入資料的最後一部分。

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### 工作 - 設定音訊擷取

1. 在 `src` 資料夾中建立名為 `config.h`.

1. 的新檔案，並在檔案頂端加入下列內容：

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    這段程式碼會設定音訊擷取所需的一些常數。

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. 在 `src` 資料夾中建立名為 `mic.h`.

1. 的新檔案，並在檔案頂端加入下列內容：

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    這會引入所需的標頭檔案，包括 `config.h` 和 `FlashWriter` 標頭檔案。

1. 加入下列程式碼，定義一個 `Mic` 類別，讓它能從麥克風擷取音訊：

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

    這個類別目前只有幾個欄位，用來追蹤錄音是否已開始，以及錄音是否已準備好供使用。設定 DMAC 後，它會持續寫入記憶體緩衝區，因此 `_isRecording` 旗標可決定是否要處理這些緩衝區。 `_isRecordingReady` 旗標會在擷取完所需的 4 秒音訊後設定。 `_writer` 欄位則用來將音訊資料儲存至快閃記憶體。

    A global variable is then declared for an instance of the `Mic` class.

1. 將下列程式碼新增至 `private` 區段，位於 `Mic` 類別中：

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

    這段程式碼定義了一個 `configureDmaAdc` 方法，用來設定 DMAC、將它連接到 ADC，並設定為交替填入兩個不同的緩衝區，分別是 `_adc_buf_0` 和 `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. 在下方加入下列程式碼：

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

    這段程式碼將 WAV 標頭定義為一個佔用 44 個位元組記憶體的結構，並在其中寫入音訊檔案的取樣率、大小和聲道數等資訊。接著會將這個標頭寫入快閃記憶體

1. 在這段程式碼下方加入下列程式碼，宣告一個在音訊緩衝區可供處理時呼叫的方法：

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

    音訊緩衝區是由 16 位元整數組成的陣列，內含從 ADC 擷取的音訊。ADC 會傳回 12 位元無號值 (0-1023)，因此必須先將它們轉換為 16 位元帶正負號的值，再轉換成 2 個位元組，以原始二進位資料的形式儲存。

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. 在 `public` 類別的 `Mic` 區段中加入下列程式碼：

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

    DMAC 會呼叫這段程式碼，通知您的程式碼處理緩衝區。它會檢查是否有資料可供處理，並使用相關的緩衝區呼叫 `audioCallback` 方法。

1. 在類別外部，於 `Mic mic;` 宣告之後加入下列程式碼：

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    會在緩衝區可供處理時由 DMAC 呼叫。系統會依名稱尋找這個函式，因此只要有定義它，就能呼叫。 `DMAC_1_Handler` DMAC 會在緩衝區可供處理時呼叫。系統會依名稱尋找這個函式，因此只要有定義它，就能呼叫。

1. 將下列兩個方法新增至 `public` 類別的 `Mic` 區段：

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

    這個 `init` 方法包含用來初始化 `Mic` 類別的程式碼。這個方法會設定 Mic 接腳的正確電壓、設定快閃記憶體寫入器、寫入 WAV 檔案標頭，並設定 DMAC。 `reset` 方法會在音訊擷取並使用完畢後，重設快閃記憶體並重新寫入標頭。

### 工作 - 擷取音訊

1. 在 `main.cpp` 檔案中，加入用來引入 `mic.h` 標頭檔案的 include 指示詞：

    ```cpp
    #include "mic.h"
    ```

1. 在 `setup` 函式中，初始化 C 按鈕。按下此按鈕時會開始擷取音訊，並持續 4 秒：

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. 在下方初始化麥克風，然後在主控台輸出訊息，表示已準備好擷取音訊：

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. 在 `loop` 函式上方，定義一個用來處理擷取音訊的函式。目前此函式不會執行任何動作，但稍後在本課程中，它會將語音傳送出去進行文字轉換：

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. 將下列內容加入 `loop` 函式：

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

    這段程式碼會檢查 C 按鈕；如果按鈕已按下且錄音尚未開始，就會將 `_isRecording` 類別的 `Mic` 欄位設為 true。這會讓 `audioCallback` 類別的 `Mic` 方法持續儲存音訊，直到擷取完 4 秒音訊為止。擷取完 4 秒音訊後，會將 `_isRecording` 欄位設為 false，並將 `_isRecordingReady` 欄位設為 true。接著會在 `loop` 函式中檢查此欄位；若為 true，就會呼叫 `processAudio` 函式，然後重設麥克風類別。

1. 建置這段程式碼，將它上傳至 Wio Terminal，並透過序列監視器進行測試。按下 C 按鈕 (也就是左側、離電源開關最近的按鈕)，然後說話。系統會擷取 4 秒的音訊。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 你可以在 [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) 資料夾中找到這段程式碼。

😀 你的音訊錄音程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->