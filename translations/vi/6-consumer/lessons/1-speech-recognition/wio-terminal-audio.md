# Thu âm thanh - Wio Terminal

Trong phần này của bài học, bạn sẽ viết mã để thu âm thanh trên Wio Terminal. Việc thu âm sẽ được điều khiển bằng một trong các nút ở phía trên Wio Terminal.

## Lập trình thiết bị để thu âm thanh

Bạn có thể dùng mã C++ để thu âm thanh từ micrô. Wio Terminal chỉ có 192 KB RAM, không đủ để thu âm thanh lâu hơn vài giây. Thiết bị cũng có 4 MB bộ nhớ flash, vì vậy có thể dùng bộ nhớ này để lưu âm thanh đã thu.

Micrô tích hợp thu tín hiệu analog, sau đó tín hiệu này được chuyển đổi thành tín hiệu số mà Wio Terminal có thể sử dụng. Khi thu âm thanh, dữ liệu cần được thu đúng thời điểm — ví dụ, để thu âm thanh ở 16 KHz, cần lấy mẫu âm thanh chính xác 16.000 lần mỗi giây, với khoảng thời gian bằng nhau giữa các mẫu. Thay vì dùng mã của bạn để thực hiện việc này, bạn có thể sử dụng bộ điều khiển truy cập bộ nhớ trực tiếp (DMAC)Đây là mạch có thể thu tín hiệu từ một nơi nào đó và ghi vào bộ nhớ mà không làm gián đoạn mã đang chạy trên bộ xử lý.

