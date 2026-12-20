# Measure how soil dey wet - Raspberry Pi

For dis part of di lesson, you go add capacitive soil moisture sensor to your Raspberry Pi, and read values from am.

## Hardware

Di Raspberry Pi need capacitive soil moisture sensor.

Di sensor wey you go use na [Capacitive Soil Moisture Sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), wey dey measure how wet soil dey by detecting di capacitance of di soil, one property wey dey change as di soil moisture dey change. As di soil moisture increase, di voltage go decrease.

Dis na analog sensor, so e dey use analog pin, and di 10-bit ADC inside di Grove Base Hat on di Pi to change di voltage to digital signal from 1-1,023. Dem go then send am through I<sup>2</sup>C by di GPIO pins on di Pi.

### Connect di soil moisture sensor

You fit connect di Grove soil moisture sensor to di Raspberry Pi.

#### Task - connect di soil moisture sensor

Connect di soil moisture sensor.

![One Grove soil moisture sensor](../../../../../translated_images/pcm/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Put one end of Grove cable inside di socket for di soil moisture sensor. E go enter only one way.

1. As di Raspberry Pi dey off, connect di other end of di Grove cable to di analog socket wey dem mark **A0** on di Grove Base hat wey dey attached to di Pi. Dis socket na di second one from di right, for di row of sockets wey dey next to di GPIO pins.

![Di Grove soil moisture sensor wey dem connect to di A0 socket](../../../../../translated_images/pcm/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Put di soil moisture sensor inside soil. E get 'highest position line' - one white line wey cross di sensor. Put di sensor reach dis line, but no pass am.

![Di Grove soil moisture sensor inside soil](../../../../../translated_images/pcm/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Program di soil moisture sensor

You fit program di Raspberry Pi now to use di soil moisture sensor wey you connect.

### Task - program di soil moisture sensor

Program di device.

1. On di Pi and wait make e boot

1. Open VS Code, either directly for di Pi, or connect through di Remote SSH extension.

    > ⚠️ You fit check [di instructions to set up and launch VS Code for nightlight - lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. From di terminal, create new folder for di `pi` users home directory wey dem call `soil-moisture-sensor`. Create file inside dis folder wey dem call `app.py`.

1. Open dis folder for VS Code

1. Add dis code to di `app.py` file to import some libraries wey you need:

    ```python
    import time
    from grove.adc import ADC
    ```

    Di `import time` statement dey import di `time` module wey dem go use later for dis assignment.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Add dis code underneath to create one instance of di `ADC` class:

    ```python
    adc = ADC()
    ```

1. Add infinite loop wey dey read from dis ADC on di A0 pin, and write di result to di console. After each read, di loop fit sleep for 10 seconds.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Run di Python app. You go see di soil moisture measurements wey dem write to di console. Add small water to di soil, or remove di sensor from di soil, and see how di value dey change.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    For di example output wey dey above, you fit see di voltage drop as dem dey add water.

> 💁 You fit find dis code inside di [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) folder.

😀 Your soil moisture sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->