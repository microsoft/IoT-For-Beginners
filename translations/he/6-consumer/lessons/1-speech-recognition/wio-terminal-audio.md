# לכידת שמע – Wio Terminal

בחלק זה של השיעור תכתבו קוד ללכידת שמע ב-Wio Terminal. לכידת השמע תישלט באמצעות אחד הכפתורים שבחלקו העליון של Wio Terminal.

## תכנתו את ההתקן ללכידת שמע

אפשר ללכוד שמע מהמיקרופון באמצעות קוד C++. ל-Wio Terminal יש רק 192KB של RAM, שאינם מספיקים ללכידת יותר מכמה שניות של שמע. יש לו גם 4MB של זיכרון flash, ולכן אפשר להשתמש בו במקום, ולשמור את השמע שנלכד בזיכרון ה-flash.

המיקרופון המובנה קולט אות אנלוגי, שמומר לאות דיגיטלי שבו Wio Terminal יכול להשתמש. בעת לכידת שמע, יש ללכוד את הנתונים בתזמון הנכון — למשל, כדי ללכוד שמע ב-16KHz, יש לדגום את השמע בדיוק 16,000 פעמים בשנייה, במרווחים שווים בין כל דגימה. במקום להשתמש בקוד שלכם כדי לעשות זאת, אפשר להשתמש בבקר הגישה הישירה לזיכרון (DMAC). זו מערכת מעגלים שיכולה לקלוט אות ממקור כלשהו ולכתוב אותו לזיכרון, בלי להפריע לקוד שפועל במעבד.

