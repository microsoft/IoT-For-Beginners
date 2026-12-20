# Upravljanje releja – Wio Terminal

V tem delu lekcije boste poleg senzorja vlage v tleh napravi Wio Terminal dodali rele in ga upravljali glede na raven vlage v tleh.

## Strojna oprema

Za napravo Wio Terminal potrebujete rele.

Uporabili boste rele [Grove](https://www.seeedstudio.com/Grove-Relay.html), običajno odprt rele (kar pomeni, da je izhodni tokokrog odprt oziroma odklopljen, kadar rele ne prejme signala) ki lahko upravlja izhodne tokokroge do 250 V in 10 A.

To je digitalni aktuator, zato se poveže z digitalnimi pini naprave Wio Terminal. Kombinirana analogna/in digitalna vrata so že v uporabi s senzorjem vlage v tleh, zato ga priključite na druga vrata, ki so kombinirana vrata I<sub>2</sub>C in digitalna vrata.

### Priključite rele

Rele Grove lahko priključite na digitalna vrata naprave Wio Terminal.

#### Naloga

Priključite rele.

![Rele Grove](../../../../../translated_images/sl/grove-relay.d426958ca210fbd0.webp)

1. En konec kabla Grove vstavite v vtičnico na releju. Vstaviti ga je mogoče samo v eni smeri.

1. Ko naprava Wio Terminal ni povezana z računalnikom ali drugim virom napajanja, drugi konec kabla Grove priključite v levo vtičnico Grove na napravi Wio Terminal, ko gledate v zaslon. Senzor vlage v tleh naj ostane priključen v desno vtičnico.

![Rele Grove je priključen v levo vtičnico, senzor vlage v tleh pa v desno vtičnico](../../../../../translated_images/sl/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Senzor vlage v tleh vstavite v zemljo, če tega še niste storili v prejšnji lekciji.

## Programirajte rele

Zdaj lahko napravo Wio Terminal programirate za uporabo priključenega releja.

### Naloga

Programirajte napravo.

1. Odprite `soil-moisture-sensor` projekt iz prejšnje lekcije v VS Code, če še ni odprt. Dodali boste kodo v ta projekt.

2. Za ta aktuator ni knjižnice – gre za digitalni aktuator, ki ga upravlja visok ali nizek signal. Če ga želite vklopiti, pošljete visok signal v pin (3,3 V), če ga želite izklopiti, pošljete nizek signal (0 V). To lahko storite z vgrajeno funkcijo Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funkcijo. Za začetek na dno funkcije dodajte naslednje `setup` za nastavitev kombiniranih vrat I<sub>2</sub>C//digitalnih vrat kot izhodnega pina za pošiljanje napetosti releju:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` je številka vrat za kombinirana vrata I<sub>2</sub>C//digitalna vrata.

1. Če želite preveriti, ali rele deluje, dodajte naslednje v `loop` funkcijo, pod zadnjo `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Koda pošlje visok signal v pin, na katerega je priključen rele, da ga vklopi, počaka 500 ms (pol sekunde), nato pa pošlje nizek signal, da izklopi rele.

1. Zgradite in naložite kodo v Wio Terminal.

1. Ko je koda naložena, se bo rele vklopil in izklopil vsakih 10 sekund, z zakasnitvijo pol sekunde med vklopom in izklopom. Slišali boste klik ob vklopu in nato ob izklopu releja. Ko je rele vklopljen, zasveti lučka LED na plošči Grove, ko je izklopljen, pa ugasne.

    ![Rele se vklaplja in izklaplja](../../../../../images/relay-turn-on-off.gif)

## Upravljanje releja glede na vlago v tleh

Zdaj, ko rele deluje, ga je mogoče upravljati glede na odčitke vlage v tleh.

### Naloga

Upravljajte rele.

1. Izbrišite 3 vrstice kode, ki ste jih dodali za preizkus releja. Zamenjajte jih z naslednjo kodo:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Ta koda preverja raven vlage v tleh s senzorjem vlage v tleh. Če je višja od 450, vklopi rele, in ga izklopi, ko pade pod 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Zgradite in naložite kodo v Wio Terminal.

1. Spremljajte napravo prek serijskega monitorja. Videli boste, kako se rele vklaplja ali izklaplja glede na raven vlage v tleh. Preizkusite v suhi zemlji, nato dodajte vodo.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 To kodo najdete v mapi [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Program, v katerem vaš senzor vlage v tleh upravlja rele, je uspešno deloval!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->