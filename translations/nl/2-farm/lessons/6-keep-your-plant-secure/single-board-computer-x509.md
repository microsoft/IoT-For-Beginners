# Gebruik het X.509-certificaat in de code voor je apparaat - Virtuele IoT-hardware en Raspberry Pi

In dit deel van de les verbind je je virtuele IoT-apparaat of Raspberry Pi met je IoT Hub met behulp van het X.509-certificaat.

## Verbind je apparaat met IoT Hub

De volgende stap is je apparaat met IoT Hub verbinden met behulp van de X.509-certificaten.

### Taak - verbinden met IoT Hub

1. Kopieer de sleutel- en certificaatbestanden naar de map met de code voor je IoT-apparaat. Als je een Raspberry Pi gebruikt via VS Code Remote SSH en de sleutels op je pc of Mac hebt gemaakt, kun je de bestanden naar de Verkenner in VS Code slepen om ze te kopiëren.

1. Open het `app.py` bestand

1. Om verbinding te maken met een X.509-certificaat heb je de hostnaam van de IoT Hub en het X.509-certificaat nodig. Maak eerst een variabele met de hostnaam door de volgende code toe te voegen voordat de apparaatclient wordt gemaakt:

    ```python
    host_name = "<host_name>"
    ```

    Vervang `<host_name>` door de hostnaam van je IoT Hub. Je vindt deze in de `HostName` sectie van de `connection_string`. Dit is de naam van je IoT Hub, gevolgd door `.azure-devices.net`

1. Declareer hieronder een variabele met de apparaat-ID:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Je hebt een instantie nodig van de `X509` klasse die de X.509-bestanden bevat. Voeg `X509` toe aan de lijst met klassen die worden geïmporteerd uit de `azure.iot.device` module:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Maak een `X509` klasse-instantie met je certificaat- en sleutelbestanden door deze code onder de `host_name` declaratie toe te voegen:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Hiermee wordt de `X509` klasse gemaakt met de `soil-moisture-sensor-x509-cert.pem` en `soil-moisture-sensor-x509-key.pem` bestanden die eerder zijn gemaakt.

1. Vervang de coderegel die de `device_client` maakt op basis van een verbindingsreeks door de volgende code:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Hiermee maak je verbinding met het X.509-certificaat in plaats van met een verbindingsreeks.
    
1. Verwijder de regel met de `connection_string` variabele.

1. Voer je code uit. Houd de berichten bij die naar IoT Hub worden verzonden en verstuur net als hiervoor aanvragen voor directe methoden. Je ziet dat het apparaat verbinding maakt en metingen van het bodemvocht verzendt, en ook aanvragen voor directe methoden ontvangt.

> 💁 Je vindt deze code in de [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) of [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) map.

😀 Je bodemvochtsensorprogramma is met een X.509-certificaat verbonden met je IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->