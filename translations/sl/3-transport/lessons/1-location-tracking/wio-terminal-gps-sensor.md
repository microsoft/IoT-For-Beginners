# Branje podatkov GPS – Wio Terminal

V tem delu lekcije boste Wio Terminalu dodali senzor GPS in z njega odčitavali vrednosti.

## Strojna oprema

Wio Terminal potrebuje senzor GPS.

Uporabili boste senzor [Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ta senzor se lahko poveže z več sistemi GPS, da hitro in natančno določi položaj. Senzor je sestavljen iz dveh delov – osrednje elektronike senzorja in zunanje antene, ki je z njo povezana s tanko žico za sprejem radijskih valov s satelitov.

To je senzor UART, zato podatke GPS pošilja prek povezave UART.

### Povežite senzor GPS

Senzor Grove GPS lahko povežete z napravo Wio Terminal.

#### Naloga – povežite senzor GPS

Povežite senzor GPS.

![Senzor Grove GPS](../../../../../translated_images/sl/grove-gps-sensor.247943bf69b03f0d.webp)

1. En konec kabla Grove priključite v vtičnico na senzorju GPS. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Wio Terminal odklopljen od računalnika ali drugega vira napajanja, drugi konec kabla Grove priključite v levo vtičnico Grove na napravi Wio Terminal, ko gledate v zaslon. To je vtičnica, ki je najbližje gumbu za vklop.

    ![Senzor Grove GPS, priključen v levo vtičnico](../../../../../translated_images/sl/wio-gps-sensor.19fd52b81ce58095.webp)

1. Senzor GPS namestite tako, da ima priložena antena neoviran pogled na nebo – najbolje ob odprtem oknu ali na prostem. Če pred anteno ni ovir, lažje sprejema jasnejši signal.

1. Zdaj lahko Wio Terminal povežete z računalnikom.

1. Senzor GPS ima dve diodi LED – modra utripa med oddajanjem podatkov, zelena pa utripa vsako sekundo, ko sprejema podatke s satelitov. Ko vklopite Wio Terminal, preverite, ali modra dioda LED utripa. Po nekaj minutah bo začela utripati tudi zelena dioda LED; če ne, boste morda morali prestaviti anteno.

## Programiranje senzorja GPS

Zdaj lahko Wio Terminal programirate za uporabo priključenega senzorja GPS.

### Naloga – programirajte senzor GPS

Programirajte napravo.

1. V orodju PlatformIO ustvarite povsem nov projekt za Wio Terminal. Poimenujte ta projekt `gps-sensor`. Dodajte kodo v `setup` funkcijo za konfiguracijo serijskih vrat.

1. Na vrh datoteke dodajte naslednjo direktivo include: `main.cpp` datoteke. Vključi datoteko glave s funkcijami za konfiguracijo levega priključka Grove za UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Pod to vrstico dodajte naslednjo vrstico kode za deklaracijo serijske povezave z vrati UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Dodati morate kodo za preusmeritev nekaterih notranjih obravnavalnikov signalov na ta serijska vrata. Pod deklaracijo `Serial3` dodajte naslednjo kodo:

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

1. V `setup` funkciji spodaj, kjer so konfigurirana `Serial` vrata, konfigurirajte serijska vrata UART z naslednjo kodo:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Pod to kodo v `setup` funkciji dodajte naslednjo kodo za povezavo nožice Grove s serijskimi vrati:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Pred funkcijo `loop` dodajte naslednjo funkcijo za pošiljanje podatkov GPS na serijski monitor:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. V funkciji `loop` dodajte naslednjo kodo za branje iz serijskih vrat UART in izpis izhoda na serijski monitor:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Ta koda bere iz serijskih vrat UART. Funkcija `readStringUntil` bere do zaključnega znaka, v tem primeru do znaka za novo vrstico. Tako prebere celoten stavek NMEA (Stavki NMEA se končajo z znakom za novo vrstico). Dokler je mogoče brati podatke iz serijskih vrat UART, se ti berejo in pošiljajo na serijski monitor prek funkcije `printGPSData` . Ko ni več mogoče brati podatkov, funkcija `loop` počaka 1 sekundo (1.000 ms).

1. Sestavite kodo in jo naložite v Wio Terminal.

1. Po nalaganju lahko podatke GPS spremljate s serijskim monitorjem.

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

> 💁 To kodo najdete v mapi [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Program za senzor GPS je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->