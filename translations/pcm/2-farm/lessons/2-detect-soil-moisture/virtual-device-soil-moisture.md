# Measure how wet soil be - Virtual IoT Hardware

For this part of the lesson, you go add capacitive soil moisture sensor to your virtual IoT device, and read values from am.

## Virtual Hardware

The virtual IoT device go use simulated Grove capacitive soil moisture sensor. This go make this lab be the same as when you dey use Raspberry Pi with real Grove capacitive soil moisture sensor.

For real IoT device, the soil moisture sensor go be capacitive sensor wey dey measure how wet soil be by detecting the capacitance of the soil, one property wey dey change as the soil moisture dey change. As the soil moisture dey increase, the voltage dey reduce.

Na analog sensor, so e dey use simulated 10-bit ADC to report value from 1-1,023.

### Add soil moisture sensor to CounterFit

To use virtual soil moisture sensor, you need add am to the CounterFit app

#### Task - Add soil moisture sensor to CounterFit

Add soil moisture sensor to the CounterFit app.

1. Create new Python app for your computer inside folder wey dem call `soil-moisture-sensor` wey get one file wey dem call `app.py` and Python virtual environment, then add the CounterFit pip packages.

    > ⚠️ You fit check [the instructions for how to create and set up CounterFit Python project for lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Make sure say CounterFit web app dey run

1. Create soil moisture sensor:

    1. For the *Create sensor* box inside the *Sensors* pane, open the *Sensor type* box and select *Soil Moisture*.

    1. Leave the *Units* as *NoUnits*

    1. Make sure say the *Pin* set to *0*

    1. Select the **Add** button to create the *Soil Moisture* sensor for Pin 0

    ![The soil moisture sensor settings](../../../../../translated_images/pcm/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Dem go create the soil moisture sensor, and e go show for the sensors list.

    ![The soil moisture sensor wey dem create](../../../../../translated_images/pcm/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Program soil moisture sensor app

You fit now program the soil moisture sensor app with the CounterFit sensors.

### Task - program soil moisture sensor app

Program the soil moisture sensor app.

1. Make sure say the `soil-moisture-sensor` app dey open for VS Code

1. Open the `app.py` file

1. Add this code for the top of `app.py` to connect the app to CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add this code to the `app.py` file to import some libraries wey you need:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    The `import time` statement dey import the `time` module wey dem go use later for this assignment.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Add this code under this one to create one instance of the `ADC` class:

    ```python
    adc = ADC()
    ```

1. Add infinite loop wey go read from this ADC for pin 0 and write the result for the console. This loop fit then sleep for 10 seconds between each reading.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. For the CounterFit app, change the soil moisture sensor value wey the app go read. You fit do this for one of two ways:

    * Enter number inside the *Value* box for the soil moisture sensor, then select the **Set** button. The number wey you enter go be the value wey the sensor return.

    * Tick the *Random* checkbox, and enter *Min* and *Max* value, then select the **Set** button. Every time the sensor read value, e go read random number between *Min* and *Max*.

1. Run the Python app. You go see the soil moisture measurements wey dem write for the console. Change the *Value* or the *Random* settings to see how the value dey change.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 You fit find this code inside the [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) folder.

😀 Your soil moisture sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->