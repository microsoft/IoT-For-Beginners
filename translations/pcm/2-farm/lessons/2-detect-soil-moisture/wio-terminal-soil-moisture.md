# Check how wet soil dey - Wio Terminal

For dis part of di lesson, you go add capacitive soil moisture sensor to your Wio Terminal, then read di values wey e dey give.

## Hardware

Wio Terminal need capacitive soil moisture sensor.

Di sensor wey you go use na [Capacitive Soil Moisture Sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), wey dey measure how wet soil be by detecting di soil capacitance, wey be property wey dey change as soil moisture change. As soil moisture increase, di voltage dey decrease.

Dis na analog sensor, so you go connect am to analog pins for Wio Terminal, wey go use onboard ADC to create value from 0-1,023.

### Connect di soil moisture sensor

You fit connect Grove soil moisture sensor to Wio Terminal configurable analog/digital port.

#### Task - connect di soil moisture sensor

Connect di soil moisture sensor.

![One Grove soil moisture sensor](../../../../../translated_images/pcm/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Put one end of Grove cable inside di socket for di soil moisture sensor. E go enter only one way.

1. As Wio Terminal no dey connected to your computer or any oda power supply, connect di oda end of Grove cable to di Grove socket for di right-hand side of Wio Terminal as you dey look di screen. Na di socket wey far pass from di power button.

![Di Grove soil moisture sensor wey dem connect to di socket for right side](../../../../../translated_images/pcm/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Put di soil moisture sensor inside soil. E get one 'highest position line' - white line across di sensor. Put di sensor reach dis line, but no pass am.

![Di Grove soil moisture sensor inside soil](../../../../../translated_images/pcm/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. You fit connect Wio Terminal to your computer now.

## Program di soil moisture sensor

You fit program Wio Terminal now make e use di soil moisture sensor wey you don connect.

### Task - program di soil moisture sensor

Program di device.

1. Create brand new Wio Terminal project wit PlatformIO. Call dis project `soil-moisture-sensor`. Add code inside di `setup` function to set up di serial port.

    > ⚠️ You fit check [di instructions for how to create PlatformIO project for project 1, lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. No library dey for dis sensor, so you fit read from di analog pin wit di built-in Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) function. First, set di analog pin as input so e fit read values from am by adding dis to di `setup` function.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Dis one set di `A0` pin, wey be di combined analog/digital pin, as input pin wey fit read voltage.

1. Add dis to di `loop` function to read di voltage from dis pin:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Under dis code, add dis code to print di value to di serial port:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Finally, add delay of 10 seconds for di end:

    ```cpp
    delay(10000);
    ```

1. Build di code and upload am to Wio Terminal.

    > ⚠️ You fit check [di instructions for how to create PlatformIO project for project 1, lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. After you upload am, you fit monitor di soil moisture wit di serial monitor. Add small water to di soil, or remove di sensor from di soil, and check how di value dey change.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    For di example output above, you fit see say di voltage dey drop as dem dey add water.

> 💁 You fit find dis code inside di [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) folder.

😀 Your soil moisture sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->