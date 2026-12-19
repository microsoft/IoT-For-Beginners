# Control relay - Wio Terminal

For dis part of di lesson, you go add relay to your Wio Terminal besides di soil moisture sensor, and control am based on di moisture level for di soil.

## Hardware

Wio Terminal need relay.

Di relay wey you go use na [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), relay wey dey normally open (wey mean say di output circuit dey open, or no connect, when no signal go reach di relay) wey fit handle output circuits up to 250V and 10A.

Na digital actuator, so e dey connect to digital pins for Wio Terminal. Di combined analog/digital port don already dey use by di soil moisture sensor, so dis one go plug into di oda port, wey be combined I<sub>2</sub>C and digital port.

### Connect di relay

You fit connect di Grove relay to di digital port for Wio Terminal.

#### Task

Connect di relay.

![One Grove relay](../../../../../translated_images/pcm/grove-relay.d426958ca210fbd0.webp)

1. Put one end of Grove cable inside di socket for di relay. E go enter only one way.

1. As Wio Terminal no dey connect to your computer or any oda power supply, connect di oda end of di Grove cable to di Grove socket for di left side of Wio Terminal as you dey look di screen. Leave di soil moisture sensor connected to di socket for di right side.

![Di Grove relay wey connect to di socket for di left side, and di soil moisture sensor wey connect to di socket for di right side](../../../../../translated_images/pcm/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Put di soil moisture sensor inside soil, if you never do am for di last lesson.

## Control di relay with program

You fit now program Wio Terminal to use di relay wey you connect.

### Task

Program di device.

1. Open di `soil-moisture-sensor` project from di last lesson for VS Code if e never open. You go add things to dis project.

2. No library dey for dis actuator - na digital actuator wey high or low signal dey control. To turn am on, send high signal go di pin (3.3V), to turn am off, send low signal (0V). You fit do dis with di Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) function. Start by adding di following to di bottom of di `setup` function to set di combined I<sub>2</sub>C/digital port as output pin to send voltage go di relay:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` na di port number for di combined I<sub>2</sub>C/digital port.

1. To test say di relay dey work, add di following to di `loop` function, under di last `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Di code dey write high signal go di pin wey di relay connect to, to turn am on, then e wait 500ms (half second), den e write low signal to turn di relay off.

1. Build and upload di code go di Wio Terminal.

1. Afta you upload am, di relay go turn on and off every 10 seconds, with half-second delay between turning am on and off. You go hear di relay click on, den click off. LED for di Grove board go light when di relay dey on, den e go off when di relay dey off.

    ![Di relay dey turn on and off](../../../../../images/relay-turn-on-off.gif)

## Control di relay from soil moisture

Now wey di relay dey work, you fit control am based on readings from di soil moisture sensor.

### Task

Control di relay.

1. Delete di 3 lines of code wey you add to test di relay. Replace dem with dis code:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Dis code dey check di soil moisture level from di soil moisture sensor. If e pass 450, e go turn on di relay, and e go turn am off when e drop below 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Build and upload di code go di Wio Terminal.

1. Check di device with di serial monitor. You go see di relay turn on or off depending on di soil moisture level. Try am for dry soil, den add water.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 You fit find dis code inside di [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) folder.

😀 Your program wey use soil moisture sensor to control relay don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->