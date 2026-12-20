# ஒரு படத்தைப் பிடிக்கவும் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் Wio Terminal-இல் கேமராவைச் சேர்த்து, அதிலிருந்து படங்களைப் பிடிப்பீர்கள்.

## வன்பொருள்

Wio Terminal-க்கு ஒரு கேமரா தேவை.

நீங்கள் பயன்படுத்தப்போகும் கேமரா [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). இது OV2640 பட உணரியை அடிப்படையாகக் கொண்ட 2 மெகாபிக்சல் கேமரா. படங்களைப் பிடிக்க SPI இடைமுகம் வழியாகத் தொடர்புகொள்கிறது; உணரியை உள்ளமைக்க I<sup>2</sup>C-ஐப் பயன்படுத்துகிறது.

## கேமராவை இணைக்கவும்

ArduCam-இல் Grove சாக்கெட் இல்லை; அதற்குப் பதிலாக, Wio Terminal-இன் GPIO பின்கள் வழியாக SPI மற்றும் I<sup>2</sup>C பஸ்கள் இரண்டுடனும் இணைக்கப்படுகிறது.

### பணி - கேமராவை இணைக்கவும்

கேமராவை இணைக்கவும்.

![ArduCam உணரி](../../../../../translated_images/ta/arducam.20e4e4cbb2682965.webp)

