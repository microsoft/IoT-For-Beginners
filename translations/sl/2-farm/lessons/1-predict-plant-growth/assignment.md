# Vizualizacija podatkov GDD z Jupyterjevim zvezkom

## Navodila

V tej lekciji ste zbrali podatke GDD s senzorjem IoT. Za pridobitev kakovostnih podatkov GDD jih morate zbirati več dni. Za lažjo vizualizacijo temperaturnih podatkov in izračun GDD lahko uporabite orodja, kot so [Jupyterjevi zvezki](https://jupyter.org) za analizo podatkov.

Začnite z zbiranjem podatkov za nekaj dni. Zagotoviti morate, da se strežniška koda izvaja ves čas delovanja naprave IoT, tako da prilagodite nastavitve upravljanja porabe energije ali zaženete nekaj takega, kot je [ta skript Python, ki ohranja sistem aktiven](https://github.com/jaqsparow/keep-system-active).

Ko zberete temperaturne podatke, jih lahko z Jupyterjevim zvezkom v tem repozitoriju vizualizirate in izračunate GDD. Jupyterjevi zvezki združujejo kodo in navodila v bloke, imenovane *celice*, ki pogosto vsebujejo kodo Python. Navodila lahko preberete in nato zaženete vsak blok kode posebej. Kodo lahko tudi urejate. V tem zvezku lahko na primer uredite osnovno temperaturo, uporabljeno za izračun GDD za vašo rastlino.

1. Ustvarite mapo z imenom `gdd-calculation`

1. Prenesite datoteko [gdd.ipynb](./code-notebook/gdd.ipynb) in jo kopirajte v `gdd-calculation` mapo.

1. Kopirajte `temperature.csv` datoteko, ki jo je ustvaril strežnik MQTT

1. Ustvarite novo navidezno okolje Python v `gdd-calculation` mapi.

1. Namestite nekaj paketov pip za Jupyterjeve zvezke ter knjižnice, potrebne za upravljanje in izris podatkov:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Zaženite zvezek v Jupyterju:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter se bo zagnal in odprl zvezek v vašem brskalniku. Sledite navodilom v zvezku za vizualizacijo izmerjenih temperatur in izračun GDD.

    ![The jupyter notebook](../../../../../translated_images/sl/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Ocenjevalna lestvica

| Merila | Odlično | Zadostno | Potrebno izboljšati |
| -------- | --------- | -------- | ----------------- |
| Zajem podatkov | Zberite podatke za vsaj 2 polna dneva | Zberite podatke za vsaj 1 poln dan | Zberite nekaj podatkov |
| Izračun GDD | Uspešno zaženite zvezek in izračunajte GDD | Uspešno zaženite zvezek | Zvezka ni mogoče zagnati |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->