# Basahin ang datos ng GPS - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng GPS sensor sa iyong Wio Terminal at magbabasa ng mga value mula rito.

## Hardware

Nangangailangan ang Wio Terminal ng GPS sensor.

Ang sensor na gagamitin mo ay isang [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Makakakonekta ang sensor na ito sa maraming GPS system para sa mabilis at tumpak na pagtukoy ng lokasyon. Binubuo ang sensor ng 2 bahagi — ang pangunahing electronics ng sensor at isang panlabas na antenna na nakakabit sa manipis na kawad para makatanggap ng mga radio wave mula sa mga satellite.

UART sensor ito, kaya nagpapadala ito ng datos ng GPS sa pamamagitan ng UART.

### Ikonekta ang GPS sensor

Maaaring ikonekta ang Grove GPS sensor sa Wio Terminal.

#### Gawain - ikonekta ang GPS sensor

Ikonekta ang GPS sensor.

![Isang Grove GPS sensor](../../../../../translated_images/tl/grove-gps-sensor.247943bf69b03f0d.webp)

1. Isaksak ang isang dulo ng Grove cable sa socket ng GPS sensor. Isang direksiyon lamang ang tamang pagsaksak nito.

1. Habang hindi nakakonekta ang Wio Terminal sa computer mo o sa ibang pinagmumulan ng kuryente, ikonekta ang kabilang dulo ng Grove cable sa socket ng Grove sa kaliwang bahagi ng Wio Terminal kapag nakaharap ka sa screen. Ito ang socket na pinakamalapit sa power button.

    ![Nakakonekta ang Grove GPS sensor sa socket sa kaliwang bahagi](../../../../../translated_images/tl/wio-gps-sensor.19fd52b81ce58095.webp)

1. Iposisyon ang GPS sensor upang malayang nakakatanaw sa kalangitan ang nakakabit na antenna — pinakamainam na ilagay ito sa tabi ng bukas na bintana o sa labas. Mas madaling makakuha ng malinaw na signal kung walang nakaharang sa antenna.

1. Maaari mo nang ikonekta ang Wio Terminal sa computer mo.

1. May 2 LED ang GPS sensor — isang asul na LED na kumikislap kapag nagpapadala ng datos, at isang berdeng LED na kumikislap bawat segundo kapag tumatanggap ng datos mula sa mga satellite. Tiyaking kumikislap ang asul na LED kapag binuksan mo ang Wio Terminal. Pagkalipas ng ilang minuto, kikislap ang berdeng LED — kung hindi, maaaring kailangan mong baguhin ang posisyon ng antenna.

## Iprograma ang GPS sensor

Maaari nang i-program ang Wio Terminal para gamitin ang nakakabit na GPS sensor.

### Gawain - i-program ang GPS sensor

Iprograma ang device.

1. Gumawa ng bagong Wio Terminal project gamit ang PlatformIO. Pangalanan ang project na ito `gps-sensor`. Idagdag ang code sa `setup` function para i-configure ang serial port.

1. Idagdag ang sumusunod na include directive sa itaas ng `main.cpp` file. Isinasama nito ang isang header file na may mga function para i-configure ang kaliwang Grove port para sa UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Sa ibaba nito, idagdag ang sumusunod na linya ng code para magdeklara ng koneksyon sa serial port para sa UART port:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Kailangan mong magdagdag ng code para i-redirect ang ilang internal signal handler sa serial port na ito. Idagdag ang sumusunod na code sa ibaba ng `Serial3` deklarasyon:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Sa `setup` function sa ibaba, kung saan kino-configure ang `Serial` port, i-configure ang UART serial port gamit ang sumusunod na code:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Sa ibaba ng code na ito sa `setup` function, idagdag ang sumusunod na code para ikonekta ang Grove pin sa serial port:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Idagdag ang sumusunod na function bago ang `loop` function para ipadala ang datos ng GPS sa serial monitor:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Sa `loop` function, idagdag ang sumusunod na code para magbasa mula sa UART serial port at i-print ang output sa serial monitor:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Nagbabasa mula sa UART serial port ang code na ito. Ang `readStringUntil` function ay nagbabasa hanggang sa isang pangwakas na character, na sa kasong ito ay bagong linya. Babasahin nito ang isang buong NMEA sentence (Tinatapos ang mga NMEA sentence sa isang character na bagong linya). Habang may mababasang datos mula sa UART serial port, binabasa ito at ipinapadala sa serial monitor sa pamamagitan ng `printGPSData` function. Kapag wala nang mababasang datos, ang `loop` ay naghihintay nang 1 segundo (1,000ms).

1. I-build at i-upload ang code sa Wio Terminal.

1. Pagkatapos itong ma-upload, masusubaybayan mo ang datos ng GPS gamit ang serial monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Makikita mo ang code na ito sa folder na [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Matagumpay ang programa mo para sa GPS sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->