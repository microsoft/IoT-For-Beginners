# Record audio - Wio Terminal

For dis part of di lesson, you go write code to record audio for your Wio Terminal. One of di buttons for top of di Wio Terminal go control di audio recording.

## Set up di device to record audio

You fit record audio from di microphone with C++ code. Di Wio Terminal get only 192KB of RAM, wey no reach to record more than small seconds of audio. E still get 4MB of flash memory, so you fit use am instead, save di audio wey you record to di flash memory.

Di microphone wey dey inside di device dey capture analog signal, wey go change to digital signal wey di Wio Terminal fit use. When you dey record audio, you need capture di data at di correct time - for example, to record audio at 16KHz, you need capture di audio exactly 16,000 times every second, with equal time between each sample. Instead of using your code to do dis, you fit use di direct memory access controller (DMAC). Dis na circuitry wey fit capture signal from somewhere and write am to memory, without interrupting di code wey dey run for di processor.

✅ Read more about DMA for di [direct memory access page on Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![Audio from di mic dey go to ADC, then to di DMAC. Dis one dey write am to one buffer. When dis buffer full, dem go process am and di DMAC go write to another buffer](../../../../../translated_images/pcm/dmac-adc-buffers.4509aee49145c90b.webp)

Di DMAC fit capture audio from di ADC at fixed intervals, like 16,000 times every second for 16KHz audio. E fit write di captured data to memory buffer wey dem don allocate before, and when dis buffer full, e go make am available for your code to process. Using dis memory fit delay audio recording, but you fit set up plenty buffers. Di DMAC dey write to buffer 1, then when e full, e go notify your code to process buffer 1, while di DMAC dey write to buffer 2. When buffer 2 full, e go notify your code, then e go start writing to buffer 1 again. So as long as you process each buffer faster than di time e take to fill one, you no go lose any data.

After dem capture each buffer, dem fit write am to di flash memory. You need write to flash memory using addresses wey dem don define, to show where to write and how much data to write, just like when you dey update array of bytes for memory. Flash memory get granularity, wey mean say erase and write operations no just need fixed size, dem must also line up with dat size. For example, if di granularity na 4096 bytes and you request to erase at address 4200, e fit erase all di data from address 4096 reach 8192. Dis mean say when you write di audio data to flash memory, you must write am in chunks wey get di correct size.

### Task - set up flash memory

1. Create brand new Wio Terminal project using PlatformIO. Call dis project `smart-timer`. Add code inside di `setup` function to set up di serial port.

1. Add dis library dependencies to di `platformio.ini` file so you fit access di flash memory:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Open di `main.cpp` file and add dis include directive for di flash memory library for di top of di file:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD mean Serial Flash Universal Driver, and e na library wey dem design to work with all flash memory chips

1. Inside di `setup` function, add dis code to set up di flash storage library:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Dis one go continue looping until di SFUD library don initialize, then e go turn on fast reads. You fit access di flash memory wey dey inside with Queued Serial Peripheral Interface (QSPI), wey be one type of SPI controller wey allow continuous access through queue, while using small amount of processor power. Dis one make am faster to read and write to flash memory.

1. Create new file inside di `src` folder and call am `flash_writer.h`.

1. Add dis to di top of di file:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Dis one include some header files wey you need, including di header file for SFUD library to work with flash memory

1. Define class inside dis new header file and call am `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Inside di `private` section, add dis code:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Dis one define some fields for di buffer wey go store data before dem write am to flash memory. E get byte array, `_sfudBuffer`, to write data to, and when e full, dem go write di data to flash memory. Di `_sfudBufferPos` field dey store di current place to write to inside dis buffer, and di `_sfudBufferWritePos` dey store di place inside flash memory wey dem go write to. `_flash` na pointer to di flash memory wey dem go write to - some microcontrollers get more than one flash memory chip.

1. Add dis method to di `public` section to initialize dis class:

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

    Dis one set up di flash memory for di Wio Terminal to write to, and set up di buffers based on di grain size of di flash memory. Dis dey inside one `init` method, instead of constructor, because dem need to call am after dem don set up di flash memory inside di `setup` function.

1. Add dis code to di `public` section:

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

    Dis code define methods to write bytes to di flash storage system. E work by writing to buffer inside memory wey get di correct size for di flash memory, and when dis buffer full, dem go write am to di flash memory, after dem don erase any data wey dey there before. E still get one `flushSfudBuffer` to write buffer wey no full, because di data wey dem dey record no go get exact multiples of di grain size, so dem need write di last part of di data.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Task - set up audio recording

1. Create new file inside di `src` folder and call am `config.h`.

1. Add dis to di top of di file:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Dis code dey set up some constants for audio recording.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Create new file inside di `src` folder and call am `mic.h`.

1. Add dis to di top of di file:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Dis one include some header files wey you need, including di `config.h` and di `FlashWriter` header files.

1. Add dis to define one `Mic` class wey fit record from di microphone:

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

    For now, dis class get only some fields to track whether recording don start and whether recording don ready to use. When dem don set up di DMAC, e dey write to memory buffers continuously, so di `_isRecording` flag dey show whether dem suppose process these buffers or ignore dem. Di `_isRecordingReady` flag go become set when di required 4 seconds of audio don record. Di `_writer` field dey save di audio data to flash memory.

    A global variable is then declared for an instance of the `Mic` class.

1. Add dis code to di `private` section of di `Mic` class:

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

    Dis code define one `configureDmaAdc` method wey dey set up di DMAC, connect am to di ADC, and set am to fill two different buffers one after another, `_adc_buf_0` and `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Add dis code underneath:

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

    Dis code define di WAV header as struct wey use 44 bytes of memory. E write details inside am about di audio file rate, size, and number of channels. Dem go write dis header to di flash memory

1. Under dis code, add dis one to declare method wey dem go call when di audio buffers ready for processing:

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

    Di audio buffers na arrays of 16-bit integers wey get audio from di ADC. Di ADC dey return 12-bit unsigned values (0-1023), so dem need change these to 16-bit signed values, then change dem to 2 bytes so dem fit store dem as raw binary data.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Inside di `public` section of di `Mic` class, add dis code:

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

    Di DMAC go call dis code to tell your code to process di buffers. E go check say data dey to process, then e go call di `audioCallback` method with di correct buffer.

1. Outside di class, after di `Mic mic;` declaration, add dis code:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Di `DMAC_1_Handler` go be called by di DMAC when di buffers ready for processing. Dem go find dis function by name, so e just need to dey there for dem to call am.

1. Add dis two methods to di `public` section of di `Mic` class:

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

    Di `init` method get code to initialize di `Mic` class. Dis method set di correct voltage for di Mic pin, set up di flash memory writer, write di WAV file header, and set up di DMAC. Di `reset` method dey reset di flash memory and write di header again after dem don record and use di audio.

### Task - record audio

1. Inside di `main.cpp` file, add include directive for di `mic.h` header file:

    ```cpp
    #include "mic.h"
    ```

1. Inside di `setup` function, initialize di C button. Audio recording go start when you press dis button, and e go continue for 4 seconds:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Under dis, initialize di microphone, then print for di console say audio don ready to record:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Before di `loop` function, define function to process di audio wey dem record. For now, e no dey do anything, but later for dis lesson e go send di speech make dem change am to text:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Add dis to di `loop` function:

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

    Dis code dey check di C button, and if you press am and recording never start, dem go set di `_isRecording` field of di `Mic` class to true. Dis go make di `audioCallback` method of di `Mic` class store audio until dem don record 4 seconds. When dem don record 4 seconds of audio, dem go set di `_isRecording` field to false, and dem go set di `_isRecordingReady` field to true. Dem go check dis inside di `loop` function, and when e true, dem go call di `processAudio` function, then dem go reset di mic class.

1. Build dis code, upload am to your Wio Terminal, then test am with di serial monitor. Press di C button (di one for di left side, wey dey closest to di power switch), then talk. Dem go record 4 seconds of audio.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 You fit find dis code for di [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) folder.

😀 Your audio recording program don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->