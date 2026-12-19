# Przechwytywanie dźwięku — Wio Terminal

W tej części lekcji napiszesz kod do przechwytywania dźwięku na urządzeniu Wio Terminal. Przechwytywaniem dźwięku będzie sterować jeden z przycisków na górze urządzenia Wio Terminal.

## Zaprogramuj urządzenie do przechwytywania dźwięku

Możesz przechwytywać dźwięk z mikrofonu za pomocą kodu C++. Wio Terminal ma tylko 192 KB pamięci RAM, co nie wystarcza do przechwycenia więcej niż kilku sekund dźwięku. Ma też 4 MB pamięci flash, więc można jej użyć zamiast pamięci RAM i zapisywać w niej przechwycony dźwięk.

Wbudowany mikrofon przechwytuje sygnał analogowy, który jest przekształcany w sygnał cyfrowy możliwy do wykorzystania przez urządzenie Wio Terminal. Podczas przechwytywania dźwięku dane muszą być rejestrowane we właściwym czasie — na przykład, aby przechwytywać dźwięk z częstotliwością 16 kHz, trzeba go próbkować dokładnie 16 000 razy na sekundę, w równych odstępach. Zamiast używać do tego własnego kodu, możesz skorzystać z kontrolera bezpośredniego dostępu do pamięci (DMAC). Jest to układ, który może przechwytywać sygnał z określonego źródła i zapisywać go w pamięci bez przerywania działania kodu procesora.

