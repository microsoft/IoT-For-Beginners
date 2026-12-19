# Merjenje temperature – Wio Terminal

V tem delu lekcije boste v napravo Wio Terminal dodali temperaturno tipalo in z njega odčitavali temperaturo.

## Strojna oprema

Wio Terminal potrebuje temperaturno tipalo.

Uporabili boste tipalo [DHT11 za vlago in temperaturo](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ki združuje dve tipali v enem ohišju. To je precej priljubljena vrsta tipala; na voljo je veliko komercialnih tipal, ki združujejo merjenje temperature, vlage in včasih tudi zračnega tlaka. Temperaturna komponenta tipala je termistor z negativnim temperaturnim koeficientom (NTC) , pri katerem se upornost zmanjšuje z naraščanjem temperature.

To je digitalno tipalo, zato ima vgrajen ADC, ki ustvari digitalni signal s podatki o temperaturi in vlagi, ki jih lahko prebere mikrokrmilnik.

### Priključite temperaturno tipalo

Temperaturno tipalo Grove lahko priključite na digitalna vrata naprave Wio Terminal.

#### Naloga – priključite temperaturno tipalo

Priključite temperaturno tipalo.

![Temperaturno tipalo Grove](../../../../../translated_images/sl/grove-dht11.07f8eafceee17004.webp)

1. En konec kabla Grove vstavite v vtičnico na tipalu za vlago in temperaturo. Vstaviti ga je mogoče samo v eni smeri.

1. Ko naprava Wio Terminal ni priključena na računalnik ali drug vir napajanja, drugi konec kabla Grove priključite v desno vtičnico Grove na napravi Wio Terminal, ko gledate zaslon. To je vtičnica, ki je najbolj oddaljena od gumba za vklop.

![Temperaturno tipalo Grove, priključeno v desno vtičnico](../../../../../translated_images/sl/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programirajte temperaturno tipalo

Zdaj lahko napravo Wio Terminal programirate za uporabo priključenega temperaturnega tipala.

### Naloga – programirajte temperaturno tipalo

Programirajte napravo.

1. S PlatformIO ustvarite povsem nov projekt za Wio Terminal. Projekt poimenujte `temperature-sensor`. Dodajte kodo v funkcijo `setup` za konfiguracijo serijskih vrat.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje projekta PlatformIO v 1. projektu, 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. V datoteko `platformio.ini` dodajte odvisnost knjižnice Seeed Grove za tipalo vlage in temperature:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Po potrebi si lahko ogledate [navodila za dodajanje knjižnic v projekt PlatformIO v 1. projektu, 4. lekciji](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Na vrh datoteke, pod obstoječe `#include` direktive, dodajte naslednje `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    S tem uvozite datoteke, potrebne za komunikacijo s tipalom. Datoteka glave `DHT.h` vsebuje kodo za samo tipalo, dodana datoteka glave `SPI.h` pa zagotovi, da se koda, potrebna za komunikacijo s tipalom, poveže ob prevajanju aplikacije.

1. Pred funkcijo`setup` deklarirajte tipalo DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    S tem deklarirate primerek razreda `DHT` za upravljanje tipala **D**igital **H**umidity and **T**emperature. To je povezano z vrati `D0`, desno vtičnico Grove na napravi Wio Terminal. Drugi parameter kodi pove, katero tipalo uporabljate: *DHT11* – knjižnica, ki jo uporabljate, podpira tudi druge različice tega tipala.

1. V funkciji `setup` dodajte kodo za nastavitev serijske povezave:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Na koncu funkcije `setup` , za zadnjim `delay`, dodajte klic za zagon tipala DHT:

    ```cpp
    dht.begin();
    ```

1. V funkciji `loop` dodajte kodo, ki pokliče tipalo in izpiše temperaturo na serijska vrata:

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

    Ta koda deklarira prazno polje z dvema vrednostma tipa float in ga posreduje klicu funkcije `readTempAndHumidity` na primerku `DHT` . Klic zapolni polje z dvema vrednostma: vlaga se shrani v element z indeksom 0 (ne pozabite, da imajo polja v C++ indekse od 0, zato je element z indeksom 0 prvi element polja), temperatura pa se shrani v element z indeksom 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Zgradite kodo in jo naložite v napravo Wio Terminal.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje projekta PlatformIO v 1. projektu, 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po nalaganju lahko temperaturo spremljate z uporabo serijskega monitorja:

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

> 💁 To kodo najdete v mapi [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Program za temperaturno tipalo je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->