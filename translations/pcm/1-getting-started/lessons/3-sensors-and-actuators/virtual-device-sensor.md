# Bikó nightlight - Virtual IoT Hardware

For dis part of di lesson, you go add light sensor to your virtual IoT device.

## Virtual Hardware

Di nightlight need one sensor, wey you go create for di CounterFit app.

Di sensor na **sensor wey dey detect light**. For real IoT device, e go be [photodiode](https://wikipedia.org/wiki/Photodiode) wey dey change light to electrical signal. Light sensors na analog sensors wey dey send integer value wey show how much light dey, but e no match any standard unit of measurement like [lux](https://wikipedia.org/wiki/Lux).

### Add sensors to CounterFit

To use virtual light sensor, you need add am to di CounterFit app

#### Task - add di sensors to CounterFit

Add di light sensor to di CounterFit app.

1. Make sure say di CounterFit web app wey you use for di previous part of dis assignment still dey run. If e no dey run, start am.

1. Create light sensor:

    1. For di *Create sensor* box for di *Sensors* panel, open di *Sensor type* box and select *Light*.

    1. Leave di *Units* set to *NoUnits*

    1. Make sure say di *Pin* set to *0*

    1. Select di **Add** button to create di light sensor for Pin 0

    ![Di light sensor settings](../../../../../translated_images/pcm/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Dem go create di light sensor and e go show for di sensors list.

    ![Di light sensor wey dem create](../../../../../translated_images/pcm/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Program di light sensor

Now you fit program di device to use di light sensor wey dey inside am.

### Task - program di light sensor

Program di device.

1. Open di nightlight project wey you create for di previous part of dis assignment inside VS Code. If e need am, stop and create di terminal again to make sure say e dey use di virtual environment.

1. Open di `app.py` file

1. Add dis code for di beginning of di `app.py` file along with di oda `import` statements to connect to import some libraries wey you need:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Di `import time` statement dey import di Python `time` module wey you go use later for dis assignment.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Add dis code for di end of di file to create instances of classes wey dey manage di light sensor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Di line `light_sensor = GroveLightSensor(0)` dey create instance of di `GroveLightSensor` class wey dey connect to pin **0** - di CounterFit Grove pin wey di light sensor connect to.

1. Add loop wey no get end after di code wey dey above, to check di light sensor value and print am for di console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Dis go read di current light level using di `light` property of di `GroveLightSensor` class. Dis property dey read di analog value from di pin. Then e go print dis value for di console.

1. Add small one-second sleep for di end of di `while` loop, because e no need to check light levels all di time. Sleep dey reduce di device power use.

    ```python
    time.sleep(1)
    ```

1. For di VS Code Terminal, run dis to start your Python app:

    ```sh
    python3 app.py
    ```

    Light values go show for di console. At first, dis value go be 0.

1. For di CounterFit app, change di light sensor value wey di app go read. You fit do am in one of two ways:

    * Enter number inside di *Value* box for di light sensor, then select di **Set** button. Di number wey you enter go be di value wey di sensor return.

    * Tick di *Random* checkbox, and enter *Min* and *Max* value, then select di **Set** button. Each time di sensor read value, e go read random number between *Min* and *Max*.

    Di values wey you set go show for di console. Change di *Value* or di *Random* settings to make di value change.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 You fit find dis code for di [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) folder.

😀 Your nightlight program work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->