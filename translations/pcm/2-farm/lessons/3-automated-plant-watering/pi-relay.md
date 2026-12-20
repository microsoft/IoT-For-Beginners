# Make relay dey work - Raspberry Pi

For dis part of di lesson, you go add relay to your Raspberry Pi join di soil moisture sensor, and control am based on di soil moisture level.

## Hardware

Di Raspberry Pi need relay.

Di relay wey you go use na [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), relay wey dey open normally (wey mean say di output circuit dey open, or disconnected, when no signal reach di relay) wey fit handle output circuits up to 250V and 10A.

Dis na digital actuator, so e connect to digital pin for di Grove Base Hat.

### Connect di relay

You fit connect di Grove relay to di Raspberry Pi.

#### Task

Connect di relay.

![One Grove relay](../../../../../translated_images/pcm/grove-relay.d426958ca210fbd0.webp)

1. Put one end of Grove cable inside di socket for di relay. E go enter only one way.

1. As di Raspberry Pi dey off, connect di other end of di Grove cable to di digital socket wey get mark **D5** for di Grove Base Hat wey dey attached to di Pi. Dis socket na di second one from di left, for di row of sockets wey dey beside di GPIO pins. Leave di soil moisture sensor connected to di **A0** socket.

![Di Grove relay wey connect to di D5 socket, and di soil moisture sensor wey connect to di A0 socket](../../../../../translated_images/pcm/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Put di soil moisture sensor inside soil, if you never do am since di last lesson.

## Program di relay

You fit now program di Raspberry Pi make e use di relay wey you connect.

### Task

Program di device.

1. Turn on di Pi and wait make e boot

1. Open di `soil-moisture-sensor` project from di last lesson for VS Code if e never open. You go add things to dis project.

1. Add dis code below di `app.py` file, under di imports wey dey there already:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Dis statement dey import di `GroveRelay` from di Grove Python libraries to work with di Grove relay.

1. Add dis code under di declaration of di `ADC` class to create one `GroveRelay` instance:

    ```python
    relay = GroveRelay(5)
    ```

    Dis one dey create relay wey dey use pin **D5**, di digital pin wey you connect di relay to.

1. To test whether di relay dey work, add dis code to di `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Di code dey turn on di relay, wait 0.5 seconds, then turn off di relay.

1. Run di Python app. Di relay go dey turn on and off every 10 seconds, with half-second wait between when e turn on and off. You go hear di relay click as e turn on, then click as e turn off. One LED for di Grove board go light when di relay dey on, then go off when di relay dey off.

    ![Di relay dey turn on and off](../../../../../images/relay-turn-on-off.gif)

## Control di relay from soil moisture

Now wey di relay dey work, e fit respond to readings from di soil moisture sensor.

### Task

Control di relay.

1. Delete di 3 lines of code wey you add to test di relay. Replace dem with dis code:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Dis code dey check di soil moisture level from di soil moisture sensor. If e pass 450, e go turn on di relay, and turn am off when e drop below 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Run di Python app. You go see di relay turn on or off depending on di soil moisture level. Try am for dry soil, then add water.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 You fit find dis code inside di [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) folder.

😀 Your program wey dey use soil moisture sensor to control relay don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->