✅ קראו עוד על DMA ב- [דף הגישה הישירה לזיכרון בוויקיפדיה](https://wikipedia.org/wiki/Direct_memory_access).

![השמע מהמיקרופון עובר ל-ADC ואז ל-DMAC. הנתונים נכתבים למאגר אחד. כשהמאגר מתמלא, הוא מעובד וה-DMAC כותב למאגר שני](../../../../../translated_images/he/dmac-adc-buffers.4509aee49145c90b.webp)

ה-DMAC יכול ללכוד שמע מה-ADC במרווחי זמן קבועים, למשל 16,000 פעמים בשנייה עבור שמע של 16KHz. הוא יכול לכתוב את הנתונים שנלכדו למאגר זיכרון שהוקצה מראש, וכשהמאגר מתמלא, להפוך אותו לזמין לעיבוד בקוד שלכם. השימוש בזיכרון הזה עלול לעכב את לכידת השמע, אבל אפשר להגדיר כמה מאגרים. ה-DMAC כותב למאגר 1, ואז, כשהוא מתמלא, מודיע לקוד שלכם לעבד את מאגר 1, בזמן שה-DMAC כותב למאגר 2. כשהמאגר 2 מתמלא, הוא מודיע לקוד שלכם וחוזר לכתוב למאגר 1. כך, כל עוד אתם מעבדים כל מאגר בפחות זמן מכפי שנדרש למילויו, לא תאבדו נתונים.

לאחר לכידת כל מאגר, אפשר לכתוב אותו לזיכרון ה-flash. יש לכתוב לזיכרון ה-flash בכתובות מוגדרות, תוך ציון היכן לכתוב ומה גודל הנתונים, בדומה לעדכון מערך של בתים בזיכרון. לזיכרון ה-flash יש יחידות כתיבה ומחיקה מוגדרות, כלומר פעולות מחיקה וכתיבה תלויות לא רק בגודל קבוע, אלא גם בהתאמה לגודל הזה. לדוגמה, אם גודל היחידה הוא 4096 בתים ומבקשים למחוק בכתובת 4200, ייתכן שיימחקו כל הנתונים מהכתובת 4096 ועד 8192. פירוש הדבר הוא שכאשר כותבים את נתוני השמע לזיכרון ה-flash, צריך לכתוב אותם במקטעים בגודל המתאים.

### משימה – הגדרת זיכרון flash

1. צרו פרויקט Wio Terminal חדש לגמרי באמצעות PlatformIO. קראו לפרויקט `smart-timer`הוסיפו קוד ב- `setup` פונקציה כדי להגדיר את היציאה הטורית.

1. הוסיפו את התלויות הבאות של ספריות לקובץ `platformio.ini` כדי לאפשר גישה לזיכרון ה-flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. פתחו את הקובץ `main.cpp` והוסיפו בראש הקובץ את הוראת ה-include הבאה עבור ספריית זיכרון ה-flash:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD הוא קיצור של Serial Flash Universal Driver, ספרייה שנועדה לעבוד עם כל שבבי זיכרון ה-flash

1. בפונקציה `setup` הוסיפו את הקוד הבא כדי להגדיר את ספריית האחסון בזיכרון ה-flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    הלולאה ממשיכה עד שאתחול ספריית SFUD מסתיים, ואז מפעילה קריאות מהירות. אפשר לגשת לזיכרון ה-flash המובנה באמצעות ממשק Queued Serial Peripheral Interface (QSPI), סוג של בקר SPI שמאפשר גישה רציפה באמצעות תור, תוך שימוש מינימלי במעבד. כך אפשר לקרוא ולכתוב לזיכרון ה-flash מהר יותר.

1. צרו קובץ חדש בתיקייה `src` בשם `flash_writer.h`.

1. הוסיפו את הקוד הבא בראש הקובץ:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    הקוד כולל כמה קובצי כותרת נדרשים, וביניהם קובץ הכותרת של ספריית SFUD, שמאפשרת לעבוד עם זיכרון ה-flash

1. הגדירו מחלקה בקובץ הכותרת החדש הזה בשם `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. במקטע `private` הוסיפו את הקוד הבא:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    הקוד מגדיר כמה שדות עבור המאגר שישמש לאחסון נתונים לפני כתיבתם לזיכרון ה-flash. יש מערך בתים, `_sfudBuffer`, שאליו נכתבים הנתונים; כשהוא מתמלא, הנתונים נכתבים לזיכרון ה-flash. השדה `_sfudBufferPos` שומר את המיקום הנוכחי לכתיבה במאגר הזה, ואילו `_sfudBufferWritePos` שומר את המיקום בזיכרון ה-flash שאליו יש לכתוב. `_flash` הוא מצביע לזיכרון ה-flash שאליו יש לכתוב — בחלק מהמיקרו-בקרים יש כמה שבבי זיכרון flash.

1. הוסיפו את המתודה הבאה למקטע `public` כדי לאתחל את המחלקה:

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

    הקוד מגדיר את זיכרון ה-flash ב-Wio Terminal לכתיבה, ומגדיר את המאגרים לפי גודל יחידת הכתיבה של זיכרון ה-flash. זו מתודה מסוג `init` ולא בנאי, מכיוון שצריך לקרוא לה לאחר הגדרת זיכרון ה-flash בפונקציה `setup` .

1. הוסיפו את הקוד הבא למקטע `public` :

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

    הקוד מגדיר מתודות לכתיבת בתים למערכת האחסון בזיכרון ה-flash. הוא פועל באמצעות כתיבה למאגר בזיכרון, שגודלו מתאים לזיכרון ה-flash. כשהמאגר מתמלא, הנתונים נכתבים לזיכרון ה-flash, וכל הנתונים הקיימים במיקום הזה נמחקים. קיימת גם מתודה `flushSfudBuffer` לכתיבת מאגר שאינו מלא, מכיוון שהנתונים שנלכדים לא יהיו כפולות מדויקות של גודל יחידת הכתיבה, ולכן צריך לכתוב גם את החלק האחרון של הנתונים.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### משימה – הגדרת לכידת שמע

1. צרו קובץ חדש בתיקייה `src` בשם `config.h`.

1. הוסיפו את הקוד הבא בראש הקובץ:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    הקוד מגדיר כמה קבועים עבור לכידת השמע.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. צרו קובץ חדש בתיקייה `src` בשם `mic.h`.

1. הוסיפו את הקוד הבא בראש הקובץ:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    הקוד כולל כמה קובצי כותרת נדרשים, וביניהם קובצי הכותרת `config.h` ו- `FlashWriter` .

1. הוסיפו את הקוד הבא כדי להגדיר מחלקת `Mic` שיכולה ללכוד שמע מהמיקרופון:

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

    בשלב זה, במחלקה יש רק כמה שדות למעקב אחר התחלת ההקלטה ולבדיקה אם הקלטה מוכנה לשימוש. כשה-DMAC מוגדר, הוא כותב ברציפות למאגרי זיכרון, ולכן הדגל `_isRecording` קובע אם יש לעבד את המאגרים האלה או להתעלם מהם. הדגל `_isRecordingReady` יוגדר כשהוקלטו 4 השניות הנדרשות של שמע. השדה `_writer` משמש לשמירת נתוני השמע בזיכרון ה-flash.

    A global variable is then declared for an instance of the `Mic` class.

1. הוסיפו את הקוד הבא למקטע `private` של המחלקה `Mic` :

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

    הקוד מגדיר מתודת `configureDmaAdc` שמגדירה את ה-DMAC, מחברת אותו ל-ADC ומגדירה אותו למלא שני מאגרים מתחלפים שונים, `_adc_buf_0` ו- `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. מתחת לזה, הוסיפו את הקוד הבא:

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

    הקוד מגדיר את כותרת WAV כמבנה שתופס 44 בתים בזיכרון. הוא כולל פרטים על קצב קובץ השמע, גודלו ומספר הערוצים. לאחר מכן הכותרת נכתבת לזיכרון ה-flash

1. מתחת לקוד הזה, הוסיפו את הקוד הבא כדי להצהיר על מתודה שתיקרא כאשר מאגרי השמע מוכנים לעיבוד:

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

    מאגרי השמע הם מערכים של מספרים שלמים בני 16 סיביות, שמכילים את השמע מה-ADC. ה-ADC מחזיר ערכים לא מסומנים בני 12 סיביות (0-1023), ולכן צריך להמיר אותם לערכים מסומנים בני 16 סיביות, ואז להמיר אותם ל-2 בתים לצורך שמירתם כנתונים בינאריים גולמיים.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. במקטע `public` של המחלקה `Mic` הוסיפו את הקוד הבא:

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

    ה-DMAC יקרא לקוד הזה כדי להודיע לקוד שלכם לעבד את המאגרים. הוא בודק אם יש נתונים לעיבוד, וקורא למתודה `audioCallback` עם המאגר המתאים.

1. מחוץ למחלקה, אחרי ההצהרה `Mic mic;` הוסיפו את הקוד הבא:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ל- `DMAC_1_Handler` יקרא ה-DMAC כאשר המאגרים יהיו מוכנים לעיבוד. הפונקציה מזוהה לפי שמה, ולכן היא רק צריכה להתקיים כדי שאפשר יהיה לקרוא לה.

1. הוסיפו את שתי המתודות הבאות למקטע `public` של המחלקה `Mic` :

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

    המתודה `init` מכילה קוד לאתחול המחלקה `Mic` . המתודה הזאת מגדירה את המתח המתאים לפין Mic, מגדירה את כותב הנתונים לזיכרון ה-flash, כותבת את כותרת קובץ WAV ומגדירה את ה-DMAC. המתודה `reset` מאפסת את זיכרון ה-flash וכותבת מחדש את הכותרת לאחר לכידת השמע והשימוש בו.

### משימה – לכידת שמע

1. בקובץ `main.cpp` הוסיפו הוראת include עבור קובץ הכותרת `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. בפונקציה `setup` אתחלו את כפתור C. לכידת השמע תתחיל בלחיצה על הכפתור ותימשך 4 שניות:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. מתחת לזה, אתחלו את המיקרופון ואז הדפיסו למסוף שהשמע מוכן ללכידה:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. מעל לפונקציה `loop` הגדירו פונקציה לעיבוד השמע שנלכד. בשלב זה הפונקציה לא עושה דבר, אבל בהמשך השיעור היא תשלח את הדיבור להמרה לטקסט:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. הוסיפו את הקוד הבא לפונקציה `loop` :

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

    הקוד בודק את כפתור C, ואם הוא נלחץ וההקלטה עדיין לא התחילה, אז השדה `_isRecording` של המחלקה `Mic` מוגדר כ-true. כך מתודת `audioCallback` של המחלקה `Mic` תשמור שמע עד שילכדו 4 שניות. לאחר לכידת 4 שניות של שמע, השדה `_isRecording` מוגדר כ-false, והשדה `_isRecordingReady` מוגדר כ-true. לאחר מכן הדבר נבדק בפונקציה `loop` , וכשהערך הוא true, נקראת הפונקציה `processAudio` , ואז מחלקת המיקרופון מאותחלת מחדש.

1. בנו את הקוד, העלו אותו ל-Wio Terminal ובדקו אותו באמצעות הצג הטורי. לחצו על כפתור C (זה שנמצא בצד שמאל, הקרוב ביותר למתג ההפעלה), ודברו. יוקלטו 4 שניות של שמע.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) תיקייה.

😀 תוכנית הקלטת השמע שלך הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->