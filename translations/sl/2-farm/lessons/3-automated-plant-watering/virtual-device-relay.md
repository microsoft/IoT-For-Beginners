# Upravljanje releja – navidezna strojna oprema IoT

V tem delu lekcije boste navidezni napravi IoT dodali rele poleg senzorja vlažnosti tal in ga upravljali glede na raven vlažnosti tal.

## Navidezna strojna oprema

Navidezna naprava IoT bo uporabljala simulirani rele Grove. Tako bo ta laboratorijska vaja enaka vaji z Raspberry Pi in fizičnim relejem Grove.

Pri fizični napravi IoT bi bil rele običajno odprt rele (kar pomeni, da je izhodni tokokrog odprt oziroma odklopljen, kadar rele ne prejme signala). Tak rele lahko upravlja izhodne tokokroge do 250 V in 10 A.

### Dodajanje releja v CounterFit

Če želite uporabljati navidezni rele, ga morate dodati v aplikacijo CounterFit

#### Naloga

Dodajte rele v aplikacijo CounterFit.

1. Odprite `soil-moisture-sensor` projekt iz prejšnje lekcije v VS Code, če še ni odprt. Ta projekt boste dopolnili.

1. Prepričajte se, da se spletna aplikacija CounterFit izvaja

1. Ustvarite rele:

    1. V *Ustvari aktuator* polju v podoknu *Aktuatorji* spustnem seznamu *Vrsta aktuatorja* izberite *Rele*.

    1. Nastavite *Zatič* na *5*

    1. Izberite **Dodaj** gumb, da ustvarite rele na zatiču 5

    ![Nastavitve releja](../../../../../translated_images/sl/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Rele bo ustvarjen in prikazan na seznamu aktuatorjev.

    ![Ustvarjeni rele](../../../../../translated_images/sl/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programiranje releja

Zdaj lahko aplikacijo senzorja vlažnosti tal programirate tako, da uporablja navidezni rele.

### Naloga

Programirajte navidezno napravo.

1. Odprite `soil-moisture-sensor` projekt iz prejšnje lekcije v VS Code, če še ni odprt. Ta projekt boste dopolnili.

1. V datoteko dodajte naslednjo kodo `app.py` pod obstoječimi uvozi:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Ta stavek uvozi `GroveRelay` iz knjižnic Grove Python shim za komunikacijo z navideznim relejem Grove.

1. Dodajte naslednjo kodo pod deklaracijo razreda `ADC` za ustvarjanje primerka `GroveRelay` primerka:

    ```python
    relay = GroveRelay(5)
    ```

    Ta koda ustvari rele z uporabo zatiča **5**, na katerega ste priključili rele.

1. Če želite preveriti, ali rele deluje, dodajte naslednjo kodo v `while True:` zanko:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koda vklopi rele, počaka 0,5 sekunde in ga nato izklopi.

1. Zaženite aplikacijo Python. Rele se bo vklapljal in izklapljal vsakih 10 sekund, s polsekundnim premorom med vklopom in izklopom. V aplikaciji CounterFit boste videli, kako se navidezni rele sklene in razklene, ko se rele vklaplja in izklaplja.

    ![Navidezni rele se vklaplja in izklaplja](../../../../../images/virtual-relay-turn-on-off.gif)

## Upravljanje releja glede na vlažnost tal

Zdaj, ko rele deluje, ga lahko upravljate glede na odčitke vlažnosti tal.

### Naloga

Upravljajte rele.

1. Izbrišite 3 vrstice kode, ki ste jih dodali za preizkus releja. Namesto njih dodajte naslednjo kodo:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ta koda preveri raven vlažnosti tal, ki jo odčita senzor. Če je vrednost višja od 450, vklopi rele; če pade pod 450, ga izklopi.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Zaženite aplikacijo Python. Rele se bo vklopil ali izklopil glede na raven vlažnosti tal. Spremenite nastavitev *Vrednost* ali nastavitev *Naključno* senzorja vlažnosti tal, da vidite spremembo vrednosti.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 To kodo najdete v mapi [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Program, v katerem navidezni senzor vlažnosti tal upravlja rele, je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->