# GPS-adatok beolvasása – Wio Terminal

Ebben a leckében GPS-érzékelőt csatlakoztatsz a Wio Terminalhoz, és kiolvasod az értékeit.

## Hardver

A Wio Terminalhoz GPS-érzékelőre van szükség.

Az érzékelő, amelyet használni fogsz, egy [Grove GPS Air530 érzékelő](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ez az érzékelő több GPS-rendszerhez is csatlakozhat, így gyorsan és pontosan meghatározza a helyzetet. Az érzékelő két részből áll: az érzékelő elektronikájából és egy vékony vezetékkel csatlakozó külső antennából, amely a műholdak rádióhullámait fogja.

Ez egy UART-érzékelő, így UART-on keresztül küldi a GPS-adatokat.

### A GPS-érzékelő csatlakoztatása

A Grove GPS-érzékelő csatlakoztatható a Wio Terminalhoz.

#### Feladat – a GPS-érzékelő csatlakoztatása

Csatlakoztasd a GPS-érzékelőt.

![Egy Grove GPS-érzékelő](../../../../../translated_images/hu/grove-gps-sensor.247943bf69b03f0d.webp)

1. Csatlakoztasd a Grove-kábel egyik végét a GPS-érzékelő aljzatához. Csak egyféleképpen lehet bedugni.

1. Miután leválasztottad a Wio Terminalt a számítógépről vagy más tápegységről, csatlakoztasd a Grove-kábel másik végét a Wio Terminal bal oldali Grove-aljzatához, ha a képernyőt nézed. Ez az aljzat van legközelebb a bekapcsológombhoz.

    ![A bal oldali aljzathoz csatlakoztatott Grove GPS-érzékelő](../../../../../translated_images/hu/wio-gps-sensor.19fd52b81ce58095.webp)

1. Helyezd el úgy a GPS-érzékelőt, hogy a hozzá csatlakozó antenna szabad rálátással rendelkezzen az égboltra – lehetőleg egy nyitott ablak mellett vagy a szabadban. Könnyebb tiszta jelet fogni, ha semmi sem takarja az antennát.

1. Most csatlakoztathatod a Wio Terminalt a számítógéphez.

1. A GPS-érzékelőn két LED található: egy kék LED, amely adatátvitelkor villog, és egy zöld LED, amely másodpercenként villan fel, amikor adatot fogad a műholdakról. Ellenőrizd, hogy a Wio Terminal bekapcsolásakor villog-e a kék LED. Néhány perc múlva a zöld LED is villogni kezd; ha nem, lehet, hogy át kell helyezned az antennát.

## A GPS-érzékelő programozása

Most már beprogramozhatod a Wio Terminalt a csatlakoztatott GPS-érzékelő használatára.

### Feladat – a GPS-érzékelő programozása

Programozd be az eszközt.

1. Hozz létre egy vadonatúj Wio Terminal-projektet a PlatformIO használatával. Nevezd el a projektet `gps-sensor`. Adj hozzá kódot a `setup` függvényben a soros port konfigurálásához.

1. Add hozzá a következő include direktívát a `main.cpp` fájl tetejéhez. Ez olyan függvényeket tartalmazó fejlécfájlt foglal magában, amelyekkel az UART-hoz konfigurálhatod a bal oldali Grove-portot.

    ```cpp
    #include <wiring_private.h>
    ```

1. Ez alá add hozzá a következő kódsort, amely soros portkapcsolatot deklarál az UART-porthoz:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Néhány belső jelkezelőt erre a soros portra kell átirányítanod. Add hozzá a következő kódot a `Serial3` deklaráció alá:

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

1. A `setup` függvényben, ahol a `Serial` port konfigurálva van, konfiguráld az UART soros portot a következő kóddal:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. E kód alá, a `setup` függvényben add hozzá a következő kódot, amely összeköti a Grove érintkezőjét a soros porttal:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Add hozzá a következő függvényt a `loop` függvény elé, hogy elküldje a GPS-adatokat a soros monitorra:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. A `loop` függvényhez add hozzá a következő kódot, amely beolvassa az UART soros portról érkező adatokat, és kiírja őket a soros monitorra:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Ez a kód az UART soros portról olvas. A `readStringUntil` függvény egy lezáró karakterig olvas; ez ebben az esetben egy újsor karakter. Így egy teljes NMEA-mondat olvasható be ((az NMEA-mondatok újsor karakterrel végződnek)). Amíg olvasható adat az UART soros portról, a rendszer beolvassa és a `printGPSData` függvénnyel elküldi a soros monitorra. Ha már nem olvasható több adat, a `loop` 1 másodpercig vár ((1,000 ms)).

1. Fordítsd le a kódot, és töltsd fel a Wio Terminalra.

1. A feltöltés után a soros monitorral figyelheted a GPS-adatokat.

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

> 💁 Ezt a kódot a [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) mappában találod.

😀 Sikeresen elkészítetted a GPS-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->