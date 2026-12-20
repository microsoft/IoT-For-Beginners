# GDD-gegevens visualiseren met een Jupyter Notebook

## Instructies

In deze les heb je GDD-gegevens verzameld met een IoT-sensor. Om goede GDD-gegevens te krijgen, moet je meerdere dagen gegevens verzamelen. Om temperatuurgegevens te visualiseren en GDD te berekenen, kun je tools zoals [Jupyter Notebooks](https://jupyter.org) gebruiken om de gegevens te analyseren.

Begin met het verzamelen van gegevens gedurende een paar dagen. Je moet ervoor zorgen dat de code op je server blijft draaien zolang je IoT-apparaat aanstaat. Pas hiervoor je instellingen voor energiebeheer aan of voer iets uit zoals [dit Python-script dat het systeem actief houdt](https://github.com/jaqsparow/keep-system-active).

Zodra je temperatuurgegevens hebt, kun je de Jupyter Notebook in deze repo gebruiken om de gegevens te visualiseren en GDD te berekenen. Jupyter Notebooks combineren code en instructies in blokken die *cellen*, worden genoemd. Vaak bevatten die code in Python. Je kunt de instructies lezen en vervolgens elk codeblok afzonderlijk uitvoeren. Je kunt de code ook bewerken. In deze notebook kun je bijvoorbeeld de basistemperatuur aanpassen die wordt gebruikt om de GDD voor je plant te berekenen.

1. Maak een map met de naam `gdd-calculation`

1. Download het bestand [gdd.ipynb](./code-notebook/gdd.ipynb) en kopieer het naar de `gdd-calculation` map.

1. Kopieer het bestand `temperature.csv` dat door de MQTT-server is aangemaakt

1. Maak een nieuwe virtuele Python-omgeving in de `gdd-calculation` map.

1. Installeer enkele pip-pakketten voor Jupyter Notebooks, samen met bibliotheken die nodig zijn om de gegevens te beheren en in een grafiek weer te geven:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Voer de notebook uit in Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter wordt gestart en opent de notebook in je browser. Volg de instructies in de notebook om de gemeten temperaturen te visualiseren en de groeigraaddagen te berekenen.

    ![The jupyter notebook](../../../../../translated_images/nl/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Beoordelingscriteria

| Criteria | Uitstekend | Voldoende | Verbetering nodig |
| -------- | --------- | -------- | ----------------- |
| Gegevens vastleggen | Leg gegevens vast voor minstens 2 volledige dagen | Leg gegevens vast voor minstens 1 volledige dag | Leg wat gegevens vast |
| GDD berekenen | Voer de notebook succesvol uit en bereken de GDD | Voer de notebook succesvol uit | Kan de notebook niet uitvoeren |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->