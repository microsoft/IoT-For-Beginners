# Basahin ang data ng GPS - Virtual IoT Hardware

Sa bahaging ito ng aralin, magdaragdag ka ng GPS sensor sa iyong virtual na IoT device at babasahin ang mga value mula rito.

## Virtual Hardware

Gagamit ang virtual na IoT device ng ginayang GPS sensor na maa-access sa pamamagitan ng UART sa isang serial port.

May antenna ang pisikal na GPS sensor para sumagap ng mga radio wave mula sa mga GPS satellite at gawing GPS data ang mga signal ng GPS. Ginagaya ito ng virtual na bersyon sa pamamagitan ng pagpapahintulot sa iyong magtakda ng latitude at longitude, magpadala ng mga raw NMEA sentence, o mag-upload ng GPX file na may maraming lokasyong maaaring ibalik nang sunud-sunod.

> 🎓 Tatalakayin ang mga NMEA sentence sa susunod na bahagi ng araling ito

### Idagdag ang sensor sa CounterFit

Para gumamit ng virtual na GPS sensor, kailangan mong magdagdag nito sa CounterFit app

#### Gawain - idagdag ang sensor sa CounterFit

Idagdag ang GPS sensor sa CounterFit app.

1. Gumawa ng bagong Python app sa iyong computer sa isang folder na tinatawag na `gps-sensor` na may iisang file na tinatawag na `app.py` at isang Python virtual environment, at idagdag ang mga pip package ng CounterFit.

    > ⚠️ Maaari kang sumangguni sa [mga tagubilin sa paggawa at pag-set up ng CounterFit Python project sa aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Mag-install ng karagdagang Pip package para makapag-install ng CounterFit shim na kayang makipag-ugnayan sa mga sensor na gumagamit ng UART sa pamamagitan ng serial connection. Tiyaking ini-install mo ito mula sa terminal na aktibo ang virtual environment.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Tiyaking tumatakbo ang CounterFit web app

1. Gumawa ng GPS sensor:

    1. Sa *Create sensor* kahon sa *Sensors* pane, buksan ang dropdown ng *Sensor type* kahon at piliin ang *UART GPS*.

    1. Iwanang *Port* nakatakda sa */dev/ttyAMA0*

    1. Piliin ang **Add** button para gawin ang GPS sensor sa port `/dev/ttyAMA0`

    ![Mga setting ng GPS sensor](../../../../../translated_images/tl/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Gagawin ang GPS sensor at lalabas ito sa listahan ng mga sensor.

    ![Ginawang GPS sensor](../../../../../translated_images/tl/counterfit-gps-sensor.3fbb15af0a536756.webp)

## I-program ang GPS sensor

Maaari nang i-program ang Virtual IoT device para gamitin ang virtual na GPS sensor.

### Gawain - i-program ang GPS sensor

I-program ang GPS sensor app.

1. Tiyaking nakabukas ang `gps-sensor` app sa VS Code

1. Buksan ang `app.py` file

1. Idagdag ang sumusunod na code sa itaas ng `app.py` para ikonekta ang app sa CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Idagdag ang sumusunod na code sa ibaba nito para i-import ang ilang kinakailangang library, kabilang ang library para sa CounterFit serial port:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Ini-import ng code na ito ang `serial` module mula sa `counterfit_shims_serial` Pip package. Pagkatapos, kumokonekta ito sa `/dev/ttyAMA0` serial port—ito ang address ng serial port na ginagamit ng virtual na GPS sensor para sa UART port nito.

1. Idagdag ang sumusunod na code sa ibaba nito para magbasa mula sa serial port at mag-print ng mga value sa console:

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

    Isang function na tinatawag na `print_gps_data` ang itinatakda para i-print sa console ang linyang ipinasa rito.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Patakbuhin ang code na ito gamit ang ibang terminal kaysa sa ginagamit ng CounterFit app, para patuloy na tumakbo ang CounterFit app.

1. Sa CounterFit app, palitan ang value ng GPS sensor. Magagawa mo ito sa isa sa mga paraang ito:

    * Itakda ang **Source** sa `Lat/Lon`, at magtakda ng partikular na latitude, longitude at bilang ng mga satellite na ginamit para makuha ang GPS fix. Isang beses lang ipapadala ang value na ito, kaya lagyan ng tsek ang **Repeat** kahon para maulit ang pagpapadala ng data kada segundo.

      ![GPS sensor na pinili ang lat lon](../../../../../translated_images/tl/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Itakda ang **Source** sa `NMEA` at magdagdag ng ilang NMEA sentence sa text box. Ipapadala ang lahat ng value na ito, na may 1 segundong pagkaantala bago mabasa ang bawat bagong GGA (ayos ng posisyon) na pangungusap.

      ![GPS sensor na itinakda ang mga NMEA sentence](../../../../../translated_images/tl/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Maaari kang gumamit ng tool tulad ng [nmeagen.org](https://www.nmeagen.org) para buuin ang mga sentence na ito sa pamamagitan ng pagguhit sa mapa. Isang beses lang ipapadala ang mga value na ito, kaya lagyan ng tsek ang **Repeat** kahon para maulit ang pagpapadala ng data isang segundo matapos maipadala ang lahat ng ito.

    * Itakda ang **Source** sa GPX file, at mag-upload ng GPX file na may mga lokasyon ng ruta. Maaari kang mag-download ng mga GPX file mula sa maraming sikat na site para sa mapa at hiking, gaya ng [AllTrails](https://www.alltrails.com/). Naglalaman ang mga file na ito ng maraming lokasyon ng GPS bilang isang trail, at ibabalik ng GPS sensor ang bawat bagong lokasyon nang may pagitan na 1 segundo.

      ![GPS sensor na itinakda ang isang GPX file](../../../../../translated_images/tl/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Isang beses lang ipapadala ang mga value na ito, kaya lagyan ng tsek ang **Repeat** kahon para maulit ang pagpapadala ng data isang segundo matapos maipadala ang lahat ng ito.

    Kapag na-configure mo na ang mga setting ng GPS, piliin ang **Set** button para ilapat ang mga value na ito sa sensor.

1. Makikita mo ang raw output mula sa GPS sensor, na katulad ng sumusunod:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Matagumpay ang programa mo para sa GPS sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->