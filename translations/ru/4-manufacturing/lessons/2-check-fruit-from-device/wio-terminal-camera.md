# Захват изображения — Wio Terminal

В этой части урока вы подключите камеру к Wio Terminal и будете делать снимки.

## Оборудование

Для Wio Terminal нужна камера.

Вы будете использовать камеру [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Это камера с разрешением 2 мегапикселя на основе датчика изображения OV2640. Она взаимодействует через интерфейс SPI для захвата изображений и использует I<sup>2</sup>C для настройки датчика.

## Подключение камеры

У ArduCam нет разъёма Grove; вместо этого она подключается к шинам SPI и I<sup>2</sup>C через контакты GPIO на Wio Terminal.

### Задание — подключите камеру

Подключите камеру.

![Датчик ArduCam](../../../../../translated_images/ru/arducam.20e4e4cbb2682965.webp)

1. Контакты на основании ArduCam нужно подключить к контактам GPIO на Wio Terminal. Чтобы упростить поиск нужных контактов, наклейте вокруг них наклейку с обозначениями контактов GPIO, которая входит в комплект Wio Terminal:

    ![Wio Terminal с наклейкой обозначений контактов GPIO](../../../../../translated_images/ru/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. С помощью перемычек выполните следующие соединения:

    | Контакт ArduCAM | Контакт Wio Terminal | Описание                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Выбор микросхемы SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Выход контроллера, вход периферийного устройства SPI |
    | MISO        | 21 (SPI_MISO)    | Вход контроллера, выход периферийного устройства SPI |
    | SCK         | 23 (SPI_SCLK)    | Тактовый сигнал SPI                        |
    | GND         | 6 (GND)          | Земля — 0 В                             |
    | VCC         | 4 (5V)           | Источник питания 5 В                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>Последовательные данные C              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>Последовательный тактовый сигнал C             |

    ![Wio Terminal, подключённый к ArduCam с помощью перемычек](../../../../../translated_images/ru/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Соединения GND и VCC подают питание 5 В на ArduCam. Она работает от 5 В, в отличие от датчиков Grove, которым требуется 3 В. Питание поступает напрямую от разъёма USB-C, через который запитывается устройство.

    > 💁 Для подключения SPI на ArduCam и в названиях контактов Wio Terminal, используемых в коде, всё ещё применяются старые обозначения. В инструкциях этого урока будут использоваться новые обозначения, кроме случаев, когда названия контактов приводятся в коде.

1. Теперь можно подключить Wio Terminal к компьютеру.

## Настройка устройства для подключения камеры

Теперь Wio Terminal можно запрограммировать для работы с подключённой камерой ArduCAM.

### Задание — настройте устройство для подключения камеры

1. Создайте новый проект Wio Terminal в PlatformIO. Назовите проект `fruit-quality-detector`. Добавьте код в `setup` функцию, чтобы настроить последовательный порт.

1. Добавьте код для подключения к Wi-Fi, указав учётные данные Wi-Fi в файле с именем `config.h`. Не забудьте добавить необходимые библиотеки в файл `platformio.ini` .

1. Библиотеку ArduCam нельзя установить как библиотеку Arduino из файла `platformio.ini` . Вместо этого её нужно установить из исходного кода на странице GitHub. Это можно сделать одним из следующих способов:

    * Клонировать репозиторий с [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Перейти в репозиторий на GitHub по адресу [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) и скачать код в виде ZIP-архива с помощью кнопки **Code** .

1. Из этого кода нужна только папка `ArduCAM` . Скопируйте всю папку в папку `lib` вашего проекта.

    > ⚠️ Нужно скопировать всю папку, чтобы код находился в `lib/ArduCam`. Не копируйте только содержимое папки `ArduCam` в папку `lib` — скопируйте папку целиком.

1. Код библиотеки ArduCam подходит для камер разных типов. Тип используемой камеры задаётся с помощью флагов компилятора — благодаря этому собранная библиотека будет как можно меньше, поскольку код для неиспользуемых камер исключается. Чтобы настроить библиотеку для камеры OV2640, добавьте в конец файла `platformio.ini` следующий код:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Здесь задаются два флага компилятора:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Добавьте заголовочный файл в папку `src` с именем `camera.h`. В нём будет содержаться код для взаимодействия с камерой. Добавьте в этот файл следующий код:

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

    Это низкоуровневый код, который настраивает камеру с помощью библиотек ArduCam и извлекает изображения по мере необходимости через шину SPI. Этот код предназначен специально для ArduCam, поэтому сейчас вам не нужно разбираться, как он работает.

1. В файле `main.cpp`добавьте следующий код под остальными инструкциями `include` для подключения нового файла и создания экземпляра класса камеры:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Здесь создаётся `Camera` для сохранения изображений в формате JPEG с разрешением 640 × 480. Хотя поддерживаются и более высокие разрешения (вплоть до 3280 × 2464), классификатор изображений работает с гораздо меньшими изображениями (227 × 227) поэтому нет необходимости захватывать и передавать изображения большего размера.

1. Добавьте ниже следующий код, чтобы определить функцию настройки камеры:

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

    Эта `setupCamera` функция начинает работу с настройки контакта выбора микросхемы SPI (`PIN_SPI_SS`) на высокий уровень, назначая Wio Terminal контроллером SPI. Затем она запускает шины I<sup>2</sup>C и SPI. Наконец, она инициализирует класс камеры, который задаёт параметры датчика камеры и проверяет правильность всех подключений.

1. Вызовите эту функцию в конце функции `setup` :

    ```cpp
    setupCamera();
    ```

1. Соберите и загрузите этот код, а затем проверьте вывод в мониторе последовательного порта. Если вы видите `Error setting up the camera!` , проверьте проводку: все кабели должны соединять нужные контакты ArduCam с нужными контактами GPIO на Wio Terminal, а все перемычки должны быть надёжно вставлены.

## Захват изображения

Теперь Wio Terminal можно запрограммировать так, чтобы он захватывал изображение при нажатии кнопки.

### Задание — захватите изображение

1. Микроконтроллеры выполняют код непрерывно, поэтому без реакции на датчик нелегко запустить какое-либо действие, например съёмку фотографии. У Wio Terminal есть кнопки, поэтому камеру можно настроить на запуск одной из них. Добавьте следующий код в конец функции `setup` для настройки кнопки C (— одной из трёх кнопок сверху, ближайшей к переключателю питания).

    ![Кнопка C сверху, ближайшая к переключателю питания](../../../../../translated_images/ru/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Режим `INPUT_PULLUP` по сути инвертирует входной сигнал. Например, обычно кнопка посылает низкий сигнал, когда она не нажата, и высокий — когда нажата. Если установить `INPUT_PULLUP`, она будет посылать высокий сигнал, когда не нажата, и низкий — когда нажата.

1. Перед функцией `loop` добавьте пустую функцию для обработки нажатия кнопки:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Вызовите эту функцию в методе `loop` при нажатии кнопки:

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

    Этот фрагмент проверяет, нажата ли кнопка. Если она нажата, вызывается функция `buttonPressed` , после чего цикл приостанавливается на 2 секунды. Это даёт время отпустить кнопку и предотвращает повторную регистрацию долгого нажатия.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Добавьте следующий код в функцию `buttonPressed` :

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

    Этот код запускает захват изображения камерой, вызывая `startCapture`. Аппаратная часть камеры не возвращает данные по запросу. Вместо этого ей отправляется команда начать захват, после чего камера в фоновом режиме снимает изображение, преобразует его в JPEG и сохраняет в локальном буфере самой камеры. Вызов `captureReady` затем проверяет, завершён ли захват изображения.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Соберите и загрузите этот код, а затем проверьте вывод в мониторе последовательного порта. При каждом нажатии кнопки C будет захватываться изображение, а его размер будет отображаться в мониторе последовательного порта.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Размеры изображений будут различаться. Изображения сжимаются в формат JPEG, а размер JPEG-файла при заданном разрешении зависит от содержимого изображения.

> 💁 Этот код можно найти в папке [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Вы успешно захватили изображения с помощью Wio Terminal.

## Необязательно — проверьте изображения с камеры с помощью SD-карты

Самый простой способ просмотреть снимки, сделанные камерой, — записать их на SD-карту в Wio Terminal, а затем открыть на компьютере. Выполните этот шаг, если у вас есть запасная карта microSD и в компьютере есть разъём для неё или адаптер.

Wio Terminal поддерживает только карты microSD объёмом до 16 ГБ. Карты большего объёма работать не будут.

### Задание — проверьте изображения с камеры с помощью SD-карты

1. Отформатируйте карту microSD в FAT32 или exFAT с помощью соответствующих приложений на компьютере («Дисковая утилита» в macOS, Проводник в Windows или инструменты командной строки в Linux)

1. Вставьте карту microSD в разъём чуть ниже переключателя питания. Вставьте её до щелчка, чтобы она зафиксировалась на месте. Возможно, для этого понадобится нажать на неё ногтем или тонким инструментом.

1. Добавьте следующие директивы include в начало файла `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Перед функцией `setup` добавьте следующую функцию:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Она настраивает SD-карту для работы через шину SPI.

1. Вызовите её из функции `setup` :

    ```cpp
    setupSDCard();
    ```

1. Добавьте следующий код перед функцией `buttonPressed` :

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

    Здесь определяется глобальная переменная для счётчика файлов. Она используется в именах файлов изображений, чтобы можно было сохранять несколько снимков с последовательной нумерацией файлов — `1.jpg`, `2.jpg` и так далее.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Вызовите функцию `saveToSDCard` из функции `buttonPressed` . Вызов должен располагаться **перед** удалением буфера:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Соберите и загрузите этот код, а затем проверьте вывод в мониторе последовательного порта. При каждом нажатии кнопки C изображение будет захватываться и сохраняться на SD-карту.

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

1. Выключите питание устройства, извлеките карту microSD, слегка нажав на неё и отпустив: карта выдвинется. Возможно, для этого понадобится тонкий инструмент. Вставьте карту microSD в компьютер, чтобы просмотреть изображения.

    ![Снимок банана, сделанный с помощью ArduCam](../../../../../translated_images/ru/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Может потребоваться сделать несколько снимков, прежде чем камера настроит баланс белого. Это будет заметно по цвету снимков: первые изображения могут иметь неправильную цветопередачу. Эту проблему можно обойти, изменив код так, чтобы несколько первых снимков игнорировались в функции `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->