# तस्बिर खिच्नुहोस् - Wio Terminal

यस पाठको यस भागमा, तपाईंले आफ्नो Wio Terminal मा क्यामेरा जडान गर्नुहुनेछ र त्यसबाट तस्बिरहरू खिच्नुहुनेछ।

## हार्डवेयर

Wio Terminal लाई क्यामेरा चाहिन्छ।

तपाईंले प्रयोग गर्ने क्यामेरा [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)हो। यो OV2640 इमेज सेन्सरमा आधारित २ मेगापिक्सेलको क्यामेरा हो। यसले तस्बिर खिच्न SPI इन्टरफेसमार्फत सञ्चार गर्छ र सेन्सर कन्फिगर गर्न I<sup>2</sup>C प्रयोग गर्छ।

## क्यामेरा जडान गर्नुहोस्

ArduCam मा Grove सकेट छैन; यसको सट्टा यो Wio Terminal का GPIO पिनहरूमार्फत SPI र I<sup>2</sup>C बस दुवैमा जडान हुन्छ।

### कार्य - क्यामेरा जडान गर्नुहोस्

क्यामेरा जडान गर्नुहोस्।

![ArduCam सेन्सर](../../../../../translated_images/ne/arducam.20e4e4cbb2682965.webp)

1. ArduCam को आधारमा रहेका पिनहरू Wio Terminal का GPIO पिनहरूमा जडान गर्नुपर्छ। सही पिनहरू सजिलै फेला पार्न, Wio Terminal सँग आएको GPIO पिन स्टिकर पिनहरू वरिपरि टाँस्नुहोस्:

    ![GPIO पिन स्टिकर टाँसिएको Wio Terminal](../../../../../translated_images/ne/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. जम्पर तारहरू प्रयोग गरी निम्न जडानहरू गर्नुहोस्:

    | ArduCAM पिन | Wio Terminal पिन | विवरण                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI चिप चयन                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI कन्ट्रोलर आउटपुट, पेरिफेरल इनपुट |
    | MISO        | 21 (SPI_MISO)    | SPI कन्ट्रोलर इनपुट, पेरिफेरल आउटपुट |
    | SCK         | 23 (SPI_SCLK)    | SPI सिरियल क्लक                        |
    | GND         | 6 (GND)          | ग्राउन्ड - 0V                             |
    | VCC         | 4 (5V)           | 5V विद्युत् आपूर्ति                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C सिरियल डेटा              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C सिरियल क्लक             |

    ![जम्पर तारहरूद्वारा ArduCam मा जडान गरिएको Wio Terminal](../../../../../translated_images/ne/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND र VCC जडानहरूले ArduCam लाई 5V विद्युत् आपूर्ति गर्छन्। यो 5V मा चल्छ, जबकि Grove सेन्सरहरू 3V मा चल्छन्। यो विद्युत् आपूर्ति उपकरणलाई शक्ति दिने USB-C जडानबाट सीधै आउँछ।

    > 💁 SPI जडानका लागि, ArduCam का पिन लेबलहरू र कोडमा प्रयोग गरिएका Wio Terminal पिनका नामहरूले अझै पनि पुरानो नामकरण प्रणाली प्रयोग गर्छन्। यस पाठका निर्देशनहरूमा पिनका नामहरू कोडमा प्रयोग भएको अवस्थाबाहेक नयाँ नामकरण प्रणाली प्रयोग गरिनेछ।

1. अब तपाईं Wio Terminal लाई आफ्नो कम्प्युटरमा जडान गर्न सक्नुहुन्छ।

## क्यामेरामा जडान गर्न उपकरणलाई प्रोग्राम गर्नुहोस्

अब जोडिएको ArduCAM क्यामेरा प्रयोग गर्न Wio Terminal लाई प्रोग्राम गर्न सकिन्छ।

### कार्य - क्यामेरामा जडान गर्न उपकरणलाई प्रोग्राम गर्नुहोस्

1. PlatformIO प्रयोग गरी नयाँ Wio Terminal परियोजना सिर्जना गर्नुहोस्। यस परियोजनाको नाम `fruit-quality-detector`राख्नुहोस्। `setup` सिरियल पोर्ट कन्फिगर गर्न प्रकार्यमा कोड थप्नुहोस्।

1. WiFi मा जडान गर्न कोड थप्नुहोस् र आफ्नो WiFi प्रमाणहरू `config.h`नामको फाइलमा राख्नुहोस्। आवश्यक लाइब्रेरीहरू `platformio.ini` फाइलमा थप्न नबिर्सनुहोस्।

1. ArduCam लाइब्रेरी, `platformio.ini` फाइलबाट स्थापना गर्न सकिने Arduino लाइब्रेरीका रूपमा उपलब्ध छैन। यसको सट्टा, यसलाई तिनीहरूको GitHub पृष्ठबाट स्रोत कोडका रूपमा स्थापना गर्नुपर्छ। तपाईं यसलाई यीमध्ये कुनै एक तरिकाले प्राप्त गर्न सक्नुहुन्छ:

    * रेपो क्लोन गरेर [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * GitHub मा रहेको रेपोमा गएर [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) र **Code** बटनबाट कोडलाई zip फाइलका रूपमा डाउनलोड गरेर

1. तपाईंलाई यो कोडको `ArduCAM` फोल्डर मात्र चाहिन्छ। पूरै फोल्डर आफ्नो परियोजनाको `lib` फोल्डरमा प्रतिलिपि गर्नुहोस्।

    > ⚠️ पूरै फोल्डर प्रतिलिपि गर्नुपर्छ, ताकि कोड `lib/ArduCam`मा होस्। `ArduCam` फोल्डरको सामग्री मात्र `lib` फोल्डरमा प्रतिलिपि नगर्नुहोस्; पूरै फोल्डर नै प्रतिलिपि गर्नुहोस्।

1. ArduCam लाइब्रेरीको कोडले विभिन्न प्रकारका क्यामेराहरूमा काम गर्छ। तपाईंले प्रयोग गर्न चाहेको क्यामेराको प्रकार कम्पाइलर फ्ल्यागहरू प्रयोग गरी कन्फिगर गरिन्छ - यसले तपाईंले प्रयोग नगर्ने क्यामेराहरूको कोड हटाएर बनेको लाइब्रेरीलाई सकेसम्म सानो राख्छ। OV2640 क्यामेराका लागि लाइब्रेरी कन्फिगर गर्न, `platformio.ini` फाइलको अन्त्यमा निम्न कुरा थप्नुहोस्:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    यसले २ वटा कम्पाइलर फ्ल्याग सेट गर्छ:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. फोल्डरमा `src` नामको हेडर फाइल थप्नुहोस्। `camera.h`यसमा क्यामेरासँग सञ्चार गर्ने कोड हुनेछ। यस फाइलमा निम्न कोड थप्नुहोस्:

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

    यो तल्लो तहको कोड हो, जसले ArduCam लाइब्रेरीहरू प्रयोग गरी क्यामेरा कन्फिगर गर्छ र आवश्यक पर्दा SPI बसमार्फत तस्बिरहरू निकाल्छ। यो कोड ArduCam का लागि मात्र विशिष्ट भएकाले, यसले कसरी काम गर्छ भन्नेबारे अहिले चिन्ता लिनु पर्दैन।

1. मा `main.cpp`यो नयाँ फाइल समावेश गर्न र क्यामेरा क्लासको इन्स्ट्यान्स सिर्जना गर्न, अन्य `include` स्टेटमेन्टहरू मुनि निम्न कोड थप्नुहोस्:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    यसले `Camera` लाई 640 x 480 रिजोल्युसनमा JPEG का रूपमा तस्बिरहरू सेभ गर्न सेट गर्छ। उच्च रिजोल्युसनहरू पनि समर्थित छन् (3280x2464 सम्म)तर इमेज क्लासिफायरले धेरै साना तस्बिरहरू (227x227) मा काम गर्छ, त्यसैले ठूला तस्बिरहरू खिचेर पठाउनु आवश्यक छैन।

1. क्यामेरा सेटअप गर्ने प्रकार्य परिभाषित गर्न यसपछि निम्न कोड थप्नुहोस्:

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

    यो `setupCamera` प्रकार्यले पहिले SPI चिप चयन पिनलाई उच्च अवस्थामा सेट गर्छ (`PIN_SPI_SS`) र Wio Terminal लाई SPI कन्ट्रोलर बनाउँछ। त्यसपछि यसले I<sup>2</sup>C र SPI बसहरू सुरु गर्छ। अन्त्यमा, यसले क्यामेरा क्लास सुरु गर्छ, जसले क्यामेरा सेन्सरका सेटिङहरू कन्फिगर गर्छ र सबै कुरा सही रूपमा जडान भएको छ भनी सुनिश्चित गर्छ।

1. यो प्रकार्यलाई `setup` प्रकार्यको अन्त्यमा कल गर्नुहोस्:

    ```cpp
    setupCamera();
    ```

1. यो कोड बिल्ड गरी अपलोड गर्नुहोस् र सिरियल मनिटरको आउटपुट जाँच गर्नुहोस्। यदि तपाईंले `Error setting up the camera!` देख्नुभयो भने, तारहरू जाँच गर्नुहोस् ताकि ArduCam का सही पिनहरू Wio Terminal का सही GPIO पिनहरूमा जडान भएका हुन् र सबै जम्पर तारहरू राम्ररी जडिएका हुन्।

## तस्बिर खिच्नुहोस्

अब बटन थिच्दा तस्बिर खिच्ने गरी Wio Terminal लाई प्रोग्राम गर्न सकिन्छ।

### कार्य - तस्बिर खिच्नुहोस्

1. माइक्रोकन्ट्रोलरहरूले तपाईंको कोड निरन्तर चलाइरहन्छन्, त्यसैले सेन्सरमा प्रतिक्रिया नदिई तस्बिर खिच्ने जस्तो कार्य सुरु गराउन सजिलो हुँदैन। Wio Terminal मा बटनहरू छन्, त्यसैले बटनमध्ये एउटाले ट्रिगर गर्ने गरी क्यामेरा सेटअप गर्न सकिन्छ। `setup` C बटन कन्फिगर गर्न (कोड प्रकार्यको अन्त्यमा थप्नुहोस्।).

    ![माथिल्लो भागमा रहेको, पावर स्विचको सबैभन्दा नजिकको C बटन](../../../../../translated_images/ne/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    को `INPUT_PULLUP` मोडले इनपुटलाई मूलतः उल्ट्याउँछ। उदाहरणका लागि, सामान्य अवस्थामा बटन नथिचिएको बेला यसले कम सिग्नल र थिचिएको बेला उच्च सिग्नल पठाउँछ। `INPUT_PULLUP`मा सेट गर्दा, नथिचिएको बेला उच्च सिग्नल र थिचिएको बेला कम सिग्नल पठाउँछन्।

1. बटन थिच्दा प्रतिक्रिया दिन खाली प्रकार्य थप्नुहोस्, `loop` प्रकार्यभन्दा अघि:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. बटन थिचिएको बेला `loop` मेथडमा यो प्रकार्य कल गर्नुहोस्:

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

    यो कुञ्जीले बटन थिचिएको छ कि छैन जाँच गर्छ। थिचिएको भए, `buttonPressed` प्रकार्य कल हुन्छ र लूप २ सेकेन्डका लागि रोकिन्छ। यसले बटन छोड्न समय दिन्छ, ताकि लामो समयसम्म थिचिएको बटनलाई दुईपटक दर्ता नगरियोस्।

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. प्रकार्यमा निम्न कोड थप्नुहोस्: `buttonPressed` प्रकार्यमा निम्न कोड थप्नुहोस्:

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

    यो कोडले कल गरेर क्यामेराबाट तस्बिर खिच्न सुरु गर्छ `startCapture`। तपाईंले अनुरोध गर्दा क्यामेराको हार्डवेयरले डेटा फिर्ता गर्दैन; यसको सट्टा, तपाईंले खिच्न सुरु गर्ने निर्देशन पठाउनुहुन्छ र क्यामेराले पृष्ठभूमिमा काम गर्दै तस्बिर खिच्छ, JPEG मा रूपान्तरण गर्छ र क्यामेराभित्रकै स्थानीय बफरमा राख्छ। `captureReady` कलले तस्बिर खिच्ने काम सकिएको छ कि छैन भनेर जाँच्छ।

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. यो कोड बिल्ड गरी अपलोड गर्नुहोस् र सिरियल मनिटरमा आउटपुट जाँच गर्नुहोस्। प्रत्येकपटक C बटन थिच्दा एउटा तस्बिर खिचिनेछ र सिरियल मनिटरमा पठाइएको तस्बिरको आकार देख्नुहुनेछ।

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    विभिन्न तस्बिरहरूको आकार फरक हुन्छ। तस्बिरहरू JPEG का रूपमा कम्प्रेस गरिन्छन् र कुनै निश्चित रिजोल्युसनको JPEG फाइलको आकार तस्बिरमा के छ भन्नेमा निर्भर हुन्छ।

> 💁 यो कोड तपाईंले [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंले आफ्नो Wio Terminal बाट सफलतापूर्वक तस्बिरहरू खिच्नुभएको छ।

## ऐच्छिक - SD कार्ड प्रयोग गरी क्यामेराका तस्बिरहरू जाँच्नुहोस्

क्यामेराले खिचेका तस्बिरहरू हेर्ने सबैभन्दा सजिलो तरिका, तिनलाई Wio Terminal को SD कार्डमा लेखेर आफ्नो कम्प्युटरमा हेर्नु हो। तपाईंसँग अतिरिक्त microSD कार्ड र कम्प्युटरमा microSD कार्ड स्लट वा एडाप्टर छ भने यो चरण गर्नुहोस्।

Wio Terminal ले 16GB सम्मका microSD कार्ड मात्र समर्थन गर्छ। तपाईंको SD कार्ड त्योभन्दा ठूलो भए यसले काम गर्नेछैन।

### कार्य - SD कार्ड प्रयोग गरी क्यामेराका तस्बिरहरू जाँच्नुहोस्

1. आफ्नो कम्प्युटरमा उपलब्ध उपयुक्त अनुप्रयोगहरू प्रयोग गरी microSD कार्डलाई FAT32 वा exFAT मा फर्म्याट गर्नुहोस् (macOS मा Disk Utility, Windows मा File Explorer, वा Linux मा कमान्ड लाइन उपकरणहरू प्रयोग गर्नुहोस्)

1. microSD कार्डलाई पावर स्विचको ठीक तल रहेको स्लटमा घुसाउनुहोस्। क्लिक गरेर ठाउँमा अडिएसम्म पूरै भित्र गएको सुनिश्चित गर्नुहोस्; यसका लागि नङ वा पातलो उपकरणले धकेल्नुपर्ने हुन सक्छ।

1. फाइलको माथिल्लो भागमा निम्न include स्टेटमेन्टहरू थप्नुहोस्: `main.cpp` फाइल:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. प्रकार्यभन्दा अघि निम्न प्रकार्य थप्नुहोस्: `setup` प्रकार्य:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    यसले SPI बस प्रयोग गरी SD कार्ड कन्फिगर गर्छ।

1. यसलाई `setup` प्रकार्यबाट कल गर्नुहोस्:

    ```cpp
    setupSDCard();
    ```

1. प्रकार्यभन्दा माथि निम्न कोड थप्नुहोस्: `buttonPressed` प्रकार्य:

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

    यसले फाइल गणनाका लागि ग्लोबल चल परिभाषित गर्छ। यसलाई तस्बिर फाइलहरूको नामका लागि प्रयोग गरिन्छ, ताकि बढ्दो फाइल नामहरूका साथ धेरै तस्बिरहरू खिच्न सकियोस् - `1.jpg`, `2.jpg` र त्यसैगरी अगाडि।

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. प्रकार्यलाई `saveToSDCard` प्रकार्यबाट कल गर्नुहोस्। यो कल `buttonPressed` हुनुपर्छ **अघि** बफर मेटाइन्छ:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. यो कोड बिल्ड गरी अपलोड गर्नुहोस् र सिरियल मनिटरको आउटपुट जाँच गर्नुहोस्। प्रत्येकपटक C बटन थिच्दा एउटा तस्बिर खिचेर SD कार्डमा सेभ गरिनेछ।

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

1. microSD कार्डको पावर बन्द गर्नुहोस् र यसलाई अलिकति भित्र धकेलेर छोडी निकाल्नुहोस्; कार्ड बाहिर निस्कनेछ। यसका लागि पातलो उपकरण प्रयोग गर्नुपर्ने हुन सक्छ। तस्बिरहरू हेर्न microSD कार्डलाई आफ्नो कम्प्युटरमा जडान गर्नुहोस्।

    ![ArduCam प्रयोग गरी खिचिएको केराको तस्बिर](../../../../../translated_images/ne/banana-arducam.be1b32d4267a8194.webp)

    > 💁 क्यामेराको सेतो सन्तुलन मिल्न केही तस्बिरहरू खिच्नुपर्ने हुन सक्छ। खिचिएका तस्बिरहरूको रङ हेरेर यो कुरा थाहा पाउनुहुनेछ; सुरुका केही तस्बिरको रङ ठीक नदेखिन सक्छ। यसलाई समाधान गर्न, बेवास्ता गरिने केही तस्बिर खिच्ने गरी कोड परिवर्तन गर्न सक्नुहुन्छ `setup` प्रकार्यमा।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->