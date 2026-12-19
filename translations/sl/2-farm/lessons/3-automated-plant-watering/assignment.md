# Izdelajte učinkovitejši cikel zalivanja

## Navodila

V tej lekciji ste spoznali, kako upravljati rele s podatki senzorja, ta rele pa lahko nato upravlja črpalko v namakalnem sistemu. Pri določeni količini zemlje bi moralo delovanje črpalke enako dolgo vedno enako vplivati na vlažnost tal. To pomeni, da lahko ugotovite, koliko sekund zalivanja ustreza določenemu zmanjšanju odčitka vlažnosti tal. S temi podatki lahko izdelate bolj nadzorovan namakalni sistem.

Pri tej nalogi boste izračunali, kako dolgo naj črpalka deluje pri določenem povečanju vlažnosti tal.

> ⚠️ Če uporabljate navidezno strojno opremo IoT, lahko izvedete ta postopek, vendar rezultate simulirajte tako, da ročno povečate odčitek vlažnosti tal za določeno vrednost za vsako sekundo, ko je rele vklopljen.

1. Začnite s suho zemljo. Izmerite vlažnost tal.

1. Dodajte določeno količino vode, tako da črpalko zaženete za 1 sekundo ali dolijete določeno količino vode.

    > Črpalka mora vedno delovati s stalno hitrostjo, zato mora vsako sekundo delovanja dovesti enako količino vode.

1. Počakajte, da se vlažnost tal ustali, nato odčitajte vrednost.

1. To večkrat ponovite in izdelajte tabelo rezultatov. Primer take tabele je prikazan spodaj.

    | Skupni čas delovanja črpalke | Vlažnost tal | Zmanjšanje |
    | --- | --: | -: |
    | Suha | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Izračunajte povprečno povečanje vlažnosti tal na sekundo dovajanja vode. V zgornjem primeru se odčitek za vsako sekundo dovajanja vode v povprečju zmanjša za 20,3.

1. S temi podatki izboljšajte učinkovitost kode strežnika tako, da črpalko zaženete za potreben čas, da vlažnost tal doseže želeno raven.

## Merila ocenjevanja

| Merila | Odlično | Zadostno | Potrebne so izboljšave |
| -------- | --------- | -------- | ----------------- |
| Zajem podatkov o vlažnosti tal | Zna zajeti več odčitkov po dodajanju določenih količin vode | Zna zajeti nekaj odčitkov po dodajanju določenih količin vode | Zna zajeti le enega ali dva odčitka ali ne zna uporabiti določenih količin vode |
| Umerjanje kode strežnika | Zna izračunati povprečno zmanjšanje odčitka vlažnosti tal in ustrezno posodobiti kodo strežnika | Zna izračunati povprečno zmanjšanje, vendar ne zna posodobiti kode strežnika, ali pa povprečja ne zna pravilno izračunati, vendar to vrednost uporabi za pravilno posodobitev kode strežnika | Ne zna izračunati povprečja ali posodobiti kode strežnika |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->