# Ses yakalama - Wio Terminal

Dersin bu bölümünde, Wio Terminal'inizde ses yakalamak için kod yazacaksınız. Ses yakalama, Wio Terminal'in üstündeki düğmelerden biriyle kontrol edilecek.

## Cihazı ses yakalayacak şekilde programlama

C++ kodunu kullanarak mikrofondan ses yakalayabilirsiniz. Wio Terminal'de yalnızca 192 KB RAM bulunur; bu da birkaç saniyeden uzun ses yakalamak için yeterli değildir. Ayrıca 4 MB flash belleği vardır; bu nedenle yakalanan ses flash belleğe kaydedilerek bunun yerine kullanılabilir.

Dahili mikrofon, Wio Terminal'in kullanabileceği bir dijital sinyale dönüştürülen analog bir sinyal yakalar. Ses yakalanırken verilerin doğru zamanda yakalanması gerekir. Örneğin 16 KHz ses yakalamak için sesin saniyede tam 16.000 kez ve her örnek arasında eşit aralıklar olacak şekilde yakalanması gerekir. Bunu kodunuzla yapmak yerine doğrudan bellek erişimi denetleyicisini (DMAC)kullanabilirsiniz. Bu devre, işlemcide çalışan kodunuzu kesintiye uğratmadan bir yerden sinyal yakalayıp belleğe yazabilir.

