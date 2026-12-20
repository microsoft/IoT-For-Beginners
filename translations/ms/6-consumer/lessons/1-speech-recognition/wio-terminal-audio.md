# Tangkap audio - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menulis kod untuk menangkap audio pada Wio Terminal anda. Penangkapan audio akan dikawal oleh salah satu butang di bahagian atas Wio Terminal.

## Programkan peranti untuk menangkap audio

Anda boleh menangkap audio daripada mikrofon menggunakan kod C++. Wio Terminal hanya mempunyai 192KB RAM, tidak cukup untuk menangkap audio lebih daripada beberapa saat. Ia juga mempunyai memori flash 4MB, jadi memori ini boleh digunakan sebaliknya dengan menyimpan audio yang ditangkap ke dalam memori flash.

Mikrofon terbina dalam menangkap isyarat analog, yang ditukar kepada isyarat digital yang boleh digunakan oleh Wio Terminal. Semasa menangkap audio, data perlu ditangkap pada masa yang tepat - contohnya, untuk menangkap audio pada 16KHz, audio perlu ditangkap tepat 16,000 kali sesaat, dengan sela masa yang sama antara setiap sampel. Daripada menggunakan kod anda untuk melakukan ini, anda boleh menggunakan pengawal capaian memori terus (DMAC). Ini ialah litar yang boleh menangkap isyarat dari suatu tempat dan menulisnya ke memori, tanpa mengganggu kod yang sedang berjalan pada pemproses anda.

