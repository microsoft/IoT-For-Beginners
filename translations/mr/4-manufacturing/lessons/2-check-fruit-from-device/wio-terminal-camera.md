# प्रतिमा कॅप्चर करा - Wio Terminal

या धड्याच्या भागात, तुम्ही तुमच्या Wio Terminal ला कॅमेरा जोडाल आणि त्याद्वारे प्रतिमा कॅप्चर कराल.

## हार्डवेअर

Wio Terminal ला कॅमेरा आवश्यक आहे.

तुम्ही वापरणार असलेला कॅमेरा हा [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)आहे. हा OV2640 इमेज सेन्सरवर आधारित 2 मेगापिक्सेलचा कॅमेरा आहे. प्रतिमा कॅप्चर करण्यासाठी तो SPI इंटरफेसद्वारे संवाद साधतो आणि सेन्सर कॉन्फिगर करण्यासाठी I<sup>2</sup>C वापरतो.

## कॅमेरा जोडा

ArduCam मध्ये Grove सॉकेट नाही; त्याऐवजी तो Wio Terminal वरील GPIO पिनद्वारे SPI आणि I<sup>2</sup>C बस या दोन्हींना जोडला जातो.

### कार्य - कॅमेरा जोडा

कॅमेरा जोडा.

![ArduCam सेन्सर](../../../../../translated_images/mr/arducam.20e4e4cbb2682965.webp)

