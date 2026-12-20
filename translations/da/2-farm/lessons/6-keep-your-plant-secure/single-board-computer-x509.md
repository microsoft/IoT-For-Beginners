# Brug X.509-certifikatet i din enhedskode – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen forbinder du din virtuelle IoT-enhed eller Raspberry Pi til din IoT Hub ved hjælp af X.509-certifikatet.

## Forbind din enhed til IoT Hub

Næste trin er at forbinde din enhed til IoT Hub ved hjælp af X.509-certifikaterne.

### Opgave – forbind til IoT Hub

1. Kopiér nøgle- og certifikatfilerne til den mappe, der indeholder din IoT-enhedskode. Hvis du bruger en Raspberry Pi via VS Code Remote SSH og oprettede nøglerne på din pc eller Mac, kan du trække filerne over i Stifinder i VS Code for at kopiere dem.

1. Åbn `app.py` filen

1. For at oprette forbindelse med et X.509-certifikat skal du bruge IoT Hubs værtsnavn og X.509-certifikatet. Begynd med at oprette en variabel, der indeholder værtsnavnet, ved at tilføje følgende kode, før enhedsklienten oprettes:

    ```python
    host_name = "<host_name>"
    ```

    Erstat `<host_name>` med værtsnavnet for din IoT Hub. Du kan finde det i `HostName` afsnittet i `connection_string`. Det vil være navnet på din IoT Hub, der slutter med `.azure-devices.net`

1. Nedenunder skal du erklære en variabel med enheds-id'et:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Du skal bruge en instans af klassen `X509` med X.509-filerne. Tilføj `X509` til listen over klasser, der importeres fra `azure.iot.device` modulet:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Opret en instans af klassen `X509` med dine certifikat- og nøglefiler ved at tilføje denne kode neden under `host_name` deklarationen:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Dette opretter klassen `X509` ved hjælp af `soil-moisture-sensor-x509-cert.pem` og `soil-moisture-sensor-x509-key.pem` filerne, der blev oprettet tidligere.

1. Erstat kodelinjen, der opretter `device_client` ud fra en forbindelsesstreng, med følgende:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Dette opretter forbindelse ved hjælp af X.509-certifikatet i stedet for en forbindelsesstreng.
    
1. Slet linjen med `connection_string` variablen.

1. Kør din kode. Overvåg de meddelelser, der sendes til IoT Hub, og send direkte metodeanmodninger som før. Du vil se enheden oprette forbindelse og sende målinger af jordfugtigheden samt modtage direkte metodeanmodninger.

> 💁 Du kan finde denne kode i [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) eller [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) mappen.

😀 Dit program til jordfugtighedssensoren er forbundet til din IoT Hub ved hjælp af et X.509-certifikat!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->