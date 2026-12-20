# Izdelava nočne lučke – Raspberry Pi

V tem delu lekcije boste Raspberry Pi-ju dodali LED in jo uporabili za izdelavo nočne lučke.

## Strojna oprema

Nočna lučka zdaj potrebuje aktuator.

Aktuator je **LED**, tj. [svetleča dioda](https://wikipedia.org/wiki/Light-emitting_diode) , ki oddaja svetlobo, ko skozenj teče tok. To je digitalni aktuator z dvema stanjema: vklopljenim in izklopljenim. Če mu pošljete vrednost 1, se LED prižge, pri vrednosti 0 pa ugasne. LED je zunanji aktuator Grove, ki ga je treba priključiti na Grove Base HAT na Raspberry Pi-ju.

Logika nočne lučke v psevdokodi je naslednja:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Priključite LED

LED Grove je na voljo kot modul z različnimi LED-diodami, zato lahko izberete želeno barvo.

#### Naloga – priključite LED

Priključite LED.

![LED Grove](../../../../../translated_images/sl/grove-led.6c853be93f473cf2.webp)

1. Izberite LED po svojem okusu in vstavite njeni nožici v luknjici na modulu LED.

    LED-diode so svetleče diode, diode pa so elektronske naprave, skozi katere lahko tok teče samo v eno smer. Zato mora biti LED pravilno obrnjena, sicer ne bo delovala.

    Ena od nožic LED je pozitivni priključek, druga pa negativni. LED ni popolnoma okrogla in je na eni strani nekoliko bolj ploščata. Ploščatejša stran je negativni priključek. Ko LED priključite na modul, poskrbite, da bo priključek na zaobljeni strani povezan z vtičnico z oznako **+** na zunanji strani modula, ploščatejša stran pa z vtičnico bližje sredini modula.

1. Modul LED ima vrtljiv gumb za uravnavanje svetlosti. Za začetek ga nastavite na najvišjo vrednost tako, da ga z majhnim križnim izvijačem zavrtite v nasprotni smeri urnega kazalca, kolikor je mogoče.

1. En konec kabla Grove vstavite v vtičnico na modulu LED. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Raspberry Pi izklopljen, priključite drugi konec kabla Grove v digitalno vtičnico z oznako **D5** na Grove Base HAT-u, pritrjenem na Pi. Ta vtičnica je druga z leve v vrsti vtičnic ob nožicah GPIO.

![LED Grove, priključena na vtičnico D5](../../../../../translated_images/sl/pi-led.97f1d474981dc35d.webp)

## Programirajte nočno lučko

Zdaj lahko nočno lučko programirate s svetlobnim tipalom Grove in LED-diodo Grove.

### Naloga – programirajte nočno lučko

Programirajte nočno lučko.

1. Vklopite Pi in počakajte, da se zažene.

1. V VS Code odprite projekt nočne lučke, ki ste ga ustvarili v prejšnjem delu te naloge. Zaženete ga lahko neposredno na Pi-ju ali pa se povežete z razširitvijo Remote SSH.

1. V datoteko `app.py` dodajte naslednjo kodo, da uvozite zahtevano knjižnico. Dodati jo je treba na vrh, pod druge `import` vrstice.

    ```python
    from grove.grove_led import GroveLed
    ```

    Ukaz `from grove.grove_led import GroveLed` uvozi knjižnico `GroveLed` iz knjižnic Grove Python. Ta knjižnica vsebuje kodo za upravljanje LED-diode Grove.

1. Za deklaracijo `light_sensor` dodajte naslednjo kodo, da ustvarite primerek razreda, ki upravlja LED-diodo:

    ```python
    led = GroveLed(5)
    ```

    Vrstica `led = GroveLed(5)` ustvari primerek razreda `GroveLed` in ga poveže s priključkom **D5** – digitalnim priključkom Grove, na katerega je priključena LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Dodajte preverjanje znotraj `while` zanke in pred `time.sleep` ter preverite ravni svetlobe in vklopite ali izklopite LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ta koda preveri vrednost `light` . Če je ta manjša od 300, pokliče metodo `on` razreda `GroveLed` , ki LED-diodi pošlje digitalno vrednost 1 in jo tako prižge. Če je vrednost svetlobe enaka ali večja od 300, pokliče metodo `off` , ki LED-diodi pošlje digitalno vrednost 0 in jo tako ugasne.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python3 app.py
    ```

    Vrednosti svetlobe bodo izpisane v konzolo.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Pokrijte in odkrijte svetlobno tipalo. Opazujte, kako se LED prižge, ko je raven svetlobe 300 ali manj, in ugasne, ko je raven svetlobe večja od 300.

    > 💁 Če se LED ne prižge, preverite, ali je pravilno obrnjena in ali je vrtljivi gumb nastavljen na največjo svetlost.

![LED, priključena na Pi, se prižiga in ugaša glede na spremembe ravni svetlobe](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 To kodo najdete v mapi [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Program nočne lučke je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->