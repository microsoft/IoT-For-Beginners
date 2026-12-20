# చిత్రాన్ని క్యాప్చర్ చేయండి - Wio Terminal

ఈ పాఠంలోని ఈ భాగంలో, మీరు మీ Wio Terminalకు కెమెరాను జోడించి, దానితో చిత్రాలను క్యాప్చర్ చేస్తారు.

## హార్డ్‌వేర్

Wio Terminalకు కెమెరా అవసరం.

మీరు ఉపయోగించబోయే కెమెరా [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). ఇది OV2640 ఇమేజ్ సెన్సార్‌పై ఆధారపడిన 2 మెగాపిక్సెల్ కెమెరా. చిత్రాలను క్యాప్చర్ చేయడానికి ఇది SPI ఇంటర్‌ఫేస్ ద్వారా కమ్యూనికేట్ చేస్తుంది, అలాగే సెన్సార్‌ను కాన్ఫిగర్ చేయడానికి I<sup>2</sup>Cని ఉపయోగిస్తుంది.

## కెమెరాను కనెక్ట్ చేయండి

ArduCamలో Grove సాకెట్ లేదు; బదులుగా, ఇది Wio Terminalలోని GPIO పిన్‌ల ద్వారా SPI మరియు I<sup>2</sup>C బస్‌లకు కనెక్ట్ అవుతుంది.

### పని - కెమెరాను కనెక్ట్ చేయండి

కెమెరాను కనెక్ట్ చేయండి.

![ArduCam సెన్సార్](../../../../../translated_images/te/arducam.20e4e4cbb2682965.webp)

