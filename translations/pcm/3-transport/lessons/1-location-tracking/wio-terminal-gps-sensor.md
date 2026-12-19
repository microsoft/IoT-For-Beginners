# Read GPS data - Wio Terminal

For this part of the lesson, you go add GPS sensor to your Wio Terminal, then read di values wey e dey send.

## Hardware

Wio Terminal need GPS sensor.

Di sensor wey you go use na [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Dis sensor fit connect to plenty GPS systems so e go get fast and accurate location. Di sensor get 2 parts - di main electronics and one outside antenna wey thin wire connect to am, to pick radio waves from satellites.

Na UART sensor be dis, so e dey send GPS data through UART.

### Connect di GPS sensor

You fit connect di Grove GPS sensor to Wio Terminal.

#### Task - connect di GPS sensor

Connect di GPS sensor.

![One Grove GPS sensor](../../../../../translated_images/pcm/grove-gps-sensor.247943bf69b03f0d.webp)

1. Put one end of Grove cable inside di socket for di GPS sensor. E go enter only for one direction.

1. Make sure say Wio Terminal no connect to your computer or any oda power supply, then connect di other end of di Grove cable to di Grove socket for di left side of Wio Terminal as you dey face di screen. Na di socket wey dey near di power button pass.

    ![Di Grove GPS sensor don connect to di socket for di left side](../../../../../translated_images/pcm/wio-gps-sensor.19fd52b81ce58095.webp)

1. Position di GPS sensor so di antenna wey dey attached to am fit see sky - e better make you put am near open window or outside. E go easier for di sensor to get clear signal if nothing dey block di antenna.

1. You fit connect Wio Terminal to your computer now.

1. Di GPS sensor get 2 LEDs - blue LED wey dey flash when e dey send data, and green LED wey dey flash every second when e dey receive data from satellites. Make sure say di blue LED dey flash when you power on Wio Terminal. After some minutes, di green LED go flash - if e no flash, you fit need reposition di antenna.

## Program di GPS sensor

You fit program Wio Terminal now to use di GPS sensor wey you don attach.

### Task - program di GPS sensor

Program di device.

1. Create brand-new Wio Terminal project with PlatformIO. Call di project `gps-sensor`. Add code inside di `setup` function to set up di serial port.

1. Add dis include directive for di top of di `main.cpp` file. Dis go include header file wey get functions to set up di Grove port for di left side for UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Under dis, add dis line of code to declare serial port connection to di UART port:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. You need add some code to redirect some internal signal handlers go this serial port. Add dis code under di `Serial3` declaration:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Inside di `setup` function under di place wey di `Serial` port dey configured, set up di UART serial port with dis code:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Under dis code inside di `setup` function, add dis code to connect di Grove pin to di serial port:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Add dis function before di `loop` function to send GPS data go di serial monitor:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Inside di `loop` function, add dis code to read from di UART serial port and print di output for di serial monitor:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Dis code dey read from di UART serial port. Di `readStringUntil` function dey read reach terminator character, for dis case, na new line. Dis go read one complete NMEA sentence (New line character dey end NMEA sentences). As long as e still dey possible to read data from di UART serial port, e go read am and send am go serial monitor through di `printGPSData` function. Once e no fit read any more data, di `loop` dey wait for 1 second (1,000ms).

1. Build and upload di code go Wio Terminal.

1. After you don upload am, you fit monitor di GPS data with serial monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 You fit find dis code inside di [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) folder.

😀 Your GPS sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->