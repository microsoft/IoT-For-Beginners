# Measure temperature - Virtual IoT Hardware

For dis part of di lesson, you go add temperature sensor to your virtual IoT device.

## Virtual Hardware

Di virtual IoT device go use simulated Grove Digital Humidity and Temperature sensor. Dis go make dis lab same as when you dey use Raspberry Pi with physical Grove DHT11 sensor.

Di sensor combine **temperature sensor** wit **humidity sensor**, but for dis lab na only di temperature sensor part you dey interested in. For physical IoT device, di temperature sensor go be [thermistor](https://wikipedia.org/wiki/Thermistor) wey dey measure temperature by sensing when resistance change as temperature change. Temperature sensors dey usually digital sensors wey dey convert di resistance wey dem measure to temperature for degrees Celsius (or Kelvin, or Fahrenheit).

### Add di sensors to CounterFit

To use virtual humidity and temperature sensor, you need add di two sensors to CounterFit app

#### Task - add di sensors to CounterFit

Add di humidity and temperature sensors to CounterFit app.

1. Create new Python app for your computer inside folder wey dem call `temperature-sensor` wey get one file wey dem call `app.py` and Python virtual environment, then add di CounterFit pip packages.

    > ⚠️ You fit check [di instructions to create and set up CounterFit Python project for lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Install one extra Pip package to install CounterFit shim for di DHT11 sensor. Make sure say you dey install am from terminal wey virtual environment don activate.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Make sure say di CounterFit web app dey run

1. Create humidity sensor:

    1. For di *Create sensor* box for di *Sensors* pane, open di dropdown for *Sensor type* box and choose *Humidity*.

    1. Leave di *Units* set to *Percentage*

    1. Make sure say di *Pin* set to *5*

    1. Choose di **Add** button to create humidity sensor for Pin 5

    ![Humidity sensor settings](../../../../../translated_images/pcm/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Dem go create di humidity sensor and e go show for di sensors list.

    ![Humidity sensor wey dem don create](../../../../../translated_images/pcm/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Create temperature sensor:

    1. For di *Create sensor* box for di *Sensors* pane, open di dropdown for *Sensor type* box and choose *Temperature*.

    1. Leave di *Units* set to *Celsius*

    1. Make sure say di *Pin* set to *6*

    1. Choose di **Add** button to create temperature sensor for Pin 6

    ![Temperature sensor settings](../../../../../translated_images/pcm/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Dem go create di temperature sensor and e go show for di sensors list.

    ![Temperature sensor wey dem don create](../../../../../translated_images/pcm/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Program di temperature sensor app

You fit program di temperature sensor app now with CounterFit sensors.

### Task - program di temperature sensor app

Program di temperature sensor app.

1. Make sure say di `temperature-sensor` app dey open for VS Code

1. Open di `app.py` file

1. Add di code wey dey below for top of `app.py` to connect di app to CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add di code wey dey below to di `app.py` file to import di libraries wey you need:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Di `from seeed_dht import DHT` statement dey import di `DHT` sensor class to work with virtual Grove temperature sensor using shim from di `counterfit_shims_seeed_python_dht` module.

1. Add di code wey dey below after di code wey don dey there to create instance of di class wey dey manage virtual humidity and temperature sensor:

    ```python
    sensor = DHT("11", 5)
    ```

    Dis dey declare instance of di `DHT` class wey dey manage virtual **D**igital **H**umidity and **T**emperature sensor. Di first parameter dey tell di code say di sensor wey dem dey use na virtual *DHT11* sensor. Di second parameter dey tell di code say di sensor dey connect to port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Add infinite loop after di code wey don dey there to check di temperature sensor value and print am for console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Di call to `sensor.read()` dey return tuple of humidity and temperature. Na only di temperature value you need, so dem no dey use di humidity. Dem go print di temperature value for console.

1. Add small sleep of ten seconds for di end of di `loop` because dem no need check di temperature levels all di time. Sleep dey reduce di device power use.

    ```python
    time.sleep(10)
    ```

1. From VS Code Terminal wey virtual environment don activate, run dis to run your Python app:

    ```sh
    python app.py
    ```

1. For CounterFit app, change di value of di temperature sensor wey di app go read. You fit do am for one of two ways:

    * Enter number for di *Value* box for di temperature sensor, then choose di **Set** button. Di number wey you enter go be di value wey di sensor return.

    * Tick di *Random* checkbox, then enter *Min* and *Max* value, then choose di **Set** Each time di sensor read value, e go read random number between *Min* and *Max*.

    You suppose see di values wey you set dey show for console. Change di *Value* or di *Random* settings to see di value change.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 You fit find dis code inside di [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) folder.

😀 Your temperature sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->