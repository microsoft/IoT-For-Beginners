# Vizualizuokite GDD duomenis naudodami Jupyter Notebook

## Instrukcijos

Šioje pamokoje rinkote GDD duomenis naudodami IoT jutiklį. Norint gauti gerus GDD duomenis, reikia rinkti duomenis kelias dienas. Temperatūros duomenims vizualizuoti ir GDD apskaičiuoti galite naudoti tokius įrankius kaip [Jupyter Notebooks](https://jupyter.org) duomenims analizuoti.

Pirmiausia rinkite duomenis kelias dienas. Turėsite užtikrinti, kad serverio kodas veiktų visą laiką, kol veikia jūsų IoT įrenginys: pakoreguokite energijos valdymo nustatymus arba paleiskite ką nors panašaus į [šį Python scenarijų, kuris neleidžia sistemai užmigti](https://github.com/jaqsparow/keep-system-active).

Kai turėsite temperatūros duomenų, galėsite naudoti šioje saugykloje esantį Jupyter Notebook, kad juos vizualizuotumėte ir apskaičiuotumėte GDD. Jupyter užrašinėse kodas ir instrukcijos pateikiami blokuose, vadinamuose *langeliais*, dažnai juose pateikiamas Python kodas. Galite perskaityti instrukcijas ir vykdyti kiekvieną kodo bloką paeiliui. Taip pat galite redaguoti kodą. Pavyzdžiui, šioje užrašinėje galite pakeisti bazinę temperatūrą, naudojamą jūsų augalo GDD apskaičiuoti.

1. Sukurkite aplanką pavadinimu `gdd-calculation`

1. Atsisiųskite [gdd.ipynb](./code-notebook/gdd.ipynb) failą ir nukopijuokite jį į `gdd-calculation` aplanką.

1. Nukopijuokite `temperature.csv` MQTT serverio sukurtą failą

1. Sukurkite naują Python virtualiąją aplinką `gdd-calculation` aplanke.

1. Įdiekite kelis pip paketus, skirtus Jupyter užrašinėms, ir bibliotekas, kurių reikia duomenims tvarkyti bei braižyti:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Paleiskite užrašinę Jupyter aplinkoje:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter pasileis ir atidarys užrašinę jūsų naršyklėje. Vykdykite užrašinėje pateiktas instrukcijas, kad vizualizuotumėte išmatuotas temperatūras ir apskaičiuotumėte augimo laipsniadienius.

    ![The jupyter notebook](../../../../../translated_images/lt/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai | Reikia patobulinti |
| -------- | --------- | -------- | ----------------- |
| Duomenų rinkimas | Surinkti duomenis bent už 2 visas dienas | Surinkti duomenis bent už 1 visą dieną | Surinkti šiek tiek duomenų |
| GDD apskaičiavimas | Sėkmingai paleista užrašinė ir apskaičiuotas GDD | Sėkmingai paleista užrašinė | Nepavyko paleisti užrašinės |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->