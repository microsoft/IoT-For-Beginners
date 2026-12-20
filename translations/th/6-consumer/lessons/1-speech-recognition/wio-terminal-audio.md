# บันทึกเสียง - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อบันทึกเสียงบน Wio Terminal การบันทึกเสียงจะควบคุมด้วยปุ่มปุ่มหนึ่งที่ด้านบนของ Wio Terminal

## เขียนโปรแกรมให้อุปกรณ์บันทึกเสียง

คุณสามารถบันทึกเสียงจากไมโครโฟนโดยใช้โค้ด C++ ได้ Wio Terminal มี RAM เพียง 192KB ซึ่งไม่เพียงพอสำหรับบันทึกเสียงนานเกินสองสามวินาที นอกจากนี้ยังมีหน่วยความจำแฟลช 4MB จึงสามารถใช้หน่วยความจำนี้แทนได้ โดยบันทึกเสียงที่เก็บไว้ลงในหน่วยความจำแฟลช

ไมโครโฟนในตัวจะจับสัญญาณแอนะล็อก ซึ่งจะถูกแปลงเป็นสัญญาณดิจิทัลที่ Wio Terminal ใช้งานได้ เมื่อบันทึกเสียง จะต้องเก็บข้อมูลในเวลาที่ถูกต้อง ตัวอย่างเช่น หากต้องการบันทึกเสียงที่ 16KHz ก็ต้องเก็บข้อมูลเสียงให้ได้ 16,000 ครั้งต่อวินาทีพอดี โดยมีช่วงห่างระหว่างตัวอย่างแต่ละชุดเท่ากัน แทนที่จะใช้โค้ดของคุณทำสิ่งนี้ คุณสามารถใช้ตัวควบคุมการเข้าถึงหน่วยความจำโดยตรง (DMAC)ซึ่งเป็นวงจรที่สามารถจับสัญญาณจากแหล่งใดแหล่งหนึ่งและเขียนลงหน่วยความจำได้ โดยไม่รบกวนโค้ดที่กำลังทำงานบนโปรเซสเซอร์

