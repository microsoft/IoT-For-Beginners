# Заснемане на изображение – Wio Terminal

В тази част от урока ще добавите камера към своя Wio Terminal и ще заснемате изображения с нея.

## Хардуер

За Wio Terminal е необходима камера.

Камерата, която ще използвате, е [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Това е 2-мегапикселова камера, базирана на сензора за изображения OV2640. Тя комуникира чрез SPI интерфейс за заснемане на изображения и използва I<sup>2</sup>C за конфигуриране на сензора.

## Свързване на камерата

ArduCam няма Grove гнездо, а се свързва както към SPI, така и към I<sup>2</sup>C шините чрез GPIO изводите на Wio Terminal.

### Задача – свързване на камерата

Свържете камерата.

![Сензор ArduCam](../../../../../translated_images/bg/arducam.20e4e4cbb2682965.webp)

1. Изводите в долната част на ArduCam трябва да бъдат свързани към GPIO изводите на Wio Terminal. За да намирате по-лесно правилните изводи, поставете стикера с означенията на GPIO изводите, предоставен с Wio Terminal, около изводите:

    ![Wio Terminal със стикер с означенията на GPIO изводите](../../../../../translated_images/bg/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Свържете следните изводи с помощта на проводници тип „джъмпер“:

    | Извод на ArduCAM | Извод на Wio Terminal | Описание                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Избор на SPI чип                         |
    | MOSI        | 19 (SPI_MOSI)    | Изход на SPI контролера, вход на периферното устройство |
    | MISO        | 21 (SPI_MISO)    | Вход на SPI контролера, изход на периферното устройство |
    | SCK         | 23 (SPI_SCLK)    | Сериен тактов сигнал на SPI                        |
    | GND         | 6 (GND)          | Земя – 0 V                             |
    | VCC         | 4 (5V)           | Захранване 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C серийни данни              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C сериен тактов сигнал             |

    ![Wio Terminal, свързан към ArduCam с проводници тип „джъмпер“](../../../../../translated_images/bg/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Връзките GND и VCC осигуряват захранване 5V за ArduCam. Тя работи при 5V, за разлика от Grove сензорите, които работят при 3V. Захранването идва директно от USB-C връзката, която захранва устройството.

    > 💁 При SPI връзката означенията на изводите на ArduCam и използваните в кода имена на изводите на Wio Terminal все още следват старата конвенция за именуване. В инструкциите на този урок ще се използва новата конвенция, освен когато имената на изводите се използват в кода.

1. Сега можете да свържете Wio Terminal към компютъра си.

## Програмиране на устройството за свързване към камерата

Сега Wio Terminal може да бъде програмиран да използва свързаната камера ArduCAM.

### Задача – програмиране на устройството за свързване към камерата

1. Създайте изцяло нов проект за Wio Terminal с помощта на PlatformIO. Наречете проекта `fruit-quality-detector`. Добавете код във `setup` функцията, за да конфигурирате серийния порт.

1. Добавете код за свързване към WiFi, като запишете идентификационните си данни за WiFi във файл с име `config.h`. Не забравяйте да добавите необходимите библиотеки към файла `platformio.ini` .

1. Библиотеката ArduCam не се предлага като библиотека за Arduino, която може да се инсталира от файла `platformio.ini` . Вместо това трябва да бъде инсталирана от изходния код в страницата им в GitHub. Можете да я получите по един от следните начини:

    * Клонирайте хранилището от [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Отворете хранилището в GitHub на адрес [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) и изтеглете кода като ZIP архив от бутона **Code** („Код“)

1. От този код ви е необходима само папката `ArduCAM` . Копирайте цялата папка в папката `lib` на проекта си.

    > ⚠️ Трябва да копирате цялата папка, така че кодът да се намира в `lib/ArduCam`. Не копирайте само съдържанието на папката `ArduCam` в папката `lib` , а копирайте цялата папка.

1. Кодът на библиотеката ArduCam работи с няколко типа камери. Типът на камерата, която искате да използвате, се конфигурира чрез флагове на компилатора – така размерът на компилираната библиотека се свежда до минимум, като се премахва кодът за камерите, които не използвате. За да конфигурирате библиотеката за камерата OV2640, добавете следното в края на файла `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Това задава два флага на компилатора:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Добавете заглавен файл в папката `src` с име `camera.h`. В него ще бъде кодът за комуникация с камерата. Добавете следния код в този файл:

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

    Това е код от ниско ниво, който конфигурира камерата чрез библиотеките ArduCam и извлича изображенията, когато е необходимо, чрез SPI шината. Този код е специфичен за ArduCam, така че на този етап не е необходимо да се притеснявате как работи.

1. В `main.cpp`, добавете следния код под останалите оператори `include` за включване на този нов файл и създаване на екземпляр на класа на камерата:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Това създава `Camera` за запазване на изображенията като JPEG с разделителна способност 640 на 480. Поддържат се и по-високи разделителни способности (до 3280x2464), но класификаторът на изображения работи с много по-малки изображения (227x227) затова няма нужда да заснемате и изпращате по-големи изображения.

1. Добавете следния код по-долу, за да дефинирате функция за настройка на камерата:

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

    Тази `setupCamera` функция започва с конфигуриране на извода за избор на SPI чип (`PIN_SPI_SS`) като висок, с което Wio Terminal се задава като SPI контролер. След това стартира I<sup>2</sup>C и SPI шините. Накрая инициализира класа на камерата, който конфигурира настройките на сензора на камерата и проверява дали всичко е свързано правилно.

1. Извикайте тази функция в края на функцията `setup` :

    ```cpp
    setupCamera();
    ```

1. Компилирайте и качете този код и проверете изхода в серийния монитор. Ако видите `Error setting up the camera!` проверете окабеляването, за да се уверите, че всички кабели свързват правилните изводи на ArduCam със съответните GPIO изводи на Wio Terminal и че всички джъмперни кабели са поставени правилно.

## Заснемане на изображение

Сега Wio Terminal може да бъде програмиран да заснема изображение при натискане на бутон.

### Задача – заснемане на изображение

1. Микроконтролерите изпълняват кода ви непрекъснато, затова не е лесно да задействате нещо като заснемане на снимка, без да реагирате на сензор. Wio Terminal има бутони, така че камерата може да бъде настроена да се задейства от един от тях. Добавете следния код в края на функцията `setup` за конфигуриране на бутона C (един от трите бутона отгоре, най-близкия до превключвателя за захранване).

    ![Бутонът C отгоре, най-близо до превключвателя за захранване](../../../../../translated_images/bg/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Режимът на `INPUT_PULLUP` по същество обръща входния сигнал. Например обикновено бутонът изпраща нисък сигнал, когато не е натиснат, и висок сигнал, когато е натиснат. Когато е зададен на `INPUT_PULLUP`, той изпраща висок сигнал, когато не е натиснат, и нисък сигнал, когато е натиснат.

1. Добавете празна функция за реакция при натискане на бутона преди функцията `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Извикайте тази функция в метода `loop` при натискане на бутона:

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

    Този ключ проверява дали бутонът е натиснат. Ако е натиснат, се извиква функцията `buttonPressed` , а цикълът изчаква 2 секунди. Това дава време за отпускане на бутона, така че дългото натискане да не бъде отчетено два пъти.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Добавете следния код във функцията `buttonPressed` :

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

    Този код започва заснемането от камерата, като извиква `startCapture`. Хардуерът на камерата не връща данните при поискване. Вместо това изпращате инструкция за започване на заснемането и камерата работи във фонов режим, за да заснеме изображението, да го преобразува в JPEG и да го съхрани в локален буфер в самата камера. След това извикването `captureReady` проверява дали заснемането на изображението е приключило.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Компилирайте и качете този код и проверете изхода в серийния монитор. При всяко натискане на бутона C ще бъде заснето изображение и в серийния монитор ще се покаже размерът му.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Размерът на различните изображения ще бъде различен. Те се компресират като JPEG, а размерът на JPEG файл с дадена разделителна способност зависи от съдържанието на изображението.

> 💁 Можете да намерите този код в папката [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Успешно заснехте изображения с Wio Terminal.

## По избор – проверка на изображенията от камерата с помощта на SD карта

Най-лесният начин да видите изображенията, заснети от камерата, е да ги запишете на SD карта в Wio Terminal, а след това да ги прегледате на компютъра си. Изпълнете тази стъпка, ако имате свободна microSD карта и четец за microSD карти в компютъра си или адаптер.

Wio Terminal поддържа само microSD карти с капацитет до 16GB. Ако SD картата ви е с по-голям капацитет, тя няма да работи.

### Задача – проверка на изображенията от камерата с помощта на SD карта

1. Форматирайте microSD карта като FAT32 или exFAT със съответното приложение на компютъра си (Disk Utility в macOS, File Explorer в Windows или инструменти от командния ред в Linux)

1. Поставете microSD картата в слота точно под превключвателя за захранване. Натиснете я докрай, докато щракне и остане на място; може да се наложи да я натиснете с нокът или тънък предмет.

1. Добавете следните директиви include в началото на файла `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Добавете следната функция преди функцията `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Това конфигурира SD картата чрез SPI шината.

1. Извикайте я от функцията `setup` :

    ```cpp
    setupSDCard();
    ```

1. Добавете следния код над функцията `buttonPressed` :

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

    Това дефинира глобална променлива за броя на файловете. Тя се използва за имената на файловете с изображения, за да могат да бъдат заснети няколко изображения с последователно увеличаващи се имена на файлове – `1.jpg`, `2.jpg` и така нататък.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Извикайте функцията `saveToSDCard` от функцията `buttonPressed` . Извикването трябва да бъде **преди** буферът да бъде изтрит:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Компилирайте и качете този код и проверете изхода в серийния монитор. При всяко натискане на бутона C ще бъде заснето изображение и запазено на SD картата.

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

1. Изключете захранването на microSD картата и я извадете, като леко я натиснете и пуснете; тя ще изскочи. Може да се наложи да използвате тънък предмет. Поставете microSD картата в компютъра си, за да прегледате изображенията.

    ![Снимка на банан, заснета с ArduCam](../../../../../translated_images/bg/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Може да са необходими няколко снимки, докато балансът на бялото на камерата се настрои. Това ще си проличи по цветовете на заснетите изображения; първите няколко може да изглеждат с неправилни цветове. Можете лесно да заобиколите това, като промените кода така, че да заснеме няколко изображения, които да бъдат пропуснати във функцията `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->