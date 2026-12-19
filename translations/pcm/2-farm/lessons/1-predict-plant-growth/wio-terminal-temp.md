# Pimo tempechà - Wio Terminal

For dis part of di lesson, you go add temperature sensor to your Wio Terminal, then read temperature values from am.

## Hardware

Wio Terminal need temperature sensor.

Di sensor wey you go use na [DHT11 humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), wey combine 2 sensors for one package. Dis one dey popular well-well, and plenty sensors wey dem dey sell combine temperature, humidity and sometimes atmospheric pressure. Di temperature sensor part na negative temperature coefficient (NTC) thermistor, wey be thermistor wey resistance dey reduce as temperature dey increase.

Na digital sensor, so e get ADC inside wey dey create digital signal wey carry temperature and humidity data wey microcontroller fit read.

### Connect di temperature sensor

You fit connect di Grove temperature sensor to di digital port for Wio Terminal.

#### Task - connect di temperature sensor

Connect di temperature sensor.

![One Grove temperature sensor](../../../../../translated_images/pcm/grove-dht11.07f8eafceee17004.webp)

1. Put one end of Grove cable inside di socket for di humidity and temperature sensor. E go enter only one way.

1. As Wio Terminal no dey connected to your computer or any other power supply, connect di other end of di Grove cable to di Grove socket for di right-hand side of Wio Terminal as you dey face di screen. Na di socket wey dey farthest from di power button.

![Di Grove temperature sensor wey dem connect to di socket for right side](../../../../../translated_images/pcm/wio-temperature-sensor.2934928f38c7f79a.webp)

## Program di temperature sensor

You fit program Wio Terminal now to use di temperature sensor wey you don connect.

### Task: program di temperature sensor

Program di device.

1. Create brand-new Wio Terminal project with PlatformIO. Call dis project `temperature-sensor`. Add code inside di `setup` function to configure di serial port.

    > ⚠️ You fit check [di instructions to create PlatformIO project for project 1, lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Add library dependency for di Seeed Grove Humidity and Temperature sensor library to di project `platformio.ini` file:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ You fit check [di instructions to add libraries to PlatformIO project for project 1, lesson 4 if you need am](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Add di following `#include` directives for di top of di file, under di ones wey dey there already `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Dis code import files wey you need to work with di sensor. Di `DHT.h` header file get di code for di sensor itself, and if you add di `SPI.h` header, e go make sure say di code wey you need to communicate with di sensor dey linked in when dem compile di app.

1. Before di`setup` function, declare di DHT sensor:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Dis one dey declare one instance of di `DHT` class wey dey manage di **D**igital **H**umidity and **T**emperature sensor. Dem connect am to port `D0`, di Grove socket for di right-hand side of Wio Terminal. Di second parameter dey tell di code which sensor dem dey use, wey be di *DHT11* sensor - di library wey you dey use support other versions of dis sensor too.

1. Inside di `setup` function, add code to set up di serial connection:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. For di end of di `setup` function, after di last `delay`, add call to start di DHT sensor:

    ```cpp
    dht.begin();
    ```

1. Inside di `loop` function, add code to call di sensor and print di temperature to di serial port:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Dis code dey declare empty array wey get 2 floats, then e pass am to di call to `readTempAndHumidity` for di `DHT` instance. Dis call dey put 2 values inside di array - humidity go inside di 0th item for di array (remember say for C++ arrays start from 0, so di 0th item na di 'first' item for di array), and temperature go inside di 1st item.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Build di code and upload am to Wio Terminal.

    > ⚠️ You fit check [di instructions to create PlatformIO project for project 1, lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. After you upload am, you fit check di temperature with di serial monitor:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 You fit find dis code inside di [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) folder.

😀 Your temperature sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->