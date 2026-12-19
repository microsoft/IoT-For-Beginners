# Měření teploty – Wio Terminal

V této části lekce připojíte k zařízení Wio Terminal teplotní senzor a budete z něj číst hodnoty teploty.

## Hardware

Zařízení Wio Terminal potřebuje teplotní senzor.

Použijete senzor [vlhkosti a teploty DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), který kombinuje 2 senzory v jednom pouzdře. Je poměrně rozšířený a na trhu je k dispozici řada senzorů kombinujících měření teploty, vlhkosti a někdy i atmosférického tlaku. Součástí teplotního senzoru je termistor se záporným teplotním koeficientem (NTC) , což je termistor, jehož odpor se s rostoucí teplotou snižuje.

Jde o digitální senzor, který má vestavěný ADC vytvářející digitální signál s údaji o teplotě a vlhkosti, které může mikrokontrolér číst.

### Připojení teplotního senzoru

Teplotní senzor Grove lze připojit k digitálnímu portu zařízení Wio Terminal.

#### Úkol – připojení teplotního senzoru

Připojte teplotní senzor.

![Teplotní senzor Grove](../../../../../translated_images/cs/grove-dht11.07f8eafceee17004.webp)

1. Jeden konec kabelu Grove zapojte do konektoru na senzoru vlhkosti a teploty. Lze jej zapojit pouze jedním směrem.

1. Když je zařízení Wio Terminal odpojené od počítače nebo jiného zdroje napájení, připojte druhý konec kabelu Grove ke konektoru Grove na pravé straně zařízení Wio Terminal, když se díváte na obrazovku. Jde o konektor nejvzdálenější od tlačítka napájení.

![Teplotní senzor Grove připojený k pravému konektoru](../../../../../translated_images/cs/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programování teplotního senzoru

Nyní lze zařízení Wio Terminal naprogramovat tak, aby používalo připojený teplotní senzor.

### Úkol: naprogramování teplotního senzoru

Naprogramujte zařízení.

1. Vytvořte zcela nový projekt Wio Terminal v PlatformIO. Projekt pojmenujte `temperature-sensor`. Přidejte kód do funkce `setup` pro nastavení sériového portu.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření projektu PlatformIO v projektu 1, lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Přidejte do projektu závislost na knihovně Seeed Grove Humidity and Temperature pro soubor `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k přidání knihoven do projektu PlatformIO v projektu 1, lekci 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Přidejte následující `#include` direktivy na začátek souboru pod stávající `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Tím se importují soubory potřebné pro komunikaci se senzorem. Hlavičkový soubor `DHT.h` obsahuje samotný kód senzoru a přidáním hlavičkového souboru `SPI.h` zajistíte propojení kódu potřebného ke komunikaci se senzorem při kompilaci aplikace.

1. Před funkci`setup` deklarujte senzor DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Tím se deklaruje instance třídy `DHT` spravující senzor **D**igitální **H**umidita a **T**eplota. Senzor je připojen k portu `D0`, tedy ke konektoru Grove na pravé straně zařízení Wio Terminal. Druhý parametr určuje, že se používá senzor *DHT11* – knihovna, kterou používáte, podporuje i další varianty tohoto senzoru.

1. Ve funkci `setup` přidejte kód pro nastavení sériového připojení:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Na konec funkce `setup` za poslední `delay`přidejte volání, které spustí senzor DHT:

    ```cpp
    dht.begin();
    ```

1. Do funkce `loop` přidejte kód, který zavolá senzor a vypíše teplotu na sériový port:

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

    Tento kód deklaruje prázdné pole se 2 hodnotami typu float a předá ho volání funkce `readTempAndHumidity` instance `DHT` . Toto volání naplní pole 2 hodnotami – vlhkost se uloží na pozici 0 v poli (Pamatujte, že pole v C++ jsou indexována od 0, takže položka s indexem 0 je „první“ položkou v poli)a teplota se uloží na pozici 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Sestavte kód a nahrajte ho do zařízení Wio Terminal.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření projektu PlatformIO v projektu 1, lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po nahrání můžete teplotu sledovat pomocí sériového monitoru:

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

> 💁 Tento kód najdete ve složce [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Program pro teplotní senzor se vám podařilo úspěšně vytvořit!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->