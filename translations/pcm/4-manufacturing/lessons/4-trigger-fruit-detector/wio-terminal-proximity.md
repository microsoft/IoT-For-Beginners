# Detect proximity - Wio Terminal

For dis part of di lesson, you go add proximity sensor to your Wio Terminal, and read distance from am.

## Hardware

Wio Terminal need proximity sensor.

Di sensor wey you go use na [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Dis sensor dey use laser ranging module to detect distance. E fit detect from 10mm reach 2000mm (1cm - 2m), and e go report values for dat range well well accurately, but e go report distances wey pass 1000mm as 8109mm.

Di laser rangefinder dey for back of di sensor, opposite side from di Grove socket.

Dis na I<sup>2</sup>C sensor.

### Connect di time of flight sensor

You fit connect di Grove time of flight sensor to di Wio Terminal.

#### Task - connect di time of flight sensor

Connect di time of flight sensor.

![One Grove time of flight sensor](../../../../../translated_images/pcm/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Put one end of Grove cable inside di socket for di time of flight sensor. E go enter only one way.

1. Make sure say Wio Terminal no connect to your computer or any oda power supply, then connect di oda end of di Grove cable to di Grove socket for di left side of Wio Terminal as you dey face di screen. Na di socket wey dey closest to di power button. Dis na combined digital and I<sup>2</sup>C socket.

![Di Grove time of flight sensor wey connect to di socket for left side](../../../../../translated_images/pcm/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. You fit connect di Wio Terminal to your computer now.

## Program di time of flight sensor

You fit program di Wio Terminal now to use di time of flight sensor wey you don connect.

### Task - program di time of flight sensor

1. Create brand-new Wio Terminal project wit PlatformIO. Call dis project `distance-sensor`. Add code inside di `setup` function to configure di serial port.

1. Add library dependency for di Seeed Grove time of flight distance sensor library to di project `platformio.ini` file:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Inside `main.cpp`, add di following below di include directives wey dey there already to declare one instance of di `Seeed_vl53l0x` class to interact wit di time of flight sensor:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Add di following to di bottom of di `setup` function to initialize di sensor:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Inside di `loop` function, read one value from di sensor:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Dis code dey initialize data structure wey e go read data enter, then e pass am to di `PerformSingleRangingMeasurement` method wey go put di distance measurement inside am.

1. Write out di distance measurement below dis, then wait for 1 second:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Build, upload and run dis code. You go fit see distance measurements wit di serial monitor. Put objects near di sensor and you go see di distance measurement:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Di rangefinder dey for back of di sensor, so make sure say you use di correct side when you dey measure distance.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pcm/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 You fit find dis code inside di [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) folder.

😀 Your proximity sensor program don work successfully!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->