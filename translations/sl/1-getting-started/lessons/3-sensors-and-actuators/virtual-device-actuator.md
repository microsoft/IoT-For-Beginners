# Izdelava nočne lučke – navidezna strojna oprema IoT

V tem delu lekcije boste svoji navidezni napravi IoT dodali LED-diodo in z njo izdelali nočno lučko.

## Navidezna strojna oprema

Nočna lučka potrebuje en aktuator, ki ga ustvarite v aplikaciji CounterFit.

Aktuator je **LED-dioda**. V fizični napravi IoT bi bila to [svetleča dioda](https://wikipedia.org/wiki/Light-emitting_diode) ki oddaja svetlobo, ko skozenj teče električni tok. To je digitalni aktuator z dvema stanjema: vklopljeno in izklopljeno. Če pošljete vrednost 1, se LED-dioda vklopi, vrednost 0 pa jo izklopi.

Logika nočne lučke v psevdokodi je naslednja:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Dodajanje aktuatorja v CounterFit

Če želite uporabljati navidezno LED-diodo, jo morate dodati v aplikacijo CounterFit

#### Naloga – dodajte aktuator v CounterFit

Dodajte LED-diodo v aplikacijo CounterFit.

1. Preverite, ali se spletna aplikacija CounterFit izvaja iz prejšnjega dela te naloge. Če se ne, jo zaženite in znova dodajte svetlobni senzor.

1. Ustvarite LED-diodo:

    1. V polju *Ustvari aktuator* v podoknu *Aktuator* odprite spustni seznam *Vrsta aktuatorja* in izberite *LED-dioda*.

    1. Nastavite *zatič* na *5*

    1. Izberite gumb **Dodaj** za ustvarjanje LED-diode na zatiču 5

    ![Nastavitve LED-diode](../../../../../translated_images/sl/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED-dioda bo ustvarjena in prikazana na seznamu aktuatorjev.

    ![Ustvarjena LED-dioda](../../../../../translated_images/sl/counterfit-led.c0ab02de6d256ad8.webp)

    Ko ustvarite LED-diodo, lahko njeno barvo spremenite z *izbirnikom* . Izberite gumb **Nastavi** in spremenite barvo, potem ko jo izberete.

### Programiranje nočne lučke

Zdaj lahko nočno lučko programirate s svetlobnim senzorjem in LED-diodo CounterFit.

#### Naloga – programirajte nočno lučko

Programirajte nočno lučko.

1. V VS Code odprite projekt nočne lučke, ki ste ga ustvarili v prejšnjem delu te naloge. Po potrebi zaprite terminal in ga znova ustvarite, da zagotovite, da se izvaja v navideznem okolju.

1. Odprite `app.py` datoteko

1. V `app.py` datoteko dodajte naslednjo kodo za vzpostavitev povezave in uvoz zahtevane knjižnice. Dodati jo je treba na vrh, pod druge `import` vrstice.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Stavek `from counterfit_shims_grove.grove_led import GroveLed` uvozi `GroveLed` iz knjižnic Python za CounterFit Grove shim. Ta knjižnica vsebuje kodo za delo z LED-diodo, ustvarjeno v aplikaciji CounterFit.

1. Za deklaracijo `light_sensor` dodajte naslednjo kodo, da ustvarite primerek razreda, ki upravlja LED-diodo:

    ```python
    led = GroveLed(5)
    ```

    Vrstica `led = GroveLed(5)` ustvari primerek razreda `GroveLed` ki je povezan z zatičem **5** – zatičem CounterFit Grove, na katerega je priključena LED-dioda.

1. Znotraj zanke `while` in pred stavkom `time.sleep` dodajte preverjanje ravni svetlobe ter vklop in izklop LED-diode:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ta koda preveri vrednost `light` . Če je ta manjša od 300, pokliče metodo `on` razreda `GroveLed` , ki LED-diodi pošlje digitalno vrednost 1 in jo tako vklopi. Če je vrednost svetlobe enaka 300 ali večja, pokliče metodo `off` in LED-diodi pošlje digitalno vrednost 0, s čimer jo izklopi.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python3 app.py
    ```

    Vrednosti svetlobe bodo izpisane v konzoli.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Spremenite *vrednost* ali nastavitve *naključnega delovanja* in tako spreminjajte raven svetlobe nad 300 in pod njo. LED-dioda se bo vklapljala in izklapljala.

![LED-dioda v aplikaciji CounterFit se vklaplja in izklaplja, ko se spreminja raven svetlobe](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 To kodo najdete v mapi [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Uspešno ste izdelali program za nočno lučko!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->