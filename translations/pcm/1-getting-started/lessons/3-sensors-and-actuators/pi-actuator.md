# Make nightlight - Raspberry Pi

For dis part of di lesson, you go add LED to your Raspberry Pi and use am make nightlight.

## Hardware

Di nightlight need actuator now.

Di actuator na **LED**, wey be [diode wey dey emit light](https://wikipedia.org/wiki/Light-emitting_diode) wey dey produce light wen current dey pass through am. Dis na digital actuator wey get 2 states: on and off. If you send am value of 1, di LED go turn on, and 0 go turn am off. Di LED na external Grove actuator, and you need connect am to Grove Base hat for di Raspberry Pi.

Di nightlight logic for pseudo-code be:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Connect di LED

Di Grove LED come as module wey get different LEDs, so you fit choose di color wey you like.

#### Task - connect di LED

Connect di LED.

![One Grove LED](../../../../../translated_images/pcm/grove-led.6c853be93f473cf2.webp)

1. Choose di LED wey you like pass and put di legs inside di two holes for di LED module.

    LEDs na diodes wey dey emit light, and diodes na electronic devices wey fit carry current for only one direction. Dis mean say you need connect di LED the correct way round, or e no go work.

    One leg of di LED na positive pin, and di oda one na negative pin. Di LED no round completely, and one side dey a bit flatter. Di side wey dey a bit flatter na negative pin. Wen you connect di LED to di module, make sure say di pin wey dey by di rounded side connect to di socket wey dem mark **+** wey dey for di outside of di module, and di flatter side connect to di socket wey dey nearer di middle of di module.

1. Di LED module get spin button wey you fit use control how bright e go be. First, turn am reach full brightness by turning am anti-clockwise as far as e fit go, using small Phillips head screwdriver.

1. Put one end of Grove cable inside di socket for di LED module. E fit enter only one way round.

1. Wen di Raspberry Pi dey off, connect di other end of Grove cable to di digital socket wey dem mark **D5** for di Grove Base hat wey dey attached to di Pi. Dis socket na di second one from di left, for di row of sockets wey dey beside di GPIO pins.

![Di Grove LED connect to socket D5](../../../../../translated_images/pcm/pi-led.97f1d474981dc35d.webp)

## Program di nightlight

Now you fit program di nightlight using di Grove light sensor and di Grove LED.

### Task - program di nightlight

Program di nightlight.

1. Power on di Pi and wait make e boot

1. Open di nightlight project wey you create for di previous part of dis assignment inside VS Code. You fit run am directly for di Pi or connect using di Remote SSH extension.

1. Add dis code to di `app.py` file to connect so e go import one library wey you need. Add dis for di top, under di oda `import` lines.

    ```python
    from grove.grove_led import GroveLed
    ```

    Di `from grove.grove_led import GroveLed` statement dey import di `GroveLed` from di Grove Python libraries. Dis library get code wey dey interact with Grove LED.

1. Add dis code after di `light_sensor` declaration to create one instance of di class wey dey manage di LED:

    ```python
    led = GroveLed(5)
    ```

    Di line `led = GroveLed(5)` dey create one instance of di `GroveLed` class and connect am to pin **D5** - di digital Grove pin wey di LED connect to.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Add one check inside di `while` loop, before di `time.sleep` to check di light level and turn di LED on or off:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Dis code dey check di `light` value. If e dey below 300, e call di `on` method of di `GroveLed` class. Dis method dey send digital value of 1 to di LED and turn am on. If di light value reach 300 or pass am, e call di `off` method and send digital value of 0 to di LED, to turn am off.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. From di VS Code Terminal, run dis command to run your Python app:

    ```sh
    python3 app.py
    ```

    Light values go show for di console.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Cover and uncover di light sensor. Notice say di LED go light up if di light level na 300 or less, and e go turn off wen di light level pass 300.

    > 💁 If di LED no turn on, make sure say you connect am the correct way round, and say di spin button dey set to full on.

![Di LED wey connect to di Pi dey turn on and off as di light level dey change](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 You fit find dis code inside di [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) folder.

😀 Your nightlight program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->