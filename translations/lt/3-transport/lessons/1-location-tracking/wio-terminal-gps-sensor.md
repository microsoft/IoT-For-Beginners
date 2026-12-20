# GPS duomenų nuskaitymas – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite GPS jutiklį ir nuskaitysite jo reikšmes.

## Aparatinė įranga

Wio Terminal reikia GPS jutiklio.

Naudosite [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Šis jutiklis gali prisijungti prie kelių GPS sistemų, kad greitai ir tiksliai nustatytų padėtį. Jutiklį sudaro 2 dalys – pagrindinė jutiklio elektronika ir išorinė antena, plonu laidu prijungta palydovų radijo bangoms priimti.

Tai UART jutiklis, todėl GPS duomenys siunčiami per UART.

### Prijunkite GPS jutiklį

Grove GPS jutiklį galima prijungti prie Wio Terminal.

#### Užduotis – prijunkite GPS jutiklį

Prijunkite GPS jutiklį.

![Grove GPS jutiklis](../../../../../translated_images/lt/grove-gps-sensor.247943bf69b03f0d.webp)

1. Įkiškite vieną Grove kabelio galą į GPS jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Atjungę Wio Terminal nuo kompiuterio ar kito maitinimo šaltinio, prijunkite kitą Grove kabelio galą prie kairėje esančio Wio Terminal Grove lizdo, žiūrėdami į ekraną. Tai lizdas, esantis arčiausiai maitinimo mygtuko.

    ![Grove GPS jutiklis, prijungtas prie kairiojo lizdo](../../../../../translated_images/lt/wio-gps-sensor.19fd52b81ce58095.webp)

1. Padėkite GPS jutiklį taip, kad prijungta antena būtų atviroje vietoje po atviru dangumi – geriausia prie atviro lango arba lauke. Aiškesnį signalą lengviau priimti, kai antenai niekas netrukdo.

1. Dabar galite prijungti Wio Terminal prie kompiuterio.

1. GPS jutiklyje yra 2 šviesos diodai – mėlynas, kuris mirksi perduodant duomenis, ir žalias, kuris mirksi kas sekundę, kai priimami duomenys iš palydovų. Įsitikinkite, kad įjungus Wio Terminal mirksi mėlynas šviesos diodas. Po kelių minučių pradės mirksėti žalias šviesos diodas; jei taip nenutinka, gali tekti pakeisti antenos padėtį.

## GPS jutiklio programavimas

Dabar galima užprogramuoti Wio Terminal naudoti prijungtą GPS jutiklį.

### Užduotis – užprogramuokite GPS jutiklį

Užprogramuokite įrenginį.

1. Sukurkite naują Wio Terminal projektą naudodami PlatformIO. Pavadinkite šį projektą `gps-sensor`. `setup` funkcijoje sukonfigūruokite nuoseklųjį prievadą.

1. Failo pradžioje pridėkite šią įtraukimo direktyvą `main.cpp` faile. Ji įtraukia antraštės failą su funkcijomis, skirtomis kairiajam Grove prievadui sukonfigūruoti UART režimu.

    ```cpp
    #include <wiring_private.h>
    ```

1. Po ja pridėkite šią kodo eilutę, kad deklaruotumėte nuosekliojo prievado ryšį su UART prievadu:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Reikia pridėti kodą, kuris nukreiptų kai kurias vidines signalų apdorojimo funkcijas į šį nuoseklųjį prievadą. Po deklaracijos pridėkite šį kodą `Serial3` :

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

1. Toliau, `setup` funkcijoje, po vieta, kurioje sukonfigūruojamas `Serial` prievadas, sukonfigūruokite UART nuoseklųjį prievadą naudodami šį kodą:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Po šiuo kodu, `setup` funkcijoje, pridėkite šį kodą Grove kontaktui prijungti prie nuosekliojo prievado:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Prieš `loop` funkciją pridėkite šią funkciją, kuri siunčia GPS duomenis į nuosekliojo prievado monitorių:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Funkcijoje `loop` pridėkite šį kodą, kad nuskaitytumėte duomenis iš UART nuosekliojo prievado ir išvestumėte juos į nuosekliojo prievado monitorių:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Šis kodas nuskaito duomenis iš UART nuosekliojo prievado. Funkcija `readStringUntil` nuskaito duomenis iki pabaigos ženklo, šiuo atveju – naujos eilutės simbolio. Taip nuskaitomas visas NMEA sakinys (NMEA sakiniai baigiami naujos eilutės simboliu). Kol iš UART nuosekliojo prievado galima skaityti duomenis, jie nuskaitomi ir siunčiami į nuosekliojo prievado monitorių naudojant funkciją `printGPSData` . Kai daugiau duomenų nuskaityti nebegalima, funkcija `loop` daro 1 sekundės pauzę (1 000 ms).

1. Sukompiliuokite kodą ir įkelkite jį į Wio Terminal.

1. Įkėlę kodą, GPS duomenis galite stebėti naudodami nuosekliojo prievado monitorių.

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

> 💁 Šį kodą rasite aplanke [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 GPS jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->