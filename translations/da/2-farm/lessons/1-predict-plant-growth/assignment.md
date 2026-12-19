# Visualisér GDD-data ved hjælp af en Jupyter-notesbog

## Instruktioner

I denne lektion indsamlede du GDD-data ved hjælp af en IoT-sensor. For at få gode GDD-data skal du indsamle data over flere dage. Du kan bruge værktøjer som [Jupyter Notebooks](https://jupyter.org) til at analysere dataene.

Begynd med at indsamle data i nogle dage. Du skal sørge for, at din serverkode kører, så længe din IoT-enhed er tændt, enten ved at justere strømstyringsindstillingerne eller ved at køre noget i stil med [dette Python-script, der holder systemet aktivt](https://github.com/jaqsparow/keep-system-active).

Når du har temperaturdata, kan du bruge Jupyter-notesbogen i dette repo til at visualisere dem og beregne GDD. Jupyter-notesbøger blander kode og instruktioner i blokke, der kaldes *celler*, ofte med kode i Python. Du kan læse instruktionerne og derefter køre hver kodeblok én ad gangen. Du kan også redigere koden. I denne notesbog kan du for eksempel redigere basistemperaturen, der bruges til at beregne GDD for din plante.

1. Opret en mappe kaldet `gdd-calculation`

1. Download [gdd.ipynb](./code-notebook/gdd.ipynb) filen, og kopiér den til `gdd-calculation` mappen.

1. Kopiér `temperature.csv` filen, der er oprettet af MQTT-serveren

1. Opret et nyt virtuelt Python-miljø i `gdd-calculation` mappen.

1. Installér nogle pip-pakker til Jupyter-notesbøger samt biblioteker, der skal bruges til at håndtere og plotte dataene:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Kør notesbogen i Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter starter og åbner notesbogen i din browser. Følg instruktionerne i notesbogen for at visualisere de målte temperaturer og beregne graddage for vækst.

    ![The jupyter notebook](../../../../../translated_images/da/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkeligt | Kræver forbedring |
| -------- | --------- | -------- | ----------------- |
| Indsaml data | Indsaml data for mindst 2 hele dage | Indsaml data for mindst 1 hel dag | Indsaml nogle data |
| Beregn GDD | Kør notesbogen uden problemer, og beregn GDD | Kør notesbogen uden problemer | Kan ikke køre notesbogen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->