# छवि कैप्चर करें - Wio Terminal

इस पाठ के भाग में, आप अपने Wio Terminal में एक कैमरा जोड़ेंगे और उससे छवियाँ कैप्चर करेंगे।

## हार्डवेयर

Wio Terminal के लिए एक कैमरे की ज़रूरत है।

आप जिस कैमरे का उपयोग करेंगे, वह है [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)। यह OV2640 इमेज सेंसर पर आधारित 2 मेगापिक्सेल कैमरा है। छवियाँ कैप्चर करने के लिए यह SPI इंटरफ़ेस के ज़रिए संचार करता है, और सेंसर को कॉन्फ़िगर करने के लिए I<sup>2</sup>C का उपयोग करता है।

## कैमरा कनेक्ट करें

ArduCam में Grove सॉकेट नहीं है। इसके बजाय, यह Wio Terminal के GPIO पिनों के ज़रिए SPI और I<sup>2</sup>C बसों, दोनों से कनेक्ट होता है।

### कार्य - कैमरा कनेक्ट करें

कैमरा कनेक्ट करें।

![एक ArduCam सेंसर](../../../../../translated_images/hi/arducam.20e4e4cbb2682965.webp)

1. ArduCam के आधार पर मौजूद पिनों को Wio Terminal के GPIO पिनों से कनेक्ट करना होगा। सही पिन ढूँढ़ना आसान बनाने के लिए, Wio Terminal के साथ आने वाला GPIO पिन स्टिकर पिनों के चारों ओर लगाएँ:

    ![GPIO पिन स्टिकर लगा हुआ Wio Terminal](../../../../../translated_images/hi/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. जम्पर तारों का उपयोग करके, निम्नलिखित कनेक्शन बनाएँ:

    | ArduCAM पिन | Wio Terminal पिन | विवरण                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI चिप चयन                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI नियंत्रक आउटपुट, पेरिफ़रल इनपुट |
    | MISO        | 21 (SPI_MISO)    | SPI नियंत्रक इनपुट, पेरिफ़रल आउटपुट |
    | SCK         | 23 (SPI_SCLK)    | SPI सीरियल क्लॉक                        |
    | GND         | 6 (GND)          | ग्राउंड - 0V                             |
    | VCC         | 4 (5V)           | 5V बिजली आपूर्ति                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C सीरियल डेटा              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C सीरियल क्लॉक             |

    ![जम्पर तारों से ArduCam से कनेक्ट किया हुआ Wio Terminal](../../../../../translated_images/hi/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND और VCC कनेक्शन ArduCam को 5V बिजली आपूर्ति देते हैं। यह 5V पर चलता है, जबकि Grove सेंसर 3V पर चलते हैं। यह बिजली सीधे USB-C कनेक्शन से आती है, जो डिवाइस को बिजली देता है।

    > 💁 SPI कनेक्शन के लिए, ArduCam के पिन लेबल और कोड में इस्तेमाल किए गए Wio Terminal पिन नाम अब भी पुरानी नामकरण परंपरा का उपयोग करते हैं। इस पाठ के निर्देशों में नई नामकरण परंपरा का उपयोग होगा, सिवाय उन स्थितियों के जहाँ कोड में पिन नाम इस्तेमाल किए गए हैं।

1. अब आप Wio Terminal को अपने कंप्यूटर से कनेक्ट कर सकते हैं।

## कैमरे से कनेक्ट होने के लिए डिवाइस को प्रोग्राम करें

अब Wio Terminal को कनेक्ट किए गए ArduCAM कैमरे के उपयोग के लिए प्रोग्राम किया जा सकता है।

### कार्य - कैमरे से कनेक्ट होने के लिए डिवाइस को प्रोग्राम करें

1. PlatformIO का उपयोग करके बिल्कुल नया Wio Terminal प्रोजेक्ट बनाएँ। इस प्रोजेक्ट का नाम रखें `fruit-quality-detector`। `setup` सीरियल पोर्ट कॉन्फ़िगर करने के लिए फ़ंक्शन में कोड जोड़ें।

1. WiFi से कनेक्ट करने के लिए कोड जोड़ें और अपनी WiFi क्रेडेंशियल्स को नाम वाली फ़ाइल में रखें `config.h`। ज़रूरी लाइब्रेरीज़ को `platformio.ini` फ़ाइल में जोड़ना न भूलें।

1. ArduCam लाइब्रेरी, `platformio.ini` फ़ाइल से इंस्टॉल की जा सकने वाली Arduino लाइब्रेरी के रूप में उपलब्ध नहीं है। इसके बजाय, इसे उनके GitHub पेज से स्रोत कोड के रूप में इंस्टॉल करना होगा। इसे आप इनमें से किसी एक तरीके से प्राप्त कर सकते हैं:

    * रेपो को क्लोन करके [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * GitHub पर इस पते पर रेपो पर जाकर [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) और **Code** बटन से कोड को ZIP के रूप में डाउनलोड करके

1. आपको इस कोड के केवल `ArduCAM` फ़ोल्डर की ज़रूरत है। पूरा फ़ोल्डर अपने प्रोजेक्ट के `lib` फ़ोल्डर में कॉपी करें।

    > ⚠️ पूरा फ़ोल्डर कॉपी करना ज़रूरी है, ताकि कोड `lib/ArduCam`में हो। केवल `ArduCam` फ़ोल्डर की सामग्री को `lib` फ़ोल्डर में कॉपी न करें; पूरा फ़ोल्डर कॉपी करें।

1. ArduCam लाइब्रेरी का कोड कई तरह के कैमरों के साथ काम करता है। आप जिस कैमरे का उपयोग करना चाहते हैं, उसका प्रकार कंपाइलर फ़्लैग से कॉन्फ़िगर किया जाता है। इससे उन कैमरों का कोड हटाकर बनी हुई लाइब्रेरी को यथासंभव छोटा रखा जाता है जिनका आप उपयोग नहीं कर रहे हैं। OV2640 कैमरे के लिए लाइब्रेरी कॉन्फ़िगर करने हेतु, `platformio.ini` फ़ाइल के अंत में निम्नलिखित जोड़ें:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    इससे 2 कंपाइलर फ़्लैग सेट होते हैं:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. फ़ोल्डर में एक हेडर फ़ाइल जोड़ें, जिसका नाम `src` रखें। `camera.h`इसमें कैमरे से संचार करने वाला कोड होगा। इस फ़ाइल में निम्नलिखित कोड जोड़ें:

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

    यह निम्न-स्तरीय कोड ArduCam लाइब्रेरीज़ का उपयोग करके कैमरे को कॉन्फ़िगर करता है और ज़रूरत पड़ने पर SPI बस के ज़रिए छवियाँ प्राप्त करता है। यह कोड ArduCam के लिए विशिष्ट है, इसलिए अभी आपको इसके काम करने के तरीके की चिंता करने की ज़रूरत नहीं है।

1. में `main.cpp`अन्य `include` स्टेटमेंट के नीचे निम्नलिखित कोड जोड़ें, ताकि यह नई फ़ाइल शामिल हो और कैमरा क्लास का एक इंस्टेंस बनाया जा सके:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    इससे एक `Camera` बनता है, जो 640 बाय 480 रिज़ॉल्यूशन पर छवियों को JPEG के रूप में सहेजता है। हालाँकि इससे अधिक रिज़ॉल्यूशन भी समर्थित हैं (3280x2464 तक)लेकिन इमेज क्लासिफ़ायर बहुत छोटी छवियों पर काम करता है (227x227) इसलिए बड़ी छवियाँ कैप्चर करके भेजने की ज़रूरत नहीं है।

1. कैमरा सेट अप करने के लिए फ़ंक्शन तय करने हेतु इसके नीचे निम्नलिखित कोड जोड़ें:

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

    यह `setupCamera` फ़ंक्शन सबसे पहले SPI चिप सिलेक्ट पिन को कॉन्फ़िगर करता है (`PIN_SPI_SS`) को हाई पर सेट करके, Wio Terminal को SPI नियंत्रक बनाता है। इसके बाद यह I<sup>2</sup>C और SPI बसें शुरू करता है। अंत में यह कैमरा क्लास को इनिशियलाइज़ करता है, जो कैमरा सेंसर की सेटिंग कॉन्फ़िगर करती है और सुनिश्चित करती है कि सभी कनेक्शन ठीक से जुड़े हों।

1. इस फ़ंक्शन को `setup` फ़ंक्शन के अंत में कॉल करें:

    ```cpp
    setupCamera();
    ```

1. इस कोड को बिल्ड और अपलोड करें, फिर सीरियल मॉनिटर का आउटपुट जाँचें। यदि आपको `Error setting up the camera!` दिखाई दे, तो वायरिंग जाँचें और सुनिश्चित करें कि सभी केबल ArduCam के सही पिनों को Wio Terminal के सही GPIO पिनों से जोड़ते हैं और सभी जम्पर केबल ठीक से लगे हुए हैं।

## छवि कैप्चर करें

अब Wio Terminal को बटन दबाए जाने पर छवि कैप्चर करने के लिए प्रोग्राम किया जा सकता है।

### कार्य - छवि कैप्चर करें

1. माइक्रोकंट्रोलर आपका कोड लगातार चलाते रहते हैं, इसलिए किसी सेंसर की प्रतिक्रिया के बिना फ़ोटो लेने जैसी गतिविधि शुरू करना आसान नहीं है। Wio Terminal में बटन हैं, इसलिए कैमरे को किसी एक बटन से सक्रिय करने के लिए सेट किया जा सकता है। `setup` C बटन कॉन्फ़िगर करने के लिए फ़ंक्शन के अंत में निम्नलिखित कोड जोड़ें (ऊपर दिए गए तीन बटनों में से एक; यह पावर स्विच के सबसे पास वाला बटन है).

    ![ऊपर की ओर पावर स्विच के सबसे पास वाला C बटन](../../../../../translated_images/hi/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    का मोड `INPUT_PULLUP` किसी इनपुट को मूलतः उलट देता है। उदाहरण के लिए, आम तौर पर बटन दबा न होने पर लो सिग्नल और दबा होने पर हाई सिग्नल भेजता है। जब इसे `INPUT_PULLUP`पर सेट किया जाता है, तो बटन दबा न होने पर हाई सिग्नल और दबा होने पर लो सिग्नल भेजते हैं।

1. बटन दबाए जाने पर प्रतिक्रिया देने के लिए खाली फ़ंक्शन को `loop` फ़ंक्शन से पहले जोड़ें:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. बटन दबाए जाने पर `loop` मेथड में इस फ़ंक्शन को कॉल करें:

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

    यह कुंजी जाँचती है कि बटन दबाया गया है या नहीं। यदि बटन दबाया गया है, तो `buttonPressed` फ़ंक्शन कॉल होता है और लूप 2 सेकंड के लिए रुकता है। इससे बटन छोड़ने का समय मिलता है, ताकि देर तक दबाए रखने को दो बार दर्ज न किया जाए।

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. निम्नलिखित कोड `buttonPressed` फ़ंक्शन में जोड़ें:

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

    यह कोड `startCapture`को कॉल करके कैमरा कैप्चर शुरू करता है। कैमरा हार्डवेयर अनुरोध करने पर डेटा लौटाकर काम नहीं करता; इसके बजाय, आप कैप्चर शुरू करने का निर्देश भेजते हैं और कैमरा बैकग्राउंड में काम करते हुए छवि कैप्चर करता है, उसे JPEG में बदलता है और कैमरे के अपने लोकल बफ़र में सहेजता है। इसके बाद `captureReady` कॉल जाँचता है कि छवि कैप्चर पूरा हुआ है या नहीं।

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. इस कोड को बिल्ड और अपलोड करें, फिर सीरियल मॉनिटर में आउटपुट जाँचें। हर बार C बटन दबाने पर एक छवि कैप्चर होगी और सीरियल मॉनिटर में भेजा गया छवि आकार दिखाई देगा।

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    अलग-अलग छवियों के आकार अलग होंगे। उन्हें JPEG के रूप में कंप्रेस किया जाता है और किसी दिए गए रिज़ॉल्यूशन की JPEG फ़ाइल का आकार इस बात पर निर्भर करता है कि छवि में क्या है।

> 💁 यह कोड आपको [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) फ़ोल्डर में मिलेगा।

😀 आपने अपने Wio Terminal से सफलतापूर्वक छवियाँ कैप्चर कर ली हैं।

## वैकल्पिक - SD कार्ड से कैमरे की छवियों की पुष्टि करें

कैमरे से कैप्चर की गई छवियों को देखने का सबसे आसान तरीका उन्हें Wio Terminal के SD कार्ड में लिखना और फिर कंप्यूटर पर देखना है। यदि आपके पास अतिरिक्त microSD कार्ड और कंप्यूटर में microSD कार्ड स्लॉट या अडैप्टर है, तो यह चरण करें।

Wio Terminal केवल 16GB तक के microSD कार्डों को सपोर्ट करता है। यदि आपका SD कार्ड इससे बड़ा है, तो यह काम नहीं करेगा।

### कार्य - SD कार्ड से कैमरे की छवियों की पुष्टि करें

1. अपने कंप्यूटर पर उपयुक्त ऐप्लिकेशन का उपयोग करके microSD कार्ड को FAT32 या exFAT के रूप में फ़ॉर्मैट करें (macOS पर Disk Utility, Windows पर File Explorer, या Linux में कमांड लाइन टूल का उपयोग करें)

1. microSD कार्ड को पावर स्विच के ठीक नीचे वाले स्लॉट में डालें। सुनिश्चित करें कि वह पूरी तरह अंदर जाकर क्लिक करे और अपनी जगह पर लगा रहे। इसे अंदर धकेलने के लिए आपको नाखून या किसी पतले औज़ार का उपयोग करना पड़ सकता है।

1. निम्नलिखित include स्टेटमेंट `main.cpp` फ़ाइल के सबसे ऊपर जोड़ें:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. निम्नलिखित फ़ंक्शन को `setup` फ़ंक्शन से पहले जोड़ें:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    यह SPI बस का उपयोग करके SD कार्ड कॉन्फ़िगर करता है।

1. इसे `setup` फ़ंक्शन से कॉल करें:

    ```cpp
    setupSDCard();
    ```

1. निम्नलिखित कोड को `buttonPressed` फ़ंक्शन से पहले जोड़ें:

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

    यह फ़ाइलों की गिनती के लिए एक वैश्विक वैरिएबल तय करता है। इसका उपयोग छवि फ़ाइलों के नामों के लिए किया जाता है, ताकि बढ़ते हुए फ़ाइल नामों के साथ कई छवियाँ कैप्चर की जा सकें - `1.jpg`, `2.jpg` और इसी तरह आगे।

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. को कॉल करें `saveToSDCard` फ़ंक्शन से। यह कॉल `buttonPressed` फ़ंक्शन में होना चाहिए। कॉल को बफ़र हटाने से **पहले** किया जाना चाहिए:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. इस कोड को बिल्ड और अपलोड करें, फिर सीरियल मॉनिटर में आउटपुट जाँचें। हर बार C बटन दबाने पर एक छवि कैप्चर होकर SD कार्ड में सहेजी जाएगी।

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

1. microSD कार्ड की बिजली बंद करें और उसे थोड़ा अंदर दबाकर छोड़ें; वह बाहर निकल आएगा। ऐसा करने के लिए आपको किसी पतले औज़ार की ज़रूरत पड़ सकती है। छवियाँ देखने के लिए microSD कार्ड को अपने कंप्यूटर में लगाएँ।

    ![ArduCam से कैप्चर किए गए केले की तस्वीर](../../../../../translated_images/hi/banana-arducam.be1b32d4267a8194.webp)

    > 💁 कैमरे के श्वेत संतुलन को समायोजित होने में कुछ छवियाँ लग सकती हैं। कैप्चर की गई छवियों के रंगों से आपको इसका पता चलेगा; शुरुआती कुछ छवियों के रंग सही न लगें। आप `setup` फ़ंक्शन में बदलाव करके कुछ छवियाँ कैप्चर कर सकते हैं जिन्हें अनदेखा किया जाएगा; इससे इस समस्या से बचा जा सकता है।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->