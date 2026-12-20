# Vizualizacija podataka GDD-a pomoću Jupyter Notebooka

## Upute

U ovoj ste lekciji prikupili podatke o GDD-u pomoću IoT senzora. Da biste dobili kvalitetne podatke o GDD-u, trebate prikupljati podatke tijekom više dana. Za lakšu vizualizaciju temperaturnih podataka i izračun GDD-a možete upotrijebiti alate kao što su [Jupyter Notebooks](https://jupyter.org) za analizu podataka.

Započnite prikupljanjem podataka tijekom nekoliko dana. Morat ćete osigurati da se kod vašeg poslužitelja neprekidno izvršava dok je vaš IoT uređaj uključen, tako da prilagodite postavke upravljanja napajanjem ili pokrenete nešto poput [ove Python skripte koja održava sustav aktivnim](https://github.com/jaqsparow/keep-system-active).

Kad prikupite temperaturne podatke, možete upotrijebiti Jupyter Notebook iz ovog repozitorija da biste ih vizualizirali i izračunali GDD. Jupyterove bilježnice kombiniraju kod i upute u blokovima koji se nazivaju *ćelije*, u kojima se često nalazi Python kod. Možete pročitati upute, a zatim pokretati svaki blok koda, jedan po jedan. Možete i uređivati kod. Primjerice, u ovoj bilježnici možete urediti osnovnu temperaturu koja se koristi za izračun GDD-a za vašu biljku.

1. Stvorite mapu pod nazivom `gdd-calculation`

1. Preuzmite datoteku [gdd.ipynb](./code-notebook/gdd.ipynb) i kopirajte je u mapu `gdd-calculation` .

1. Kopirajte datoteku `temperature.csv` koju je izradio MQTT poslužitelj

1. Stvorite novo virtualno okruženje za Python u mapi `gdd-calculation` .

1. Instalirajte nekoliko paketa pip za Jupyterove bilježnice, kao i biblioteke potrebne za upravljanje podacima i njihovo prikazivanje:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Pokrenite bilježnicu u Jupyteru:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter će se pokrenuti i otvoriti bilježnicu u vašem pregledniku. Slijedite upute u bilježnici da biste vizualizirali izmjerene temperature i izračunali stupanj-dane rasta.

    ![The jupyter notebook](../../../../../translated_images/hr/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebno poboljšati |
| -------- | --------- | -------- | ----------------- |
| Prikupljanje podataka | Prikupljena su najmanje 2 puna dana podataka | Prikupljen je najmanje 1 puni dan podataka | Prikupljeno je nešto podataka |
| Izračun GDD-a | Bilježnica je uspješno pokrenuta i GDD je izračunat | Bilježnica je uspješno pokrenuta | Bilježnicu nije moguće pokrenuti |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->