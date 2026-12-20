# Decode GPS data - Wio Terminal

For dis part of di lesson, you go decode di NMEA messages wey Wio Terminal read from di GPS sensor, and bring out di latitude and longitude.

## Decode GPS data

Once dem don read di raw NMEA data from di serial port, dem fit decode am wit an open-source NMEA library.

### Task - decode GPS data

Program di device make e decode di GPS data.

1. Open di `gps-sensor` app project if e never open already

1. Add library dependency for di [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) library to di project `platformio.ini` file. Dis library get code wey dey decode NMEA data.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. For `main.cpp`, add include directive for di TinyGPSPlus library:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Under di declaration of `Serial3`, declare one TinyGPSPlus object make e process di NMEA sentences:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Change di contents of di `printGPSData` function to dis one:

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

    Dis code go read di next character from di UART serial port enter di `gps` NMEA decoder. After each character, e go check whether di decoder don read one valid sentence, then check whether e don read one valid location. If di location valid, e go send am to di serial monitor, together wit di number of satellites wey contribute to dis fix.

1. Build and upload di code to di Wio Terminal.

1. After you don upload am, you fit monitor di GPS location data wit di serial monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 You fit find dis code inside di [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) folder.

😀 Your GPS sensor program wey dey decode data don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->