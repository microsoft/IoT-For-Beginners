# Upravljanje releja – Raspberry Pi

V tem delu lekcije boste Raspberry Pi poleg senzorja vlažnosti tal dodali še rele in ga upravljali glede na stopnjo vlažnosti tal.

## Strojna oprema

Raspberry Pi potrebuje rele.

Rele, ki ga boste uporabili, je [rele Grove](https://www.seeedstudio.com/Grove-Relay.html), normalno odprt rele (kar pomeni, da je izhodni tokokrog odprt oziroma prekinjen, kadar rele ne prejema signala) in lahko upravlja izhodne tokokroge do 250 V in 10 A.

To je digitalni aktuator, zato ga priključite na digitalni priključek na ploščici Grove Base Hat.

### Priključite rele

Rele Grove lahko priključite na Raspberry Pi.

#### Naloga

Priključite rele.

![Rele Grove](../../../../../translated_images/sl/grove-relay.d426958ca210fbd0.webp)

1. En konec kabla Grove vstavite v vtičnico na releju. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Raspberry Pi izklopljen, drugi konec kabla Grove priključite v digitalno vtičnico z oznako **D5** na ploščici Grove Base Hat, priključeni na Pi. Ta vtičnica je druga z leve v vrsti vtičnic ob nožicah GPIO. Senzor vlažnosti tal pustite priključen v vtičnico **A0** .

![Rele Grove je priključen v vtičnico D5, senzor vlažnosti tal pa v vtičnico A0](../../../../../translated_images/sl/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Senzor vlažnosti tal vstavite v zemljo, če tega še niste storili v prejšnji lekciji.

## Programiranje releja

Raspberry Pi lahko zdaj programirate za uporabo priključenega releja.

### Naloga

Programirajte napravo.

1. Vklopite Pi in počakajte, da se zažene.

1. Odprite `soil-moisture-sensor` projekt iz prejšnje lekcije v programu VS Code, če še ni odprt. Dopolnili boste ta projekt.

1. Dodajte naslednjo kodo v `app.py` datoteko pod obstoječe uvoze:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Ta ukaz uvozi `GroveRelay` iz knjižnic Grove Python za komunikacijo z relejem Grove.

1. Dodajte naslednjo kodo pod deklaracijo `ADC` razreda, da ustvarite primerek `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    S tem ustvarite rele z uporabo nožice **D5**, , digitalne nožice, na katero ste priključili rele.

1. Če želite preveriti, ali rele deluje, dodajte naslednje v `while True:` zanko:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koda vklopi rele, počaka 0,5 sekunde in ga nato izklopi.

1. Zaženite aplikacijo Python. Rele se bo vklopil in izklopil vsakih 10 sekund, med vklopom in izklopom pa bo polsekundni premor. Slišali boste klik ob vklopu in nato ob izklopu releja. Ko je rele vklopljen, zasveti lučka LED na ploščici Grove, ko je izklopljen, pa ugasne.

    ![Rele se vklaplja in izklaplja](../../../../../images/relay-turn-on-off.gif)

## Upravljanje releja glede na vlažnost tal

Zdaj, ko rele deluje, ga lahko upravljate glede na odčitke vlažnosti tal.

### Naloga

Upravljajte rele.

1. Izbrišite tri vrstice kode, ki ste jih dodali za preizkus releja. Zamenjajte jih z naslednjo kodo:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ta koda preveri stopnjo vlažnosti tal, ki jo izmeri senzor vlažnosti tal. Če je vrednost večja od 450, vklopi rele, ko pade pod 450, pa ga izklopi.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Zaženite aplikacijo Python. Rele se bo vklopil ali izklopil glede na stopnjo vlažnosti tal. Preizkusite ga v suhi zemlji, nato pa dodajte vodo.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 To kodo najdete v mapi [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Program, v katerem senzor vlažnosti tal upravlja rele, uspešno deluje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->