1. ArduCam అడుగుభాగంలోని పిన్‌లను Wio Terminalలోని GPIO పిన్‌లకు కనెక్ట్ చేయాలి. సరైన పిన్‌లను సులభంగా గుర్తించడానికి, Wio Terminalతో వచ్చిన GPIO పిన్ స్టిక్కర్‌ను పిన్‌ల చుట్టూ అతికించండి:

    ![GPIO పిన్ స్టిక్కర్ అతికించిన Wio Terminal](../../../../../translated_images/te/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. జంపర్ వైర్‌లను ఉపయోగించి, ఈ కనెక్షన్‌లను చేయండి:

    | ArduCAM పిన్ | Wio Terminal పిన్ | వివరణ                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI చిప్ సెలెక్ట్                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI కంట్రోలర్ అవుట్‌పుట్, పెరిఫెరల్ ఇన్‌పుట్ |
    | MISO        | 21 (SPI_MISO)    | SPI కంట్రోలర్ ఇన్‌పుట్, పెరిఫెరల్ అవుట్‌పుట్ |
    | SCK         | 23 (SPI_SCLK)    | SPI సీరియల్ క్లాక్                        |
    | GND         | 6 (GND)          | గ్రౌండ్ - 0V                             |
    | VCC         | 4 (5V)           | 5V విద్యుత్ సరఫరా                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C సీరియల్ డేటా              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C సీరియల్ క్లాక్             |

    ![జంపర్ వైర్‌లతో ArduCamకు కనెక్ట్ చేసిన Wio Terminal](../../../../../translated_images/te/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND మరియు VCC కనెక్షన్‌లు ArduCamకు 5V విద్యుత్ సరఫరాను అందిస్తాయి. 3Vతో పనిచేసే Grove సెన్సార్‌లకు భిన్నంగా ఇది 5Vతో పనిచేస్తుంది. ఈ విద్యుత్ పరికరానికి శక్తినిచ్చే USB-C కనెక్షన్ నుంచి నేరుగా వస్తుంది.

    > 💁 SPI కనెక్షన్ కోసం, ArduCamలోని పిన్ లేబుల్‌లు మరియు కోడ్‌లో ఉపయోగించే Wio Terminal పిన్ పేర్లు ఇప్పటికీ పాత నామకరణ విధానాన్నే ఉపయోగిస్తున్నాయి. కోడ్‌లో పిన్ పేర్లు ఉపయోగించే సందర్భాలు మినహా, ఈ పాఠంలోని సూచనల్లో కొత్త నామకరణ విధానాన్ని ఉపయోగిస్తాం.

1. ఇప్పుడు మీరు Wio Terminalను మీ కంప్యూటర్‌కు కనెక్ట్ చేయవచ్చు.

## కెమెరాకు కనెక్ట్ అయ్యేలా పరికరాన్ని ప్రోగ్రామ్ చేయండి

జోడించిన ArduCAM కెమెరాను ఉపయోగించేలా ఇప్పుడు Wio Terminalను ప్రోగ్రామ్ చేయవచ్చు.

### పని - కెమెరాకు కనెక్ట్ అయ్యేలా పరికరాన్ని ప్రోగ్రామ్ చేయండి

1. PlatformIO ఉపయోగించి పూర్తిగా కొత్త Wio Terminal ప్రాజెక్ట్‌ను సృష్టించండి. ఈ ప్రాజెక్ట్‌కు ఈ పేరు పెట్టండి `fruit-quality-detector`. `setup` సీరియల్ పోర్ట్‌ను కాన్ఫిగర్ చేయడానికి ఫంక్షన్‌లో కోడ్‌ను జోడించండి.

1. WiFiకి కనెక్ట్ అయ్యే కోడ్‌ను జోడించి, మీ WiFi ఆధారాలను అనే ఫైల్‌లో ఉంచండి `config.h`. అవసరమైన లైబ్రరీలను `platformio.ini` ఫైల్‌కు జోడించడం మర్చిపోవద్దు.

1. ArduCam లైబ్రరీని `platformio.ini` ఫైల్ నుంచి ఇన్‌స్టాల్ చేయగల Arduino లైబ్రరీగా అందుబాటులో లేదు. బదులుగా, దాన్ని వారి GitHub పేజీ నుంచి సోర్స్ కోడ్‌గా ఇన్‌స్టాల్ చేయాలి. మీరు దీన్ని ఈ మార్గాల్లో పొందవచ్చు:

    * ఇక్కడి నుంచి రిపోజిటరీని క్లోన్ చేయడం [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * లేదా GitHubలోని రిపోజిటరీకి వెళ్లడం: [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) అక్కడి నుంచి కోడ్‌ను జిప్ ఫైల్‌గా డౌన్‌లోడ్ చేయడానికి **Code** బటన్‌ను ఉపయోగించడం

1. మీకు ఈ `ArduCAM` ఫోల్డర్ మాత్రమే అవసరం. మొత్తం ఫోల్డర్‌ను మీ ప్రాజెక్ట్‌లోని `lib` ఫోల్డర్‌లోకి కాపీ చేయండి.

    > ⚠️ మొత్తం ఫోల్డర్‌ను కాపీ చేయాలి, తద్వారా కోడ్ `lib/ArduCam`లో ఉంటుంది. కేవలం `ArduCam` ఫోల్డర్‌లోని విషయాలను `lib` ఫోల్డర్‌లోకి కాపీ చేయవద్దు; మొత్తం ఫోల్డర్‌ను కాపీ చేయండి.

1. ArduCam లైబ్రరీ కోడ్ పలు రకాల కెమెరాల కోసం పనిచేస్తుంది. మీరు ఉపయోగించాలనుకుంటున్న కెమెరా రకాన్ని కంపైలర్ ఫ్లాగ్‌లతో కాన్ఫిగర్ చేస్తారు - మీరు ఉపయోగించని కెమెరాల కోడ్‌ను తొలగించడం ద్వారా రూపొందించిన లైబ్రరీని వీలైనంత చిన్నదిగా ఉంచుతుంది. OV2640 కెమెరా కోసం లైబ్రరీని కాన్ఫిగర్ చేయడానికి, `platformio.ini` ఫైల్ చివర ఈ క్రింది వాటిని జోడించండి:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    ఇది 2 కంపైలర్ ఫ్లాగ్‌లను సెట్ చేస్తుంది:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. లో `src` అనే పేరుతో హెడర్ ఫైల్‌ను జోడించండి `camera.h`. ఇందులో కెమెరాతో కమ్యూనికేట్ చేసే కోడ్ ఉంటుంది. ఈ ఫైల్‌కు ఈ క్రింది కోడ్‌ను జోడించండి:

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

    ఇది ArduCam లైబ్రరీలను ఉపయోగించి కెమెరాను కాన్ఫిగర్ చేసే లో-లెవల్ కోడ్. అవసరమైనప్పుడు SPI బస్‌ను ఉపయోగించి చిత్రాలను వెలికితీస్తుంది. ఈ కోడ్ ArduCamకే ప్రత్యేకమైనది, కాబట్టి ప్రస్తుతానికి ఇది ఎలా పనిచేస్తుందో మీరు ఆందోళన చెందనవసరం లేదు.

1. లో `main.cpp`, కొత్త ఫైల్‌ను చేర్చడానికి మరియు కెమెరా క్లాస్ యొక్క ఇన్‌స్టాన్స్‌ను సృష్టించడానికి, ఇతర `include` స్టేట్‌మెంట్‌ల కింద ఈ క్రింది కోడ్‌ను జోడించండి:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    ఇది చిత్రాలను 640 బై 480 రిజల్యూషన్‌లో JPEGలుగా సేవ్ చేసే `Camera` ను సృష్టిస్తుంది. అధిక రిజల్యూషన్‌లకు కూడా మద్దతు ఉంది (3280x2464 వరకు)అయినప్పటికీ, ఇమేజ్ క్లాసిఫైయర్ చాలా చిన్న చిత్రాలపై పనిచేస్తుంది (227x227) కాబట్టి పెద్ద చిత్రాలను క్యాప్చర్ చేసి పంపాల్సిన అవసరం లేదు.

1. కెమెరాను సెటప్ చేయడానికి ఒక ఫంక్షన్‌ను నిర్వచిస్తూ, దీని కింద ఈ క్రింది కోడ్‌ను జోడించండి:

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

    ఈ `setupCamera` ఫంక్షన్ మొదట SPI చిప్ సెలెక్ట్ పిన్‌ను కాన్ఫిగర్ చేస్తుంది (`PIN_SPI_SS`) హైగా సెట్ చేస్తుంది; దీంతో Wio Terminal SPI కంట్రోలర్ అవుతుంది. ఆ తర్వాత ఇది I<sup>2</sup>C మరియు SPI బస్‌లను ప్రారంభిస్తుంది. చివరగా, కెమెరా సెన్సార్ సెట్టింగ్‌లను కాన్ఫిగర్ చేసే, అలాగే ప్రతిదీ సరిగ్గా కనెక్ట్ అయిందని నిర్ధారించే కెమెరా క్లాస్‌ను ప్రారంభిస్తుంది.

1. ఈ ఫంక్షన్‌ను `setup` ఫంక్షన్ చివర పిలవండి:

    ```cpp
    setupCamera();
    ```

1. ఈ కోడ్‌ను బిల్డ్ చేసి అప్‌లోడ్ చేసి, సీరియల్ మానిటర్ అవుట్‌పుట్‌ను తనిఖీ చేయండి. మీకు `Error setting up the camera!` కనిపిస్తే, ArduCamలోని సరైన పిన్‌లకు మరియు Wio Terminalలోని సరైన GPIO పిన్‌లకు అన్ని కేబుల్‌లు కనెక్ట్ అయ్యాయో, అలాగే అన్ని జంపర్ కేబుల్‌లు సరిగ్గా అమర్చబడ్డాయో నిర్ధారించడానికి వైరింగ్‌ను తనిఖీ చేయండి.

## చిత్రాన్ని క్యాప్చర్ చేయండి

బటన్ నొక్కినప్పుడు చిత్రాన్ని క్యాప్చర్ చేసేలా ఇప్పుడు Wio Terminalను ప్రోగ్రామ్ చేయవచ్చు.

### పని - చిత్రాన్ని క్యాప్చర్ చేయండి

1. మైక్రోకంట్రోలర్‌లు మీ కోడ్‌ను నిరంతరం నడుపుతాయి, కాబట్టి సెన్సార్‌కు స్పందించకుండా ఫోటో తీయడం వంటి పనిని ప్రారంభించడం సులభం కాదు. Wio Terminalలో బటన్‌లు ఉన్నాయి, కాబట్టి వాటిలో ఒకదానితో ప్రారంభమయ్యేలా కెమెరాను సెటప్ చేయవచ్చు. C బటన్‌ను కాన్ఫిగర్ చేయడానికి, `setup` ఫంక్షన్ చివర ఈ క్రింది కోడ్‌ను జోడించండి (పైభాగంలో ఉన్న మూడు బటన్‌లలో, పవర్ స్విచ్‌కు అత్యంత దగ్గరగా ఉన్న బటన్).

    ![పవర్ స్విచ్‌కు అత్యంత దగ్గరగా పైభాగంలో ఉన్న C బటన్](../../../../../translated_images/te/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    యొక్క మోడ్ `INPUT_PULLUP` ఇన్‌పుట్‌ను తప్పనిసరిగా విలోమం చేస్తుంది. ఉదాహరణకు, సాధారణంగా బటన్ నొక్కనప్పుడు తక్కువ సిగ్నల్‌ను, నొక్కినప్పుడు ఎక్కువ సిగ్నల్‌ను పంపుతుంది. దీనిని `INPUT_PULLUP`గా సెట్ చేసినప్పుడు, నొక్కనప్పుడు ఎక్కువ సిగ్నల్‌ను, నొక్కినప్పుడు తక్కువ సిగ్నల్‌ను పంపుతుంది.

1. బటన్ నొక్కినప్పుడు స్పందించడానికి, `loop` ఫంక్షన్‌కు ముందు ఖాళీ ఫంక్షన్‌ను జోడించండి:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. బటన్ నొక్కినప్పుడు, `loop` మెథడ్‌లో ఈ ఫంక్షన్‌ను పిలవండి:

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

    ఈ కీ బటన్ నొక్కబడిందో లేదో తనిఖీ చేస్తుంది. నొక్కబడి ఉంటే, `buttonPressed` ఫంక్షన్ పిలవబడుతుంది, ఆపై లూప్ 2 సెకన్ల పాటు వేచి ఉంటుంది. ఎక్కువసేపు నొక్కినప్పుడు అది రెండుసార్లు నమోదుకాకుండా, బటన్‌ను వదిలేందుకు సమయం ఇవ్వడానికే ఇది.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. కు ఈ క్రింది కోడ్‌ను జోడించండి `buttonPressed` ఫంక్షన్:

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

    ఈ కోడ్ `startCapture`ను పిలవడం ద్వారా కెమెరా క్యాప్చర్‌ను ప్రారంభిస్తుంది. మీరు డేటాను కోరినప్పుడు తిరిగి పంపే విధంగా కెమెరా హార్డ్‌వేర్ పనిచేయదు; బదులుగా క్యాప్చర్ ప్రారంభించమని సూచన పంపితే, కెమెరా నేపథ్యంలో పనిచేస్తూ చిత్రాన్ని క్యాప్చర్ చేసి JPEGగా మారుస్తుంది, ఆపై కెమెరాలోని స్థానిక బఫర్‌లో నిల్వ చేస్తుంది. తర్వాత `captureReady` పిలుపు చిత్రం క్యాప్చర్ పూర్తయిందో లేదో తనిఖీ చేస్తుంది.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. ఈ కోడ్‌ను బిల్డ్ చేసి అప్‌లోడ్ చేసి, సీరియల్ మానిటర్‌లో అవుట్‌పుట్‌ను తనిఖీ చేయండి. మీరు C బటన్‌ను నొక్కిన ప్రతిసారీ ఒక చిత్రం క్యాప్చర్ అవుతుంది, అలాగే చిత్రం పరిమాణం సీరియల్ మానిటర్‌కు పంపబడటం మీరు చూస్తారు.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    వేర్వేరు చిత్రాల పరిమాణాలు వేర్వేరుగా ఉంటాయి. అవి JPEGలుగా కుదించబడతాయి; నిర్దిష్ట రిజల్యూషన్‌లోని JPEG ఫైల్ పరిమాణం చిత్రంలో ఏమి ఉందో దానిపై ఆధారపడి ఉంటుంది.

> 💁 ఈ కోడ్‌ను [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీరు మీ Wio Terminalతో విజయవంతంగా చిత్రాలను క్యాప్చర్ చేశారు.

## ఐచ్ఛికం - SD కార్డ్ ఉపయోగించి కెమెరా చిత్రాలను ధృవీకరించండి

కెమెరా క్యాప్చర్ చేసిన చిత్రాలను చూడటానికి సులభమైన మార్గం, వాటిని Wio Terminalలోని SD కార్డ్‌కు రాసి, ఆపై మీ కంప్యూటర్‌లో చూడటం. మీ వద్ద అదనపు microSD కార్డ్, అలాగే మీ కంప్యూటర్‌లో microSD కార్డ్ సాకెట్ లేదా అడాప్టర్ ఉంటే ఈ దశను చేయండి.

Wio Terminal గరిష్ఠంగా 16GB పరిమాణం గల microSD కార్డ్‌లకు మాత్రమే మద్దతు ఇస్తుంది. మీ వద్ద అంతకంటే పెద్ద SD కార్డ్ ఉంటే, అది పనిచేయదు.

### పని - SD కార్డ్ ఉపయోగించి కెమెరా చిత్రాలను ధృవీకరించండి

1. మీ కంప్యూటర్‌లోని సంబంధిత అప్లికేషన్‌లను ఉపయోగించి microSD కార్డ్‌ను FAT32 లేదా exFATగా ఫార్మాట్ చేయండి (macOSలో Disk Utility, Windowsలో File Explorer లేదా Linuxలో కమాండ్ లైన్ సాధనాలను ఉపయోగించండి)

1. పవర్ స్విచ్‌కు కాస్త దిగువన ఉన్న సాకెట్‌లో microSD కార్డ్‌ను చొప్పించండి. క్లిక్‌ అయ్యి స్థానంలో నిలిచే వరకు పూర్తిగా లోపలికి వెళ్లిందని నిర్ధారించుకోండి; దాన్ని నెట్టడానికి వేలి గోరు లేదా సన్నని సాధనాన్ని ఉపయోగించాల్సి రావచ్చు.

1. కు ఈ క్రింది include స్టేట్‌మెంట్‌లను పైభాగంలో జోడించండి `main.cpp` ఫైల్:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. కు ముందు ఈ క్రింది ఫంక్షన్‌ను జోడించండి `setup` ఫంక్షన్:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    ఇది SPI బస్‌ను ఉపయోగించి SD కార్డ్‌ను కాన్ఫిగర్ చేస్తుంది.

1. దీన్ని `setup` ఫంక్షన్ నుంచి పిలవండి:

    ```cpp
    setupSDCard();
    ```

1. కు పైన ఈ క్రింది కోడ్‌ను జోడించండి `buttonPressed` ఫంక్షన్:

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

    ఇది ఫైల్ కౌంట్ కోసం గ్లోబల్ వేరియబుల్‌ను నిర్వచిస్తుంది. పెరుగుతున్న ఫైల్ పేర్లతో పలు చిత్రాలను క్యాప్చర్ చేయడానికి, చిత్ర ఫైల్ పేర్లలో దీన్ని ఉపయోగిస్తారు - `1.jpg`, `2.jpg` ఇలా కొనసాగుతుంది.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. ను `saveToSDCard` ఫంక్షన్ నుంచి పిలవండి. ఆ పిలుపు `buttonPressed` ఫంక్షన్‌లో ఉండాలి. ఆ పిలుపు **బఫర్‌ను తొలగించే** ముందు ఉండాలి:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. ఈ కోడ్‌ను బిల్డ్ చేసి అప్‌లోడ్ చేసి, సీరియల్ మానిటర్‌లో అవుట్‌పుట్‌ను తనిఖీ చేయండి. మీరు C బటన్‌ను నొక్కిన ప్రతిసారీ ఒక చిత్రం క్యాప్చర్ అయి SD కార్డ్‌లో సేవ్ అవుతుంది.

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

1. microSD కార్డ్‌కు విద్యుత్ సరఫరాను ఆపివేసి, దాన్ని కొద్దిగా లోపలికి నెట్టి వదలడం ద్వారా బయటకు తీయండి; అది బయటకు వస్తుంది. దీన్ని చేయడానికి సన్నని సాధనాన్ని ఉపయోగించాల్సి రావచ్చు. చిత్రాలను చూడటానికి microSD కార్డ్‌ను మీ కంప్యూటర్‌లో పెట్టండి.

    ![ArduCamతో క్యాప్చర్ చేసిన అరటిపండు చిత్రం](../../../../../translated_images/te/banana-arducam.be1b32d4267a8194.webp)

    > 💁 కెమెరా వైట్ బ్యాలెన్స్ సర్దుబాటు కావడానికి కొన్ని చిత్రాలు పట్టవచ్చు. క్యాప్చర్ చేసిన చిత్రాల రంగును బట్టి ఇది మీకు తెలుస్తుంది; మొదటి కొన్ని చిత్రాల రంగు సరిగా కనిపించకపోవచ్చు. ఈ సమస్యను పరిష్కరించడానికి, `setup` ఫంక్షన్‌లో విస్మరించే కొన్ని చిత్రాలను క్యాప్చర్ చేసేలా కోడ్‌ను మార్చవచ్చు.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->