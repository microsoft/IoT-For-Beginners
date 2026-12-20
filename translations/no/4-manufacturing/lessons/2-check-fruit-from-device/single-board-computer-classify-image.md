# Klassifiser et bilde – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen sender du bildet som kameraet tok, til Custom Vision-tjenesten for å klassifisere det.

## Send bilder til Custom Vision

Custom Vision-tjenesten har et Python-SDK du kan bruke til å klassifisere bilder.

### Oppgave – send bilder til Custom Vision

1. Åpne `fruit-quality-detector` mappen i VS Code. Hvis du bruker en virtuell IoT-enhet, må du sørge for at det virtuelle miljøet kjører i terminalen.

1. Python-SDK-et for å sende bilder til Custom Vision er tilgjengelig som en Pip-pakke. Installer den med følgende kommando:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Legg til følgende import-setninger øverst i `app.py` filen:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Dette henter inn noen moduler fra Custom Vision-bibliotekene: én for å autentisere med prediksjonsnøkkelen og én som gir en prediksjonsklientklasse som kan kalle Custom Vision.

1. Legg til følgende kode nederst i filen:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Erstatt `<prediction_url>` med URL-en du kopierte fra *Prediksjons-URL* dialogboksen tidligere i denne leksjonen. Erstatt `<prediction key>` med prediksjonsnøkkelen du kopierte fra den samme dialogboksen.

1. Prediksjons-URL-en som ble oppgitt i *Prediksjons-URL* dialogboksen, er laget for direkte kall til REST-endepunktet. Python-SDK-et bruker deler av URL-en på forskjellige steder. Legg til følgende kode for å dele opp denne URL-en i delene som trengs:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Dette deler opp URL-en og henter ut endepunktet til `https://<location>.api.cognitive.microsoft.com`, prosjekt-ID-en og navnet på den publiserte iterasjonen.

1. Opprett et prediktorobjekt for å utføre prediksjonen med følgende kode:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Objektet `prediction_credentials` omslutter prediksjonsnøkkelen. Disse brukes deretter til å opprette et prediksjonsklientobjekt som peker på endepunktet.

1. Send bildet til Custom Vision med følgende kode:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Dette spoler bildet tilbake til starten og sender det deretter til prediksjonsklienten.

1. Til slutt viser du resultatene med følgende kode:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Dette går gjennom alle prediksjonene som er returnert, og viser dem i terminalen. Sannsynlighetene som returneres, er desimaltall fra 0 til 1, der 0 betyr 0 % sjanse for at bildet samsvarer med merket, og 1 betyr 100 % sjanse.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Kjør koden mens kameraet peker mot noe frukt, et passende bildesett eller frukt som vises på webkameraet hvis du bruker virtuell IoT-maskinvare. Du ser resultatet i konsollen:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Du vil kunne se bildet som ble tatt, og disse verdiene i **Prediksjoner** -fanen i Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/no/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Du finner denne koden i [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) eller [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) -mappen.

😀 Programmet for klassifisering av fruktkvalitet fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->