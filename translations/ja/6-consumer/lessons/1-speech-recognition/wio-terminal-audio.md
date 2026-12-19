# 音声を録音する - Wio Terminal

このレッスンでは、Wio Terminalで音声を録音するコードを書きます。音声の録音は、Wio Terminal上部にあるボタンの1つで制御します。

## 音声を録音するようデバイスをプログラムする

C++コードを使ってマイクから音声を録音できます。Wio TerminalのRAMは192KBしかなく、数秒を超える音声を録音するには足りません。また、4MBのフラッシュメモリがあるため、録音した音声をフラッシュメモリに保存して、代わりにこちらを使うことができます。

内蔵マイクはアナログ信号を取り込み、Wio Terminalが使えるデジタル信号に変換します。音声を録音する場合、データは適切なタイミングで取り込む必要があります。たとえば16KHzで録音するには、1秒間に正確に16,000回、各サンプルの間隔を等しくして音声を取り込む必要があります。これをコードで行う代わりに、ダイレクトメモリアクセスコントローラーを使用できます (DMAC)。これは、プロセッサ上で実行中のコードを中断することなく、どこかから信号を取得してメモリに書き込む回路です。

✅ DMAについて詳しくは、こちらをご覧ください： [Wikipediaのダイレクトメモリアクセスのページ](https://wikipedia.org/wiki/Direct_memory_access).

![マイクの音声はADCを経由してDMACに送られます。DMACは1つ目のバッファに書き込みます。このバッファがいっぱいになると処理され、DMACは2つ目のバッファに書き込みます](../../../../../translated_images/ja/dmac-adc-buffers.4509aee49145c90b.webp)

DMACは、16KHzの音声なら1秒間に16,000回など、一定の間隔でADCから音声を取り込めます。取り込んだデータは事前に確保されたメモリバッファに書き込まれ、いっぱいになるとコードで処理できるようになります。このメモリを使うと音声の取り込みが遅れることがありますが、複数のバッファを設定できます。DMACはバッファ1に書き込み、いっぱいになるとコードにバッファ1を処理するよう通知する一方で、バッファ2に書き込みます。バッファ2がいっぱいになるとコードに通知し、再びバッファ1への書き込みを開始します。このように、各バッファがいっぱいになるまでの時間内に処理できれば、データが失われることはありません。

各バッファの取り込みが完了したら、フラッシュメモリに書き込めます。フラッシュメモリへの書き込みでは、書き込み先と書き込みサイズを指定するため、書き込み先のアドレスを定める必要があります。これは、メモリ内のバイト配列を更新するのに似ています。フラッシュメモリには粒度があり、消去や書き込みの操作では、サイズを一定にするだけでなく、そのサイズに合わせて位置を揃える必要があります。たとえば粒度が4096バイトで、アドレス4200からの消去を要求すると、アドレス4096から8192までのすべてのデータが消去されることがあります。そのため、音声データをフラッシュメモリに書き込む際は、適切なサイズのチャンクに分ける必要があります。

### 課題 - フラッシュメモリを設定する

1. PlatformIOを使って、新しいWio Terminalプロジェクトを作成します。このプロジェクトに次の名前を付けます `smart-timer`。 `setup` 関数にコードを追加し、シリアルポートを設定します。

1. 次のライブラリ依存関係を `platformio.ini` ファイルに追加して、フラッシュメモリにアクセスできるようにします：

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. ファイルを開き、フラッシュメモリライブラリの次のincludeディレクティブをファイルの先頭に追加します： `main.cpp` ファイル

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUDはSerial Flash Universal Driverの略で、あらゆるフラッシュメモリチップで動作するように設計されたライブラリです

1. 関数に `setup` 次のコードを追加して、フラッシュストレージライブラリをセットアップします：

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    これはSFUDライブラリが初期化されるまでループし、その後高速読み取りを有効にします。内蔵フラッシュメモリには、キューを使用してプロセッサの使用を最小限に抑えながら連続アクセスを可能にするSPIコントローラーの一種である、Queued Serial Peripheral Interfaceを使ってアクセスできます (QSPI)。これにより、フラッシュメモリの読み書きが高速になります。

1. 新しいファイルを `src` フォルダーに作成し、次の名前を付けます `flash_writer.h`.

1. このファイルの先頭に次の内容を追加します：

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    これには、フラッシュメモリとやり取りするSFUDライブラリのヘッダーファイルなど、必要なヘッダーファイルが含まれます

1. この新しいヘッダーファイルに、次の名前のクラスを定義します `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. セクションに `private` 次のコードを追加します：

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    これは、フラッシュメモリに書き込む前にデータを保存するバッファ用のフィールドを定義します。バイト配列があり、 `_sfudBuffer`にデータを書き込みます。いっぱいになると、データはフラッシュメモリに書き込まれます。 `_sfudBufferPos` フィールドには、このバッファ内で現在書き込む位置が保存され、 `_sfudBufferWritePos` には、書き込み先のフラッシュメモリ内の位置が保存されます。 `_flash` は書き込み先のフラッシュメモリへのポインターです。マイクロコントローラーによっては、複数のフラッシュメモリチップがあります。

1. 次のメソッドを `public` セクションに追加して、このクラスを初期化します：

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

    これは、Wio Terminalの書き込み先フラッシュメモリを設定し、フラッシュメモリの粒度に基づいてバッファをセットアップします。これは `init` メソッドです。フラッシュメモリのセットアップ後に呼び出す必要があるため、コンストラクターではなく `setup` 関数で呼び出します。

1. 次のコードを `public` セクションに追加します：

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

    このコードは、フラッシュストレージシステムにバイトを書き込むメソッドを定義します。まず、フラッシュメモリに適したサイズのメモリ内バッファに書き込み、いっぱいになると、その場所にある既存データを消去してからフラッシュメモリに書き込みます。また、粒度サイズの整数倍ではない未完成のバッファを書き込むための `flushSfudBuffer` もあります。取り込むデータは粒度サイズの正確な倍数にならないため、データの末尾部分も書き込む必要があります。

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### 課題 - 音声の録音を設定する

1. 新しいファイルを `src` フォルダーに作成し、次の名前を付けます `config.h`.

1. このファイルの先頭に次の内容を追加します：

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    このコードは、音声録音用の定数を設定します。

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. 新しいファイルを `src` フォルダーに作成し、次の名前を付けます `mic.h`.

1. このファイルの先頭に次の内容を追加します：

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    これには、必要なヘッダーファイルと、 `config.h` および `FlashWriter` ヘッダーファイルが含まれます。

1. 次のコードを追加して、次のクラスを定義します `Mic` マイクから音声を録音できる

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

    このクラスには現在、録音が開始されたかどうか、および録音を使用する準備ができたかどうかを追跡するフィールドがいくつかあるだけです。DMACをセットアップすると、メモリバッファに継続的に書き込みます。そのため、 `_isRecording` フラグは、これらを処理するか無視するかを示します。 `_isRecordingReady` フラグは、必要な4秒間の音声が録音されると設定されます。 `_writer` フィールドは、音声データをフラッシュメモリに保存するために使われます。

    A global variable is then declared for an instance of the `Mic` class.

1. 次のコードを `private` セクションに追加します。これは `Mic` クラスの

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

    コードは、DMACを設定してADCに接続し、2つの異なる交互バッファにデータを格納するよう設定する `configureDmaAdc` メソッドを定義します。 `_adc_buf_0` と `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. この下に、次のコードを追加します：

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

    このコードは、44バイトのメモリを占める構造体としてWAVヘッダーを定義します。音声ファイルのサンプルレート、サイズ、チャンネル数の情報を書き込みます。このヘッダーはフラッシュメモリに書き込まれます

1. このコードの下に、音声バッファの処理準備ができたときに呼び出すメソッドを宣言する次のコードを追加します：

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

    音声バッファは、ADCからの音声を格納する16ビット整数の配列です。ADCは12ビットの符号なし値を返します (0-1023)。そのため、これらを16ビットの符号付き値に変換してから、バイナリデータとして保存するために2バイトに変換する必要があります。

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. セクションに `public` クラスの `Mic` 次のコードを追加します：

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

    このコードは、DMACから呼び出され、バッファを処理するようコードに通知します。処理するデータがあるか確認し、該当するバッファを指定して `audioCallback` メソッドを呼び出します。

1. クラスの外側で、 `Mic mic;` 宣言の後に次のコードを追加します：

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    は、バッファの処理準備ができたときにDMACから呼び出されます。この関数は名前で検索されるため、呼び出されるには定義されているだけで十分です。 `DMAC_1_Handler` メソッドを

1. 次の2つのメソッドを `public` セクションに追加します。これは `Mic` クラスの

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

    メソッドには、 `init` クラスを初期化するコードが含まれています。このメソッドは、Micピンに適切な電圧を設定し、フラッシュメモリライターをセットアップしてWAVファイルのヘッダーを書き込み、DMACを設定します。 `Mic` メソッドは、音声の録音と使用が完了した後にフラッシュメモリをリセットし、ヘッダーを書き直します。 `reset` クラスの

### 課題 - 音声を録音する

1. ファイルに `main.cpp` ヘッダーファイルのincludeディレクティブを追加します： `mic.h` ヘッダーファイル

    ```cpp
    #include "mic.h"
    ```

1. 関数で、Cボタンを初期化します。このボタンを押すと音声の録音が始まり、4秒間続きます： `setup` 関数

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. この下でマイクを初期化し、音声を録音する準備ができたことをコンソールに出力します：

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. 関数の上に `loop` 録音した音声を処理する関数を定義します。現時点では何もしませんが、このレッスンの後半で、音声をテキストに変換するために音声データを送信します：

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. 次のコードを `loop` 関数に追加します：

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

    このコードはCボタンを確認します。押されていて、録音がまだ始まっていない場合は、 `_isRecording` クラスの `Mic` フィールドをtrueに設定します。これにより、 `audioCallback` クラスの `Mic` メソッドが、4秒間の音声が録音されるまで音声を保存します。4秒間の音声が録音されると、 `_isRecording` フィールドがfalseに設定され、 `_isRecordingReady` フィールドがtrueに設定されます。これを `loop` 関数で確認し、trueの場合は `processAudio` 関数を呼び出してから、マイクのクラスをリセットします。

1. このコードをビルドし、Wio Terminalにアップロードして、シリアルモニターで動作を確認します。Cボタンを押します (左側にある、電源スイッチに最も近いボタン)。そして話しかけてください。4秒間の音声が録音されます。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 このコードは次の [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) フォルダーにあります。

😀 音声録音プログラムはうまくいきました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->