# Merekam audio - Wio Terminal

Pada bagian pelajaran ini, Anda akan menulis kode untuk merekam audio di Wio Terminal. Perekaman audio akan dikendalikan oleh salah satu tombol di bagian atas Wio Terminal.

## Program perangkat untuk merekam audio

Anda dapat merekam audio dari mikrofon menggunakan kode C++. Wio Terminal hanya memiliki RAM 192 KB, tidak cukup untuk merekam audio lebih dari beberapa detik. Perangkat ini juga memiliki memori flash 4 MB, sehingga memori ini dapat digunakan sebagai gantinya dengan menyimpan audio yang direkam ke memori flash.

Mikrofon bawaan merekam sinyal analog, yang kemudian diubah menjadi sinyal digital yang dapat digunakan Wio Terminal. Saat merekam audio, data harus direkam pada waktu yang tepat—misalnya, untuk merekam audio pada 16 KHz, audio harus direkam tepat 16.000 kali per detik, dengan jeda yang sama di antara setiap sampel. Alih-alih menggunakan kode Anda untuk melakukan hal ini, Anda dapat menggunakan pengendali akses memori langsung (DMAC). Ini adalah rangkaian yang dapat merekam sinyal dari suatu sumber dan menuliskannya ke memori tanpa mengganggu kode yang berjalan di prosesor.

