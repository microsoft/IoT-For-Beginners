# Ustvarite univerzalni prevajalnik

## Navodila

Univerzalni prevajalnik je naprava, ki lahko prevaja med več jeziki in tako omogoča sporazumevanje ljudem, ki govorijo različne jezike. Uporabite znanje iz zadnjih nekaj lekcij in z dvema napravama IoT izdelajte univerzalni prevajalnik.

> Če nimate dveh naprav, sledite korakom iz prejšnjih nekaj lekcij in nastavite navidezno napravo IoT, ki bo služila kot ena od naprav IoT.

Eno napravo nastavite za en jezik, drugo pa za drug jezik. Vsaka naprava naj sprejema govor, ga pretvori v besedilo, ga prek IoT Hub in aplikacije Functions pošlje drugi napravi, nato pa ga prevede in predvaja prevedeni govor.

> 💁 Namig: Ko pošiljate govor z ene naprave na drugo, pošljite tudi podatek, v katerem jeziku je, da ga bo lažje prevesti. Lahko poskrbite tudi, da se vsaka naprava najprej registrira prek IoT Hub in aplikacije Functions ter posreduje jezike, ki jih podpira, da se shranijo v Azure Storage. Nato lahko za prevajanje uporabite aplikacijo Functions, ki pošlje prevedeno besedilo napravi IoT.

## Merila ocenjevanja

| Merila | Odlično | Ustrezno | Potrebne so izboljšave |
| -------- | --------- | -------- | ----------------- |
| Izdelajte univerzalni prevajalnik | Uspelo vam je izdelati univerzalni prevajalnik, ki govor, zaznan z eno napravo, pretvori v govor v drugem jeziku in ga predvaja druga naprava | Uspelo vam je vzpostaviti delovanje nekaterih komponent, na primer zajemanja govora ali prevajanja, vendar vam ni uspelo izdelati celovite rešitve | Ni vam uspelo izdelati nobenega dela delujočega univerzalnega prevajalnika |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->