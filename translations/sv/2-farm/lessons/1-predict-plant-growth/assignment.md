# Visualisera GDD-data med en Jupyter-anteckningsbok

## Instruktioner

I den här lektionen samlade du in GDD-data med hjälp av en IoT-sensor. För att få bra GDD-data behöver du samla in data under flera dagar. För att visualisera temperaturdata och beräkna GDD kan du använda verktyg som [Jupyter-anteckningsböcker](https://jupyter.org) för att analysera data.

Börja med att samla in data under några dagar. Du måste se till att serverkoden körs hela tiden som din IoT-enhet är igång, antingen genom att justera inställningarna för strömhantering eller genom att köra något i stil med [det här Python-skriptet som håller systemet aktivt](https://github.com/jaqsparow/keep-system-active).

När du har temperaturdata kan du använda Jupyter-anteckningsboken i det här repot för att visualisera datan och beräkna GDD. Jupyter-anteckningsböcker blandar kod och instruktioner i block som kallas *celler*, och ofta innehåller Python-kod. Du kan läsa instruktionerna och sedan köra varje kodblock, ett i taget. Du kan också redigera koden. I den här anteckningsboken kan du till exempel redigera bastemperaturen som används för att beräkna GDD för din växt.

1. Skapa en mapp med namnet `gdd-calculation`

1. Ladda ner [gdd.ipynb](./code-notebook/gdd.ipynb) filen och kopiera den till `gdd-calculation` mappen.

1. Kopiera `temperature.csv` filen som skapats av MQTT-servern

1. Skapa en ny virtuell Python-miljö i `gdd-calculation` mappen.

1. Installera några pip-paket för Jupyter-anteckningsböcker samt bibliotek som behövs för att hantera och rita upp data:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Kör anteckningsboken i Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter startar och öppnar anteckningsboken i webbläsaren. Följ instruktionerna i anteckningsboken för att visualisera de uppmätta temperaturerna och beräkna graddagarna för växtodling.

    ![The jupyter notebook](../../../../../translated_images/sv/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Samla in data | Samla in data för minst två hela dagar | Samla in data för minst en hel dag | Samla in en del data |
| Beräkna GDD | Köra anteckningsboken och beräkna GDD utan problem | Köra anteckningsboken utan problem | Kan inte köra anteckningsboken |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->