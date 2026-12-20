# I-decode ang datos ng GPS - Wio Terminal

Sa bahaging ito ng aralin, ide-decode mo ang mga mensaheng NMEA na binasa ng Wio Terminal mula sa GPS sensor, at kukunin ang latitude at longitude.

## I-decode ang datos ng GPS

Kapag nabasa na ang raw na datos ng NMEA mula sa serial port, maaari itong i-decode gamit ang isang open-source na NMEA library.

### Gawain - i-decode ang datos ng GPS

Iprogram ang device para i-decode ang datos ng GPS.

1. Buksan ang `gps-sensor` app project kung hindi pa ito bukas

1. Magdagdag ng dependency sa library para sa [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) na library sa `platformio.ini` file ng proyekto. May code ang library na ito para sa pagde-decode ng datos ng NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Sa `main.cpp`, magdagdag ng direktibang include para sa TinyGPSPlus library:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Sa ibaba ng deklarasyon ng `Serial3`, magdeklara ng TinyGPSPlus object para iproseso ang mga pangungusap na NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Baguhin ang nilalaman ng `printGPSData` function gaya ng sumusunod:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Binabasa ng code na ito ang susunod na character mula sa UART serial port papunta sa `gps` NMEA decoder. Pagkatapos ng bawat character, titingnan nito kung nakabasa ang decoder ng wastong pangungusap, at pagkatapos ay kung nakabasa ito ng wastong lokasyon. Kung wasto ang lokasyon, ipapadala ito sa serial monitor, kasama ang bilang ng mga satellite na nakatulong sa pagtukoy ng lokasyong ito.

1. Buuin at i-upload ang code sa Wio Terminal.

1. Kapag na-upload na, masusubaybayan mo ang datos ng lokasyon ng GPS gamit ang serial monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Makikita mo ang code na ito sa [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) na folder.

😀 Tagumpay ang programa ng GPS sensor mo na may pagde-decode ng datos!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->