# Measure temperature - Raspberry Pi

For dis part of di lesson, you go add temperature sensor to your Raspberry Pi.

## Hardware

Di sensor wey you go use na [DHT11 humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), wey join 2 sensors inside one package. E dey popular well-well, and plenty sensors wey you fit buy join temperature, humidity and sometimes atmospheric pressure. Di temperature sensor part na negative temperature coefficient (NTC) thermistor, wey resistance dey reduce as temperature dey increase.

Dis na digital sensor, so e get ADC inside wey dey create digital signal wey carry temperature and humidity data wey microcontroller fit read.

### Connect di temperature sensor

You fit connect di Grove temperature sensor to di Raspberry Pi.

#### Task

Connect di temperature sensor

![One Grove temperature sensor](../../../../../translated_images/pcm/grove-dht11.07f8eafceee17004.webp)

1. Put one end of Grove cable inside di socket for di humidity and temperature sensor. E go enter only for one direction.

1. As di Raspberry Pi dey off, connect di other end of di Grove cable to di digital socket wey dem mark **D5** for di Grove Base hat wey dey attached to di Pi. Dis socket na di second one from di left, for di row of sockets beside di GPIO pins.

![Di Grove temperature sensor wey dem connect to socket A0](../../../../../translated_images/pcm/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Program di temperature sensor

Now you fit program di device to use di temperature sensor wey you don connect.

### Task

Program di device.

1. On di Pi and wait make e boot

1. Open VS Code, either directly for di Pi, or connect through di Remote SSH extension.

    > ⚠️ You fit check [di instructions for how to set up and open VS Code for lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. From di terminal, create new folder inside di `pi` users home directory wey dem call `temperature-sensor`. Create file inside dis folder wey dem call `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Open dis folder for VS Code

1. To use di temperature and humidity sensor, you need install one extra Pip package. From di Terminal for VS Code, run dis command to install di Pip package for di Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Add dis code to di `app.py` file to import di libraries wey you need:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Di `from seeed_dht import DHT` statement imports di `DHT` sensor class to work with Grove temperature sensor from di `seeed_dht` module.

1. Add dis code after di code above to create one instance of di class wey dey manage di temperature sensor:

    ```python
    sensor = DHT("11", 5)
    ```

    Dis dey declare one instance of di `DHT` class wey dey manage di **D**igital **H**umidity and **T**emperature sensor. Di first parameter dey tell di code say di sensor wey dem dey use na di *DHT11* sensor - di library wey you dey use fit also support other types of dis sensor. Di second parameter dey tell di code say dem connect di sensor to digital port `D5` for di Grove base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Add infinite loop after di code above to check di temperature sensor value again and again, then print am for di console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Di call to `sensor.read()` dey return tuple of humidity and temperature. Na only di temperature value you need, so dem no use di humidity. Then dem print di temperature value for di console.

1. Add small sleep of ten seconds for di end of di `loop` because dem no need to check di temperature levels all di time. Sleep dey reduce di device power use.

    ```python
    time.sleep(10)
    ```

1. From di VS Code Terminal, run dis command to run your Python app:

    ```sh
    python3 app.py
    ```

    You suppose see temperature values dey show for di console. Use something to warm di sensor, like press your thumb on am, or use fan to see di values change:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 You fit find dis code inside di [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) folder.

😀 Your temperature sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->