✅ Baca selengkapnya tentang DMA di [halaman akses memori langsung di Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![Audio dari mikrofon masuk ke ADC, lalu ke DMAC. Data ini ditulis ke satu buffer. Saat buffer ini penuh, isinya diproses dan DMAC menulis ke buffer kedua](../../../../../translated_images/id/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC dapat merekam audio dari ADC pada interval tetap, seperti 16.000 kali per detik untuk audio 16 KHz. DMAC dapat menulis data yang direkam ke buffer memori yang telah dialokasikan sebelumnya, lalu setelah buffer penuh, membuatnya tersedia bagi kode Anda untuk diproses. Penggunaan memori ini dapat menunda perekaman audio, tetapi Anda dapat menyiapkan beberapa buffer. DMAC menulis ke buffer 1, lalu saat buffer penuh, memberi tahu kode Anda untuk memproses buffer 1 sementara DMAC menulis ke buffer 2. Saat buffer 2 penuh, DMAC memberi tahu kode Anda, lalu kembali menulis ke buffer 1. Dengan begitu, selama Anda memproses setiap buffer dalam waktu yang lebih singkat daripada waktu yang dibutuhkan untuk mengisinya, tidak ada data yang hilang.

Setelah setiap buffer direkam, isinya dapat ditulis ke memori flash. Penulisan ke memori flash harus menggunakan alamat yang ditentukan, dengan menyebutkan lokasi dan ukuran data yang akan ditulis, serupa dengan memperbarui array byte di memori. Memori flash memiliki granularitas, artinya operasi penghapusan dan penulisan bergantung pada ukuran tetap dan harus sejajar dengan ukuran tersebut. Misalnya, jika granularitasnya 4096 byte dan Anda meminta penghapusan pada alamat 4200, semua data dari alamat 4096 hingga 8192 dapat terhapus. Artinya, saat menulis data audio ke memori flash, data harus ditulis dalam potongan berukuran tepat.

### Tugas - mengonfigurasi memori flash

1. Buat proyek Wio Terminal baru menggunakan PlatformIO. Beri nama proyek ini `smart-timer`. Tambahkan kode di `setup` fungsi untuk mengonfigurasi port serial.

1. Tambahkan dependensi pustaka berikut ke `platformio.ini` file untuk menyediakan akses ke memori flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Buka `main.cpp` file dan tambahkan direktif include berikut untuk pustaka memori flash di bagian atas file:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD adalah singkatan dari Serial Flash Universal Driver, sebuah pustaka yang dirancang agar dapat digunakan dengan semua chip memori flash

1. Di dalam `setup` fungsi, tambahkan kode berikut untuk menyiapkan pustaka penyimpanan flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Kode ini melakukan perulangan hingga pustaka SFUD diinisialisasi, lalu mengaktifkan pembacaan cepat. Memori flash bawaan dapat diakses menggunakan Queued Serial Peripheral Interface (QSPI), sejenis pengendali SPI yang memungkinkan akses berkelanjutan melalui antrean dengan penggunaan prosesor yang minimal. Hal ini membuat pembacaan dan penulisan ke memori flash menjadi lebih cepat.

1. Buat file baru di folder `src` bernama `flash_writer.h`.

1. Tambahkan kode berikut di bagian atas file ini:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Kode ini menyertakan beberapa file header yang diperlukan, termasuk file header untuk pustaka SFUD agar dapat berinteraksi dengan memori flash

1. Definisikan sebuah kelas di file header baru ini bernama `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Di bagian `private` tambahkan kode berikut:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Kode ini mendefinisikan beberapa field untuk buffer yang digunakan menyimpan data sebelum menulisnya ke memori flash. Ada array byte, `_sfudBuffer`, untuk menulis data, dan saat array ini penuh, data akan ditulis ke memori flash. Field `_sfudBufferPos` menyimpan lokasi saat ini untuk menulis data di buffer ini, sedangkan `_sfudBufferWritePos` menyimpan lokasi di memori flash untuk menulis data. `_flash` adalah penunjuk ke memori flash tempat data akan ditulis—beberapa mikrokontroler memiliki beberapa chip memori flash.

1. Tambahkan metode berikut ke bagian `public` untuk menginisialisasi kelas ini:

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

    Kode ini mengonfigurasi memori flash pada Wio Terminal yang akan digunakan untuk menulis, serta menyiapkan buffer berdasarkan ukuran granularitas memori flash. Kode ini berada dalam metode `init` , bukan konstruktor, karena perlu dipanggil setelah memori flash disiapkan di dalam fungsi `setup` .

1. Tambahkan kode berikut ke bagian `public` :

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

    Kode ini mendefinisikan metode untuk menulis byte ke sistem penyimpanan flash. Caranya adalah dengan menulis ke buffer dalam memori yang ukurannya sesuai dengan memori flash. Saat buffer ini penuh, isinya ditulis ke memori flash dan data lama di lokasi tersebut dihapus. Ada juga metode `flushSfudBuffer` untuk menulis buffer yang belum penuh, karena data yang direkam tidak akan selalu berjumlah kelipatan tepat dari ukuran granularitas, sehingga bagian akhir data juga perlu ditulis.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Tugas - menyiapkan perekaman audio

1. Buat file baru di folder `src` bernama `config.h`.

1. Tambahkan kode berikut di bagian atas file ini:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Kode ini menyiapkan beberapa konstanta untuk perekaman audio.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Buat file baru di folder `src` bernama `mic.h`.

1. Tambahkan kode berikut di bagian atas file ini:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Kode ini menyertakan beberapa file header yang diperlukan, termasuk file header `config.h` dan `FlashWriter` .

1. Tambahkan kode berikut untuk mendefinisikan kelas `Mic` yang dapat merekam dari mikrofon:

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

    Saat ini, kelas ini hanya memiliki beberapa field untuk melacak apakah perekaman telah dimulai dan apakah rekaman siap digunakan. Saat DMAC disiapkan, DMAC terus-menerus menulis ke buffer memori, sehingga flag `_isRecording` menentukan apakah buffer ini harus diproses atau diabaikan. Flag `_isRecordingReady` akan disetel saat audio selama 4 detik yang diperlukan telah direkam. Field `_writer` digunakan untuk menyimpan data audio ke memori flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Tambahkan kode berikut ke bagian `private` dari kelas `Mic` :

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

    Kode ini mendefinisikan metode `configureDmaAdc` yang mengonfigurasi DMAC, menghubungkannya ke ADC, dan mengaturnya agar mengisi dua buffer berbeda secara bergantian, `_adc_buf_0` dan `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Di bawah bagian ini, tambahkan kode berikut:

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

    Kode ini mendefinisikan header WAV sebagai struct yang menggunakan 44 byte memori. Header ini mencatat detail tentang laju audio, ukuran, dan jumlah kanal. Header ini kemudian ditulis ke memori flash

1. Di bawah kode ini, tambahkan kode berikut untuk mendeklarasikan metode yang akan dipanggil saat buffer audio siap diproses:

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

    Buffer audio berupa array bilangan bulat 16-bit yang berisi audio dari ADC. ADC menghasilkan nilai unsigned 12-bit (0-1023), sehingga nilai ini perlu diubah menjadi nilai signed 16-bit, lalu diubah menjadi 2 byte untuk disimpan sebagai data biner mentah.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Di bagian `public` dari kelas `Mic` , tambahkan kode berikut:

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

    Kode ini akan dipanggil oleh DMAC untuk memberi tahu kode Anda agar memproses buffer. Kode ini memeriksa apakah ada data yang perlu diproses, lalu memanggil metode `audioCallback` dengan buffer yang sesuai.

1. Di luar kelas, setelah deklarasi `Mic mic;` , tambahkan kode berikut:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Metode `DMAC_1_Handler` akan dipanggil oleh DMAC saat buffer siap diproses. Fungsi ini ditemukan berdasarkan namanya, jadi cukup pastikan fungsi tersebut ada agar dapat dipanggil.

1. Tambahkan dua metode berikut ke bagian `public` dari kelas `Mic` :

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

    Metode `init` berisi kode untuk menginisialisasi kelas `Mic` . Metode ini menetapkan voltase yang tepat untuk pin Mic, menyiapkan penulis memori flash, menulis header file WAV, dan mengonfigurasi DMAC. Metode `reset` mengatur ulang memori flash dan menulis ulang header setelah audio direkam dan digunakan.

### Tugas - merekam audio

1. Di dalam file `main.cpp` , tambahkan direktif include untuk file header `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Di dalam fungsi `setup` , inisialisasi tombol C. Perekaman audio akan dimulai saat tombol ini ditekan dan berlangsung selama 4 detik:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Di bawah bagian ini, inisialisasi mikrofon, lalu cetak pesan di konsol bahwa audio siap direkam:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Di atas fungsi `loop` , definisikan fungsi untuk memproses audio yang direkam. Untuk saat ini, fungsi ini tidak melakukan apa pun, tetapi nanti dalam pelajaran ini fungsi tersebut akan mengirimkan ucapan untuk dikonversi menjadi teks:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Tambahkan kode berikut ke fungsi `loop` :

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

    Kode ini memeriksa tombol C. Jika tombol ditekan dan perekaman belum dimulai, field `_isRecording` dari kelas `Mic` akan disetel ke true. Hal ini akan menyebabkan metode `audioCallback` dari kelas `Mic` menyimpan audio hingga 4 detik audio terekam. Setelah audio selama 4 detik terekam, field `_isRecording` disetel ke false, sedangkan field `_isRecordingReady` disetel ke true. Kondisi ini kemudian diperiksa di dalam fungsi `loop` , dan jika bernilai true, fungsi `processAudio` dipanggil, lalu kelas mikrofon diatur ulang.

1. Bangun kode ini, unggah ke Wio Terminal, lalu uji melalui monitor serial. Tekan tombol C (—tombol yang berada di sisi kiri, paling dekat dengan sakelar daya), lalu berbicaralah. Audio selama 4 detik akan direkam.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Anda dapat menemukan kode ini di [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) folder.

😀 Program perekaman audio Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->