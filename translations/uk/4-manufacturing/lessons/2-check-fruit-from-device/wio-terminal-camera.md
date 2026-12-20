# Зйомка зображення — Wio Terminal

У цій частині уроку ви під’єднаєте камеру до Wio Terminal і зробите знімки.

## Обладнання

Для Wio Terminal потрібна камера.

Ви використовуватимете камеру [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Це камера з роздільною здатністю 2 мегапікселі на основі сенсора зображення OV2640. Вона використовує інтерфейс SPI для зйомки зображень і використовує I<sup>2</sup>C для налаштування сенсора.

## Під’єднання камери

ArduCam не має роз’єму Grove; натомість вона під’єднується до шин SPI та I<sup>2</sup>C через контакти GPIO на Wio Terminal.

### Завдання — під’єднати камеру

Під’єднайте камеру.

![Сенсор ArduCam](../../../../../translated_images/uk/arducam.20e4e4cbb2682965.webp)

1. Контакти в основі ArduCam потрібно під’єднати до контактів GPIO на Wio Terminal. Щоб було легше знайти потрібні контакти, прикріпіть наклейку з розташуванням контактів GPIO, що постачається з Wio Terminal, навколо контактів:

    ![Wio Terminal із наклейкою з розташуванням контактів GPIO](../../../../../translated_images/uk/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. З’єднайте контакти перемичками так:

    | Контакт ArduCAM | Контакт Wio Terminal | Опис                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Вибір мікросхеми SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Вихід контролера SPI, вхід периферійного пристрою |
    | MISO        | 21 (SPI_MISO)    | Вхід контролера SPI, вихід периферійного пристрою |
    | SCK         | 23 (SPI_SCLK)    | Послідовний тактовий сигнал SPI                        |
    | GND         | 6 (GND)          | Земля — 0 В                             |
    | VCC         | 4 (5V)           | Живлення 5 В                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C — послідовні дані              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C — послідовний тактовий сигнал             |

    ![Wio Terminal, під’єднаний до ArduCam за допомогою перемичок](../../../../../translated_images/uk/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    З’єднання GND і VCC забезпечують живлення ArduCam напругою 5 В. На відміну від сенсорів Grove, що працюють від 3 В, вона працює від 5 В. Живлення надходить безпосередньо від з’єднання USB-C, яке живить пристрій.

    > 💁 Для з’єднання SPI у підписах контактів ArduCam і назвах контактів Wio Terminal, які використовуються в коді, досі застосовується стара система найменувань. У цьому уроці використовуватиметься нова система, крім випадків, коли назви контактів наведено в коді.

1. Тепер можна під’єднати Wio Terminal до комп’ютера.

## Запрограмуйте пристрій для під’єднання до камери

Тепер Wio Terminal можна запрограмувати для роботи з під’єднаною камерою ArduCAM.

### Завдання — запрограмувати пристрій для під’єднання до камери

1. Створіть новий проєкт Wio Terminal за допомогою PlatformIO. Назвіть цей проєкт `fruit-quality-detector`. Додайте код у `setup` функцію для налаштування послідовного порту.

1. Додайте код для під’єднання до Wi-Fi, збережіть облікові дані Wi-Fi у файлі з назвою `config.h`. Не забудьте додати потрібні бібліотеки до файлу `platformio.ini` .

1. Бібліотека ArduCam недоступна як бібліотека Arduino, яку можна встановити з файлу `platformio.ini` . Її потрібно встановити з вихідного коду зі сторінки GitHub. Це можна зробити одним із таких способів:

    * Клонувати репозиторій із [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Перейти до репозиторію на GitHub за адресою [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) і завантажити код у форматі ZIP за допомогою кнопки **Code** .

1. Із цього коду потрібна лише папка `ArduCAM` . Скопіюйте всю папку до папки `lib` у своєму проєкті.

    > ⚠️ Потрібно скопіювати всю папку, щоб код містився в `lib/ArduCam`. Не копіюйте лише вміст папки `ArduCam` до папки `lib` , скопіюйте всю папку.

1. Код бібліотеки ArduCam працює з різними типами камер. Тип камери, яку потрібно використовувати, налаштовується за допомогою прапорців компілятора — це дає змогу зробити зібрану бібліотеку якомога меншою, вилучивши код для камер, які ви не використовуєте. Щоб налаштувати бібліотеку для камери OV2640, додайте наведене нижче в кінець файлу `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Це задає два прапорці компілятора:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Додайте заголовковий файл до папки `src` з назвою `camera.h`. У ньому міститиметься код для взаємодії з камерою. Додайте до цього файлу наведений нижче код:

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    Це низькорівневий код, який налаштовує камеру за допомогою бібліотек ArduCam і за потреби отримує зображення через шину SPI. Цей код призначено спеціально для ArduCam, тож наразі не потрібно розбиратися, як він працює.

1. У файлі `main.cpp`додайте наведений нижче код після інших операторів `include` , щоб підключити цей новий файл і створити екземпляр класу камери:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Цей код створює об’єкт `Camera` для збереження зображень у форматі JPEG із роздільною здатністю 640 на 480. Хоча підтримуються й вищі роздільні здатності (до 3280x2464), класифікатор зображень працює зі значно меншими зображеннями (227x227) , тож немає потреби знімати й надсилати більші зображення.

1. Нижче додайте наведений код, щоб визначити функцію налаштування камери:

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    Ця `setupCamera` функція починає роботу з налаштування контакту вибору мікросхеми SPI (`PIN_SPI_SS`) як високого рівня, роблячи Wio Terminal контролером SPI. Потім вона запускає шини I<sup>2</sup>C та SPI. Нарешті, вона ініціалізує клас камери, який налаштовує параметри сенсора камери й перевіряє правильність усіх з’єднань.

1. Викличте цю функцію наприкінці функції `setup` :

    ```cpp
    setupCamera();
    ```

1. Зберіть і завантажте цей код, а потім перевірте вивід у моніторі послідовного порту. Якщо ви побачите `Error setting up the camera!` , перевірте проводку: переконайтеся, що всі кабелі з’єднують правильні контакти ArduCam із відповідними контактами GPIO на Wio Terminal, а перемички надійно закріплені.

## Зйомка зображення

Тепер Wio Terminal можна запрограмувати так, щоб він знімав зображення натисканням кнопки.

### Завдання — зробити знімок

1. Мікроконтролери безперервно виконують ваш код, тому непросто запустити дію на кшталт зйомки фото, не реагуючи на сенсор. На Wio Terminal є кнопки, тож можна налаштувати запуск камери однією з них. Додайте наведений нижче код у кінець функції `setup` для налаштування кнопки C (— однієї з трьох кнопок угорі, найближчої до перемикача живлення).

    ![Кнопка C угорі, найближча до перемикача живлення](../../../../../translated_images/uk/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Режим `INPUT_PULLUP` по суті інвертує вхідний сигнал. Наприклад, зазвичай кнопка надсилає низький сигнал, коли її не натиснуто, і високий — коли її натиснуто. Якщо встановити `INPUT_PULLUP`, вона надсилатиме високий сигнал, коли її не натиснуто, і низький — коли її натиснуто.

1. Перед функцією `loop` додайте порожню функцію, яка реагуватиме на натискання кнопки:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Викличте цю функцію в методі `loop` у разі натискання кнопки:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    Цей код перевіряє, чи натиснуто кнопку. Якщо її натиснуто, викликається функція `buttonPressed` , а цикл призупиняється на 2 секунди. Це дає час відпустити кнопку, щоб довге натискання не було зареєстроване двічі.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Додайте наведений нижче код до функції `buttonPressed` :

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    Цей код починає зйомку, викликаючи `startCapture`. Апаратне забезпечення камери не повертає дані на запит. Натомість ви надсилаєте команду почати зйомку, і камера працює у фоновому режимі: знімає зображення, перетворює його на JPEG і зберігає у власному локальному буфері. Виклик `captureReady` перевіряє, чи завершилася зйомка.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Зберіть і завантажте цей код, а потім перевірте вивід у моніторі послідовного порту. Щоразу, коли ви натискатимете кнопку C, буде зроблено знімок, а в моніторі послідовного порту відображатиметься розмір зображення.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Розмір різних зображень відрізнятиметься. Вони стискаються у форматі JPEG, а розмір JPEG-файлу для заданої роздільної здатності залежить від вмісту зображення.

> 💁 Цей код можна знайти в папці [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Ви успішно зробили знімки за допомогою Wio Terminal.

## Необов’язково — перевірка зображень із камери за допомогою SD-карти

Найпростіший спосіб переглянути зображення, зроблені камерою, — записати їх на SD-карту у Wio Terminal, а потім переглянути на комп’ютері. Виконайте цей крок, якщо у вас є запасна карта microSD і слот для карт microSD у комп’ютері або адаптер.

Wio Terminal підтримує лише карти microSD обсягом до 16 ГБ. Якщо ваша SD-карта має більший обсяг, вона не працюватиме.

### Завдання — перевірити зображення з камери за допомогою SD-карти

1. Відформатуйте карту microSD у FAT32 або exFAT за допомогою відповідних програм на комп’ютері (Disk Utility у macOS, Провідника файлів у Windows або інструментів командного рядка в Linux)

1. Вставте карту microSD у слот трохи нижче перемикача живлення. Просуньте її до клацання, щоб вона зафіксувалася на місці; можливо, доведеться натиснути на неї нігтем або тонким інструментом.

1. Додайте наведені нижче директиви include на початку файлу `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Перед функцією `setup` додайте наведену нижче функцію:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Ця функція налаштовує SD-карту за допомогою шини SPI.

1. Викличте її з функції `setup` :

    ```cpp
    setupSDCard();
    ```

1. Додайте наведений нижче код перед функцією `buttonPressed` :

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    Цей код визначає глобальну змінну для лічильника файлів. Вона використовується для назв файлів зображень, щоб можна було робити кілька знімків із послідовно зростаючими номерами файлів — `1.jpg`, `2.jpg` і так далі.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Викличте функцію `saveToSDCard` з функції `buttonPressed` . Виклик має стояти **перед** видаленням буфера:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Зберіть і завантажте цей код, а потім перевірте вивід у моніторі послідовного порту. Щоразу, коли ви натискатимете кнопку C, буде зроблено знімок і збережено його на SD-карті.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. Вимкніть живлення, вийміть карту microSD, трохи натиснувши на неї й відпустивши: вона вискочить. Для цього може знадобитися тонкий інструмент. Вставте карту microSD у комп’ютер, щоб переглянути зображення.

    ![Зображення банана, зроблене за допомогою ArduCam](../../../../../translated_images/uk/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Для налаштування балансу білого камері може знадобитися кілька знімків. Це помітно за кольором зроблених зображень: перші знімки можуть мати неправильні кольори. Це можна обійти, змінивши код так, щоб кілька перших знімків у функції `setup` ігнорувалися.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->