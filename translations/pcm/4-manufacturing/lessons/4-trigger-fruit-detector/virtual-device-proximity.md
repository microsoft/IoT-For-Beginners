# Check how near something dey - Virtual IoT Hardware

For dis part of di lesson, you go add proximity sensor to your virtual IoT device, then read di distance from am.

## Hardware

Di virtual IoT device go use simulated distance sensor.

For physical IoT device, you go use sensor wey get laser ranging module to detect distance.

### Add di distance sensor to CounterFit

To use virtual distance sensor, you need add one to di CounterFit app

#### Task - add di distance sensor to CounterFit

Add di distance sensor to di CounterFit app.

1. Open di `fruit-quality-detector` code for VS Code, and make sure say di virtual environment don activate.

1. Install one extra Pip package to install CounterFit shim wey fit talk to distance sensors by simulating di [rpi-vl53l0x Pip package](https://pypi.org/project/rpi-vl53l0x/), one Python package wey dey interact with [one VL53L0X time-of-flight distance sensor](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Make sure say you dey install dis from terminal wey virtual environment don activate.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Make sure say di CounterFit web app dey run

1. Create distance sensor:

    1. For di *Create sensor* box for di *Sensors* pane, open di *Sensor type* box and select *Distance*.

    1. Leave di *Units* as `Millimeter`

    1. Dis sensor na I<sup>2</sup>C sensor, so set di address to `0x29`. If you use physical VL53L0X sensor, dem go hardcode am to dis address.

    1. Select di **Add** button to create di distance sensor

    ![Di distance sensor settings](../../../../../translated_images/pcm/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Dem go create di distance sensor and e go show for di sensors list.

    ![Di distance sensor wey dem don create](../../../../../translated_images/pcm/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Program di distance sensor

You fit program di virtual IoT device now to use di simulated distance sensor.

### Task - program di time-of-flight sensor

1. Create new file inside di `fruit-quality-detector` project wey dem call `distance-sensor.py`.

    > 💁 One easy way to simulate plenty IoT devices na to put each one inside different Python file, then run dem at di same time.

1. Start connection to CounterFit with dis code:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add dis code below am:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Dis one dey import di sensor library shim for di VL53L0X time-of-flight sensor.

1. Add dis code below am to access di sensor:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Dis code dey declare distance sensor, then e start di sensor.

1. At di end, add infinite loop to read distances:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Dis code go wait make value ready to read from di sensor, then e go print am for di console.

1. Run dis code.

    > 💁 No forget say dem call dis file `distance-sensor.py`! Make sure say you run am with Python, no be `app.py`.

1. You go see distance measurements show for di console. Change di value for CounterFit to see how e change, or use random values.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 You fit find dis code for di [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) folder.

😀 Your proximity sensor program don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->