# Visualiseeri GDD-andmeid Jupyter Notebooki abil

## Juhised

Selles õppetükis kogusid IoT-anduri abil GDD-andmeid. Heade GDD-andmete saamiseks pead koguma andmeid mitme päeva jooksul. Temperatuuriandmete visualiseerimiseks ja GDD arvutamiseks saad kasutada selliseid tööriistu nagu [Jupyter Notebooks](https://jupyter.org) andmete analüüsimiseks.

Alusta andmete kogumisega mõne päeva jooksul. Pead tagama, et sinu serverikood töötaks kogu aja, mil sinu IoT-seade töötab, kas toitehalduse sätteid kohandades või käivitades näiteks [seda süsteemi aktiivsena hoidvat Pythoni skripti](https://github.com/jaqsparow/keep-system-active).

Kui sul on temperatuuriandmed olemas, saad kasutada selle hoidla Jupyter Notebooki nende visualiseerimiseks ja GDD arvutamiseks. Jupyter Notebookid ühendavad koodi ja juhised plokkides, mida nimetatakse *lahtriteks*, sageli sisaldavad need Pythoni koodi. Saad juhiseid lugeda ja seejärel käivitada iga koodiploki ükshaaval. Samuti saad koodi muuta. Näiteks saad selles märkmikus muuta baastemperatuuri, mida kasutatakse sinu taime GDD arvutamiseks.

1. Loo kaust nimega `gdd-calculation`

1. Laadi alla [gdd.ipynb](./code-notebook/gdd.ipynb) fail ja kopeeri see `gdd-calculation` kausta.

1. Kopeeri `temperature.csv` MQTT-serveri loodud fail

1. Loo uus Pythoni virtuaalkeskkond `gdd-calculation` kaustas.

1. Installi Jupyter Notebookide jaoks mõned pip-paketid ning teegid, mida on vaja andmete haldamiseks ja visualiseerimiseks:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Käivita märkmik Jupyteris:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter käivitub ja avab märkmiku sinu brauseris. Järgi märkmikus olevaid juhiseid, et visualiseerida mõõdetud temperatuure ja arvutada kasvukraadpäevad.

    ![The jupyter notebook](../../../../../translated_images/et/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Hindamismaatriks

| Kriteeriumid | Suurepärane | Piisav | Vajab parandamist |
| -------- | --------- | -------- | ----------------- |
| Andmete kogumine | Kogu andmeid vähemalt kahe täieliku päeva kohta | Kogu andmeid vähemalt ühe täieliku päeva kohta | Kogu mõningaid andmeid |
| GDD arvutamine | Käivita märkmik edukalt ja arvuta GDD | Käivita märkmik edukalt | Märkmikku ei õnnestu käivitada |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->