# GPS-andmete lugemine – Wio Terminal

Selles tunni osas lisad Wio Terminalile GPS-anduri ja loed sellelt väärtusi.

## Riistvara

Wio Terminal vajab GPS-andurit.

Kasutatav andur on [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). See andur saab kiire ja täpse asukohamäärangu saamiseks ühenduse luua mitme GPS-süsteemiga. Andur koosneb kahest osast: anduri põhielektroonikast ja välisantennist, mis on ühendatud peenikese juhtmega, et püüda satelliitidelt tulevaid raadiolaineid.

See on UART-andur, seega saadab see GPS-andmeid UART-i kaudu.

### GPS-anduri ühendamine

Grove GPS-anduri saab ühendada Wio Terminaliga.

#### Ülesanne – GPS-anduri ühendamine

Ühenda GPS-andur.

![Grove GPS-andur](../../../../../translated_images/et/grove-gps-sensor.247943bf69b03f0d.webp)

1. Sisesta Grove'i kaabli üks ots GPS-anduri pesasse. Kaabli saab sisestada ainult ühtpidi.

1. Kui Wio Terminal pole arvuti ega muu toiteallikaga ühendatud, ühenda Grove'i kaabli teine ots Wio Terminali vasakpoolse Grove'i pesaga, kui vaatad ekraani. See on toitenupule kõige lähemal asuv pesa.

    ![Grove GPS-andur vasakpoolse pesaga ühendatuna](../../../../../translated_images/et/wio-gps-sensor.19fd52b81ce58095.webp)

1. Paiguta GPS-andur nii, et selle külge ühendatud antennil oleks takistamatu vaade taevasse – eelistatavalt avatud akna lähedale või õue. Selgema signaali saamine on lihtsam, kui antenni ees pole takistusi.

1. Nüüd saad Wio Terminali arvutiga ühendada.

1. GPS-anduril on kaks LED-i: sinine LED vilgub andmete edastamisel ja roheline LED vilgub kord sekundis, kui satelliitidelt andmeid vastu võetakse. Veendu, et Wio Terminali sisselülitamisel sinine LED vilgub. Mõne minuti pärast hakkab vilkuma roheline LED; kui seda ei juhtu, võib olla vaja antenni asukohta muuta.

## GPS-anduri programmeerimine

Nüüd saab Wio Terminali programmeerida ühendatud GPS-andurit kasutama.

### Ülesanne – GPS-anduri programmeerimine

Programmi seade.

1. Loo PlatformIO abil täiesti uus Wio Terminali projekt nimega `gps-sensor`. Lisa kood `setup` funktsiooni, et konfigureerida jadaport.

1. Lisa faili `main.cpp` algusesse järgmine include-direktiiv. See lisab päisefaili funktsioonidega, millega konfigureerida vasakpoolne Grove'i port UART-i jaoks.

    ```cpp
    #include <wiring_private.h>
    ```

1. Lisa selle alla järgmine koodirida, et deklareerida jadapordi ühendus UART-pordiga:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Peate lisama koodi, mis suunab mõned sisemised signaalitöötlejad sellesse jadaporti. Lisa järgmine kood pärast `Serial3` deklaratsiooni:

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

1. Allpool olevas `setup` funktsioonis, kus `Serial` port on konfigureeritud, seadista UART-jadaport järgmise koodiga:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Lisa see kood allpool `setup` funktsioonis, et ühendada Grove'i viik jadapordiga:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Lisa GPS-andmete jadamonitorile saatmiseks järgmine funktsioon enne `loop` funktsiooni:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Lisa `loop` funktsiooni järgmine kood, et lugeda UART-jadapordist ja printida väljund jadamonitorile:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    See kood loeb UART-jadapordist. Funktsioon `readStringUntil` loeb kuni lõpetava märgini, antud juhul reavahetuseni. Nii loetakse terve NMEA-lause ((NMEA-laused lõpetatakse reavahetusmärgiga)). Kogu selle aja, mil UART-jadapordist saab andmeid lugeda, loetakse need sisse ja saadetakse jadamonitorile funktsiooni `printGPSData` abil. Kui rohkem andmeid lugeda ei saa, siis `loop` viivitab 1 sekundi ((1 000 ms).).

1. Koosta kood ja laadi see Wio Terminali üles.

1. Pärast üleslaadimist saad GPS-andmeid jadamonitori abil jälgida.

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

> 💁 Selle koodi leiad kaustast [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Sinu GPS-anduri programm töötab edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->