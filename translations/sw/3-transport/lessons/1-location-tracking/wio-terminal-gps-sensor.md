# Soma data ya GPS - Wio Terminal

Katika sehemu hii ya somo, utaongeza kihisi cha GPS kwenye Wio Terminal yako, kisha usome thamani kutoka kwake.

## Vifaa

Wio Terminal inahitaji kihisi cha GPS.

Kihisi utakachotumia ni [kihisi cha Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Kihisi hiki kinaweza kuunganishwa na mifumo mingi ya GPS ili kupata mahali haraka na kwa usahihi. Kihisi hiki kina sehemu 2 - vifaa vya kielektroniki vya kihisi chenyewe, na antena ya nje iliyounganishwa kwa waya mwembamba ili kupokea mawimbi ya redio kutoka kwa setilaiti.

Hiki ni kihisi cha UART, kwa hiyo hutuma data ya GPS kupitia UART.

### Unganisha kihisi cha GPS

Kihisi cha Grove GPS kinaweza kuunganishwa kwenye Wio Terminal.

#### Kazi - unganisha kihisi cha GPS

Unganisha kihisi cha GPS.

![Kihisi cha Grove GPS](../../../../../translated_images/sw/grove-gps-sensor.247943bf69b03f0d.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye tundu la kihisi cha GPS. Inaweza kuchomekwa kwa mwelekeo mmoja tu.

1. Wio Terminal ikiwa haijaunganishwa kwenye kompyuta yako au chanzo kingine cha umeme, unganisha ncha nyingine ya kebo ya Grove kwenye tundu la Grove lililo upande wa kushoto wa Wio Terminal unapotazama skrini. Hili ndilo tundu lililo karibu zaidi na kitufe cha kuwasha.

    ![Kihisi cha Grove GPS kikiwa kimeunganishwa kwenye tundu la kushoto](../../../../../translated_images/sw/wio-gps-sensor.19fd52b81ce58095.webp)

1. Weka kihisi cha GPS ili antena iliyounganishwa iweze kuona anga - ikiwezekana karibu na dirisha lililo wazi au nje. Ni rahisi kupata mawimbi yaliyo wazi zaidi ikiwa hakuna kitu kinachozuia antena.

1. Sasa unaweza kuunganisha Wio Terminal kwenye kompyuta yako.

1. Kihisi cha GPS kina LED 2 - LED ya bluu inayomweka data inapotumwa, na LED ya kijani inayomweka kila sekunde inapopokea data kutoka kwa setilaiti. Hakikisha LED ya bluu inawaka na kuzima unapowasha Wio Terminal. Baada ya dakika chache LED ya kijani itaanza kumweka - isipofanya hivyo, huenda ukahitaji kubadilisha mahali pa antena.

## Panga kihisi cha GPS

Sasa Wio Terminal inaweza kupangiwa kutumia kihisi cha GPS kilichounganishwa.

### Kazi - panga kihisi cha GPS

Panga kifaa.

1. Unda mradi mpya kabisa wa Wio Terminal ukitumia PlatformIO. Uite mradi huu `gps-sensor`. Ongeza msimbo kwenye `setup` kitendakazi ili kusanidi mlango wa mfululizo.

1. Ongeza agizo lifuatalo la include juu ya `main.cpp` faili. Hili hujumuisha faili ya kichwa yenye vitendakazi vya kusanidi mlango wa Grove wa kushoto kwa UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Chini ya hapa, ongeza mstari ufuatao wa msimbo ili kutangaza muunganisho wa mlango wa mfululizo kwenye mlango wa UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Unahitaji kuongeza msimbo ili kuelekeza baadhi ya vidhibiti vya ndani vya mawimbi kwenye mlango huu wa mfululizo. Ongeza msimbo ufuatao chini ya tangazo la `Serial3` :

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

1. Katika `setup` kitendakazi kilicho hapa chini ambapo `Serial` mlango umesanidiwa, sanidi mlango wa mfululizo wa UART kwa msimbo ufuatao:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Chini ya msimbo huu kwenye `setup` kitendakazi, ongeza msimbo ufuatao ili kuunganisha pini ya Grove kwenye mlango wa mfululizo:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Ongeza kitendakazi kifuatacho kabla ya `loop` kitendakazi ili kutuma data ya GPS kwenye kifuatiliaji cha mfululizo:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Katika `loop` kitendakazi, ongeza msimbo ufuatao ili kusoma kutoka kwenye mlango wa mfululizo wa UART na kuchapisha matokeo kwenye kifuatiliaji cha mfululizo:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Msimbo huu husoma kutoka kwenye mlango wa mfululizo wa UART. Kitendakazi cha `readStringUntil` husoma hadi kifike kwenye herufi ya kumalizia, ambayo katika hali hii ni mstari mpya. Hii itasoma sentensi nzima ya NMEA ((Sentensi za NMEA humalizika kwa herufi ya mstari mpya). Wakati wote data inaweza kusomwa kutoka kwenye mlango wa mfululizo wa UART, husomwa na kutumwa kwenye kifuatiliaji cha mfululizo kupitia kitendakazi cha `printGPSData` . Data isiposalia kusomwa, `loop` husubiri kwa sekunde 1 (miliosekunde 1,000).

1. Tengeneza na pakia msimbo kwenye Wio Terminal.

1. Baada ya kupakia, unaweza kufuatilia data ya GPS ukitumia kifuatiliaji cha mfululizo.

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

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Programu yako ya kihisi cha GPS imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->