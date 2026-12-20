# Čítanie údajov GPS – Wio Terminal

V tejto časti lekcie pridáte do zariadenia Wio Terminal snímač GPS a budete z neho čítať údaje.

## Hardvér

Zariadenie Wio Terminal potrebuje snímač GPS.

Použijete snímač [Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Tento snímač sa dokáže pripojiť k viacerým systémom GPS, aby rýchlo a presne určil polohu. Snímač sa skladá z 2 častí – zo samotnej elektroniky snímača a externej antény, ktorá je k nemu pripojená tenkým káblom a zachytáva rádiové vlny zo satelitov.

Ide o snímač UART, ktorý odosiela údaje GPS cez UART.

### Pripojenie snímača GPS

Snímač GPS Grove možno pripojiť k zariadeniu Wio Terminal.

#### Úloha – pripojenie snímača GPS

Pripojte snímač GPS.

![Snímač GPS Grove](../../../../../translated_images/sk/grove-gps-sensor.247943bf69b03f0d.webp)

1. Jeden koniec kábla Grove zapojte do konektora na snímači GPS. Dá sa zasunúť iba jedným smerom.

1. Keď je zariadenie Wio Terminal odpojené od počítača aj od iného zdroja napájania, pripojte druhý koniec kábla Grove do ľavého konektora Grove na zariadení Wio Terminal, keď sa pozeráte na obrazovku. Je to konektor najbližšie k tlačidlu napájania.

    ![Snímač GPS Grove pripojený k ľavému konektoru](../../../../../translated_images/sk/wio-gps-sensor.19fd52b81ce58095.webp)

1. Umiestnite snímač GPS tak, aby mala pripojená anténa výhľad na oblohu – ideálne pri otvorenom okne alebo vonku. Ak anténe nič nebráni vo výhľade, ľahšie zachytí jasnejší signál.

1. Teraz môžete zariadenie Wio Terminal pripojiť k počítaču.

1. Snímač GPS má 2 LED diódy – modrá bliká pri prenose údajov a zelená bliká každú sekundu pri prijímaní údajov zo satelitov. Po zapnutí zariadenia Wio Terminal skontrolujte, či modrá LED dióda bliká. Po niekoľkých minútach začne blikať aj zelená LED dióda. Ak nie, možno budete musieť premiestniť anténu.

## Programovanie snímača GPS

Teraz môžete naprogramovať zariadenie Wio Terminal na používanie pripojeného snímača GPS.

### Úloha – programovanie snímača GPS

Naprogramujte zariadenie.

1. Vytvorte úplne nový projekt Wio Terminal pomocou PlatformIO. Nazvite tento projekt `gps-sensor`. Pridajte kód do `setup` funkcie a nakonfigurujte sériový port.

1. Na začiatok súboru pridajte nasledujúcu direktívu include `main.cpp` . Táto direktíva zahrnie hlavičkový súbor s funkciami na konfiguráciu ľavého portu Grove pre UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Pod tento riadok pridajte nasledujúci kód na deklarovanie sériového pripojenia k portu UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Musíte pridať kód, ktorý presmeruje niektoré interné obslužné rutiny signálov na tento sériový port. Pod deklaráciu `Serial3` pridajte nasledujúci kód:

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

1. Vo `setup` funkcii nižšie, v ktorej je port `Serial` nakonfigurovaný, nakonfigurujte sériový port UART pomocou nasledujúceho kódu:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Pod tento kód vo `setup` funkcii pridajte nasledujúci kód na pripojenie pinu Grove k sériovému portu:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Pred `loop` funkciu pridajte nasledujúcu funkciu, ktorá odošle údaje GPS do sériového monitora:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Vo `loop` funkcii pridajte nasledujúci kód na čítanie zo sériového portu UART a výpis výstupu do sériového monitora:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Tento kód číta zo sériového portu UART. Funkcia `readStringUntil` číta až po ukončovací znak, v tomto prípade po znak nového riadka. Takto sa načíta celá veta NMEA (Vety NMEA sa ukončujú znakom nového riadka). Kým možno čítať údaje zo sériového portu UART, načítavajú sa a odosielajú do sériového monitora pomocou funkcie `printGPSData` . Keď už nie je možné načítať ďalšie údaje, funkcia `loop` pozastaví program na 1 sekundu (1 000 ms).

1. Zostavte kód a nahrajte ho do zariadenia Wio Terminal.

1. Po nahratí môžete údaje GPS sledovať pomocou sériového monitora.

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

> 💁 Tento kód nájdete v priečinku [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Program snímača GPS úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->