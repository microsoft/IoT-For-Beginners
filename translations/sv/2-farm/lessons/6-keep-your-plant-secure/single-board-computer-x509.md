# Använd X.509-certifikatet i enhetskoden – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen ansluter du din virtuella IoT-enhet eller Raspberry Pi till din IoT Hub med hjälp av X.509-certifikatet.

## Anslut enheten till IoT Hub

Nästa steg är att ansluta enheten till IoT Hub med hjälp av X.509-certifikaten.

### Uppgift – anslut till IoT Hub

1. Kopiera nyckel- och certifikatfilerna till mappen som innehåller koden för IoT-enheten. Om du använder en Raspberry Pi via VS Code Remote SSH och skapade nycklarna på din PC eller Mac kan du dra och släppa filerna i Utforskaren i VS Code för att kopiera dem.

1. Öppna `app.py` filen

1. Om du vill ansluta med ett X.509-certifikat behöver du IoT Hubs värdnamn och X.509-certifikatet. Börja med att skapa en variabel som innehåller värdnamnet genom att lägga till följande kod innan enhetsklienten skapas:

    ```python
    host_name = "<host_name>"
    ```

    Ersätt `<host_name>` med värdnamnet för din IoT Hub. Du hittar det i avsnittet `HostName` i `connection_string`. Det är namnet på din IoT Hub och slutar med `.azure-devices.net`

1. Deklarera nedanför detta en variabel med enhets-ID:t:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Du behöver en instans av `X509` klassen som innehåller X.509-filerna. Lägg till `X509` i listan över klasser som importeras från `azure.iot.device` modulen:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Skapa en `X509` klassinstans med hjälp av certifikat- och nyckelfilerna genom att lägga till den här koden nedanför `host_name` deklarationen:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Detta skapar klassen `X509` med hjälp av filerna `soil-moisture-sensor-x509-cert.pem` och `soil-moisture-sensor-x509-key.pem` som skapades tidigare.

1. Ersätt kodraden som skapar `device_client` från en anslutningssträng med följande:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Detta ansluter med X.509-certifikatet i stället för en anslutningssträng.
    
1. Ta bort raden med `connection_string` variabeln.

1. Kör koden. Övervaka meddelandena som skickas till IoT Hub och skicka begäranden om direktmetoder som tidigare. Du ser enheten ansluta och skicka avläsningar av markfuktigheten samt ta emot begäranden om direktmetoder.

> 💁 Du hittar den här koden i mappen [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) eller [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) mappen.

😀 Ditt program för markfuktighetssensorn är anslutet till din IoT Hub med ett X.509-certifikat!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->