✅ Dowiedz się więcej o DMA na [stronie Wikipedii poświęconej bezpośredniemu dostępowi do pamięci](https://wikipedia.org/wiki/Direct_memory_access).

![Dźwięk z mikrofonu trafia do przetwornika ADC, a następnie do układu DMAC. Zapisuje on dane do jednego bufora. Gdy bufor się zapełni, jego zawartość jest przetwarzana, a układ DMAC zapisuje dane do drugiego bufora](../../../../../translated_images/pl/dmac-adc-buffers.4509aee49145c90b.webp)

Układ DMAC może przechwytywać dźwięk z przetwornika ADC w stałych odstępach, na przykład 16 000 razy na sekundę w przypadku dźwięku o częstotliwości 16 kHz. Może zapisywać przechwycone dane do wstępnie przydzielonego bufora pamięci, a gdy bufor się zapełni, udostępnić go kodowi do przetworzenia. Korzystanie z tej pamięci może opóźnić przechwytywanie dźwięku, ale możesz skonfigurować kilka buforów. Układ DMAC zapisuje dane do bufora 1, a po jego zapełnieniu powiadamia twój kod, aby przetworzył bufor 1, podczas gdy DMAC zapisuje dane do bufora 2. Gdy bufor 2 się zapełni, układ powiadamia twój kod i wraca do zapisywania danych w buforze 1. Dopóki przetwarzasz każdy bufor szybciej, niż trwa jego zapełnianie, nie utracisz żadnych danych.

Po zapełnieniu każdego bufora można zapisać jego zawartość w pamięci flash. Zapis do pamięci flash wymaga użycia określonych adresów, wskazujących miejsce i ilość danych do zapisania, podobnie jak przy aktualizowaniu tablicy bajtów w pamięci. Pamięć flash ma określoną ziarnistość, co oznacza, że operacje kasowania i zapisu zależą od stałego rozmiaru danych i ich wyrównania do tego rozmiaru. Na przykład, jeśli ziarnistość wynosi 4096 bajtów, a zażądasz skasowania danych pod adresem 4200, może zostać skasowany cały zakres od adresu 4096 do 8192. Oznacza to, że zapisując dane audio w pamięci flash, trzeba je podzielić na fragmenty o odpowiednim rozmiarze.

### Zadanie — konfiguracja pamięci flash

1. Utwórz zupełnie nowy projekt Wio Terminal w PlatformIO. Nazwij ten projekt `smart-timer`. Dodaj kod w funkcji `setup` służącej do konfigurowania portu szeregowego.

1. Dodaj następujące zależności bibliotek do pliku `platformio.ini` , aby uzyskać dostęp do pamięci flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Otwórz plik `main.cpp` i dodaj na jego początku następującą dyrektywę include dla biblioteki pamięci flash:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD to skrót od Serial Flash Universal Driver. Jest to biblioteka zaprojektowana do obsługi wszystkich układów pamięci flash

1. W funkcji `setup` dodaj następujący kod, aby skonfigurować bibliotekę pamięci flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Ta pętla działa do momentu zainicjowania biblioteki SFUD, a następnie włącza szybki odczyt. Dostęp do wbudowanej pamięci flash można uzyskać za pomocą interfejsu Queued Serial Peripheral Interface (QSPI), czyli kontrolera SPI umożliwiającego ciągły dostęp za pośrednictwem kolejki przy minimalnym wykorzystaniu procesora. Dzięki temu odczyt i zapis w pamięci flash są szybsze.

1. Utwórz nowy plik w folderze `src` o nazwie `flash_writer.h`.

1. Dodaj na początku tego pliku następujący kod:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Kod ten dołącza potrzebne pliki nagłówkowe, w tym plik nagłówkowy biblioteki SFUD do obsługi pamięci flash

1. Zdefiniuj w tym nowym pliku nagłówkowym klasę o nazwie `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. W sekcji `private` dodaj następujący kod:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Kod ten definiuje kilka pól bufora, który będzie przechowywać dane przed zapisaniem ich w pamięci flash. Jest to tablica bajtów, `_sfudBuffer`, do której zapisywane są dane. Gdy tablica się zapełni, dane są zapisywane w pamięci flash. Pole `_sfudBufferPos` przechowuje bieżącą pozycję zapisu w tym buforze, a pole `_sfudBufferWritePos` przechowuje pozycję w pamięci flash, pod którą należy zapisać dane. `_flash` to wskaźnik na pamięć flash, do której będą zapisywane dane — niektóre mikrokontrolery mają kilka układów pamięci flash.

1. Dodaj następującą metodę do sekcji `public` , aby zainicjować tę klasę:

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

    Kod ten konfiguruje pamięć flash urządzenia Wio Terminal, do której będą zapisywane dane, i konfiguruje bufory na podstawie ziarnistości pamięci flash. Metoda ta znajduje się w `init` , a nie w konstruktorze, ponieważ należy ją wywołać po skonfigurowaniu pamięci flash w funkcji `setup` .

1. Dodaj następujący kod do sekcji `public` :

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

    Kod ten definiuje metody zapisu bajtów do pamięci flash. Zapis odbywa się do bufora w pamięci operacyjnej o odpowiednim rozmiarze dla pamięci flash. Gdy bufor się zapełni, jego zawartość jest zapisywana w pamięci flash, a istniejące dane w tym miejscu są kasowane. Dostępna jest również metoda `flushSfudBuffer` służąca do zapisania niepełnego bufora, ponieważ przechwycone dane nie będą dokładnymi wielokrotnościami ziarnistości, więc końcową część danych również trzeba zapisać.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Zadanie — konfiguracja przechwytywania dźwięku

1. Utwórz nowy plik w folderze `src` o nazwie `config.h`.

1. Dodaj na początku tego pliku następujący kod:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Kod ten definiuje kilka stałych używanych podczas przechwytywania dźwięku.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Utwórz nowy plik w folderze `src` o nazwie `mic.h`.

1. Dodaj na początku tego pliku następujący kod:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Kod ten dołącza potrzebne pliki nagłówkowe, w tym pliki `config.h` i `FlashWriter` .

1. Dodaj następujący kod, aby zdefiniować klasę `Mic` umożliwiającą przechwytywanie dźwięku z mikrofonu:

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

    Ta klasa zawiera na razie tylko kilka pól, które określają, czy nagrywanie się rozpoczęło i czy nagranie jest gotowe do użycia. Po skonfigurowaniu DMAC dane są nieustannie zapisywane do buforów pamięci, więc flaga `_isRecording` określa, czy należy je przetwarzać, czy ignorować. Flaga `_isRecordingReady` jest ustawiana po przechwyceniu wymaganych 4 sekund dźwięku. Pole `_writer` służy do zapisywania danych audio w pamięci flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Dodaj następujący kod do sekcji `private` klasy `Mic` :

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

    Kod ten definiuje metodę `configureDmaAdc` , która konfiguruje DMAC, łączy go z przetwornikiem ADC i ustawia tak, aby zapełniał naprzemiennie dwa różne bufory, `_adc_buf_0` oraz `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Poniżej dodaj następujący kod:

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

    Kod ten definiuje nagłówek WAV jako strukturę zajmującą 44 bajty pamięci. Zawiera on informacje o częstotliwości próbkowania pliku audio, jego rozmiarze i liczbie kanałów. Następnie nagłówek jest zapisywany w pamięci flash

1. Poniżej tego kodu dodaj następujący fragment, aby zadeklarować metodę wywoływaną, gdy bufory audio będą gotowe do przetworzenia:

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

    Bufory audio to tablice 16-bitowych liczb całkowitych zawierające dźwięk z przetwornika ADC. Przetwornik ADC zwraca 12-bitowe wartości bez znaku (0-1023), dlatego trzeba je przekształcić w 16-bitowe wartości ze znakiem, a następnie na 2 bajty, które zostaną zapisane jako surowe dane binarne.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. W sekcji `public` klasy `Mic` dodaj następujący kod:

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

    Kod ten będzie wywoływany przez DMAC, aby poinformować twój kod o konieczności przetworzenia buforów. Sprawdza, czy są dane do przetworzenia, i wywołuje metodę `audioCallback` z odpowiednim buforem.

1. Poza klasą, za deklaracją `Mic mic;` dodaj następujący kod:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    Funkcja `DMAC_1_Handler` będzie wywoływana przez DMAC, gdy bufory będą gotowe do przetworzenia. Funkcja jest wyszukiwana po nazwie, więc wystarczy, że będzie zdefiniowana, aby można ją było wywołać.

1. Dodaj następujące dwie metody do sekcji `public` klasy `Mic` :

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

    Metoda `init` zawiera kod inicjujący klasę `Mic` . Metoda ta ustawia odpowiednie napięcie na pinie Mic, konfiguruje obiekt zapisujący dane w pamięci flash, zapisuje nagłówek pliku WAV i konfiguruje DMAC. Metoda `reset` resetuje pamięć flash i zapisuje nagłówek ponownie po przechwyceniu i wykorzystaniu dźwięku.

### Zadanie — przechwytywanie dźwięku

1. W pliku `main.cpp` dodaj dyrektywę include dla pliku nagłówkowego `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. W funkcji `setup` zainicjuj przycisk C. Przechwytywanie dźwięku rozpocznie się po naciśnięciu tego przycisku i potrwa 4 sekundy:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Poniżej zainicjuj mikrofon, a następnie wyświetl w konsoli komunikat, że można rozpocząć przechwytywanie dźwięku:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Nad funkcją `loop` zdefiniuj funkcję przetwarzającą przechwycony dźwięk. Na razie nic ona nie robi, ale później w tej lekcji posłuży do wysłania mowy w celu przekształcenia jej na tekst:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Dodaj następujący kod do funkcji `loop` :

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

    Kod ten sprawdza stan przycisku C. Jeśli przycisk jest naciśnięty, a nagrywanie jeszcze się nie rozpoczęło, pole `_isRecording` klasy `Mic` jest ustawiane na true. Spowoduje to, że metoda `audioCallback` klasy `Mic` będzie zapisywać dźwięk do momentu przechwycenia 4 sekund. Po przechwyceniu 4 sekund dźwięku pole `_isRecording` jest ustawiane na false, a pole `_isRecordingReady` na true. Następnie jest ono sprawdzane w funkcji `loop` i gdy ma wartość true, wywoływana jest funkcja `processAudio` , po czym klasa mikrofonu jest resetowana.

1. Skompiluj ten kod, wgraj go na urządzenie Wio Terminal i przetestuj za pomocą monitora portu szeregowego. Naciśnij przycisk C (ten po lewej stronie, najbliżej przełącznika zasilania)i zacznij mówić. Dźwięk będzie przechwytywany przez 4 sekundy.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Ten kod znajdziesz w [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) folderze.

😀 Twój program do nagrywania dźwięku okazał się sukcesem!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->