1. ArduCam-இன் அடிப்பகுதியில் உள்ள பின்களை, Wio Terminal-இன் GPIO பின்களுடன் இணைக்க வேண்டும். சரியான பின்களைக் கண்டறிவதை எளிதாக்க, Wio Terminal-உடன் வரும் GPIO பின் ஸ்டிக்கரைப் பின்களைச் சுற்றி ஒட்டவும்:

    ![GPIO பின் ஸ்டிக்கர் ஒட்டப்பட்டுள்ள Wio Terminal](../../../../../translated_images/ta/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. ஜம்பர் கம்பிகளைப் பயன்படுத்தி, பின்வரும் இணைப்புகளைச் செய்யவும்:

    | ArduCAM பின் | Wio Terminal பின் | விளக்கம்                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI சிப் தேர்வு                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI கட்டுப்படுத்தி வெளியீடு, சாதன உள்ளீடு |
    | MISO        | 21 (SPI_MISO)    | SPI கட்டுப்படுத்தி உள்ளீடு, சாதன வெளியீடு |
    | SCK         | 23 (SPI_SCLK)    | SPI தொடர் கடிகாரம்                        |
    | GND         | 6 (GND)          | தரைத்தொடுப்பு - 0V                             |
    | VCC         | 4 (5V)           | 5V மின்வழங்கல்                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C தொடர் தரவு              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C தொடர் கடிகாரம்             |

    ![ஜம்பர் கம்பிகளால் ArduCam-உடன் இணைக்கப்பட்டுள்ள Wio Terminal](../../../../../translated_images/ta/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND மற்றும் VCC இணைப்புகள் ArduCam-க்கு 5V மின்வழங்கலை அளிக்கின்றன. 3V-இல் இயங்கும் Grove உணரிகளைப் போலல்லாமல், இது 5V-இல் இயங்குகிறது. சாதனத்திற்கு மின்சாரம் வழங்கும் USB-C இணைப்பிலிருந்தே இந்த மின்சாரம் நேரடியாகப் பெறப்படுகிறது.

    > 💁 SPI இணைப்பைப் பொறுத்தவரை, ArduCam-இல் உள்ள பின் குறியீடுகளும் குறியீட்டில் பயன்படுத்தப்படும் Wio Terminal பின் பெயர்களும் இன்னும் பழைய பெயரிடும் முறையையே பயன்படுத்துகின்றன. குறியீட்டில் பின் பெயர்கள் பயன்படுத்தப்படும் இடங்களைத் தவிர, இந்தப் பாடத்தின் வழிமுறைகளில் புதிய பெயரிடும் முறை பயன்படுத்தப்படும்.

1. இப்போது Wio Terminal-ஐ உங்கள் கணினியுடன் இணைக்கலாம்.

## கேமராவுடன் இணைக்க சாதனத்தை நிரலாக்கவும்

இணைக்கப்பட்ட ArduCAM கேமராவைப் பயன்படுத்தும் வகையில் Wio Terminal-ஐ இப்போது நிரலாக்கலாம்.

### பணி - கேமராவுடன் இணைக்க சாதனத்தை நிரலாக்கவும்

1. PlatformIO-ஐப் பயன்படுத்தி புதிய Wio Terminal திட்டத்தை உருவாக்கவும். இந்தத் திட்டத்திற்கு `fruit-quality-detector`என்று பெயரிடவும். இதில் `setup` சீரியல் போர்ட்டை உள்ளமைக்கும் செயல்பாட்டில் குறியீட்டைச் சேர்க்கவும்.

1. WiFi-உடன் இணைப்பதற்கான குறியீட்டைச் சேர்த்து, உங்கள் WiFi சான்றுகளை `config.h`என்ற கோப்பில் வைக்கவும். தேவையான நூலகங்களை `platformio.ini` கோப்பில் சேர்க்க மறக்காதீர்கள்.

1. ArduCam நூலகம், `platformio.ini` கோப்பிலிருந்து நிறுவக்கூடிய Arduino நூலகமாகக் கிடைக்கவில்லை. அதற்குப் பதிலாக, GitHub பக்கத்திலிருந்து மூலக் குறியீடாக நிறுவ வேண்டும். இதைப் பெறுவதற்கு நீங்கள்:

    * களஞ்சியத்தை நகலெடுக்கலாம் [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * அல்லது GitHub-இல் உள்ள களஞ்சியத்திற்குச் செல்லலாம்: [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) பின்னர் **Code** பொத்தானிலிருந்து குறியீட்டை zip கோப்பாகப் பதிவிறக்கலாம்

1. இந்தக் குறியீட்டிலிருந்து `ArduCAM` கோப்புறை மட்டும் தேவை. முழுக் கோப்புறையையும் உங்கள் திட்டத்தின் `lib` கோப்புறைக்குள் நகலெடுக்கவும்.

    > ⚠️ முழுக் கோப்புறையையும் நகலெடுக்க வேண்டும்; அப்போதுதான் குறியீடு `lib/ArduCam`என்ற இடத்தில் இருக்கும். `ArduCam` கோப்புறையின் உள்ளடக்கங்களை மட்டும் `lib` கோப்புறைக்குள் நகலெடுக்க வேண்டாம்; முழுக் கோப்புறையையும் நகலெடுக்கவும்.

1. ArduCam நூலகக் குறியீடு பல்வேறு வகையான கேமராக்களுக்காகச் செயல்படும். பயன்படுத்த விரும்பும் கேமரா வகை, கம்பைலர் கொடிகளைப் பயன்படுத்தி உள்ளமைக்கப்படுகிறது. இதனால், பயன்படுத்தாத கேமராக்களுக்கான குறியீட்டை நீக்கி, உருவாக்கப்படும் நூலகத்தை முடிந்தவரை சிறியதாக வைத்திருக்கலாம். OV2640 கேமராவுக்காக நூலகத்தை உள்ளமைக்க, பின்வருவனவற்றை `platformio.ini` கோப்பின் இறுதியில் சேர்க்கவும்:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    இது இரண்டு கம்பைலர் கொடிகளை அமைக்கிறது:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. ஒரு தலைப்புக் கோப்பை `src` கோப்புறையில் உருவாக்கி அதற்கு `camera.h`என்று பெயரிடவும். கேமராவுடன் தொடர்புகொள்வதற்கான குறியீடு இதில் இருக்கும். பின்வரும் குறியீட்டை இந்தக் கோப்பில் சேர்க்கவும்:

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

    இது ArduCam நூலகங்களைப் பயன்படுத்தி கேமராவை உள்ளமைக்கும் கீழ்நிலை குறியீடு. தேவைப்படும்போது SPI பஸ் வழியாகப் படங்களையும் பெறுகிறது. இந்தக் குறியீடு ArduCam-க்கே உரியது; எனவே, இந்தக் கட்டத்தில் இது எப்படிச் செயல்படுகிறது என்பதைப் பற்றி கவலைப்படத் தேவையில்லை.

1. இல் `main.cpp`பின்வரும் குறியீட்டை மற்ற `include` கூற்றுகளுக்குக் கீழே சேர்த்து, இந்தப் புதிய கோப்பைச் சேர்க்கவும்; மேலும் கேமரா வகுப்பின் ஒரு நிகழ்வை உருவாக்கவும்:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    இது ஒரு `Camera` 640 × 480 தெளிவுத்திறனில் படங்களை JPEG-களாகச் சேமிக்கிறது. அதிக தெளிவுத்திறன்களும் ஆதரிக்கப்படுகின்றன; (3280x2464 வரை)ஆனால் பட வகைப்படுத்தி இதைவிடச் சிறிய படங்களிலேயே செயல்படுகிறது; (227x227) எனவே பெரிய படங்களைப் பிடித்து அனுப்ப வேண்டிய அவசியமில்லை.

1. கேமராவை அமைக்கும் செயல்பாட்டை வரையறுக்க, இதற்குக் கீழே பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இந்த `setupCamera` செயல்பாடு முதலில் SPI சிப் தேர்வுப் பின்னை (`PIN_SPI_SS`) உயர் நிலையில் அமைத்து, Wio Terminal-ஐ SPI கட்டுப்படுத்தியாக்குகிறது. பின்னர் I<sup>2</sup>C மற்றும் SPI பஸ்களைத் தொடங்குகிறது. இறுதியாக, கேமரா உணரியின் அமைப்புகளை உள்ளமைத்து, அனைத்தும் சரியாக இணைக்கப்பட்டுள்ளதா என்பதை உறுதிசெய்யும் கேமரா வகுப்பைத் தொடங்குகிறது.

1. இந்தச் செயல்பாட்டை `setup` செயல்பாட்டின் இறுதியில் அழைக்கவும்:

    ```cpp
    setupCamera();
    ```

1. இந்தக் குறியீட்டை உருவாக்கி பதிவேற்றவும்; பின்னர் சீரியல் மானிட்டரில் வெளியீட்டைச் சரிபார்க்கவும். நீங்கள் `Error setting up the camera!` எனக் கண்டால், ArduCam-இல் உள்ள சரியான பின்களை Wio Terminal-இன் சரியான GPIO பின்களுடன் இணைத்துள்ளீர்களா என்றும், ஜம்பர் கம்பிகள் அனைத்தும் சரியாகப் பொருத்தப்பட்டுள்ளனவா என்றும் சரிபார்க்கவும்.

## ஒரு படத்தைப் பிடிக்கவும்

பொத்தானை அழுத்தும்போது ஒரு படத்தைப் பிடிக்கும் வகையில் Wio Terminal-ஐ இப்போது நிரலாக்கலாம்.

### பணி - ஒரு படத்தைப் பிடிக்கவும்

1. நுண்கட்டுப்படுத்திகள் உங்கள் குறியீட்டைத் தொடர்ந்து இயக்குகின்றன. எனவே, உணரிக்கு எதிர்வினையாற்றாமல் படம் எடுப்பது போன்ற செயல்களைத் தொடங்குவது எளிதல்ல. Wio Terminal-இல் பொத்தான்கள் உள்ளன; ஆகவே, அவற்றில் ஒன்றை அழுத்தும்போது படம் பிடிக்கும் வகையில் கேமராவை அமைக்கலாம். C பொத்தானை உள்ளமைக்க, பின்வரும் குறியீட்டை `setup` செயல்பாட்டின் இறுதியில் சேர்க்கவும் (மேலே உள்ள மூன்று பொத்தான்களில் ஒன்று; மின்சாரச் சுவிட்சுக்கு மிக அருகில் இருப்பது).

    ![மேலே, மின்சாரச் சுவிட்சுக்கு அருகில் உள்ள C பொத்தான்](../../../../../translated_images/ta/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    இன் பயன்முறை `INPUT_PULLUP` உள்ளீட்டை அடிப்படையில் தலைகீழாக்குகிறது. எடுத்துக்காட்டாக, வழக்கமாக அழுத்தப்படாதபோது ஒரு பொத்தான் குறைந்த சமிக்ஞையையும், அழுத்தப்படும்போது உயர் சமிக்ஞையையும் அனுப்பும். இதை `INPUT_PULLUP`என அமைத்தால், அழுத்தப்படாதபோது உயர் சமிக்ஞையையும், அழுத்தப்படும்போது குறைந்த சமிக்ஞையையும் அனுப்பும்.

1. பொத்தானை அழுத்தும்போது செயல்படும் வெற்று செயல்பாட்டை, `loop` செயல்பாட்டுக்கு முன் சேர்க்கவும்:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. பொத்தானை அழுத்தும்போது இந்தச் செயல்பாட்டை `loop` முறையில் அழைக்கவும்:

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

    இந்த விசை, பொத்தான் அழுத்தப்பட்டுள்ளதா எனச் சரிபார்க்கிறது. அழுத்தப்பட்டிருந்தால், `buttonPressed` செயல்பாடு அழைக்கப்பட்டு, சுழற்சி 2 விநாடிகள் இடைநிறுத்தப்படும். பொத்தானை விடுவிக்க நேரம் அளிப்பதற்காகவே இது; இதனால் நீண்ட நேரம் அழுத்துவது இரண்டு முறை பதிவாகாது.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. பின்வரும் குறியீட்டை `buttonPressed` செயல்பாட்டில் சேர்க்கவும்:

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

    இந்தக் குறியீடு `startCapture`என்பதை அழைத்து கேமரா படப்பிடிப்பைத் தொடங்குகிறது. நீங்கள் கோரும்போது தரவைத் திருப்பி அளிப்பதன் மூலம் கேமரா வன்பொருள் செயல்படுவதில்லை. அதற்குப் பதிலாக, படப்பிடிப்பைத் தொடங்குவதற்கான கட்டளையை அனுப்புகிறீர்கள்; கேமரா பின்னணியில் செயல்பட்டு படத்தைப் பிடித்து, அதை JPEG-ஆக மாற்றி, கேமராவிலேயே உள்ளூர்ப் பஃபரில் சேமிக்கிறது. பின்னர் `captureReady` அழைப்பு, படப்பிடிப்பு முடிந்துவிட்டதா எனச் சரிபார்க்கிறது.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. இந்தக் குறியீட்டை உருவாக்கி பதிவேற்றவும்; பின்னர் சீரியல் மானிட்டரில் வெளியீட்டைச் சரிபார்க்கவும். ஒவ்வொரு முறையும் C பொத்தானை அழுத்தும்போது ஒரு படம் பிடிக்கப்பட்டு, அதன் அளவு சீரியல் மானிட்டருக்கு அனுப்பப்படுவதைக் காண்பீர்கள்.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    வெவ்வேறு படங்களுக்கு வெவ்வேறு அளவுகள் இருக்கும். அவை JPEG-களாகச் சுருக்கப்படுகின்றன; ஒரு குறிப்பிட்ட தெளிவுத்திறனில் உள்ள JPEG கோப்பின் அளவு, படத்தில் உள்ளவற்றைப் பொறுத்தது.

> 💁 இந்தக் குறியீட்டை [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் Wio Terminal மூலம் படங்களை வெற்றிகரமாகப் பிடித்துள்ளீர்கள்.

## விருப்பத்தேர்வு - SD கார்டைப் பயன்படுத்தி கேமரா படங்களைச் சரிபார்க்கவும்

கேமரா பிடித்த படங்களைக் காண்பதற்கான எளிய வழி, அவற்றை Wio Terminal-இல் உள்ள SD கார்டில் எழுதி, பின்னர் உங்கள் கணினியில் பார்ப்பதாகும். உங்களிடம் பயன்படுத்தப்படாத microSD கார்டும், கணினியில் microSD கார்டு சாக்கெட் அல்லது அடாப்டரும் இருந்தால் இந்தப் படியைச் செய்யவும்.

Wio Terminal அதிகபட்சம் 16GB அளவுள்ள microSD கார்டுகளை மட்டுமே ஆதரிக்கிறது. அதைவிடப் பெரிய SD கார்டு இருந்தால் அது வேலை செய்யாது.

### பணி - SD கார்டைப் பயன்படுத்தி கேமரா படங்களைச் சரிபார்க்கவும்

1. உங்கள் கணினியில் உள்ள தொடர்புடைய பயன்பாடுகளைப் பயன்படுத்தி microSD கார்டை FAT32 அல்லது exFAT வடிவில் வடிவமைக்கவும் (macOS-இல் Disk Utility, Windows-இல் File Explorer அல்லது Linux-இல் கட்டளை வரிக் கருவிகள்)

1. மின்சாரச் சுவிட்சுக்குக் கீழே உள்ள சாக்கெட்டில் microSD கார்டைச் செருகவும். அது சொடுக்கி இடத்தில் நிலையாகப் பொருந்தும் வரை முழுமையாக உள்ளே சென்றுள்ளதா என்பதை உறுதிசெய்யவும். அதை அழுத்துவதற்கு விரல் நகம் அல்லது மெல்லிய கருவி தேவைப்படலாம்.

1. பின்வரும் include கூற்றுகளை `main.cpp` கோப்பின் தொடக்கத்தில் சேர்க்கவும்:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. பின்வரும் செயல்பாட்டை `setup` செயல்பாட்டுக்கு முன் சேர்க்கவும்:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    இது SPI பஸ்ஸைப் பயன்படுத்தி SD கார்டை உள்ளமைக்கிறது.

1. இதை `setup` செயல்பாட்டிலிருந்து அழைக்கவும்:

    ```cpp
    setupSDCard();
    ```

1. பின்வரும் குறியீட்டை `buttonPressed` செயல்பாட்டுக்கு மேலே சேர்க்கவும்:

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

    இது கோப்பு எண்ணிக்கைக்கான உலகளாவிய மாறியை வரையறுக்கிறது. படக் கோப்புப் பெயர்களுக்கு இது பயன்படுகிறது; இதனால் கோப்புப் பெயர்களை அதிகரித்துக் கொண்டே பல படங்களைப் பிடிக்கலாம் - `1.jpg`, `2.jpg` இப்படியே தொடரும்.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. அழைப்பை `saveToSDCard` செயல்பாட்டிலிருந்து `buttonPressed` செயல்பாட்டுக்கு அழைக்கவும். இந்த அழைப்பு, பின்வருமாறு இருக்க வேண்டும்: **முன்பாக** பஃபர் நீக்கப்படுவதற்கு முன்:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. இந்தக் குறியீட்டை உருவாக்கி பதிவேற்றவும்; பின்னர் சீரியல் மானிட்டரில் வெளியீட்டைச் சரிபார்க்கவும். ஒவ்வொரு முறையும் C பொத்தானை அழுத்தும்போது ஒரு படம் பிடிக்கப்பட்டு SD கார்டில் சேமிக்கப்படும்.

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

1. microSD கார்டின் மின்சாரத்தை நிறுத்தி, அதைச் சிறிது உள்ளே அழுத்தி விடுவிப்பதன் மூலம் வெளியே எடுக்கவும்; அது வெளியே பாய்ந்து வரும். இதைச் செய்ய மெல்லிய கருவியைப் பயன்படுத்த வேண்டியிருக்கலாம். படங்களைக் காண microSD கார்டை உங்கள் கணினியில் செருகவும்.

    ![ArduCam மூலம் பிடிக்கப்பட்ட வாழைப்பழப் படம்](../../../../../translated_images/ta/banana-arducam.be1b32d4267a8194.webp)

    > 💁 கேமராவின் வெள்ளைச் சமநிலை சீராக அமைவதற்கு சில படங்கள் தேவைப்படலாம். பிடிக்கப்பட்ட படங்களின் நிறத்தைப் பார்த்து இதைக் கவனிக்கலாம்; முதல் சில படங்களின் நிறம் சரியாக இல்லாமல் இருக்கலாம். இதைச் சரிசெய்ய, புறக்கணிக்கப்படும் சில படங்களைப் பிடிக்கும் வகையில் `setup` செயல்பாட்டில் குறியீட்டை மாற்றலாம்.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->