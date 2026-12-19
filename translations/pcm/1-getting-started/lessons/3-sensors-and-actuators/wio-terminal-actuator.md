# Build nightlight - Wio Terminal

For dis lesson, you go add LED to your Wio Terminal and use am make nightlight.

## Hardware

The nightlight need actuator now.

The actuator na **LED**, one [light-emitting diode](https://wikipedia.org/wiki/Light-emitting_diode) wey dey shine light when current dey pass through am. Na digital actuator wey get 2 states: on and off. If you send value of 1, LED go turn on, and 0 go turn am off. Na external Grove actuator, and you need connect am to the Wio Terminal.

The nightlight logic for pseudo-code be:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Connect the LED

The Grove LED come as module wey get different LEDs, so you fit choose the color wey you like.

#### Task - connect the LED

Connect the LED.

![One Grove LED](../../../../../translated_images/pcm/grove-led.6c853be93f473cf2.webp)

1. Choose the LED wey you like pass, then put the legs inside the two holes for the LED module.

    LEDs na light-emitting diodes, and diodes na electronic devices wey current fit pass through only one direction. This mean say you gats connect the LED the correct way, if not e no go work.

    One leg of the LED na the positive pin, and the other one na the negative pin. The LED no round finish, and one side dey a bit flatter. The side wey flatter small na the negative pin. When you connect the LED to the module, make sure say the pin wey dey by the rounded side connect to the socket wey get mark **+** for the outside of the module, and the flatter side connect to the socket wey near the middle of the module.

1. The LED module get spin button wey you fit use control how bright e go shine. First, turn am reach the highest level by rotating am anticlockwise as far as e fit go, using small Phillips-head screwdriver.

1. Put one end of Grove cable inside the socket for the LED module. E fit enter only one way.

1. Make sure say the Wio Terminal no connect to your computer or any other power supply, then connect the other end of the Grove cable to the right-side Grove socket on the Wio Terminal as you dey look the screen. Na the socket wey farthest from the power button.

    > 💁 You fit use the right-side Grove socket with analog or digital sensors and actuators. The left-side socket na for I<sup>2</sup>C and digital sensors and actuators only. I<sup>2</sup>Dem go cover C for one later lesson.

![The Grove LED wey connect to the right-side socket](../../../../../translated_images/pcm/wio-led.265a1897e72d7f21.webp)

## Program the nightlight

You fit program the nightlight now, using the built-in light sensor and the Grove LED.

### Task - program the nightlight

Program the nightlight.

1. Open the nightlight project wey you create for the previous part of this assignment inside VS Code

1. Add this line for the bottom of the `setup` function:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    This line set up the pin wey dey communicate with the LED through the Grove port.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Add this code just before the `delay` inside the loop function:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    This code check the `light` value. If e less than 300, e send `HIGH` value to the `D0` digital pin. This `HIGH` na value of 1, wey turn on the LED. If the light value reach 300 or pass am, e send value of `LOW` 0 to the pin, wey turn off the LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Connect the Wio Terminal back to your computer, then upload the new code the same way you do before.

1. Connect the Serial Monitor. E go show light values for the terminal.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Cover and uncover the light sensor. Check how the LED go turn on if the light level na 300 or lower, and turn off when the light level pass 300.

![The LED wey connect to the WIO dey turn on and off as the light level change](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 You fit find this code inside the [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) folder.

😀 Your nightlight program work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->