# Add sensor - Wio Terminal

For dis part of di lesson, you go use di light sensor for your Wio Terminal.

## Hardware

Di sensor wey dis lesson dey use na a **light sensor** wey dey use a [photodiode](https://wikipedia.org/wiki/Photodiode) to change light to electrical signal. Dis na analog sensor wey dey send whole number from 0 to 1,023 to show how much light dey around, but e no match any standard unit of measurement like [lux](https://wikipedia.org/wiki/Lux).

Di light sensor dey inside di Wio Terminal, and you fit see am through di clear plastic window for di back.

![Di light sensor for di back of di Wio Terminal](../../../../../translated_images/pcm/wio-light-sensor.b1f529f3c95f5165.webp)

## Program di light sensor

You fit now program di device make e use di light sensor wey dey inside am.

### Task

Program di device.

1. Open di nightlight project wey you create for di previous part of dis assignment inside VS Code

1. Add dis line for di bottom of di `setup` function:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Dis line dey set up di pins wey dey communicate with di sensor hardware.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Delete everything wey dey inside di `loop` function.

1. Add dis code to di `loop` function wey don empty now.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Dis code dey read analog value from di `WIO_LIGHT` pin. E dey read value from 0 to 1,023 from di light sensor wey dey inside di device. E go then send dis value go di serial port, so you fit read am for di Serial Monitor while dis code dey run. `Serial.print` dey write di text without new line for di end, so each line go start with `Light value:` and end with di actual light value.

1. Add small delay of one second (1,000ms) for di end of di `loop` since e no need to check light levels all di time. Delay dey reduce how much power di device dey use.

    ```cpp
    delay(1000);
    ```

1. Connect di Wio Terminal back to your computer, then upload di new code as you do before.

1. Connect di Serial Monitor. Light values go show for di terminal. Cover and uncover di light sensor for di back of di Wio Terminal, and di values go change.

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

> 💁 You fit find dis code inside di [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) folder.

😀 You don successfully add sensor to your nightlight program!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->