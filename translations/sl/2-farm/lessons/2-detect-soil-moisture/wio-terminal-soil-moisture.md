# Merjenje vlažnosti tal – Wio Terminal

V tem delu lekcije boste na Wio Terminal priključili kapacitivni senzor vlažnosti tal in odčitali njegove vrednosti.

## Strojna oprema

Wio Terminal potrebuje kapacitivni senzor vlažnosti tal.

Uporabili boste [kapacitivni senzor vlažnosti tal](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), ki meri vlažnost tal z zaznavanjem kapacitivnosti tal, lastnosti, ki se spreminja z vlažnostjo tal. Ko se vlažnost tal povečuje, se napetost zmanjšuje.

To je analogni senzor, zato ga priključite na analogne pine na Wio Terminalu. Vgrajeni ADC pretvori signal v vrednost od 0 do 1.023.

### Priključite senzor vlažnosti tal

Senzor vlažnosti tal Grove je mogoče priključiti na nastavljiva analogna/digitalna vrata Wio Terminala.

#### Naloga – priključite senzor vlažnosti tal

Priključite senzor vlažnosti tal.

![Senzor vlažnosti tal Grove](../../../../../translated_images/sl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. En konec kabla Grove vstavite v vtičnico na senzorju vlažnosti tal. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Wio Terminal odklopljen od računalnika ali drugega vira napajanja, drugi konec kabla Grove priključite v vtičnico Grove na desni strani Wio Terminala, če gledate zaslon. To je vtičnica, ki je najbolj oddaljena od gumba za vklop.

![Senzor vlažnosti tal Grove, priključen v desno vtičnico](../../../../../translated_images/sl/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Senzor vlažnosti tal vstavite v zemljo. Na njem je »črta najvišje ravni« – bela črta, ki poteka čez senzor. Vstavite ga do te črte, vendar ne čeznjo.

![Senzor vlažnosti tal Grove v zemlji](../../../../../translated_images/sl/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Zdaj lahko Wio Terminal priključite na računalnik.

## Programirajte senzor vlažnosti tal

Zdaj lahko Wio Terminal programirate za uporabo priključenega senzorja vlažnosti tal.

### Naloga – programirajte senzor vlažnosti tal

Programirajte napravo.

1. V PlatformIO ustvarite povsem nov projekt za Wio Terminal. Poimenujte ta projekt `soil-moisture-sensor`. Dodajte kodo v funkcijo `setup` za konfiguracijo serijskih vrat.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje projekta PlatformIO v projektu 1, lekciji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Za ta senzor ni knjižnice, namesto tega lahko vrednosti odčitate z analognega pina z vgrajeno funkcijo Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funkcijo. Najprej nastavite analogni pin kot vhod, da boste lahko odčitavali njegove vrednosti, tako da naslednjo kodo dodate v `setup` funkcijo.

    ```cpp
    pinMode(A0, INPUT);
    ```

    S tem nastavite `A0` pin, kombinirani analogni/digitalni pin, kot vhodni pin, s katerega je mogoče odčitavati napetost.

1. V funkcijo dodajte naslednjo kodo `loop` za odčitavanje napetosti s tega pina:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Pod to kodo dodajte naslednjo kodo, da izpišete vrednost v serijska vrata:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Na koncu dodajte še 10-sekundni premor:

    ```cpp
    delay(10000);
    ```

1. Sestavite kodo in jo naložite v Wio Terminal.

    > ⚠️ Po potrebi si lahko ogledate [navodila za ustvarjanje projekta PlatformIO v projektu 1, lekciji 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po nalaganju lahko vlažnost tal spremljate z nadzornikom serijskih vrat. Dodajte zemlji vodo ali odstranite senzor iz nje in opazujte spremembo vrednosti.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    V zgornjem primeru izpisa lahko vidite, da napetost pade, ko dodajate vodo.

> 💁 To kodo najdete v mapi [koda/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Program za senzor vlažnosti tal je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->