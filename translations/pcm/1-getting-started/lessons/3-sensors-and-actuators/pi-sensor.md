# Make nightlight - Raspberry Pi

For dis part of di lesson, you go add light sensor to your Raspberry Pi.

## Hardware

Di sensor wey dem use for dis lesson na **light sensor** wey dey use [photodiode](https://wikipedia.org/wiki/Photodiode) to change light enter electrical signal. Dis na analog sensor wey dey send integer value from 0 to 1,000 to show how much light dey, but e no match any standard unit of measurement like [lux](https://wikipedia.org/wiki/Lux).

Di light sensor na external Grove sensor, and you need connect am to di Grove Base hat for di Raspberry Pi.

### Connect di light sensor

You need connect di Grove light sensor wey dem dey use to detect how bright di light be to di Raspberry Pi.

#### Task - connect di light sensor

Connect di light sensor

![One Grove light sensor](../../../../../translated_images/pcm/grove-light-sensor.b8127b7c434e632d.webp)

1. Put one end of Grove cable inside di socket for di light sensor module. E go enter only one way.

1. As di Raspberry Pi dey off, connect di other end of di Grove cable to di analog socket wey dem mark **A0** for di Grove Base hat wey dey attached to di Pi. Dis socket na di second one from di right, for di row of sockets wey dey beside di GPIO pins.

![Di Grove light sensor wey dem connect to socket A0](../../../../../translated_images/pcm/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Program di light sensor

You fit program di device now using di Grove light sensor.

### Task - program di light sensor

Program di device.

1. On di Pi and wait make e boot

1. Open di nightlight project wey you create for di previous part of dis assignment inside VS Code, either make e dey run directly for di Pi or connect am using di Remote SSH extension.

1. Open di `app.py` file and comot all di code wey dey inside am

1. Add dis code to di `app.py` file to import some libraries wey you need:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Di `import time` statement dey import di `time` module wey you go use later for dis assignment.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Add dis code after di code wey dey above to create one instance of di class wey dey manage di light sensor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Di line `light_sensor = GroveLightSensor(0)` dey create one instance of di `GroveLightSensor` class wey connect to pin **A0** — di analog Grove pin wey di light sensor connect to.

1. Add one infinite loop after di code wey dey above to check di light sensor value and print am for di console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Dis go read di current light level for scale of 0-1,023 using di `light` property of di `GroveLightSensor` class. Dis property dey read di analog value from di pin. Then e go print dis value for di console.

1. Add small one-second sleep for di end of di `loop` because dem no need check di light levels all di time. Sleep dey reduce how much power di device dey use.

    ```python
    time.sleep(1)
    ```

1. From di VS Code Terminal, run dis one to run your Python app:

    ```sh
    python3 app.py
    ```

    Light values go show for di console. Cover and uncover di light sensor, and di values go change:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 You fit find dis code for di [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) folder.

😀 You don successfully add sensor to your nightlight program!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->