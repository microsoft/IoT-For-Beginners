# 오디오 캡처 - Wio Terminal

이 수업의 이 부분에서는 Wio Terminal에서 오디오를 캡처하는 코드를 작성합니다. 오디오 캡처는 Wio Terminal 상단에 있는 버튼 중 하나로 제어합니다.

## 오디오를 캡처하도록 장치 프로그래밍하기

C++ 코드를 사용하여 마이크에서 오디오를 캡처할 수 있습니다. Wio Terminal에는 RAM이 192KB밖에 없어 몇 초 이상의 오디오를 캡처하기에는 부족합니다. 하지만 플래시 메모리가 4MB 있으므로, 이를 대신 사용해 캡처한 오디오를 저장할 수 있습니다.

내장 마이크는 아날로그 신호를 캡처하며, 이 신호는 Wio Terminal에서 사용할 수 있도록 디지털 신호로 변환됩니다. 오디오를 캡처할 때는 올바른 시점에 데이터를 캡처해야 합니다. 예를 들어 16KHz 오디오를 캡처하려면 매초 정확히 16,000회, 각 샘플 간격이 동일하도록 오디오를 캡처해야 합니다. 이를 처리하는 코드를 직접 작성하는 대신 직접 메모리 액세스 컨트롤러를 사용할 수 있습니다 (DMAC)입니다. 이 회로는 프로세서에서 실행 중인 코드를 중단하지 않고 어딘가에서 신호를 캡처하여 메모리에 기록할 수 있습니다.

