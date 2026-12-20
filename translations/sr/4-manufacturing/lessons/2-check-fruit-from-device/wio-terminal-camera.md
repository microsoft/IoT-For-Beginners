# Снимање слике — Wio Terminal

У овом делу лекције додаћете камеру на Wio Terminal и снимаћете слике њоме.

## Хардвер

За Wio Terminal је потребна камера.

Камера коју ћете користити је [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). То је камера од 2 мегапиксела заснована на сензору слике OV2640. Комуницира преко SPI интерфејса за снимање слика и користи I<sup>2</sup>C за конфигурисање сензора.

## Повезивање камере

ArduCam нема Grove прикључак, већ се повезује и на SPI и на I<sup>2</sup>C магистрале преко GPIO пинова на Wio Terminal-у.

### Задатак — повежите камеру

Повежите камеру.

![Сензор ArduCam](../../../../../translated_images/sr/arducam.20e4e4cbb2682965.webp)

1. Пинови на доњој страни ArduCam-а треба да се повежу са GPIO пиновима на Wio Terminal-у. Да бисте лакше пронашли одговарајуће пинове, поставите налепницу са GPIO пиновима која се испоручује уз Wio Terminal око пинова:

    ![Wio Terminal са налепницом са GPIO пиновима](../../../../../translated_images/sr/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Помоћу краткоспојних жица направите следеће везе:

    | Пин ArduCAM-а | Пин Wio Terminal-а | Опис                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Избор SPI чипа                         |
    | MOSI        | 19 (SPI_MOSI)    | Излаз контролера SPI-ја, улаз периферног уређаја |
    | MISO        | 21 (SPI_MISO)    | Улаз контролера SPI-ја, излаз периферног уређаја |
    | SCK         | 23 (SPI_SCLK)    | Серијски такт SPI-ја                        |
    | GND         | 6 (GND)          | Уземљење — 0 V                             |
    | VCC         | 4 (5V)           | Напајање од 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C серијски пренос података              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C серијски такт             |

    ![Wio Terminal повезан са ArduCam-ом краткоспојним жицама](../../../../../translated_images/sr/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Везе GND и VCC обезбеђују напајање од 5 V за ArduCam. Он ради на 5 V, за разлику од Grove сензора који раде на 3 V. Напајање долази директно из USB-C прикључка који напаја уређај.

    > 💁 За SPI везу, ознаке пинова на ArduCam-у и називи пинова Wio Terminal-а који се користе у коду и даље прате стари начин именовања. Упутства у овој лекцији користе нови начин именовања, осим када се називи пинова користе у коду.

1. Сада можете да повежете Wio Terminal са рачунаром.

## Програмирање уређаја за повезивање са камером

Сада можете да програмирате Wio Terminal да користи повезану камеру ArduCAM.

### Задатак — програмирајте уређај за повезивање са камером

1. Направите потпуно нови пројекат за Wio Terminal користећи PlatformIO. Назовите овај пројекат `fruit-quality-detector`. Додајте код у `setup` функцију да бисте конфигурисали серијски порт.

1. Додајте код за повезивање на Wi-Fi, а своје Wi-Fi акредитиве унесите у датотеку под називом `config.h`. Не заборавите да додате потребне библиотеке у датотеку `platformio.ini` .

1. Библиотека ArduCam није доступна као Arduino библиотека која се може инсталирати из датотеке `platformio.ini` . Уместо тога, треба је инсталирати из изворног кода са њихове GitHub странице. Можете је преузети на један од следећих начина:

    * Клонирањем репозиторијума са [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Одласком на репозиторијум на GitHub-у на адреси [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) и преузимањем кода као ZIP архиве помоћу дугмета **Code** .

1. Потребна вам је само фасцикла `ArduCAM` из овог кода. Копирајте целу фасциклу у фасциклу `lib` у свом пројекту.

    > ⚠️ Морате да копирате целу фасциклу, тако да се код налази у `lib/ArduCam`. Немојте копирати само садржај фасцикле `ArduCam` у фасциклу `lib` ; копирајте целу фасциклу.

1. Код библиотеке ArduCam ради са више типова камера. Тип камере коју желите да користите конфигурише се помоћу заставица компајлера — тако се смањује величина изграђене библиотеке уклањањем кода за камере које не користите. Да бисте конфигурисали библиотеку за камеру OV2640, додајте следеће на крај датотеке `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Ово поставља две заставице компајлера:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Додајте датотеку заглавља у фасциклу `src` под називом `camera.h`. Она ће садржати код за комуникацију са камером. Додајте следећи код у ову датотеку:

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

    Ово је нисконивојски код који конфигурише камеру помоћу библиотека ArduCam и преузима слике када је то потребно преко SPI магистрале. Овај код је специфичан за ArduCam, тако да за сада не морате да бринете о томе како функционише.

1. У датотеци `main.cpp`, додајте следећи код испод осталих `include` наредби да бисте укључили ову нову датотеку и направили инстанцу класе камере:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Овим се прави објекат `Camera` који чува слике као JPEG датотеке резолуције 640 × 480. Иако су подржане и веће резолуције (до 3280x2464), класификатор слика ради са много мањим сликама (227x227) и зато нема потребе за снимањем и слањем већих слика.

1. Додајте следећи код испод овог да бисте дефинисали функцију за подешавање камере:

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

    Ова `setupCamera` функција почиње конфигурисањем пина за избор SPI чипа (`PIN_SPI_SS`) као високог, чиме Wio Terminal постаје SPI контролер. Затим покреће I<sup>2</sup>C и SPI магистрале. На крају иницијализује класу камере, која конфигурише поставке сензора камере и проверава да ли је све исправно повезано.

1. Позовите ову функцију на крају функције `setup` :

    ```cpp
    setupCamera();
    ```

1. Изградите и отпремите овај код, па проверите излаз на серијском монитору. Ако видите `Error setting up the camera!` , проверите ожичење како бисте се уверили да су сви каблови повезани са одговарајућим пиновима ArduCam-а и GPIO пиновима Wio Terminal-а и да су све краткоспојне жице добро постављене.

## Снимање слике

Сада можете да програмирате Wio Terminal да сними слику када притиснете дугме.

### Задатак — снимите слику

1. Микроконтролери непрекидно извршавају ваш код, па није лако покренути радњу као што је снимање фотографије без реаговања на сензор. Wio Terminal има дугмад, па камеру можете подесити тако да се активира једним од њих. Додајте следећи код на крај функције `setup` да бисте конфигурисали дугме C (једно од три дугмета на врху, најближе прекидачу за напајање).

    ![Дугме C на врху, најближе прекидачу за напајање](../../../../../translated_images/sr/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Режим `INPUT_PULLUP` у суштини обрће улазни сигнал. На пример, дугме би обично слало низак сигнал када није притиснуто, а висок када је притиснуто. Када је подешено на `INPUT_PULLUP`, шаље висок сигнал када није притиснуто, а низак сигнал када је притиснуто.

1. Додајте празну функцију која ће реаговати на притисак дугмета пре функције `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Позовите ову функцију у методи `loop` када се притисне дугме:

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

    Овај кључ проверава да ли је дугме притиснуто. Ако јесте, позива се функција `buttonPressed` , а петља чека 2 секунде. То омогућава да се дугме отпусти, како се дуги притисак не би регистровао два пута.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Додајте следећи код у функцију `buttonPressed` :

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

    Овај код покреће снимање камером позивањем функције `startCapture`. Хардвер камере не враћа податке на захтев; уместо тога шаље се наредба за почетак снимања, а камера у позадини снима слику, претвара је у JPEG и чува у локалном баферу саме камере. Позив `captureReady` затим проверава да ли је снимање слике завршено.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Изградите и отпремите овај код, па проверите излаз на серијском монитору. Сваки пут када притиснете дугме C, снимиће се слика, а на серијском монитору видећете њену величину.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Различите слике ће имати различите величине. Слике се компресују у JPEG формат, а величина JPEG датотеке одређене резолуције зависи од садржаја слике.

> 💁 Овај код можете пронаћи у фасцикли [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Успешно сте снимили слике помоћу Wio Terminal-а.

## Опционо — проверите слике са камере помоћу SD картице

Најлакши начин да видите слике које је камера снимила јесте да их упишете на SD картицу у Wio Terminal-у, а затим их прегледате на рачунару. Урадите овај корак ако имате резервну microSD картицу и у рачунару имате утор за microSD картицу или адаптер.

Wio Terminal подржава само microSD картице капацитета до 16 GB. Већа SD картица неће радити.

### Задатак — проверите слике са камере помоћу SD картице

1. Форматирајте microSD картицу у формату FAT32 или exFAT помоћу одговарајуће апликације на рачунару (Disk Utility на macOS-у, File Explorer на Windows-у или алатке командне линије у Linux-у)

1. Уметните microSD картицу у утор одмах испод прекидача за напајање. Гурните је до краја док не кликне и остане на месту; можда ћете морати да је притиснете ноктом или танким алатом.

1. Додајте следеће директиве include на врх датотеке `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Додајте следећу функцију пре функције `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Овим се конфигурише SD картица преко SPI магистрале.

1. Позовите ово из функције `setup` :

    ```cpp
    setupSDCard();
    ```

1. Додајте следећи код изнад функције `buttonPressed` :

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

    Овим се дефинише глобална променљива за број датотека. Она се користи у називима датотека са сликама како би се могло снимити више слика са увећавајућим бројевима у називима — `1.jpg`, `2.jpg` и тако даље.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Позовите функцију `saveToSDCard` из функције `buttonPressed` . Позив треба да буде **пре него што** се бафер обрише:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Изградите и отпремите овај код, па проверите излаз на серијском монитору. Сваки пут када притиснете дугме C, снимиће се слика и сачувати на SD картици.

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

1. Искључите напајање microSD картице и извадите је тако што ћете је мало гурнути и пустити; искочиће. Можда ће вам за то бити потребан танак алат. Уметните microSD картицу у рачунар да бисте прегледали слике.

    ![Слика банане снимљена камером ArduCam](../../../../../translated_images/sr/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Можда ће бити потребно да камера сними неколико слика како би подесила баланс белог. То ћете приметити по бојама снимљених слика — првих неколико може изгледати као да има погрешне боје. Ово можете заобићи тако што ћете изменити код да сними неколико слика које ће бити занемарене у функцији `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->