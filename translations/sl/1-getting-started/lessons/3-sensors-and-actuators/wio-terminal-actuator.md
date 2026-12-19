# Izdelava nočne lučke – Wio Terminal

V tem delu lekcije boste Wio Terminalu dodali LED in jo uporabili za izdelavo nočne lučke.

## Strojna oprema

Nočna lučka zdaj potrebuje aktuator.

Aktuator je **LED**, svetleča [dioda](https://wikipedia.org/wiki/Light-emitting_diode) ki oddaja svetlobo, ko skozenj teče električni tok. To je digitalni aktuator z dvema stanjema: vklopljenim in izklopljenim. Če pošljete vrednost 1, se LED vklopi, pri vrednosti 0 pa se izklopi. To je zunanji aktuator Grove, ki ga je treba priključiti na Wio Terminal.

Logika nočne lučke v psevdokodi je naslednja:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Priključite LED

LED Grove je na voljo kot modul z različnimi LED-diodami, tako da lahko izberete barvo.

#### Naloga – priključite LED

Priključite LED.

![LED Grove](../../../../../translated_images/sl/grove-led.6c853be93f473cf2.webp)

1. Izberite svojo najljubšo LED in vstavite njeni nogici v dve luknji na modulu LED.

    LED so svetleče diode, diode pa so elektronske naprave, skozi katere lahko tok teče samo v eno smer. Zato mora biti LED pravilno obrnjena, sicer ne bo delovala.

    Ena od nogic LED je pozitivni priključek, druga pa negativni. LED ni povsem okrogla in je na eni strani nekoliko bolj ploska. Ta bolj ploska stran je negativni priključek. Ko LED priključite na modul, poskrbite, da bo nogica ob zaobljeni strani povezana z vtičnico, označeno z **+** na zunanji strani modula, ploskejša stran pa z vtičnico bližje sredini modula.

1. Modul LED ima vrtljivi gumb, s katerim lahko nastavite svetlost. Za začetek ga nastavite na najvišjo vrednost: z majhnim križnim izvijačem ga zavrtite do konca v nasprotni smeri urnega kazalca.

1. En konec kabla Grove vstavite v vtičnico na modulu LED. Vstaviti ga je mogoče samo v eni smeri.

1. Ko Wio Terminal ni priključen na računalnik ali drug vir napajanja, drugi konec kabla Grove priključite v desno vtičnico Grove na napravi Wio Terminal, gledano proti zaslonu. To je vtičnica, ki je najbolj oddaljena od gumba za vklop.

    > 💁 Desno vtičnico Grove lahko uporabljate z analognimi ali digitalnimi senzorji in aktuatorji. Leva vtičnica je namenjena vodilu I<sup>2</sup>C ter samo digitalnim senzorjem in aktuatorjem. I<sup>2</sup>C bo obravnavan v poznejši lekciji.

![LED Grove, priključena v desno vtičnico](../../../../../translated_images/sl/wio-led.265a1897e72d7f21.webp)

## Sprogramirajte nočno lučko

Zdaj lahko nočno lučko sprogramirate z vgrajenim svetlobnim senzorjem in LED-diodo Grove.

### Naloga – sprogramirajte nočno lučko

Sprogramirajte nočno lučko.

1. V VS Code odprite projekt nočne lučke, ki ste ga ustvarili v prejšnjem delu te naloge

1. Na dno dodajte naslednjo vrstico `setup` funkcije:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Ta vrstica konfigurira nožico, ki se uporablja za komunikacijo z LED prek vrat Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Naslednjo kodo dodajte neposredno pred `delay` v funkciji loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Ta koda preveri vrednost `light` . Če je ta manjša od 300, pošlje vrednost `HIGH` na `D0` digitalno nožico. Ta `HIGH` je enaka 1, zato se LED vklopi. Če je vrednost svetlobe enaka ali večja od 300, se na nožico pošlje vrednost `LOW` 0, zaradi česar se LED izklopi.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Wio Terminal znova priključite na računalnik in naložite novo kodo, kot ste to storili prej.

1. Povežite serijski monitor. Vrednosti svetlobe bodo prikazane v terminalu.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Pokrijte in odkrijte svetlobni senzor. Opazujte, kako se LED vklopi, če je raven svetlobe 300 ali manj, in izklopi, če je raven svetlobe večja od 300.

![LED, priključena na napravo Wio, se vklaplja in izklaplja glede na spremembe ravni svetlobe](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 To kodo najdete v mapi [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Program nočne lučke je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->