✅ DMA hakkında daha fazla bilgi için şu sayfayı okuyun: [Wikipedia'daki doğrudan bellek erişimi sayfası](https://wikipedia.org/wiki/Direct_memory_access).

![Mikrofondan gelen ses bir ADC'ye, ardından DMAC'ye gider. Bu, verileri bir arabelleğe yazar. Arabellek dolduğunda işlenir ve DMAC ikinci bir arabelleğe yazmaya başlar](../../../../../translated_images/tr/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC, ADC'den sabit aralıklarla, örneğin 16 KHz ses için saniyede 16.000 kez ses yakalayabilir. Yakalanan bu verileri önceden ayrılmış bir bellek arabelleğine yazabilir ve arabellek dolduğunda işlenmesi için kodunuza sunabilir. Bu belleği kullanmak ses yakalamayı geciktirebilir, ancak birden fazla arabellek ayarlayabilirsiniz. DMAC, 1. arabelleğe yazar; arabellek dolduğunda kodunuza 1. arabelleği işlemesi için bildirim gönderirken 2. arabelleğe yazmaya devam eder. 2. arabellek dolduğunda kodunuza bildirim gönderir ve 1. arabelleğe yazmaya geri döner. Böylece her arabelleği dolması için gereken süreden daha kısa sürede işlediğiniz sürece hiçbir veriyi kaybetmezsiniz.

Her arabellek yakalandıktan sonra flash belleğe yazılabilir. Flash belleğe yazmak için tanımlı adresler kullanılmalı, nereye ve ne kadar veri yazılacağı belirtilmelidir; bu, bellekteki bir bayt dizisini güncellemeye benzer. Flash belleğin bir granülerliği vardır; yani silme ve yazma işlemleri yalnızca sabit boyutta olmakla kalmayıp bu boyuta hizalanmalıdır. Örneğin granülerlik 4096 baytsa ve 4200 adresinde silme işlemi isterseniz 4096 ile 8192 arasındaki tüm veriler silinebilir. Bu, ses verilerini flash belleğe yazarken doğru boyuttaki parçalar hâlinde yazmanız gerektiği anlamına gelir.

### Görev - flash belleği yapılandırma

1. PlatformIO kullanarak yepyeni bir Wio Terminal projesi oluşturun. Bu projeye şu adı verin: `smart-timer`dosyasına `setup` işlevinde seri bağlantı noktasını yapılandırmak için kod ekleyin.

1. Flash belleğe erişim sağlamak için aşağıdaki kitaplık bağımlılıklarını `platformio.ini` dosyasına ekleyin:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. dosyasını açın ve flash bellek kitaplığı için aşağıdaki include yönergesini dosyanın en üstüne ekleyin: `main.cpp` dosyasını açın ve flash bellek kitaplığı için aşağıdaki include yönergesini dosyanın en üstüne ekleyin:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD, Serial Flash Universal Driver (Seri Flash Evrensel Sürücüsü) ifadesinin kısaltmasıdır ve tüm flash bellek yongalarıyla çalışmak üzere tasarlanmış bir kitaplıktır

1. dosyasındaki `setup` işlevine flash depolama kitaplığını ayarlamak için aşağıdaki kodu ekleyin:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Bu işlem, SFUD kitaplığı başlatılana kadar döngüye girer ve ardından hızlı okumaları etkinleştirir. Dahili flash belleğe, Sıralı Çevre Birimi Arayüzü (QSPI)kullanılarak erişilebilir. Bu, işlemci kullanımını en aza indirerek kuyruk aracılığıyla kesintisiz erişim sağlayan bir SPI denetleyici türüdür. Böylece flash bellekten okuma ve belleğe yazma işlemleri hızlanır.

1. klasöründe `src` adlı yeni bir dosya oluşturun `flash_writer.h`.

1. Bu dosyanın en üstüne aşağıdakileri ekleyin:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Buna, flash bellekle etkileşim kurmak için gereken SFUD kitaplığının başlık dosyası da dâhil olmak üzere bazı gerekli başlık dosyaları eklenir

1. Bu yeni başlık dosyasında şu adlı bir sınıf tanımlayın: `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. bölümüne `private` aşağıdaki kodu ekleyin:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Bu kod, verileri flash belleğe yazmadan önce depolamak için kullanılacak arabellek alanlarından bazılarını tanımlar. Verilerin yazılacağı bir bayt dizisi, `_sfudBuffer`bulunur. Bu dizi dolduğunda veriler flash belleğe yazılır. `_sfudBufferPos` alanı, bu arabellekte yazılacak geçerli konumu; `_sfudBufferWritePos` ise flash bellekte yazılacak konumu depolar. `_flash` yazılacak flash belleğe yönelik bir işaretçidir; bazı mikrodenetleyicilerde birden fazla flash bellek yongası bulunur.

1. Bu sınıfı başlatmak için `public` bölümüne aşağıdaki yöntemi ekleyin:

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

    Bu işlem, Wio Terminal'deki yazılacak flash belleği yapılandırır ve arabellekleri flash belleğin granülerlik boyutuna göre ayarlar. Bu bir `init` yöntemidir; kurucu değildir, çünkü bu yöntemin flash bellek ayarlandıktan sonra `setup` işlevinde çağrılması gerekir.

1. Aşağıdaki kodu `public` bölümüne ekleyin:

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

    Bu kod, flash depolama sistemine bayt yazmak için yöntemler tanımlar. Flash belleğe uygun boyuttaki bir bellek içi arabelleğe yazar; arabellek dolduğunda konumdaki mevcut verileri silerek flash belleğe yazar. Ayrıca tamamlanmamış bir arabelleği yazmak için bir `flushSfudBuffer` yöntemi de vardır; çünkü yakalanan veriler granülerlik boyutunun tam katları olmayacaktır ve bu nedenle verilerin son kısmının da yazılması gerekir.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Görev - ses yakalamayı ayarlama

1. klasöründe `src` adlı yeni bir dosya oluşturun `config.h`.

1. Bu dosyanın en üstüne aşağıdakileri ekleyin:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Bu kod, ses yakalama için bazı sabitleri ayarlar.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. klasöründe `src` adlı yeni bir dosya oluşturun `mic.h`.

1. Bu dosyanın en üstüne aşağıdakileri ekleyin:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Buna, gerekli bazı başlık dosyaları; `config.h` ve `FlashWriter` başlık dosyaları da dâhildir.

1. Mikrofondan ses yakalayabilen bir `Mic` sınıfı tanımlamak için aşağıdakileri ekleyin:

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

    Bu sınıfta şu anda yalnızca kaydın başlayıp başlamadığını ve bir kaydın kullanılmaya hazır olup olmadığını izleyen birkaç alan bulunur. DMAC ayarlandığında bellek arabelleklerine sürekli yazar; bu nedenle `_isRecording` bayrağı, bu arabelleklerin işlenip işlenmeyeceğini belirler. Gerekli 4 saniyelik ses yakalandığında `_isRecordingReady` bayrağı ayarlanır. `_writer` alanı, ses verilerini flash belleğe kaydetmek için kullanılır.

    A global variable is then declared for an instance of the `Mic` class.

1. Aşağıdaki kodu `private` bölümüne, `Mic` sınıfının içine ekleyin:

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

    Bu kod, DMAC'yi yapılandıran bir `configureDmaAdc` yöntem tanımlar; DMAC'yi ADC'ye bağlar ve sırayla kullanılan iki farklı arabelleği dolduracak şekilde ayarlar: `_adc_buf_0` ve `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Bunun altına aşağıdaki kodu ekleyin:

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

    Bu kod, 44 bayt bellek kullanan bir yapı olarak WAV başlığını tanımlar. Ses dosyasının hızı, boyutu ve kanal sayısıyla ilgili bilgileri bu yapıya yazar. Ardından bu başlık flash belleğe yazılır

1. Bu kodun altına, ses arabellekleri işlenmeye hazır olduğunda çağrılacak bir yöntem tanımlamak için aşağıdakileri ekleyin:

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

    Ses arabellekleri, ADC'den gelen sesi içeren 16 bitlik tamsayı dizileridir. ADC, 12 bitlik işaretsiz değerler döndürür (0-1023); bu nedenle bunların 16 bitlik işaretli değerlere, ardından da ham ikili veri olarak saklanabilmeleri için 2 bayta dönüştürülmeleri gerekir.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. bölümüne, `public` sınıfının `Mic` aşağıdaki kodu ekleyin:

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

    Bu kod, DMAC tarafından arabellekleri işlemesi için kodunuza bildirim göndermek üzere çağrılır. İşlenecek veri olup olmadığını kontrol eder ve ilgili arabellekle `audioCallback` yöntemini çağırır.

1. Sınıfın dışında, `Mic mic;` bildiriminden sonra aşağıdaki kodu ekleyin:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    DMAC, arabellekler işlenmeye hazır olduğunda `DMAC_1_Handler` öğesini çağırır. Bu işlev adına göre bulunur; dolayısıyla çağrılabilmesi için yalnızca var olması yeterlidir.

1. Aşağıdaki iki yöntemi `public` bölümüne, `Mic` sınıfının içine ekleyin:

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

    yöntemindeki kod, `init` sınıfını başlatır. Bu yöntem, Mic pin'i için doğru voltajı ayarlar, flash bellek yazıcısını yapılandırır, WAV dosyası başlığını yazar ve DMAC'yi yapılandırır. `Mic` yöntemi, ses yakalanıp kullanıldıktan sonra flash belleği sıfırlar ve başlığı yeniden yazar. `reset` yöntemi, ses yakalanıp kullanıldıktan sonra flash belleği sıfırlar ve başlığı yeniden yazar.

### Görev - ses yakalama

1. dosyasına `main.cpp` başlık dosyası için bir include yönergesi ekleyin: `mic.h` başlık dosyası için bir include yönergesi ekleyin:

    ```cpp
    #include "mic.h"
    ```

1. işlevinde C düğmesini başlatın. Bu düğmeye basıldığında ses yakalama başlayacak ve 4 saniye boyunca devam edecektir: `setup` işlevinde C düğmesini başlatın. Bu düğmeye basıldığında ses yakalama başlayacak ve 4 saniye boyunca devam edecektir:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Bunun altına mikrofonu başlatın, ardından konsola sesin yakalanmaya hazır olduğunu yazdırın:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. işlevinin üstünde, yakalanan sesi işlemek için bir işlev tanımlayın. Şimdilik bu işlev hiçbir şey yapmıyor; ancak dersin ilerleyen bölümlerinde konuşmayı metne dönüştürmek üzere gönderecek: `loop` işlevinin üstünde, yakalanan sesi işlemek için bir işlev tanımlayın. Şimdilik bu işlev hiçbir şey yapmıyor; ancak dersin ilerleyen bölümlerinde konuşmayı metne dönüştürmek üzere gönderecek:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Aşağıdakileri `loop` işlevine ekleyin:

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

    Bu kod C düğmesini kontrol eder. Düğmeye basılmışsa ve kayıt başlamamışsa, `_isRecording` alanı `Mic` sınıfında true olarak ayarlanır. Böylece `audioCallback` yöntemi `Mic` sınıfında, 4 saniyelik ses yakalanana kadar sesi depolar. 4 saniyelik ses yakalandığında `_isRecording` alanı false, `_isRecordingReady` alanı ise true olarak ayarlanır. Bu durum daha sonra `loop` işlevinde kontrol edilir ve true olduğunda `processAudio` işlevi çağrılır; ardından mikrofon sınıfı sıfırlanır.

1. Bu kodu derleyin, Wio Terminal'inize yükleyin ve seri monitör üzerinden test edin. C düğmesine basın (güç anahtarına en yakın, sol taraftaki düğme)ve konuşun. 4 saniyelik ses yakalanacaktır.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Bu kodu şu [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) klasöründe bulabilirsiniz.

😀 Ses kaydı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->