# Build one nightlight - Virtual IoT Hardware

For dis part of di lesson, you go add LED to your virtual IoT device and use am make nightlight.

## Virtual Hardware

Di nightlight need one actuator, wey you go create for di CounterFit app.

Di actuator na **LED**. For real IoT device, e go be [diode wey dey emit light](https://wikipedia.org/wiki/Light-emitting_diode) wey dey produce light wen current dey pass through am. Na digital actuator wey get 2 states: on and off. If you send value of 1, di LED go on; if you send 0, e go off.

Di nightlight logic for pseudo-code be:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Add di actuator to CounterFit

To use virtual LED, you need to add am to di CounterFit app

#### Task - add di actuator to CounterFit

Add di LED to di CounterFit app.

1. Make sure say di CounterFit web app wey you use for di previous part of dis assignment still dey run. If e no dey run, start am and add di light sensor again.

1. Create LED:

    1. For di *Create actuator* box for di *Actuator* pane, open di dropdown for *Actuator type* box and select *LED*.

    1. Set di *Pin* to *5*

    1. Select di **Add** button to create di LED for Pin 5

    ![Di LED settings](../../../../../translated_images/pcm/counterfit-create-led.ba9db1c9b8c622a6.webp)

    Dem go create di LED and e go show for di actuators list.

    ![Di LED wey dem create](../../../../../translated_images/pcm/counterfit-led.c0ab02de6d256ad8.webp)

    After dem don create di LED, you fit change di colour with di *Color* picker. Select di **Set** button to change di colour after you don select am.

### Program di nightlight

You fit don program di nightlight now with di CounterFit light sensor and LED.

#### Task - program di nightlight

Program di nightlight.

1. Open di nightlight project for VS Code wey you create for di previous part of dis assignment. If e necessary, stop and create di terminal again to make sure say e dey run with di virtual environment.

1. Open di `app.py` file

1. Add dis code to di `app.py` file to connect and import library wey you need. Add dis for di top, under di other `import` lines.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Di `from counterfit_shims_grove.grove_led import GroveLed` statement dey import di `GroveLed` from di CounterFit Grove shim Python libraries. Dis library get code wey dey interact with LED wey dem create for di CounterFit app.

1. Add dis code after di `light_sensor` declaration to create instance of di class wey dey control di LED:

    ```python
    led = GroveLed(5)
    ```

    Di line `led = GroveLed(5)` dey create instance of di `GroveLed` class wey dey connect to pin **5** - di CounterFit Grove pin wey di LED connect to.

1. Add check inside di `while` loop, before di `time.sleep` to check di light level and turn di LED on or off:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Dis code dey check di `light` value. If e less than 300, e dey call di `on` method for di `GroveLed` class wey dey send digital value of 1 to di LED to turn am on. If di light value na 300 or more, e dey call di `off` method, wey dey send digital value of 0 to di LED to turn am off.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. For di VS Code Terminal, run dis command to run your Python app:

    ```sh
    python3 app.py
    ```

    Light values go show for di console.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Change di *Value* or di *Random* settings to make di light level go above and below 300. Di LED go turn on and off.

![Di LED for di CounterFit app dey turn on and off as di light level dey change](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 You fit find dis code for di [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) folder.

😀 Your nightlight program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->