1. ArduCam च्या तळाशी असलेले पिन Wio Terminal वरील GPIO पिनना जोडणे आवश्यक आहे. योग्य पिन शोधणे सोपे व्हावे म्हणून, Wio Terminal सोबत आलेले GPIO पिनचे स्टिकर पिनभोवती लावा:

    ![GPIO पिनचे स्टिकर लावलेले Wio Terminal](../../../../../translated_images/mr/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. जम्पर वायर वापरून, पुढील जोडण्या करा:

    | ArduCAM पिन | Wio Terminal पिन | वर्णन                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI चिप निवड                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI कंट्रोलर आउटपुट, पेरिफेरल इनपुट |
    | MISO        | 21 (SPI_MISO)    | SPI कंट्रोलर इनपुट, पेरिफेरल आउटपुट |
    | SCK         | 23 (SPI_SCLK)    | SPI सिरीयल क्लॉक                        |
    | GND         | 6 (GND)          | ग्राउंड - 0V                             |
    | VCC         | 4 (5V)           | 5V वीजपुरवठा                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C सिरीयल डेटा              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C सिरीयल क्लॉक             |

    ![जम्पर वायरने ArduCam ला जोडलेले Wio Terminal](../../../../../translated_images/mr/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND आणि VCC जोडण्यांद्वारे ArduCam ला 5V वीजपुरवठा मिळतो. Grove सेन्सरप्रमाणे 3V वर चालण्याऐवजी हा 5V वर चालतो. ही वीज उपकरणाला वीजपुरवठा करणाऱ्या USB-C जोडणीतून थेट मिळते.

    > 💁 SPI जोडणीसाठी, ArduCam वरील पिनची लेबले आणि कोडमध्ये वापरलेली Wio Terminal पिनची नावे अजूनही जुनी नामकरण पद्धत वापरतात. या धड्यातील सूचनांमध्ये नवीन नामकरण पद्धत वापरली जाईल; मात्र कोडमध्ये पिनची नावे वापरली असतील तेव्हा अपवाद असेल.

1. आता तुम्ही Wio Terminal तुमच्या संगणकाला जोडू शकता.

## कॅमेऱ्याशी जोडण्यासाठी उपकरण प्रोग्राम करा

जोडलेल्या ArduCAM कॅमेऱ्याचा वापर करण्यासाठी आता Wio Terminal प्रोग्राम करता येईल.

### कार्य - कॅमेऱ्याशी जोडण्यासाठी उपकरण प्रोग्राम करा

1. PlatformIO वापरून अगदी नवीन Wio Terminal प्रकल्प तयार करा. या प्रकल्पाला `fruit-quality-detector`असे नाव द्या. मध्ये कोड जोडा `setup` सिरीयल पोर्ट कॉन्फिगर करण्यासाठीचे फंक्शन.

1. WiFi शी जोडण्यासाठी कोड जोडा; तुमची WiFi क्रेडेन्शियल्स नावाच्या फाइलमध्ये ठेवा `config.h`. आवश्यक लायब्ररी जोडायला विसरू नका `platformio.ini` फाइल.

1. ArduCam लायब्ररी ही `platformio.ini` फाइलमधून इन्स्टॉल करता येणारी Arduino लायब्ररी म्हणून उपलब्ध नाही. त्याऐवजी ती त्यांच्या GitHub पेजवरून सोर्समधून इन्स्टॉल करावी लागेल. तुम्ही ती पुढीलपैकी कोणत्याही प्रकारे मिळवू शकता:

    * रेपो क्लोन करून [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * GitHub वरील रेपो येथे उघडून [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) आणि येथील **Code** बटणावरून कोड ZIP स्वरूपात डाउनलोड करून

1. तुम्हाला फक्त `ArduCAM` या कोडमधील फोल्डरची गरज आहे. संपूर्ण फोल्डर तुमच्या प्रकल्पातील `lib` फोल्डरमध्ये कॉपी करा.

    > ⚠️ संपूर्ण फोल्डर कॉपी करणे आवश्यक आहे, म्हणजे कोड येथे असेल `lib/ArduCam`. फक्त `ArduCam` फोल्डरमधील मजकूर `lib` फोल्डरमध्ये कॉपी करू नका; संपूर्ण फोल्डर कॉपी करा.

1. ArduCam लायब्ररीचा कोड अनेक प्रकारच्या कॅमेऱ्यांसाठी काम करतो. तुम्हाला कोणता कॅमेरा वापरायचा आहे हे कंपायलर फ्लॅगद्वारे कॉन्फिगर केले जाते - यामुळे तुम्ही वापरत नसलेल्या कॅमेऱ्यांचा कोड काढून टाकून तयार होणारी लायब्ररी शक्य तितकी लहान ठेवता येते. OV2640 कॅमेऱ्यासाठी लायब्ररी कॉन्फिगर करण्यासाठी, खालील मजकूर शेवटी जोडा `platformio.ini` फाइलमध्ये:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    यामुळे 2 कंपायलर फ्लॅग सेट होतात:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. मध्ये हेडर फाइल जोडा `src` फोल्डरमध्ये नावाची `camera.h`फाइल तयार करा. यात कॅमेऱ्याशी संवाद साधणारा कोड असेल. या फाइलमध्ये पुढील कोड जोडा:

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

    हा लो-लेव्हल कोड ArduCam लायब्ररी वापरून कॅमेरा कॉन्फिगर करतो आणि आवश्यकतेनुसार SPI बस वापरून प्रतिमा मिळवतो. हा कोड ArduCam साठी खास आहे, त्यामुळे तो कसा काम करतो याची सध्या काळजी करण्याची गरज नाही.

1. मध्ये `main.cpp`नवीन फाइल समाविष्ट करण्यासाठी आणि कॅमेरा क्लासचा एक इन्स्टन्स तयार करण्यासाठी, इतर `include` स्टेटमेंट्सच्या खाली पुढील कोड जोडा:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    यामुळे एक `Camera` तयार होतो, जो 640 बाय 480 रिझोल्यूशनवर प्रतिमा JPEG म्हणून सेव्ह करतो. अधिक उच्च रिझोल्यूशनना समर्थन असले तरी (3280x2464 पर्यंत), इमेज क्लासिफायर यापेक्षा खूपच लहान प्रतिमांवर काम करतो (227x227) त्यामुळे मोठ्या प्रतिमा कॅप्चर करून पाठवण्याची गरज नाही.

1. कॅमेरा सेटअप करण्यासाठी फंक्शन निश्चित करणारा पुढील कोड याखाली जोडा:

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

    हे `setupCamera` फंक्शन SPI चिप सिलेक्ट पिन कॉन्फिगर करून सुरू होते (`PIN_SPI_SS`) हाय म्हणून; यामुळे Wio Terminal SPI कंट्रोलर बनते. त्यानंतर ते I<sup>2</sup>C आणि SPI बसेस सुरू करते. शेवटी, ते कॅमेरा क्लास सुरू करते; हा क्लास कॅमेरा सेन्सरच्या सेटिंग्ज कॉन्फिगर करतो आणि सर्व जोडण्या योग्य प्रकारे झाल्याची खात्री करतो.

1. हे फंक्शन `setup` फंक्शनच्या शेवटी कॉल करा:

    ```cpp
    setupCamera();
    ```

1. हा कोड बिल्ड करून अपलोड करा आणि सिरीयल मॉनिटरमधील आउटपुट तपासा. तुम्हाला `Error setting up the camera!` असे दिसल्यास, ArduCam वरील योग्य पिनना सर्व केबल्स Wio Terminal वरील योग्य GPIO पिनशी जोडल्या आहेत का आणि सर्व जम्पर केबल्स व्यवस्थित बसल्या आहेत का, हे वायरिंग तपासून खात्री करा.

## प्रतिमा कॅप्चर करा

आता बटण दाबल्यावर प्रतिमा कॅप्चर करण्यासाठी Wio Terminal प्रोग्राम करता येईल.

### कार्य - प्रतिमा कॅप्चर करा

1. मायक्रोकंट्रोलर तुमचा कोड सतत चालवत असतात, त्यामुळे सेन्सरला प्रतिसाद दिल्याशिवाय फोटो काढण्यासारखी क्रिया सुरू करणे सोपे नसते. Wio Terminal मध्ये बटणे आहेत, त्यामुळे एका बटणाने कॅमेरा सुरू होईल अशी व्यवस्था करता येते. च्या शेवटी पुढील कोड जोडा `setup` C बटण कॉन्फिगर करण्यासाठीचे फंक्शन (वरच्या बाजूला असलेल्या तीन बटणांपैकी पॉवर स्विचच्या सर्वात जवळचे बटण).

    ![वरच्या बाजूला, पॉवर स्विचजवळ असलेले C बटण](../../../../../translated_images/mr/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    चा मोड `INPUT_PULLUP` इनपुट मूलतः उलट करतो. उदाहरणार्थ, सामान्यतः बटण दाबलेले नसताना कमी सिग्नल आणि दाबलेले असताना उच्च सिग्नल पाठवते. वर सेट केल्यावर `INPUT_PULLUP`, बटण दाबलेले नसताना उच्च सिग्नल आणि दाबलेले असताना कमी सिग्नल पाठवते.

1. बटण दाबल्यावर प्रतिसाद देण्यासाठी रिकामे फंक्शन, या `loop` फंक्शनच्या आधी जोडा:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. हे फंक्शन `loop` पद्धतीमध्ये बटण दाबल्यावर कॉल करा:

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

    ही की बटण दाबले आहे का ते तपासते. दाबले असल्यास, `buttonPressed` फंक्शन कॉल केले जाते आणि लूप 2 सेकंदांसाठी थांबतो. यामुळे बटण सोडण्यासाठी वेळ मिळतो आणि बटण जास्त वेळ दाबून ठेवल्याने ती क्रिया दोनदा नोंदवली जात नाही.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. पुढील कोड `buttonPressed` फंक्शनमध्ये जोडा:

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

    हा कोड कॉल करून कॅमेरा कॅप्चर सुरू करतो `startCapture`. कॅमेरा हार्डवेअरमध्ये तुम्ही डेटा मागितल्यावर तो परत मिळत नाही; त्याऐवजी कॅप्चर सुरू करण्याची सूचना पाठवली जाते आणि कॅमेरा पार्श्वभूमीत प्रतिमा कॅप्चर करतो, तिचे JPEG मध्ये रूपांतर करतो आणि स्वतःच्या स्थानिक बफरमध्ये साठवतो. त्यानंतर `captureReady` कॉल प्रतिमा कॅप्चर पूर्ण झाले आहे का ते तपासतो.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. हा कोड बिल्ड करून अपलोड करा आणि सिरीयल मॉनिटरमधील आउटपुट तपासा. प्रत्येक वेळी C बटण दाबल्यावर प्रतिमा कॅप्चर केली जाईल आणि सिरीयल मॉनिटरवर पाठवलेला प्रतिमेचा आकार तुम्हाला दिसेल.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    वेगवेगळ्या प्रतिमांचे आकार वेगवेगळे असतील. त्या JPEG म्हणून संकुचित केल्या जातात आणि विशिष्ट रिझोल्यूशनच्या JPEG फाइलचा आकार प्रतिमेत काय आहे यावर अवलंबून असतो.

> 💁 हा कोड तुम्हाला येथे सापडेल [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) फोल्डरमध्ये.

😀 तुम्ही तुमच्या Wio Terminal ने प्रतिमा यशस्वीपणे कॅप्चर केल्या आहेत.

## पर्यायी - SD कार्ड वापरून कॅमेरा प्रतिमा पडताळा

कॅमेऱ्याने कॅप्चर केलेल्या प्रतिमा पाहण्याचा सर्वात सोपा मार्ग म्हणजे त्या Wio Terminal मधील SD कार्डवर लिहिणे आणि नंतर संगणकावर पाहणे. तुमच्याकडे वापरात नसलेले microSD कार्ड आणि संगणकात microSD कार्ड सॉकेट किंवा अडॅप्टर असल्यास ही पायरी करा.

Wio Terminal फक्त 16GB पर्यंतच्या microSD कार्डना समर्थन देते. तुमच्याकडे त्याहून मोठे SD कार्ड असल्यास ते चालणार नाही.

### कार्य - SD कार्ड वापरून कॅमेरा प्रतिमा पडताळा

1. तुमच्या संगणकावरील योग्य अनुप्रयोग वापरून microSD कार्ड FAT32 किंवा exFAT स्वरूपात फॉरमॅट करा (macOS वर Disk Utility, Windows वर File Explorer किंवा Linux मध्ये कमांड-लाइन साधने वापरा)

1. microSD कार्ड पॉवर स्विचच्या अगदी खाली असलेल्या सॉकेटमध्ये घाला. ते क्लिक होऊन जागेवर बसेपर्यंत पूर्णपणे आत गेले आहे याची खात्री करा; ते आत ढकलण्यासाठी नख किंवा पातळ साधन वापरावे लागू शकते.

1. च्या सुरुवातीला पुढील include स्टेटमेंट्स जोडा `main.cpp` फाइल:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. च्या आधी पुढील फंक्शन जोडा `setup` फंक्शन:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    हे SPI बस वापरून SD कार्ड कॉन्फिगर करते.

1. हे `setup` फंक्शनमधून कॉल करा:

    ```cpp
    setupSDCard();
    ```

1. च्या वर पुढील कोड जोडा `buttonPressed` फंक्शन:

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

    यामुळे फाइल मोजणीसाठी ग्लोबल व्हेरिएबल निश्चित होतो. प्रतिमांच्या फाइल नावांसाठी याचा वापर केला जातो, जेणेकरून वाढत्या क्रमांकांची फाइल नावे वापरून अनेक प्रतिमा कॅप्चर करता येतील - `1.jpg`, `2.jpg` आणि पुढे.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. ला कॉल करा `saveToSDCard` फंक्शनमधून `buttonPressed` फंक्शन. हा कॉल **आधी** बफर हटवला जातो:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. हा कोड बिल्ड करून अपलोड करा आणि सिरीयल मॉनिटरमधील आउटपुट तपासा. प्रत्येक वेळी C बटण दाबल्यावर प्रतिमा कॅप्चर करून SD कार्डवर सेव्ह केली जाईल.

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

1. microSD कार्डची वीज बंद करा आणि ते किंचित आत ढकलून सोडा; ते बाहेर येईल. हे करण्यासाठी तुम्हाला पातळ साधन वापरावे लागू शकते. प्रतिमा पाहण्यासाठी microSD कार्ड तुमच्या संगणकात जोडा.

    ![ArduCam ने कॅप्चर केलेल्या केळीचे छायाचित्र](../../../../../translated_images/mr/banana-arducam.be1b32d4267a8194.webp)

    > 💁 कॅमेऱ्याचा व्हाइट बॅलन्स समायोजित होण्यासाठी काही प्रतिमा कॅप्चर कराव्या लागू शकतात. कॅप्चर केलेल्या प्रतिमांच्या रंगावरून हे तुमच्या लक्षात येईल; सुरुवातीच्या काही प्रतिमा रंगाने योग्य दिसणार नाहीत. मध्ये दुर्लक्षित केल्या जाणाऱ्या काही प्रतिमा कॅप्चर करण्यासाठी कोड बदलून तुम्ही यावर सहज उपाय करू शकता `setup` फंक्शन.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->