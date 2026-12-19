# Kasuta oma seadme koodis X.509 sertifikaati – virtuaalne IoT-riistvara ja Raspberry Pi

Selles õppetunni osas ühendad oma virtuaalse IoT-seadme või Raspberry Pi IoT Hubiga X.509 sertifikaadi abil.

## Seadme ühendamine IoT Hubiga

Järgmise sammuna ühendad oma seadme IoT Hubiga X.509 sertifikaatide abil.

### Ülesanne – IoT Hubiga ühendamine

1. Kopeeri võtme- ja sertifikaadifailid kausta, kus asub sinu IoT-seadme kood. Kui kasutad Raspberry Pi-d VS Code Remote SSH kaudu ja lõid võtmed oma PC- või Mac-arvutis, saad failid VS Code'i failihaldurisse lohistada.

1. Ava `app.py` fail

1. X.509 sertifikaadi abil ühenduse loomiseks läheb vaja IoT Hubi hostinime ja X.509 sertifikaati. Alustuseks loo hostinime sisaldav muutuja, lisades järgmise koodi enne seadmekliendi loomist:

    ```python
    host_name = "<host_name>"
    ```

    Asenda `<host_name>` oma IoT Hubi hostinimega. Selle leiad jaotisest `HostName` jaotises `connection_string`. See on sinu IoT Hubi nimi, mille lõpus on `.azure-devices.net`

1. Deklareeri selle alla muutuja seadme ID-ga:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Sul läheb vaja `X509` klassi eksemplari, mis sisaldab X.509 faile. Lisa `X509` moodulist imporditavate klasside loendisse: `azure.iot.device` moodulist:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Loo `X509` klassi eksemplar, kasutades oma sertifikaadi- ja võtmefaile. Lisa selleks järgmine kood `host_name` deklaratsiooni alla:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    See loob `X509` klassi, kasutades `soil-moisture-sensor-x509-cert.pem` ja `soil-moisture-sensor-x509-key.pem` varem loodud faile.

1. Asenda koodirida, mis loob `device_client` ühendusstringi abil, järgmisega:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Nii luuakse ühendus X.509 sertifikaadi, mitte ühendusstringi abil.
    
1. Kustuta rida, kus on `connection_string` muutuja.

1. Käivita oma kood. Jälgi IoT Hubi saadetud sõnumeid ja saada otsemeetodite päringuid nagu varem. Näed, kuidas seade loob ühenduse ja saadab mulla niiskuse näite, samuti võtab vastu otsemeetodite päringuid.

> 💁 Selle koodi leiad kaustast [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) või [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) kaustast.

😀 Sinu mulla niiskuse anduri programm on X.509 sertifikaadi abil IoT Hubiga ühendatud!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->