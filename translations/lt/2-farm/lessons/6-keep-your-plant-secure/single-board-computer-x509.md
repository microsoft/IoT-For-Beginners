# X.509 sertifikato naudojimas įrenginio kode – virtualioji IoT aparatinė įranga ir Raspberry Pi

Šioje pamokos dalyje prijungsite virtualųjį IoT įrenginį arba Raspberry Pi prie savo IoT Hub naudodami X.509 sertifikatą.

## Įrenginio prijungimas prie IoT Hub

Kitas žingsnis – prijungti įrenginį prie IoT Hub naudojant X.509 sertifikatus.

### Užduotis – prijungti prie IoT Hub

1. Nukopijuokite rakto ir sertifikato failus į aplanką, kuriame yra jūsų IoT įrenginio kodas. Jei naudojate Raspberry Pi per VS Code Remote SSH, o raktus sukūrėte asmeniniame arba „Mac“ kompiuteryje, galite nuvilkti failus į VS Code naršyklę ir taip juos nukopijuoti.

1. Atidarykite `app.py` failą

1. Norint prisijungti naudojant X.509 sertifikatą, reikės IoT Hub pagrindinio kompiuterio vardo ir X.509 sertifikato. Pirmiausia sukurkite kintamąjį su pagrindinio kompiuterio vardu – prieš sukurdami įrenginio klientą pridėkite šį kodą:

    ```python
    host_name = "<host_name>"
    ```

    Pakeiskite `<host_name>` savo IoT Hub pagrindinio kompiuterio vardu. Jį galite rasti `HostName` skyriuje, esančiame faile `connection_string`. Tai bus jūsų IoT Hub pavadinimas, pasibaigiantis `.azure-devices.net`

1. Po juo deklaruokite kintamąjį su įrenginio ID:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Jums reikės `X509` klasės egzemplioriaus, kuriame yra X.509 failai. Pridėkite `X509` prie iš `azure.iot.device` modulio importuojamų klasių sąrašo:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Sukurkite `X509` klasės egzempliorių naudodami sertifikato ir rakto failus. Pridėkite šį kodą po `host_name` deklaracijos:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Taip bus sukurta `X509` klasė naudojant anksčiau sukurtus `soil-moisture-sensor-x509-cert.pem` ir `soil-moisture-sensor-x509-key.pem` failus.

1. Pakeiskite kodo eilutę, kuri sukuria `device_client` iš ryšio eilutės, šia eilute:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Taip prisijungsite naudodami X.509 sertifikatą, o ne ryšio eilutę.
    
1. Ištrinkite eilutę su `connection_string` kintamuoju.

1. Paleiskite kodą. Stebėkite į IoT Hub siunčiamus pranešimus ir kaip anksčiau siųskite tiesioginio metodo užklausas. Matysite, kaip įrenginys prisijungia ir siunčia dirvožemio drėgmės rodmenis, taip pat gauna tiesioginio metodo užklausas.

> Šį kodą galite rasti aplanke [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) arba [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) aplanke.

😀 Jūsų dirvožemio drėgmės jutiklio programa prijungta prie IoT Hub naudojant X.509 sertifikatą!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->