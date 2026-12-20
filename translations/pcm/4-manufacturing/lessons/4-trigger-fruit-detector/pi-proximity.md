# Detect wen someting dey near - Raspberry Pi

For dis part of di lesson, you go add proximity sensor to your Raspberry Pi, and read how far e dey from am.

## Hardware

Di Raspberry Pi need proximity sensor.

Di sensor wey you go use na [Grove Time of Flight distance sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Dis sensor dey use laser ranging module to detect distance. E fit measure from 10mm reach 2000mm (1cm - 2m), and e go report values for dat range well-well. If distance pass 1000mm, e go report am as 8109mm.

Di laser rangefinder dey for di back of di sensor, for di side wey no get di Grove socket.

Dis na I<sup>2</sup>C sensor.

### Connect di time of flight sensor

You fit connect di Grove time of flight sensor to di Raspberry Pi.

#### Task - connect di time of flight sensor

Connect di time of flight sensor.

![Grove time of flight sensor](../../../../../translated_images/pcm/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Put one end of Grove cable inside di socket for di time of flight sensor. E go enter only one way.

1. As di Raspberry Pi dey off, connect di other end of di Grove cable to one of di I<sup>2</sup>C sockets wey get mark **I<sup>2</sup>C** for di Grove Base hat wey dey attached to di Pi. Dis sockets dey for di bottom row, for di side wey dey opposite di GPI pins and next to di camera cable slot.

![Di Grove time of flight sensor wey connect to di I squared C socket](../../../../../translated_images/pcm/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Program di time of flight sensor

You fit don program di Raspberry Pi now to use di time of flight sensor wey you connect.

### Task - program di time of flight sensor

Program di device.

1. Switch on di Pi and wait make e start.

1. Open di `fruit-quality-detector` code for VS Code, either directly for di Pi, or connect through di Remote SSH extension.

1. Install di rpi-vl53l0x Pip package, na Python package wey dey work with VL53L0X time-of-flight distance sensor. Use dis pip command to install am

    ```sh
    pip install rpi-vl53l0x
    ```

1. Create new file for dis project wey dem call `distance-sensor.py`.

    > 💁 One easy way to simulate plenty IoT devices na to put each one for different Python file, then run dem all at di same time.

1. Add dis code to di file:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Dis one imports di Grove I<sup>2</sup>C bus library, and sensor library for di main sensor hardware wey dey inside di Grove time of flight sensor.

1. Add dis code underneath to use di sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Dis code dey set up distance sensor wey dey use di Grove I<sup>2</sup>C bus, then e start di sensor.

1. Last, add loop wey go dey run forever to read distances:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Dis code dey wait make value ready to read from di sensor, then e print am for di console.

1. Run dis code.

    > 💁 No forget say di name of dis file na `distance-sensor.py`! Make sure say you run am with Python, no be `app.py`.

1. You go see distance measurements dey show for di console. Put objects near di sensor and you go see di distance measurement:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Di rangefinder dey for di back of di sensor, so make sure say na di correct side you dey use to measure distance.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pcm/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 You fit find dis code for di [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) folder.

😀 Your proximity sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->