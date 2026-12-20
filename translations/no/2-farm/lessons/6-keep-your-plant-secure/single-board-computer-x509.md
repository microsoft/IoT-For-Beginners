# Bruk X.509-sertifikatet i enhetskoden din – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen kobler du den virtuelle IoT-enheten eller Raspberry Pi-en til IoT Hub ved hjelp av X.509-sertifikatet.

## Koble enheten til IoT Hub

Neste trinn er å koble enheten til IoT Hub ved hjelp av X.509-sertifikatene.

### Oppgave – koble til IoT Hub

1. Kopier nøkkel- og sertifikatfilene til mappen som inneholder IoT-enhetskoden. Hvis du bruker en Raspberry Pi via VS Code Remote SSH og opprettet nøklene på PC-en eller Mac-en, kan du dra og slippe filene i Utforsker i VS Code for å kopiere dem.

1. Åpne `app.py` -filen

1. For å koble til ved hjelp av et X.509-sertifikat trenger du vertsnavnet til IoT Hub og X.509-sertifikatet. Begynn med å opprette en variabel som inneholder vertsnavnet, ved å legge til følgende kode før enhetsklienten opprettes:

    ```python
    host_name = "<host_name>"
    ```

    Erstatt `<host_name>` med vertsnavnet til IoT Hub-en din. Du finner dette i delen `HostName` i `connection_string`. Det vil være navnet på IoT Hub-en din, etterfulgt av `.azure-devices.net`

1. Nedenfor dette erklærer du en variabel med enhets-ID-en:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Du trenger en instans av `X509` -klassen som inneholder X.509-filene. Legg til `X509` i listen over klasser som importeres fra `azure.iot.device` -modulen:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Opprett en `X509` klasseinstans ved hjelp av sertifikat- og nøkkelfilene dine ved å legge til denne koden nedenfor `host_name` -deklarasjonen:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Dette oppretter `X509` -klassen ved hjelp av `soil-moisture-sensor-x509-cert.pem` og `soil-moisture-sensor-x509-key.pem` -filene som ble opprettet tidligere.

1. Erstatt kodelinjen som oppretter `device_client` fra en tilkoblingsstreng, med følgende:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Dette kobler til ved hjelp av X.509-sertifikatet i stedet for en tilkoblingsstreng.
    
1. Slett linjen med `connection_string` -variabelen.

1. Kjør koden. Følg med på meldingene som sendes til IoT Hub, og send forespørsler om direkte metoder som før. Du vil se at enheten kobler til og sender avlesninger av jordfuktigheten, i tillegg til å motta forespørsler om direkte metoder.

> 💁 Du finner denne koden i [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) eller [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) -mappen.

😀 Programmet for jordfuktighetssensoren er koblet til IoT Hub ved hjelp av et X.509-sertifikat!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->