✅ Đọc thêm về DMA trên [trang truy cập bộ nhớ trực tiếp trên Wikipedia](https://wikipedia.org/wiki/Direct_memory_access).

![Âm thanh từ mic đi đến ADC rồi đến DMAC. Dữ liệu được ghi vào một bộ đệm. Khi bộ đệm này đầy, dữ liệu sẽ được xử lý và DMAC ghi vào bộ đệm thứ hai](../../../../../translated_images/vi/dmac-adc-buffers.4509aee49145c90b.webp)

DMAC có thể thu âm thanh từ ADC theo các khoảng thời gian cố định, chẳng hạn 16.000 lần mỗi giây đối với âm thanh 16 KHz. Nó có thể ghi dữ liệu đã thu vào bộ đệm bộ nhớ được cấp phát trước; khi bộ đệm đầy, dữ liệu sẽ được cung cấp cho mã của bạn xử lý. Việc sử dụng bộ nhớ này có thể làm chậm quá trình thu âm thanh, nhưng bạn có thể thiết lập nhiều bộ đệm. DMAC ghi vào bộ đệm 1, sau đó khi bộ đệm đầy, thông báo cho mã của bạn xử lý bộ đệm 1 trong khi DMAC ghi vào bộ đệm 2. Khi bộ đệm 2 đầy, nó sẽ thông báo cho mã của bạn rồi quay lại ghi vào bộ đệm 1. Như vậy, miễn là bạn xử lý mỗi bộ đệm trong thời gian ngắn hơn thời gian cần để làm đầy bộ đệm, bạn sẽ không mất dữ liệu nào.

Sau khi thu xong mỗi bộ đệm, có thể ghi dữ liệu vào bộ nhớ flash. Việc ghi vào bộ nhớ flash cần sử dụng các địa chỉ đã xác định, chỉ rõ vị trí cần ghi và kích thước dữ liệu cần ghi, tương tự như khi cập nhật một mảng byte trong bộ nhớ. Bộ nhớ flash có độ hạt, nghĩa là các thao tác xóa và ghi không chỉ cần có kích thước cố định mà còn phải căn chỉnh theo kích thước đó. Ví dụ, nếu độ hạt là 4096 byte và bạn yêu cầu xóa tại địa chỉ 4200, thao tác có thể xóa toàn bộ dữ liệu từ địa chỉ 4096 đến 8192. Điều này có nghĩa là khi ghi dữ liệu âm thanh vào bộ nhớ flash, dữ liệu phải được chia thành các khối có kích thước phù hợp.

### Bài tập - cấu hình bộ nhớ flash

1. Tạo một dự án Wio Terminal hoàn toàn mới bằng PlatformIO. Đặt tên dự án này là `smart-timer`Thêm mã vào `setup` để cấu hình cổng nối tiếp.

1. Thêm các thư viện phụ thuộc sau vào tệp `platformio.ini` để có thể truy cập bộ nhớ flash:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
    ```

1. Mở tệp `main.cpp` và thêm chỉ thị include sau cho thư viện bộ nhớ flash vào đầu tệp:

    ```cpp
    #include <sfud.h>
    #include <SPI.h>
    ```

    > 🎓 SFUD là viết tắt của Serial Flash Universal Driver, một thư viện được thiết kế để hoạt động với mọi chip bộ nhớ flash

1. Trong hàm `setup` thêm mã sau để thiết lập thư viện lưu trữ flash:

    ```cpp
    while (!(sfud_init() == SFUD_SUCCESS))
        ;

    sfud_qspi_fast_read_enable(sfud_get_device(SFUD_W25Q32_DEVICE_INDEX), 2);
    ```

    Mã này lặp cho đến khi thư viện SFUD được khởi tạo, sau đó bật chế độ đọc nhanh. Có thể truy cập bộ nhớ flash tích hợp bằng Giao diện ngoại vi nối tiếp có hàng đợi (QSPI), một loại bộ điều khiển SPI cho phép truy cập liên tục thông qua hàng đợi với mức sử dụng bộ xử lý tối thiểu. Nhờ vậy, việc đọc và ghi vào bộ nhớ flash nhanh hơn.

1. Tạo một tệp mới trong thư mục `src` có tên là `flash_writer.h`.

1. Thêm nội dung sau vào đầu tệp này:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <sfud.h>
    ```

    Phần này đưa vào một số tệp tiêu đề cần thiết, bao gồm tệp tiêu đề của thư viện SFUD để tương tác với bộ nhớ flash

1. Định nghĩa một lớp trong tệp tiêu đề mới này có tên là `FlashWriter`:

    ```cpp
    class FlashWriter
    {
    public:
    
    private:
    };
    ```

1. Trong phần `private` thêm mã sau:

    ```cpp
    byte *_sfudBuffer;
    size_t _sfudBufferSize;
    size_t _sfudBufferPos;
    size_t _sfudBufferWritePos;

    const sfud_flash *_flash;
    ```

    Phần này định nghĩa một số trường cho bộ đệm dùng để lưu dữ liệu trước khi ghi vào bộ nhớ flash. Có một mảng byte, `_sfudBuffer`để ghi dữ liệu vào; khi mảng đầy, dữ liệu sẽ được ghi vào bộ nhớ flash. Trường `_sfudBufferPos` lưu vị trí hiện tại cần ghi trong bộ đệm này, còn trường `_sfudBufferWritePos` lưu vị trí cần ghi trong bộ nhớ flash. `_flash` là con trỏ đến bộ nhớ flash cần ghi — một số vi điều khiển có nhiều chip bộ nhớ flash.

1. Thêm phương thức sau vào phần `public` để khởi tạo lớp này:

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

    Phần này cấu hình bộ nhớ flash trên Wio Terminal để ghi dữ liệu, đồng thời thiết lập các bộ đệm dựa trên kích thước độ hạt của bộ nhớ flash. Đây là một phương thức `init` thay vì hàm dựng, vì cần gọi phương thức này sau khi bộ nhớ flash được thiết lập trong hàm `setup` .

1. Thêm mã sau vào phần `public` :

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

    Mã này định nghĩa các phương thức ghi byte vào hệ thống lưu trữ flash. Mã hoạt động bằng cách ghi vào bộ đệm trong bộ nhớ có kích thước phù hợp với bộ nhớ flash; khi bộ đệm đầy, dữ liệu được ghi vào bộ nhớ flash và mọi dữ liệu hiện có tại vị trí đó sẽ bị xóa. Ngoài ra còn có một phương thức `flushSfudBuffer` để ghi bộ đệm chưa đầy, vì dữ liệu được thu sẽ không phải lúc nào cũng là bội số chính xác của kích thước độ hạt, nên phần dữ liệu cuối cùng cần được ghi.

    > 💁 The end part of the data will write additional unwanted data, but this is ok as only the data needed will be read.

### Bài tập - thiết lập thu âm thanh

1. Tạo một tệp mới trong thư mục `src` có tên là `config.h`.

1. Thêm nội dung sau vào đầu tệp này:

    ```cpp
    #pragma once

    #define RATE 16000
    #define SAMPLE_LENGTH_SECONDS 4
    #define SAMPLES RATE * SAMPLE_LENGTH_SECONDS
    #define BUFFER_SIZE (SAMPLES * 2) + 44
    #define ADC_BUF_LEN 1600
    ```

    Mã này thiết lập một số hằng số cho việc thu âm thanh.

    | Constant              | Value  | Description |
    | --------------------- | -----: | - |
    | RATE                  | 16000  | The sample rate for the audio. 16,000 is 16KHz |
    | SAMPLE_LENGTH_SECONDS | 4      | The length of audio to capture. This is set to 4 seconds. To record longer audio, increase this. |
    | SAMPLES               | 64000  | The total number of audio samples that will be captured. Set to the sample rate * the number of seconds |
    | BUFFER_SIZE           | 128044 | The size of the audio buffer to capture. Audio will be captured as a WAV file, which is 44 bytes of header, then 128,000 bytes of audio date (each sample is 2 bytes) |
    | ADC_BUF_LEN           | 1600   | The size of the buffers to use to capture audio from the DMAC |

    > 💁 If you find 4 seconds is too short to request a timer, you can increase the `SAMPLE_LENGTH_SECONDS` value, and all the other values will recalculate.

1. Tạo một tệp mới trong thư mục `src` có tên là `mic.h`.

1. Thêm nội dung sau vào đầu tệp này:

    ```cpp
    #pragma once

    #include <Arduino.h>

    #include "config.h"
    #include "flash_writer.h"
    ```

    Phần này đưa vào một số tệp tiêu đề cần thiết, bao gồm `config.h` và `FlashWriter` .

1. Thêm nội dung sau để định nghĩa một lớp `Mic` có thể thu âm thanh từ micrô:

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

    Hiện tại, lớp này chỉ có một vài trường để theo dõi việc ghi âm đã bắt đầu hay chưa và bản ghi đã sẵn sàng sử dụng hay chưa. Khi DMAC được thiết lập, nó liên tục ghi vào các bộ đệm bộ nhớ, vì vậy cờ `_isRecording` xác định xem các bộ đệm này có cần được xử lý hay bỏ qua. Cờ `_isRecordingReady` sẽ được đặt khi đã thu đủ 4 giây âm thanh cần thiết. Trường `_writer` được dùng để lưu dữ liệu âm thanh vào bộ nhớ flash.

    A global variable is then declared for an instance of the `Mic` class.

1. Thêm mã sau vào phần `private` của lớp `Mic` :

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

    Mã này định nghĩa một phương thức `configureDmaAdc` cấu hình DMAC, kết nối nó với ADC và thiết lập để ghi lần lượt vào hai bộ đệm khác nhau, `_adc_buf_0` và `_adc_buf_0`.

    > 💁 One of the downsides of microcontroller development is the complexity of the code needed to interact with hardware, as your code runs at a very low level interacting with hardware directly. This code is more complex than what you would write for a single-board computer or desktop computer as there is no operating system to help. There are some libraries available that can simplify this, but there is still a lot of complexity.

1. Thêm mã sau bên dưới:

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

    Mã này định nghĩa tiêu đề WAV dưới dạng một struct chiếm 44 byte bộ nhớ. Tiêu đề ghi thông tin về tốc độ, kích thước và số kênh của tệp âm thanh. Sau đó, tiêu đề này được ghi vào bộ nhớ flash

1. Bên dưới đoạn mã này, thêm nội dung sau để khai báo một phương thức được gọi khi các bộ đệm âm thanh sẵn sàng xử lý:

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

    Các bộ đệm âm thanh là những mảng số nguyên 16 bit chứa âm thanh từ ADC. ADC trả về các giá trị không dấu 12 bit (0-1023), vì vậy cần chuyển đổi chúng thành giá trị có dấu 16 bit, rồi chuyển thành 2 byte để lưu dưới dạng dữ liệu nhị phân thô.

    These bytes are written to the flash memory buffers. The write starts at index 44 - this is the offset from the 44 bytes written as the WAV file header. Once all the bytes needed for the required audio length have been captured, the remaining data is written to the flash memory.

1. Trong phần `public` của lớp `Mic` thêm mã sau:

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

    DMAC sẽ gọi mã này để yêu cầu mã của bạn xử lý các bộ đệm. Mã kiểm tra xem có dữ liệu cần xử lý hay không, rồi gọi phương thức `audioCallback` với bộ đệm tương ứng.

1. Bên ngoài lớp, sau khai báo `Mic mic;` thêm mã sau:

    ```cpp
    void DMAC_1_Handler()
    {
        mic.dmaHandler();
    }
    ```

    DMAC sẽ gọi `DMAC_1_Handler` khi các bộ đệm sẵn sàng xử lý. Hàm này được tìm theo tên, vì vậy chỉ cần tồn tại là có thể được gọi.

1. Thêm hai phương thức sau vào phần `public` của lớp `Mic` :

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

    Phương thức `init` chứa mã để khởi tạo lớp `Mic` . Phương thức này thiết lập điện áp phù hợp cho chân Mic, thiết lập bộ ghi vào bộ nhớ flash, ghi tiêu đề tệp WAV và cấu hình DMAC. Phương thức `reset` đặt lại bộ nhớ flash và ghi lại tiêu đề sau khi âm thanh đã được thu và sử dụng.

### Bài tập - thu âm thanh

1. Trong tệp `main.cpp` thêm chỉ thị include cho tệp tiêu đề `mic.h` :

    ```cpp
    #include "mic.h"
    ```

1. Trong hàm `setup` khởi tạo nút C. Việc thu âm thanh sẽ bắt đầu khi nhấn nút này và tiếp tục trong 4 giây:

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

1. Bên dưới đoạn này, khởi tạo micrô, sau đó in thông báo rằng thiết bị đã sẵn sàng thu âm thanh ra bảng điều khiển:

    ```cpp
    mic.init();

    Serial.println("Ready.");
    ```

1. Phía trên hàm `loop` định nghĩa một hàm để xử lý âm thanh đã thu. Hiện tại hàm này chưa làm gì, nhưng sau này trong bài học, hàm sẽ gửi lời nói để chuyển thành văn bản:

    ```cpp
    void processAudio()
    {
    
    }
    ```

1. Thêm nội dung sau vào hàm `loop` :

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

    Mã này kiểm tra nút C; nếu nút được nhấn và quá trình ghi âm chưa bắt đầu, thì trường `_isRecording` của lớp `Mic` được đặt thành true. Điều này khiến phương thức `audioCallback` của lớp `Mic` lưu âm thanh cho đến khi thu đủ 4 giây. Sau khi đã thu đủ 4 giây âm thanh, trường `_isRecording` được đặt thành false và trường `_isRecordingReady` được đặt thành true. Sau đó, trạng thái này được kiểm tra trong hàm `loop` ; nếu đúng thì hàm `processAudio` được gọi, rồi lớp mic được đặt lại.

1. Biên dịch mã này, tải lên Wio Terminal và thử nghiệm bằng màn hình nối tiếp. Nhấn nút C (nút ở phía bên trái, gần công tắc nguồn nhất)rồi nói. Thiết bị sẽ thu âm thanh trong 4 giây.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Ready.
    Starting recording...
    Finished recording
    ```

> 💁 Bạn có thể tìm thấy mã này trong [code-record/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-record/wio-terminal) thư mục.

😀 Chương trình ghi âm của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->