✅ อ่านเพิ่มเติมเกี่ยวกับ DMA ได้ที่ [หน้าการเข้าถึงหน่วยความจำโดยตรงบน Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![เสียงจากไมโครโฟนจะส่งไปยัง ADC แล้วต่อไปยัง DMAC ซึ่งจะเขียนข้อมูลลงในบัฟเฟอร์หนึ่ง เมื่อบัฟเฟอร์นี้เต็ม ข้อมูลจะถูกประมวลผล และ DMAC จะเขียนลงในบัฟเฟอร์ที่สอง](../../../../../translated_images/th/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC สามารถบันทึกเสียงจาก ADC ในช่วงเวลาคงที่ได้ เช่น 16,000 ครั้งต่อวินาทีสำหรับเสียง 16KHz โดยสามารถเขียนข้อมูลที่บันทึกได้ลงในบัฟเฟอร์หน่วยความจำที่จัดสรรไว้ล่วงหน้า และเมื่อบัฟเฟอร์เต็ม ก็จะทำให้โค้ดของคุณนำไปประมวลผลได้ การใช้หน่วยความจำนี้อาจทำให้การบันทึกเสียงล่าช้า แต่คุณสามารถตั้งค่าบัฟเฟอร์หลายชุดได้ DMAC จะเขียนลงในบัฟเฟอร์ 1 จากนั้นเมื่อเต็ม ก็จะแจ้งโค้ดของคุณให้ประมวลผลบัฟเฟอร์ 1 ระหว่างที่ DMAC เขียนลงในบัฟเฟอร์ 2 เมื่อบัฟเฟอร์ 2 เต็ม ก็จะแจ้งโค้ดของคุณและกลับไปเขียนลงในบัฟเฟอร์ 1 วิธีนี้จะทำให้คุณไม่สูญเสียข้อมูล ตราบใดที่ประมวลผลบัฟเฟอร์แต่ละชุดเสร็จในเวลาน้อยกว่าระยะเวลาที่ใช้เติมบัฟเฟอร์หนึ่งชุด

เมื่อบันทึกข้อมูลในบัฟเฟอร์แต่ละชุดแล้ว ก็สามารถเขียนลงในหน่วยความจำแฟลชได้ การเขียนลงหน่วยความจำแฟลชต้องใช้แอดเดรสที่กำหนด โดยระบุตำแหน่งที่จะเขียนและขนาดข้อมูลที่จะเขียน คล้ายกับการอัปเดตอาร์เรย์ของไบต์ในหน่วยความจำ หน่วยความจำแฟลชมีข้อกำหนดเรื่องขนาดขั้นต่ำของการดำเนินการ ซึ่งหมายความว่าการลบและเขียนข้อมูลไม่ได้ขึ้นอยู่กับการมีขนาดคงที่เท่านั้น แต่ต้องจัดแนวให้ตรงกับขนาดดังกล่าวด้วย ตัวอย่างเช่น หากขนาดขั้นต่ำคือ 4096 ไบต์ และคุณขอลบข้อมูลที่แอดเดรส 4200 ก็อาจลบข้อมูลทั้งหมดตั้งแต่แอดเดรส 4096 ถึง 8192 ดังนั้น เมื่อเขียนข้อมูลเสียงลงในหน่วยความจำแฟลช ข้อมูลจะต้องแบ่งเป็นส่วนที่มีขนาดถูกต้อง

### งาน - ตั้งค่าหน่วยความจำแฟลช

1. สร้างโปรเจกต์ Wio Terminal ใหม่โดยใช้ PlatformIO ตั้งชื่อโปรเจกต์นี้ว่า `smart-timer`เพิ่มโค้ดใน `setup` ฟังก์ชันเพื่อตั้งค่าพอร์ตอนุกรม

1. เพิ่มการพึ่งพาไลบรารีต่อไปนี้ลงใน `platformio.ini` ไฟล์เพื่อให้เข้าถึงหน่วยความจำแฟลชได้:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. เปิด `main.cpp` ไฟล์ แล้วเพิ่มคำสั่ง include ต่อไปนี้ที่ส่วนต้นของไฟล์ เพื่อนำเข้าไลบรารีหน่วยความจำแฟลช:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD ย่อมาจาก Serial Flash Universal Driver เป็นไลบรารีที่ออกแบบมาให้ใช้งานกับชิปหน่วยความจำแฟลชได้ทุกชนิด

1. ใน `setup` ฟังก์ชัน ให้เพิ่มโค้ดต่อไปนี้เพื่อตั้งค่าไลบรารีจัดเก็บข้อมูลในหน่วยความจำแฟลช:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    โค้ดนี้จะวนซ้ำจนกว่าไลบรารี SFUD จะเริ่มทำงาน จากนั้นจึงเปิดใช้การอ่านแบบเร็ว หน่วยความจำแฟลชในตัวสามารถเข้าถึงได้โดยใช้ Queued Serial Peripheral Interface (QSPI)ซึ่งเป็นตัวควบคุม SPI ชนิดหนึ่งที่ช่วยให้เข้าถึงข้อมูลต่อเนื่องผ่านคิวได้โดยใช้ทรัพยากรโปรเซสเซอร์น้อยที่สุด ทำให้การอ่านและเขียนหน่วยความจำแฟลชเร็วขึ้น

1. สร้างไฟล์ใหม่ในโฟลเดอร์ `src` ชื่อ `flash_writer.h`.

1. เพิ่มเนื้อหาต่อไปนี้ไว้ที่ส่วนต้นของไฟล์:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    ส่วนนี้จะนำเข้าไฟล์ส่วนหัวที่จำเป็น รวมถึงไฟล์ส่วนหัวของไลบรารี SFUD สำหรับใช้งานกับหน่วยความจำแฟลช

1. กำหนดคลาสในไฟล์ส่วนหัวใหม่นี้ชื่อ `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. ในส่วน `private` ให้เพิ่มโค้ดต่อไปนี้:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    ส่วนนี้กำหนดฟิลด์บางส่วนสำหรับบัฟเฟอร์ที่ใช้เก็บข้อมูลก่อนเขียนลงในหน่วยความจำแฟลช โดยมีอาร์เรย์ไบต์ `_sfudBuffer`สำหรับเขียนข้อมูลลงไป และเมื่อเต็มแล้ว ข้อมูลจะถูกเขียนลงหน่วยความจำแฟลช ฟิลด์ `_sfudBufferPos` จะเก็บตำแหน่งปัจจุบันที่จะเขียนลงในบัฟเฟอร์นี้ ส่วน `_sfudBufferWritePos` จะเก็บตำแหน่งในหน่วยความจำแฟลชที่จะเขียนข้อมูลลงไป `_flash` เป็นพอยน์เตอร์ไปยังหน่วยความจำแฟลชที่จะเขียนข้อมูลลงไป ไมโครคอนโทรลเลอร์บางรุ่นมีชิปหน่วยความจำแฟลชหลายตัว

1. เพิ่มเมธอดต่อไปนี้ในส่วน `public` เพื่อเริ่มต้นคลาสนี้:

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

    ส่วนนี้จะกำหนดค่าหน่วยความจำแฟลชของ Wio Terminal สำหรับเขียนข้อมูล และตั้งค่าบัฟเฟอร์ตามขนาดเกรนของหน่วยความจำแฟลช โดยโค้ดนี้อยู่ในเมธอด `init` แทนที่จะอยู่ในตัวสร้าง เนื่องจากต้องเรียกใช้หลังจากตั้งค่าหน่วยความจำแฟลชในฟังก์ชัน `setup` แล้ว

1. เพิ่มโค้ดต่อไปนี้ในส่วน `public` :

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

    โค้ดนี้กำหนดเมธอดสำหรับเขียนไบต์ลงในระบบจัดเก็บข้อมูลแฟลช โดยจะเขียนลงในบัฟเฟอร์ในหน่วยความจำที่มีขนาดพอดีกับหน่วยความจำแฟลช และเมื่อบัฟเฟอร์เต็ม ก็จะเขียนข้อมูลลงในหน่วยความจำแฟลช พร้อมลบข้อมูลเดิมที่ตำแหน่งนั้น นอกจากนี้ยังมีเมธอด `flushSfudBuffer` สำหรับเขียนบัฟเฟอร์ที่ยังไม่เต็ม เนื่องจากข้อมูลที่บันทึกอาจมีขนาดไม่พอดีกับจำนวนเท่าของขนาดเกรน ดังนั้นจึงต้องเขียนข้อมูลส่วนท้ายด้วย

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### งาน - ตั้งค่าการบันทึกเสียง

1. สร้างไฟล์ใหม่ในโฟลเดอร์ `src` ชื่อ `config.h`.

1. เพิ่มเนื้อหาต่อไปนี้ไว้ที่ส่วนต้นของไฟล์:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    โค้ดนี้ตั้งค่าค่าคงที่บางส่วนสำหรับการบันทึกเสียง

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. สร้างไฟล์ใหม่ในโฟลเดอร์ `src` ชื่อ `mic.h`.

1. เพิ่มเนื้อหาต่อไปนี้ไว้ที่ส่วนต้นของไฟล์:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    ส่วนนี้จะนำเข้าไฟล์ส่วนหัวที่จำเป็น รวมถึงไฟล์ `config.h` และ `FlashWriter` ส่วนหัว

1. เพิ่มโค้ดต่อไปนี้เพื่อกำหนดคลาส `Mic` ที่สามารถบันทึกเสียงจากไมโครโฟนได้:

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

    ขณะนี้คลาสนี้มีเพียงฟิลด์สองสามรายการสำหรับติดตามว่าการบันทึกเริ่มแล้วหรือยัง และมีเสียงที่บันทึกพร้อมใช้งานหรือไม่ เมื่อตั้งค่า DMAC แล้ว มันจะเขียนข้อมูลลงในบัฟเฟอร์หน่วยความจำอย่างต่อเนื่อง ดังนั้นแฟล็ก `_isRecording` จะกำหนดว่าจะประมวลผลหรือข้ามข้อมูลเหล่านี้ แฟล็ก `_isRecordingReady` จะถูกตั้งค่าเมื่อบันทึกเสียงครบ 4 วินาทีตามที่กำหนด ฟิลด์ `_writer` ใช้บันทึกข้อมูลเสียงลงในหน่วยความจำแฟลช

    A global variable is then declared for an instance of the `Mic` class.

1. เพิ่มโค้ดต่อไปนี้ในส่วน `private` ของคลาส `Mic` :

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

    โค้ดนี้กำหนดเมธอด `configureDmaAdc` สำหรับตั้งค่า DMAC โดยเชื่อมต่อกับ ADC และกำหนดให้เติมบัฟเฟอร์สองชุดสลับกัน คือ `_adc_buf_0` และ `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. เพิ่มโค้ดต่อไปนี้ไว้ด้านล่าง:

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

    โค้ดนี้กำหนดส่วนหัว WAV เป็น struct ที่ใช้หน่วยความจำ 44 ไบต์ โดยเขียนรายละเอียดเกี่ยวกับอัตรา ขนาด และจำนวนช่องสัญญาณของไฟล์เสียงไว้ใน struct นี้ จากนั้นจะเขียนส่วนหัวลงในหน่วยความจำแฟลช

1. เพิ่มโค้ดต่อไปนี้ไว้ใต้โค้ดนี้ เพื่อประกาศเมธอดที่จะเรียกใช้เมื่อบัฟเฟอร์เสียงพร้อมประมวลผล:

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

    บัฟเฟอร์เสียงเป็นอาร์เรย์ของจำนวนเต็ม 16 บิตที่บรรจุเสียงจาก ADC ค่า ADC ที่ส่งกลับมาเป็นค่าไม่มีเครื่องหมาย 12 บิต (0-1023)ดังนั้นจึงต้องแปลงค่าเหล่านี้เป็นค่าแบบมีเครื่องหมาย 16 บิต แล้วแปลงเป็น 2 ไบต์เพื่อจัดเก็บเป็นข้อมูลไบนารีดิบ

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. ในส่วน `public` ของคลาส `Mic` ให้เพิ่มโค้ดต่อไปนี้:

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

    DMAC จะเรียกใช้โค้ดนี้เพื่อแจ้งให้โค้ดของคุณประมวลผลบัฟเฟอร์ โค้ดจะตรวจสอบว่ามีข้อมูลให้ประมวลผลหรือไม่ แล้วเรียกใช้เมธอด `audioCallback` พร้อมบัฟเฟอร์ที่เกี่ยวข้อง

1. นอกคลาส หลังการประกาศ `Mic mic;` ให้เพิ่มโค้ดต่อไปนี้:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    ฟังก์ชัน `DMAC_1_Handler` จะถูกเรียกโดย DMAC เมื่อบัฟเฟอร์พร้อมประมวลผล ฟังก์ชันนี้จะค้นหาด้วยชื่อ จึงเพียงแค่ต้องมีฟังก์ชันนี้อยู่เพื่อให้เรียกใช้ได้

1. เพิ่มเมธอดสองรายการต่อไปนี้ในส่วน `public` ของคลาส `Mic` :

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

    เมธอด `init` มีโค้ดสำหรับเริ่มต้นคลาส `Mic` เมธอดนี้จะตั้งค่าแรงดันไฟฟ้าที่ถูกต้องสำหรับขา Mic ตั้งค่าตัวเขียนข้อมูลลงหน่วยความจำแฟลช เขียนส่วนหัวไฟล์ WAV และกำหนดค่า DMAC ส่วนเมธอด `reset` จะรีเซ็ตหน่วยความจำแฟลชและเขียนส่วนหัวใหม่อีกครั้ง หลังจากบันทึกและใช้งานเสียงแล้ว

### งาน - บันทึกเสียง

1. ในไฟล์ `main.cpp` ให้เพิ่มคำสั่ง include สำหรับไฟล์ส่วนหัว `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. ในฟังก์ชัน `setup` ให้เริ่มต้นใช้งานปุ่ม C การบันทึกเสียงจะเริ่มเมื่อกดปุ่มนี้ และดำเนินต่อไปเป็นเวลา 4 วินาที:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. เพิ่มโค้ดต่อจากนี้เพื่อเริ่มต้นไมโครโฟน แล้วพิมพ์ข้อความลงคอนโซลว่าเสียงพร้อมบันทึกแล้ว:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. เหนือฟังก์ชัน `loop` ให้กำหนดฟังก์ชันสำหรับประมวลผลเสียงที่บันทึกไว้ ในตอนนี้ฟังก์ชันนี้ยังไม่ทำอะไร แต่ต่อไปในบทเรียนจะใช้ส่งเสียงพูดไปแปลงเป็นข้อความ:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. เพิ่มโค้ดต่อไปนี้ในฟังก์ชัน `loop` :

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

    โค้ดนี้ตรวจสอบปุ่ม C และหากมีการกดปุ่มขณะที่ยังไม่ได้เริ่มบันทึก ฟิลด์ `_isRecording` ของคลาส `Mic` จะถูกตั้งค่าเป็น true ซึ่งจะทำให้เมธอด `audioCallback` ของคลาส `Mic` บันทึกเสียงจนกว่าจะครบ 4 วินาที เมื่อบันทึกเสียงครบ 4 วินาทีแล้ว ฟิลด์ `_isRecording` จะถูกตั้งค่าเป็น false และฟิลด์ `_isRecordingReady` จะถูกตั้งค่าเป็น true จากนั้นจะตรวจสอบค่านี้ในฟังก์ชัน `loop` และเมื่อเป็น true ก็จะเรียกใช้ฟังก์ชัน `processAudio` จากนั้นรีเซ็ตคลาสไมโครโฟน

1. สร้างโค้ดนี้ อัปโหลดไปยัง Wio Terminal แล้วทดสอบผ่านจอภาพอนุกรม กดปุ่ม C (ซึ่งเป็นปุ่มทางด้านซ้าย ใกล้กับสวิตช์เปิด/ปิดมากที่สุด)แล้วพูด ระบบจะบันทึกเสียงเป็นเวลา 4 วินาที

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ใน [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) โฟลเดอร์

😀 โปรแกรมบันทึกเสียงของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->