✅ DMA에 대해 자세히 알아보려면 [Wikipedia의 직접 메모리 액세스 페이지를 읽어 보세요](https://wikipedia.org/wiki/Direct_memory_access).

![마이크의 오디오는 ADC로 전달된 다음 DMAC로 전달됩니다. DMAC는 데이터를 버퍼 하나에 기록합니다. 이 버퍼가 가득 차면 처리되고, DMAC는 두 번째 버퍼에 기록합니다](../../../../../translated_images/ko/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC는 16KHz 오디오의 경우 초당 16,000회와 같이 고정된 간격으로 ADC에서 오디오를 캡처할 수 있습니다. 캡처한 데이터를 미리 할당된 메모리 버퍼에 기록하고, 버퍼가 가득 차면 코드에서 처리할 수 있도록 합니다. 이 메모리를 사용하면 오디오 캡처가 지연될 수 있지만, 여러 버퍼를 설정할 수 있습니다. DMAC는 버퍼 1에 기록하다가 버퍼가 가득 차면 코드에 버퍼 1을 처리하라고 알리고, 그동안 버퍼 2에 기록합니다. 버퍼 2가 가득 차면 코드에 알린 뒤 다시 버퍼 1에 기록합니다. 따라서 각 버퍼가 가득 차는 데 걸리는 시간보다 빠르게 버퍼를 처리하기만 하면 데이터를 잃지 않습니다.

각 버퍼의 캡처가 끝나면 플래시 메모리에 기록할 수 있습니다. 플래시 메모리에 기록하려면 기록할 위치와 크기를 지정하는 주소가 필요합니다. 이는 메모리의 바이트 배열을 업데이트하는 것과 비슷합니다. 플래시 메모리에는 입도가 있어 지우기 및 쓰기 작업은 고정된 크기뿐 아니라 해당 크기의 경계에 맞춰야 합니다. 예를 들어 입도가 4096바이트이고 주소 4200에서 지우기를 요청하면 주소 4096부터 8192까지의 모든 데이터가 지워질 수 있습니다. 따라서 오디오 데이터를 플래시 메모리에 기록할 때는 올바른 크기의 청크로 나누어야 합니다.

### 작업 - 플래시 메모리 구성하기

1. PlatformIO를 사용해 완전히 새로운 Wio Terminal 프로젝트를 만드세요. 이 프로젝트의 이름을 `smart-timer`라고 지정하세요. `setup` 함수에 코드를 추가해 직렬 포트를 구성하세요.

1. 다음 라이브러리 종속성을 `platformio.ini` 파일에 추가해 플래시 메모리에 접근할 수 있도록 하세요:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. 파일을 열고 `main.cpp` 파일 상단에 플래시 메모리 라이브러리를 위한 다음 include 지시문을 추가하세요:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD는 Serial Flash Universal Driver의 약자로, 모든 플래시 메모리 칩에서 작동하도록 설계된 라이브러리입니다

1. 함수에 `setup` 다음 코드를 추가해 플래시 저장소 라이브러리를 설정하세요:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    이 코드는 SFUD 라이브러리가 초기화될 때까지 반복한 다음 빠른 읽기를 활성화합니다. 내장 플래시 메모리는 Queued Serial Peripheral Interface를 사용해 접근할 수 있습니다 (QSPI)는 프로세서 사용을 최소화하면서 큐를 통해 연속적으로 접근할 수 있는 SPI 컨트롤러의 한 종류입니다. 따라서 플래시 메모리의 읽기와 쓰기 속도가 더 빨라집니다.

1. 새 파일을 `src` 폴더에 만들고 이름을 `flash_writer.h`.

1. 이 파일의 상단에 다음 내용을 추가하세요:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    여기에는 플래시 메모리와 상호 작용하기 위한 SFUD 라이브러리 헤더 파일을 비롯해 필요한 헤더 파일이 포함됩니다

1. 이 새 헤더 파일에 다음 이름의 클래스를 정의하세요: `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. 섹션에 `private` 다음 코드를 추가하세요:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    여기서는 플래시 메모리에 기록하기 전에 데이터를 저장하는 버퍼에 사용할 필드를 정의합니다. 바이트 배열이 있으며, `_sfudBuffer`에 데이터를 기록하고, 이 배열이 가득 차면 데이터를 플래시 메모리에 기록합니다. `_sfudBufferPos` 필드에는 이 버퍼에서 현재 기록할 위치가 저장되고, `_sfudBufferWritePos` 에는 플래시 메모리에서 기록할 위치가 저장됩니다. `_flash` 는 기록할 플래시 메모리를 가리키는 포인터입니다. 일부 마이크로컨트롤러에는 플래시 메모리 칩이 여러 개 있습니다.

1. 이 클래스를 초기화하는 다음 메서드를 `public` 섹션에 추가하세요:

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

    이 코드는 Wio Terminal에서 기록할 플래시 메모리를 구성하고, 플래시 메모리의 입도에 따라 버퍼를 설정합니다. 이는 `init` 함수에서 플래시 메모리를 설정한 다음 호출해야 하므로 생성자가 아니라 `setup` 메서드입니다.

1. 다음 코드를 `public` 섹션에 추가하세요:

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

    이 코드는 플래시 저장소 시스템에 바이트를 기록하는 메서드를 정의합니다. 플래시 메모리에 맞는 크기의 메모리 내 버퍼에 데이터를 기록하고, 버퍼가 가득 차면 해당 위치의 기존 데이터를 지운 뒤 플래시 메모리에 기록합니다. 또한 불완전한 버퍼를 기록하는 `flushSfudBuffer` 도 있습니다. 캡처된 데이터의 크기는 입도의 배수가 아닐 수 있으므로 데이터의 마지막 부분도 기록해야 합니다.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### 작업 - 오디오 캡처 설정하기

1. 새 파일을 `src` 폴더에 만들고 이름을 `config.h`.

1. 이 파일의 상단에 다음 내용을 추가하세요:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    이 코드는 오디오 캡처에 사용할 상수를 설정합니다.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. 새 파일을 `src` 폴더에 만들고 이름을 `mic.h`.

1. 이 파일의 상단에 다음 내용을 추가하세요:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    여기에는 필요한 헤더 파일과 함께 `config.h` 및 `FlashWriter` 헤더 파일이 포함됩니다.

1. 마이크에서 오디오를 캡처할 수 있는 `Mic` 클래스를 정의하려면 다음을 추가하세요:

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

    현재 이 클래스에는 녹음이 시작되었는지, 녹음 데이터를 사용할 준비가 되었는지 추적하는 필드 두 개만 있습니다. DMAC를 설정하면 메모리 버퍼에 계속 데이터를 기록하므로, `_isRecording` 플래그는 이 데이터를 처리할지 무시할지를 결정합니다. `_isRecordingReady` 플래그는 필요한 4초 분량의 오디오가 캡처되면 설정됩니다. `_writer` 필드는 오디오 데이터를 플래시 메모리에 저장하는 데 사용됩니다.

    A global variable is then declared for an instance of the `Mic` class.

1. 다음 코드를 `private` 의 `Mic` 섹션에 추가하세요:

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

    이 코드는 `configureDmaAdc` 메서드를 정의합니다. 이 메서드는 DMAC를 구성하고 ADC에 연결한 뒤 번갈아 사용하는 두 개의 버퍼에 데이터를 채우도록 설정합니다. 두 버퍼는 `_adc_buf_0` 및 `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. 그 아래에 다음 코드를 추가하세요:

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

    이 코드는 WAV 헤더를 44바이트의 메모리를 차지하는 구조체로 정의합니다. 여기에 오디오 파일의 속도, 크기, 채널 수에 관한 세부 정보를 기록합니다. 그런 다음 이 헤더를 플래시 메모리에 기록합니다

1. 이 코드 아래에 오디오 버퍼를 처리할 준비가 되었을 때 호출할 메서드를 선언하는 다음 내용을 추가하세요:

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

    오디오 버퍼는 ADC에서 받은 오디오를 담는 16비트 정수 배열입니다. ADC는 12비트 부호 없는 값을 반환합니다 (0-1023). 따라서 이 값을 16비트 부호 있는 값으로 변환한 다음, 원시 바이너리 데이터로 저장할 수 있도록 2바이트로 변환해야 합니다.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. 의 `public` 클래스의 `Mic` 섹션에 다음 코드를 추가하세요:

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

    DMAC는 이 코드를 호출해 버퍼를 처리하도록 코드에 알립니다. 이 코드는 처리할 데이터가 있는지 확인하고, 해당 버퍼를 사용해 `audioCallback` 메서드를 호출합니다.

1. 클래스 바깥의 `Mic mic;` 선언 뒤에 다음 코드를 추가하세요:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    는 `DMAC_1_Handler` 버퍼를 처리할 준비가 되면 DMAC가 호출합니다. 이 함수는 이름으로 찾아 호출하므로, 호출될 수 있도록 존재하기만 하면 됩니다.

1. 다음 두 메서드를 `public` 클래스의 `Mic` 섹션에 추가하세요:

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

    메서드에는 `init` 클래스를 초기화하는 코드가 들어 있습니다. 이 메서드는 Mic 핀에 올바른 전압을 설정하고, 플래시 메모리 기록기를 설정하고, WAV 파일 헤더를 기록한 다음 DMAC를 구성합니다. `Mic` 메서드는 오디오를 캡처하고 사용한 뒤 플래시 메모리를 초기화하고 헤더를 다시 기록합니다. `reset` 작업 - 오디오 캡처하기

### 작업 - 오디오 캡처하기

1. 파일에서 `main.cpp` 헤더 파일을 위한 include 지시문을 추가하세요: `mic.h` 헤더 파일을 추가하세요:

    ```cpp
    #include "mic.h"
    ```

1. 파일의 `setup` 함수에서 C 버튼을 초기화하세요. 이 버튼을 누르면 오디오 캡처가 시작되고 4초 동안 계속됩니다:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. 그 아래에서 마이크를 초기화한 다음, 오디오를 캡처할 준비가 되었다고 콘솔에 출력하세요:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. 함수 위에 `loop` 캡처한 오디오를 처리할 함수를 정의하세요. 지금은 아무 작업도 하지 않지만, 이 수업의 뒷부분에서 음성을 텍스트로 변환하도록 전송할 예정입니다:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. 다음을 `loop` 함수에 추가하세요:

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

    이 코드는 C 버튼을 확인합니다. 버튼이 눌렸고 녹음이 시작되지 않았다면 `_isRecording` 클래스의 `Mic` 필드를 true로 설정합니다. 그러면 `audioCallback` 클래스의 `Mic` 메서드가 4초 분량의 오디오가 캡처될 때까지 오디오를 저장합니다. 4초 분량의 오디오가 캡처되면 `_isRecording` 필드를 false로 설정하고 `_isRecordingReady` 필드를 true로 설정합니다. 그런 다음 `loop` 함수에서 이 값을 확인하고, 값이 true이면 `processAudio` 함수를 호출한 뒤 마이크 클래스를 초기화합니다.

1. 이 코드를 빌드하고 Wio Terminal에 업로드한 다음 직렬 모니터에서 테스트하세요. C 버튼을 누르세요 (전원 스위치에 가장 가까운 왼쪽의 버튼)을 누른 다음 말해 보세요. 4초 분량의 오디오가 캡처됩니다.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 다음에서 이 코드를 찾을 수 있습니다 [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) 폴더.

😀 오디오 녹음 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->