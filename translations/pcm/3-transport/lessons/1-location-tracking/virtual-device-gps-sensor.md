# Read GPS data - Virtual IoT Hardware

For dis lesson, you go add GPS sensor to your virtual IoT device, then read values from am.

## Virtual Hardware

The virtual IoT device go use simulated GPS sensor wey you fit access through UART via serial port.

Real GPS sensor get antenna wey dey pick radio waves from GPS satellites, then change GPS signals to GPS data. The virtual version dey simulate this by letting you set latitude and longitude, send raw NMEA sentences, or upload GPX file wey get plenty locations wey e fit return one after another.

> 🎓 We go cover NMEA sentences later for dis lesson

### Add the sensor to CounterFit

To use virtual GPS sensor, you need add one to the CounterFit app

#### Task - add the sensor to CounterFit

Add the GPS sensor to the CounterFit app.

1. Create new Python app for your computer inside folder wey dem call `gps-sensor` with one file wey dem call `app.py` and Python virtual environment, then add the CounterFit pip packages.

    > ⚠️ You fit check [the instructions for how to create and set up CounterFit Python project for lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Install one extra Pip package wey go install CounterFit shim wey fit talk to UART-based sensors through serial connection. Make sure say you dey install am from terminal wey the virtual environment don activate.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Make sure say the CounterFit web app dey run

1. Create GPS sensor:

    1. For the *Create sensor* box for the *Sensors* pane, open the *Sensor type* box and select *UART GPS*.

    1. Leave the *Port* set am to */dev/ttyAMA0*

    1. Select the **Add** button to create GPS sensor for port `/dev/ttyAMA0`

    ![The GPS sensor settings](../../../../../translated_images/pcm/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Dem go create the GPS sensor and e go show for the sensors list.

    ![The GPS sensor wey dem create](../../../../../translated_images/pcm/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Program the GPS sensor

You fit don program the Virtual IoT device to use the virtual GPS sensor now.

### Task - program the GPS sensor

Program the GPS sensor app.

1. Make sure say the `gps-sensor` app dey open for VS Code

1. Open the `app.py` file

1. Add this code for the top of `app.py` to connect the app to CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add this code below am to import some libraries wey you need, including the library for CounterFit serial port:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    This code imports the `serial` module from the `counterfit_shims_serial` Pip package. E then connect to the `/dev/ttyAMA0` serial port - na the address of the serial port wey the virtual GPS sensor dey use for im UART port.

1. Add this code below am to read from the serial port and print the values for console:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Dem define function wey dem call `print_gps_data` wey dey print the line wey dem pass give am for the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Run this code, and make sure say you dey use another terminal from the one wey the CounterFit app dey run inside, so the CounterFit app go continue to run.

1. For the CounterFit app, change the value of the GPS sensor. You fit do am one of these ways:

    * Set the **Source** go `Lat/Lon`, then set the exact latitude, longitude and number of satellites wey dem use to get the GPS fix. E go send this value only one time, so tick the **Repeat** box to make the data repeat every second.

      ![The GPS sensor with lat lon selected](../../../../../translated_images/pcm/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Set the **Source** go `NMEA` then add some NMEA sentences inside the text box. Dem go send all these values, with 1 second delay before each new GGA (position fix) sentence fit be read.

      ![The GPS sensor with NMEA sentences set](../../../../../translated_images/pcm/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      You fit use tool like [nmeagen.org](https://www.nmeagen.org) to generate these sentences by drawing for map. Dem go send these values only one time, so tick the **Repeat** box to make the data repeat one second after dem don send everything.

    * Set the **Source** to GPX file, then upload GPX file wey get track locations. You fit download GPX files from plenty popular map and hiking sites, like [AllTrails](https://www.alltrails.com/). These files get plenty GPS locations as one trail, and the GPS sensor go return each new location every 1 second.

      ![The GPS sensor with GPX file set](../../../../../translated_images/pcm/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Dem go send these values only one time, so tick the **Repeat** box to make the data repeat one second after dem don send everything.

    Once you don set up the GPS settings, select the **Set** button to save these values to the sensor.

1. You go see the raw output from the GPS sensor, something like this:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 You fit find this code inside the [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) folder.

😀 Your GPS sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->