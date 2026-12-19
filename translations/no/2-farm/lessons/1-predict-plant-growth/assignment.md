# Visualiser GDD-data med en Jupyter-notatbok

## Instruksjoner

I denne leksjonen samlet du inn GDD-data ved hjelp av en IoT-sensor. For å få gode GDD-data må du samle inn data over flere dager. For å visualisere temperaturdata og beregne GDD kan du bruke verktøy som [Jupyter Notebooks](https://jupyter.org) for å analysere dataene.

Begynn med å samle inn data i noen dager. Du må sørge for at serverkoden kjører hele tiden IoT-enheten kjører, enten ved å justere strømstyringsinnstillingene eller ved å kjøre noe som [dette Python-skriptet som holder systemet aktivt](https://github.com/jaqsparow/keep-system-active).

Når du har temperaturdata, kan du bruke Jupyter-notatboken i dette repositoriet til å visualisere dataene og beregne GDD. Jupyter-notatbøker kombinerer kode og instruksjoner i blokker som kalles *celler*, som ofte inneholder Python-kode. Du kan lese instruksjonene og deretter kjøre hver kodeblokk, én blokk om gangen. Du kan også redigere koden. I denne notatboken kan du for eksempel endre basistemperaturen som brukes til å beregne GDD for planten din.

1. Opprett en mappe som heter `gdd-calculation`

1. Last ned [gdd.ipynb](./code-notebook/gdd.ipynb) filen, og kopier den til `gdd-calculation` mappen.

1. Kopier `temperature.csv` filen som er opprettet av MQTT-serveren

1. Opprett et nytt virtuelt Python-miljø i `gdd-calculation` mappen.

1. Installer noen pip-pakker for Jupyter-notatbøker, sammen med biblioteker som trengs for å håndtere og plotte dataene:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Kjør notatboken i Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter starter og åpner notatboken i nettleseren din. Følg instruksjonene i notatboken for å visualisere de målte temperaturene og beregne vekstgraddagene.

    ![The jupyter notebook](../../../../../translated_images/no/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Vurderingskriterier

| Kriterier | Svært bra | Tilfredsstillende | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Samle inn data | Samle inn data for minst 2 hele dager | Samle inn data for minst 1 hel dag | Samle inn noen data |
| Beregne GDD | Kjør notatboken og beregn GDD uten problemer | Kjør notatboken uten problemer | Klarer ikke å kjøre notatboken |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->