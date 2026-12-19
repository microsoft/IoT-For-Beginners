# Control relay - Virtual IoT Hardware

For dis part of di lesson, you go add relay to your virtual IoT device join di soil moisture sensor, and control am based on di soil moisture level.

## Virtual Hardware

Di virtual IoT device go use simulated Grove relay. Dis go make dis lab work di same way as when you use Raspberry Pi with physical Grove relay.

For physical IoT device, di relay go be normally-open relay (wey mean say di output circuit dey open, or disconnected when no signal dey go to di relay). Relay like dis fit handle output circuits up to 250V and 10A.

### Add di relay to CounterFit

To use virtual relay, you need add am to di CounterFit app

#### Task

Add di relay to di CounterFit app.

1. Open di `soil-moisture-sensor` project from di last lesson for VS Code if e never open. You go dey add to dis project.

1. Make sure say di CounterFit web app dey run

1. Create relay:

    1. For di *Create actuator* box inside di *Actuators* pane, open di dropdown for *Actuator type* box and select *Relay*.

    1. Set di *Pin* to *5*

    1. Select di **Add** button to create di relay for Pin 5

    ![Di relay settings](../../../../../translated_images/pcm/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Dem go create di relay and e go show for di actuators list.

    ![Di relay wey dem create](../../../../../translated_images/pcm/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Program di relay

Now dem fit program di soil moisture sensor app to use di virtual relay.

### Task

Program di virtual device.

1. Open di `soil-moisture-sensor` project from di last lesson for VS Code if e never open. You go dey add to dis project.

1. Add dis code to di `app.py` file under di imports wey dey already:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Dis statement dey import di `GroveRelay` from di Grove Python shim libraries to work with di virtual Grove relay.

1. Add dis code under di declaration of di `ADC` class to create `GroveRelay` instance:

    ```python
    relay = GroveRelay(5)
    ```

    Dis one dey create relay using pin **5**, di pin wey you connect di relay to.

1. To test say di relay dey work, add dis code to di `while True:` loop:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Di code go turn di relay on, wait 0.5 seconds, then turn di relay off.

1. Run di Python app. Di relay go turn on and off every 10 seconds, with half-second wait between when e turn on and off. You go see di virtual relay for di CounterFit app close and open as di relay dey turn on and off.

    ![Di virtual relay dey turn on and off](../../../../../images/virtual-relay-turn-on-off.gif)

## Control di relay from soil moisture

Now wey di relay dey work, dem fit control am based on wetin di soil moisture readings show.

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

    Dis code dey check di soil moisture level from di soil moisture sensor. If e pass 450, e go turn on di relay, and turn am off if e go below 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Run di Python app. You go see di relay turn on or off depending on di soil moisture levels. Change di *Value* or di *Random* settings for di soil moisture sensor to see di value change.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 You fit find dis code inside di [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) folder.

😀 Your program wey dey use virtual soil moisture sensor to control relay don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->