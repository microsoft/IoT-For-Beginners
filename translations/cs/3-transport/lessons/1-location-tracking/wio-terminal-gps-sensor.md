# Čtení dat GPS – Wio Terminal

V této části lekce přidáte do zařízení Wio Terminal senzor GPS a budete z něj číst hodnoty.

## Hardware

Zařízení Wio Terminal potřebuje senzor GPS.

Použijete senzor [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Tento senzor se může připojit k několika systémům GPS, aby rychle a přesně určil polohu. Senzor se skládá ze dvou částí – vlastní elektroniky senzoru a externí antény připojené tenkým vodičem, která zachycuje rádiové vlny ze satelitů.

Jde o senzor UART, který odesílá data GPS přes UART.

### Připojení senzoru GPS

Senzor Grove GPS lze připojit k zařízení Wio Terminal.

#### Úkol – připojení senzoru GPS

Připojte senzor GPS.

![Senzor Grove GPS](../../../../../translated_images/cs/grove-gps-sensor.247943bf69b03f0d.webp)

1. Zapojte jeden konec kabelu Grove do konektoru na senzoru GPS. Lze jej zapojit pouze jedním směrem.

1. Když zařízení Wio Terminal není připojené k počítači ani k jinému zdroji napájení, připojte druhý konec kabelu Grove do levého konektoru Grove na zařízení Wio Terminal, když se díváte na obrazovku. Jde o konektor nejblíže tlačítku napájení.

    ![Senzor Grove GPS připojený k levému konektoru](../../../../../translated_images/cs/wio-gps-sensor.19fd52b81ce58095.webp)

1. Umístěte senzor GPS tak, aby připojená anténa měla výhled na oblohu – ideálně vedle otevřeného okna nebo venku. Čistší signál získáte snáze, když anténě nebude nic překážet.

1. Nyní můžete zařízení Wio Terminal připojit k počítači.

1. Senzor GPS má dvě LED diody – modrá bliká při přenosu dat a zelená bliká každou sekundu při příjmu dat ze satelitů. Po zapnutí zařízení Wio Terminal zkontrolujte, zda modrá LED bliká. Po několika minutách začne blikat zelená LED. Pokud ne, možná bude potřeba anténu přemístit.

## Programování senzoru GPS

Nyní lze zařízení Wio Terminal naprogramovat tak, aby používalo připojený senzor GPS.

### Úkol – naprogramování senzoru GPS

Naprogramujte zařízení.

1. Vytvořte zcela nový projekt pro zařízení Wio Terminal pomocí PlatformIO. Pojmenujte tento projekt `gps-sensor`. Přidejte kód do `setup` funkce, která nakonfiguruje sériový port.

1. Na začátek souboru přidejte následující direktivu include `main.cpp` . Tím se zahrne hlavičkový soubor s funkcemi pro konfiguraci levého portu Grove pro UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Níže přidejte následující řádek kódu, který deklaruje sériové připojení k portu UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Je potřeba přidat kód, který přesměruje některé interní obslužné rutiny signálů na tento sériový port. Níže po deklaraci `Serial3` přidejte následující kód:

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

1. Ve `setup` funkci níže, ve které se konfiguruje port `Serial` , nakonfigurujte sériový port UART pomocí následujícího kódu:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Pod tento kód ve `setup` funkci přidejte následující kód pro připojení pinu Grove k sériovému portu:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Před funkci `loop` přidejte následující funkci, která odešle data GPS do sériového monitoru:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Ve `loop` funkci přidejte následující kód pro čtení ze sériového portu UART a výpis výstupu do sériového monitoru:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Tento kód čte ze sériového portu UART. Funkce `readStringUntil` čte až do ukončovacího znaku, v tomto případě znaku nového řádku. Takto načte celou větu NMEA (Věty NMEA jsou ukončeny znakem nového řádku). Dokud lze číst data ze sériového portu UART, čtou se a odesílají do sériového monitoru pomocí funkce `printGPSData` . Jakmile už nelze číst žádná další data, funkce `loop` čeká 1 sekundu (1 000 ms).

1. Sestavte kód a nahrajte ho do zařízení Wio Terminal.

1. Po nahrání můžete data GPS sledovat pomocí sériového monitoru.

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

> 💁 Tento kód najdete ve složce [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Program pro senzor GPS úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->