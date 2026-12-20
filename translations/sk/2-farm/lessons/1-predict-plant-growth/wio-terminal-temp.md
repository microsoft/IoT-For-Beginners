# Meranie teploty – Wio Terminal

V tejto časti lekcie pridáte do zariadenia Wio Terminal teplotný snímač a budete z neho čítať hodnoty teploty.

## Hardvér

Zariadenie Wio Terminal potrebuje teplotný snímač.

Použijete snímač [vlhkosti a teploty DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ktorý kombinuje 2 snímače v jednom puzdre. Je pomerne rozšírený a na trhu je k dispozícii množstvo snímačov kombinujúcich teplotu, vlhkosť a niekedy aj atmosférický tlak. Súčasťou teplotného snímača je termistor so záporným teplotným koeficientom (NTC) , teda termistor, ktorého odpor klesá so zvyšujúcou sa teplotou.

Ide o digitálny snímač, takže má zabudovaný ADC, ktorý vytvára digitálny signál s údajmi o teplote a vlhkosti, ktoré dokáže mikrokontrolér čítať.

### Pripojenie teplotného snímača

Teplotný snímač Grove možno pripojiť k digitálnemu portu zariadenia Wio Terminal.

#### Úloha – pripojenie teplotného snímača

Pripojte teplotný snímač.

![Teplotný snímač Grove](../../../../../translated_images/sk/grove-dht11.07f8eafceee17004.webp)

1. Jeden koniec kábla Grove zasuňte do konektora na snímači vlhkosti a teploty. Dá sa zasunúť iba jedným smerom.

1. Keď zariadenie Wio Terminal nie je pripojené k počítaču ani k inému zdroju napájania, pripojte druhý koniec kábla Grove do pravého konektora Grove na zariadení Wio Terminal pri pohľade na obrazovku. Je to konektor najďalej od tlačidla napájania.

![Teplotný snímač Grove pripojený k pravému konektoru](../../../../../translated_images/sk/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programovanie teplotného snímača

Zariadenie Wio Terminal teraz možno naprogramovať na používanie pripojeného teplotného snímača.

### Úloha – naprogramujte teplotný snímač

Naprogramujte zariadenie.

1. Vytvorte úplne nový projekt Wio Terminal pomocou PlatformIO. Nazvite tento projekt `temperature-sensor`. Pridajte kód do funkcie `setup` na nastavenie sériového portu.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie projektu PlatformIO v projekte 1, lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Pridajte do súboru `platformio.ini` závislosť od knižnice Seeed Grove Humidity and Temperature:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na pridávanie knižníc do projektu PlatformIO v projekte 1, lekcii 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Na začiatok súboru, pod existujúce direktívy, pridajte nasledujúce `#include` direktívy: `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Tým sa importujú súbory potrebné na komunikáciu so snímačom. Hlavičkový súbor `DHT.h` obsahuje samotný kód snímača a pridaním hlavičkového súboru `SPI.h` sa zabezpečí pripojenie kódu potrebného na komunikáciu so snímačom pri kompilácii aplikácie.

1. Pred funkciu`setup` deklarujte snímač DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Týmto sa deklaruje inštancia triedy `DHT` ktorá spravuje **D**igitálny snímač **v**lhkosti a **t**eploty `D0`, pripojený k portu, teda k pravému konektoru Grove na zariadení Wio Terminal. Druhý parameter informuje kód o použitom snímači, ktorým je *DHT11* – knižnica, ktorú používate, podporuje aj iné varianty tohto snímača.

1. Do funkcie `setup` pridajte kód na nastavenie sériového pripojenia:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Na koniec funkcie `setup` za poslednú `delay`pridajte volanie na spustenie snímača DHT:

    ```cpp
    dht.begin();
    ```

1. Do funkcie `loop` pridajte kód, ktorý zavolá snímač a vypíše teplotu na sériový port:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Tento kód deklaruje prázdne pole s 2 hodnotami typu float a odovzdá ho volaniu `readTempAndHumidity` inštancie `DHT` . Toto volanie naplní pole 2 hodnotami – vlhkosť sa uloží do položky s indexom 0 ((nezabudnite, že indexovanie polí v C++ začína od 0, takže položka s indexom 0 je v poli „prvá“)), a teplota sa uloží do položky s indexom 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Zostavte kód a nahrajte ho do zariadenia Wio Terminal.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie projektu PlatformIO v projekte 1, lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po nahratí môžete sledovať teplotu pomocou sériového monitora:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Tento kód nájdete v priečinku [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Program teplotného snímača úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->