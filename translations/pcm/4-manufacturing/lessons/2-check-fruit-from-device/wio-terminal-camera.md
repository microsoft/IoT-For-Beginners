# Capture image - Wio Terminal

For dis lesson, you go add camera to your Wio Terminal, then capture images wit am.

## Hardware

Wio Terminal need camera.

The camera wey you go use na [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Na 2 megapixel camera wey use OV2640 image sensor. E dey communicate through SPI interface to capture images, and e dey use I<sup>2</sup>C to set up the sensor.

## Connect the camera

ArduCam no get Grove socket; instead, e dey connect to both SPI and I<sup>2</sup>C buses through the GPIO pins for Wio Terminal.

### Task - connect the camera

Connect the camera.

![ArduCam sensor](../../../../../translated_images/pcm/arducam.20e4e4cbb2682965.webp)

1. You need connect the pins wey dey under ArduCam to the GPIO pins for Wio Terminal. To make am easier to find the correct pins, attach the GPIO pin sticker wey come with Wio Terminal around the pins:

    ![Wio Terminal wey get the GPIO pin sticker on top](../../../../../translated_images/pcm/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Use jumper wires make dis connections:

    | ArduCAM pin | Wio Terminal pin | Wetin e dey do                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI Chip Select                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI Controller Output, Peripheral Input |
    | MISO        | 21 (SPI_MISO)    | SPI Controller Input, peripheral Output |
    | SCK         | 23 (SPI_SCLK)    | SPI Serial Clock                        |
    | GND         | 6 (GND)          | Ground - 0V                             |
    | VCC         | 4 (5V)           | 5V power supply                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Serial Data              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Serial Clock             |

    ![Wio Terminal wey jumper wires connect to ArduCam](../../../../../translated_images/pcm/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    The GND and VCC connections dey supply 5V power to ArduCam. E dey work with 5V, unlike Grove sensors wey dey work with 3V. Dis power dey come straight from the USB-C connection wey dey power the device.

    > 💁 For the SPI connection, the pin labels on ArduCam and the Wio Terminal pin names wey code dey use still follow the old naming style. Dis lesson go use the new naming style, except when code dey use the pin names.

1. You fit now connect Wio Terminal to your computer.

## Program the device to connect to the camera

You fit now program Wio Terminal to use the ArduCAM camera wey you connect.

### Task - program the device to connect to the camera

1. Create brand-new Wio Terminal project with PlatformIO. Call the project `fruit-quality-detector`. Add code inside the `setup` function to set up the serial port.

1. Add code to connect to WiFi, and put your WiFi details inside file wey dem call `config.h`. No forget to add the libraries wey you need to the `platformio.ini` file.

1. You no fit install the ArduCam library from the `platformio.ini` file as Arduino library. Instead, you need install am from source from their GitHub page. You fit get am by either:

    * Clone the repo from [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Go to the repo for GitHub at [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) and download the code as zip from the **Code** button

1. Na only the `ArduCAM` folder from dis code you need. Copy the whole folder inside the `lib` folder for your project.

    > ⚠️ You must copy the whole folder, so the code dey inside `lib/ArduCam`. No just copy wetin dey inside the `ArduCam` folder enter the `lib` folder; copy the whole folder.

1. The ArduCam library code dey work for different camera types. You fit set the camera type wey you wan use with compiler flags - dis dey keep the built library as small as possible by removing code for cameras wey you no dey use. To set up the library for OV2640 camera, add dis to the end of the `platformio.ini` file:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Dis dey set 2 compiler flags:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Add header file inside the `src` folder wey dem call `camera.h`. Dis file go get code to communicate with the camera. Add dis code to the file:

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

    Dis na low-level code wey dey set up the camera with ArduCam libraries, and dey get the images when dem need am through the SPI bus. Dis code na only for ArduCam, so you no need worry about how e dey work for now.

1. Inside `main.cpp`, add dis code under the other `include` statements to include dis new file and create instance of the camera class:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Dis dey create `Camera` wey dey save images as JPEGs with resolution of 640 by 480. Even though e support higher resolutions (up to 3280x2464), the image classifier dey work with much smaller images (227x227) so no need to capture and send bigger images.

1. Add dis code below to define function wey go set up the camera:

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

    Dis `setupCamera` function dey start by setting the SPI chip select pin (`PIN_SPI_SS`) as high, so Wio Terminal go be the SPI controller. E go then start the I<sup>2</sup>C and SPI buses. Last, e go initialize the camera class wey dey set up the camera sensor settings and make sure say everything connect correct.

1. Call dis function for the end of the `setup` function:

    ```cpp
    setupCamera();
    ```

1. Build and upload dis code, then check wetin serial monitor show. If you see `Error setting up the camera!` then check the wiring to make sure say all cables connect the correct pins on ArduCam to the correct GPIO pins on Wio Terminal, and all jumper cables dey sit well.

## Capture an image

You fit now program Wio Terminal to capture image when person press button.

### Task - capture an image

1. Microcontrollers dey run your code all the time, so e no easy to trigger something like taking photo unless e respond to a sensor. Wio Terminal get buttons, so you fit set the camera to start when person press one of the buttons. Add dis code to the end of the `setup` function to set up the C button (one of the three buttons for the top, the one wey dey nearest to the power switch).

    ![The C button for the top wey dey nearest to the power switch](../../../../../translated_images/pcm/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    The mode of `INPUT_PULLUP` dey turn input upside down. For example, normally button go send low signal when nobody press am, and high signal when person press am. When you set am to `INPUT_PULLUP`, e go send high signal when nobody press am, and low signal when person press am.

1. Add empty function wey go respond when person press the button before the `loop` function:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Call dis function inside the `loop` method when person press the button:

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

    Dis key dey check whether person press the button. If dem press am, e go call the `buttonPressed` function, then the loop go wait for 2 seconds. Dis go give person time to release the button, so one long press no go register twice.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Add dis code to the `buttonPressed` function:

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

    Dis code go start camera capture by calling `startCapture`. Camera hardware no dey work by returning the data when you request am. Instead, you send instruction to start capturing, then the camera go work in the background to capture the image, convert am to JPEG, and store am inside local buffer for the camera itself. The `captureReady` call go then check whether image capture don finish.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Build and upload dis code, then check wetin serial monitor show. Every time you press the C button, e go capture image and show you the image size for serial monitor.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Different images go get different sizes. Dem dey compress am as JPEGs, and the size of JPEG file for one resolution dey depend on wetin dey inside the image.

> 💁 You fit find dis code inside the [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) folder.

😀 You don successfully capture images with your Wio Terminal.

## Optional - check the camera images with SD card

The easiest way to see the images wey the camera capture na to save dem to SD card inside Wio Terminal, then view dem on your computer. Do dis step if you get spare microSD card and microSD card slot for your computer, or an adapter.

Wio Terminal dey support only microSD cards wey size no pass 16GB. If your SD card bigger, e no go work.

### Task - check the camera images with SD card

1. Use the correct apps for your computer to format microSD card as FAT32 or exFAT (Disk Utility for macOS, File Explorer for Windows, or command line tools for Linux)

1. Put the microSD card inside the slot just under the power switch. Push am all the way inside until e click and stay for place. You fit need use fingernail or thin tool push am.

1. Add dis include statements for the top of the `main.cpp` file:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Add dis function before the `setup` function:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Dis dey set up the SD card through the SPI bus.

1. Call dis from the `setup` function:

    ```cpp
    setupSDCard();
    ```

1. Add dis code above the `buttonPressed` function:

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

    Dis dey define global variable for file count. Dem dey use am for image file names, so e fit capture plenty images with file names wey dey increase - `1.jpg`, `2.jpg` and so on.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Call the `saveToSDCard` function from the `buttonPressed` function. You must make the call **before** you delete the buffer:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Build and upload dis code, then check wetin serial monitor show. Every time you press the C button, e go capture image and save am to SD card.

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

1. Power off the microSD card and eject am by pushing am small inside, then release am; e go come out. You fit need use thin tool do am. Put the microSD card inside your computer to view the images.

    ![Picture of banana wey ArduCam capture](../../../../../translated_images/pcm/banana-arducam.be1b32d4267a8194.webp)

    > 💁 E fit take a few images before the camera white balance adjust. You go notice am from the color of the images wey e capture; the first few fit get wrong color. You fit work around am by changing the code to capture a few images wey the `setup` function go ignore.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->