✅ Baca lebih lanjut tentang DMA di [halaman capaian memori terus di Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![Audio daripada mikrofon dihantar ke ADC, kemudian ke DMAC. Data ini ditulis ke satu penimbal. Apabila penimbal ini penuh, kandungannya diproses dan DMAC menulis ke penimbal kedua](../../../../../translated_images/ms/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC boleh menangkap audio daripada ADC pada sela masa tetap, seperti 16,000 kali sesaat untuk audio 16KHz. DMAC boleh menulis data yang ditangkap ini ke penimbal memori yang telah diperuntukkan terlebih dahulu, dan apabila penimbal penuh, menjadikannya tersedia untuk diproses oleh kod anda. Penggunaan memori ini boleh melambatkan penangkapan audio, tetapi anda boleh menyediakan beberapa penimbal. DMAC menulis ke penimbal 1, kemudian apabila penimbal itu penuh, DMAC memaklumkan kod anda untuk memproses penimbal 1, sementara DMAC menulis ke penimbal 2. Apabila penimbal 2 penuh, DMAC memaklumkan kod anda dan kembali menulis ke penimbal 1. Dengan cara ini, selagi anda memproses setiap penimbal dalam masa yang lebih singkat daripada masa yang diperlukan untuk mengisinya, anda tidak akan kehilangan sebarang data.

Setelah setiap penimbal ditangkap, kandungannya boleh ditulis ke memori flash. Penulisan ke memori flash perlu menggunakan alamat yang ditetapkan, dengan menyatakan lokasi dan saiz data yang hendak ditulis, seperti mengemas kini tatasusunan bait dalam memori. Memori flash mempunyai butiran saiz, yang bermaksud operasi pemadaman dan penulisan bukan sahaja perlu menggunakan saiz tetap, malah perlu sejajar dengan saiz tersebut. Contohnya, jika butirannya bersaiz 4096 bait dan anda meminta pemadaman pada alamat 4200, semua data dari alamat 4096 hingga 8192 mungkin dipadamkan. Ini bermaksud apabila anda menulis data audio ke memori flash, data itu perlu ditulis dalam ketulan yang bersaiz betul.

### Tugas - konfigurasikan memori flash

1. Cipta projek Wio Terminal baharu menggunakan PlatformIO. Namakan projek ini `smart-timer`. Tambahkan kod dalam `setup` fungsi untuk mengkonfigurasikan port bersiri.

1. Tambahkan kebergantungan pustaka berikut pada `platformio.ini` fail untuk menyediakan akses kepada memori flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Buka `main.cpp` fail dan tambahkan arahan include berikut untuk pustaka memori flash di bahagian atas fail:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD ialah singkatan bagi Serial Flash Universal Driver, dan merupakan pustaka yang direka untuk berfungsi dengan semua cip memori flash

1. Dalam `setup` fungsi, tambahkan kod berikut untuk menyediakan pustaka storan flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Kod ini berulang sehingga pustaka SFUD dimulakan, kemudian mengaktifkan bacaan pantas. Memori flash terbina dalam boleh diakses menggunakan Antara Muka Bersiri Periferal Beratur (QSPI), sejenis pengawal SPI yang membolehkan akses berterusan melalui baris gilir dengan penggunaan pemproses yang minimum. Ini menjadikan bacaan dan penulisan ke memori flash lebih pantas.

1. Cipta fail baharu dalam folder `src` yang dinamakan `flash_writer.h`.

1. Tambahkan perkara berikut di bahagian atas fail ini:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Ini menyertakan beberapa fail pengepala yang diperlukan, termasuk fail pengepala untuk pustaka SFUD bagi berinteraksi dengan memori flash

1. Takrifkan kelas dalam fail pengepala baharu ini yang dinamakan `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Dalam bahagian `private` , tambahkan kod berikut:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Ini mentakrifkan beberapa medan untuk penimbal yang digunakan bagi menyimpan data sebelum menulisnya ke memori flash. Terdapat tatasusunan bait, `_sfudBuffer`, untuk menulis data, dan apabila penimbal ini penuh, data akan ditulis ke memori flash. Medan `_sfudBufferPos` menyimpan lokasi semasa untuk menulis dalam penimbal ini, manakala `_sfudBufferWritePos` menyimpan lokasi dalam memori flash untuk menulis data. `_flash` ialah penuding kepada memori flash untuk menulis data - sesetengah mikropengawal mempunyai beberapa cip memori flash.

1. Tambahkan kaedah berikut pada bahagian `public` untuk memulakan kelas ini:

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

    Ini mengkonfigurasikan memori flash pada Wio Terminal untuk penulisan, dan menyediakan penimbal berdasarkan saiz butiran memori flash. Kod ini berada dalam kaedah `init` , bukannya constructor, kerana kaedah ini perlu dipanggil selepas memori flash disediakan dalam `setup` fungsi.

1. Tambahkan kod berikut pada bahagian `public` :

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

    Kod ini mentakrifkan kaedah untuk menulis bait ke sistem storan flash. Kod ini berfungsi dengan menulis ke penimbal dalam memori yang bersaiz tepat untuk memori flash, dan apabila penimbal penuh, kandungannya ditulis ke memori flash dengan memadam sebarang data sedia ada di lokasi tersebut. Terdapat juga kaedah `flushSfudBuffer` untuk menulis penimbal yang belum penuh, kerana data yang ditangkap tidak akan merupakan gandaan tepat saiz butiran, jadi bahagian akhir data perlu ditulis.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Tugas - sediakan penangkapan audio

1. Cipta fail baharu dalam folder `src` yang dinamakan `config.h`.

1. Tambahkan perkara berikut di bahagian atas fail ini:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Kod ini menyediakan beberapa pemalar untuk penangkapan audio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Cipta fail baharu dalam folder `src` yang dinamakan `mic.h`.

1. Tambahkan perkara berikut di bahagian atas fail ini:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Ini menyertakan beberapa fail pengepala yang diperlukan, termasuk `config.h` dan `FlashWriter` fail pengepala.

1. Tambahkan kod berikut untuk mentakrifkan kelas `Mic` yang boleh menangkap audio daripada mikrofon:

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

    Pada masa ini, kelas ini hanya mempunyai beberapa medan untuk menjejak sama ada rakaman telah dimulakan dan sama ada rakaman sedia digunakan. Apabila DMAC disediakan, ia menulis secara berterusan ke penimbal memori, jadi bendera `_isRecording` menentukan sama ada penimbal ini perlu diproses atau diabaikan. Bendera `_isRecordingReady` akan ditetapkan apabila audio selama 4 saat yang diperlukan telah ditangkap. Medan `_writer` digunakan untuk menyimpan data audio ke memori flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Tambahkan kod berikut pada bahagian `private` bagi kelas `Mic` :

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

    Kod ini mentakrifkan kaedah `configureDmaAdc` yang mengkonfigurasikan DMAC, menyambungkannya kepada ADC dan menetapkannya untuk mengisi dua penimbal berselang-seli yang berbeza, `_adc_buf_0` dan `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Di bawah bahagian ini, tambahkan kod berikut:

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

    Kod ini mentakrifkan pengepala WAV sebagai struct yang menggunakan 44 bait memori. Kod ini menulis butiran tentang kadar, saiz dan bilangan saluran fail audio. Pengepala ini kemudian ditulis ke memori flash

1. Di bawah kod ini, tambahkan perkara berikut untuk mengisytiharkan kaedah yang akan dipanggil apabila penimbal audio sedia diproses:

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

    Penimbal audio ialah tatasusunan integer 16-bit yang mengandungi audio daripada ADC. ADC mengembalikan nilai tanpa tanda 12-bit (0-1023), jadi nilai ini perlu ditukar kepada nilai bertanda 16-bit, kemudian ditukar menjadi 2 bait untuk disimpan sebagai data binari mentah.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Dalam bahagian `public` bagi kelas `Mic` , tambahkan kod berikut:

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

    Kod ini akan dipanggil oleh DMAC untuk memberitahu kod anda supaya memproses penimbal. Kod ini menyemak sama ada terdapat data untuk diproses, lalu memanggil kaedah `audioCallback` dengan penimbal yang berkenaan.

1. Di luar kelas, selepas pengisytiharan `Mic mic;` , tambahkan kod berikut:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Kaedah `DMAC_1_Handler` akan dipanggil oleh DMAC apabila penimbal sedia diproses. Fungsi ini dicari berdasarkan nama, jadi fungsi ini hanya perlu wujud untuk dipanggil.

1. Tambahkan dua kaedah berikut pada bahagian `public` bagi kelas `Mic` :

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

    Kaedah `init` mengandungi kod untuk memulakan kelas `Mic` . Kaedah ini menetapkan voltan yang betul untuk pin Mic, menyediakan penulis memori flash, menulis pengepala fail WAV dan mengkonfigurasikan DMAC. Kaedah `reset` menetapkan semula memori flash dan menulis semula pengepala selepas audio ditangkap dan digunakan.

### Tugas - tangkap audio

1. Dalam fail `main.cpp` , tambahkan arahan include untuk fail pengepala `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Dalam fungsi `setup` , mulakan butang C. Penangkapan audio akan bermula apabila butang ini ditekan dan berterusan selama 4 saat:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Di bawah bahagian ini, mulakan mikrofon, kemudian cetak pada konsol bahawa audio sedia untuk ditangkap:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Di atas fungsi `loop` , takrifkan fungsi untuk memproses audio yang ditangkap. Buat masa ini fungsi ini tidak melakukan apa-apa, tetapi kemudian dalam pelajaran ini fungsi ini akan menghantar pertuturan untuk ditukar kepada teks:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Tambahkan perkara berikut pada fungsi `loop` :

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

    Kod ini menyemak butang C. Jika butang ini ditekan dan rakaman belum dimulakan, medan `_isRecording` bagi kelas `Mic` akan ditetapkan kepada benar. Ini akan menyebabkan kaedah `audioCallback` bagi kelas `Mic` menyimpan audio sehingga 4 saat audio ditangkap. Setelah 4 saat audio ditangkap, medan `_isRecording` ditetapkan kepada palsu dan medan `_isRecordingReady` ditetapkan kepada benar. Perkara ini kemudian disemak dalam fungsi `loop` , dan apabila nilainya benar, fungsi `processAudio` dipanggil, kemudian kelas mikrofon ditetapkan semula.

1. Bina kod ini, muat naik ke Wio Terminal anda dan uji melalui pemantau bersiri. Tekan butang C (butang di sebelah kiri, yang paling hampir dengan suis kuasa), kemudian bercakap. Audio selama 4 saat akan ditangkap.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Anda boleh menemukan kod ini dalam [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) folder tersebut.

😀 Program rakaman audio anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->