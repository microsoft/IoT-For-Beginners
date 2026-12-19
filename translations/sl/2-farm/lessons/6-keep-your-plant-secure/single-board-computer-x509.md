# Uporaba potrdila X.509 v kodi naprave – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste svojo navidezno napravo IoT ali Raspberry Pi s potrdilom X.509 povezali s svojim IoT Hubom.

## Povežite napravo z IoT Hubom

Naslednji korak je povezava naprave z IoT Hubom s potrdili X.509.

### Naloga – povezava z IoT Hubom

1. Kopirajte datoteke s ključem in potrdilom v mapo, ki vsebuje kodo vaše naprave IoT. Če uporabljate Raspberry Pi prek VS Code Remote SSH in ste ključe ustvarili v računalniku PC ali Mac, lahko datoteke povlečete v raziskovalec v VS Code, da jih kopirate.

1. Odprite `app.py` datoteko

1. Za povezavo s potrdilom X.509 boste potrebovali ime gostitelja IoT Huba in potrdilo X.509. Najprej ustvarite spremenljivko z imenom gostitelja tako, da pred ustvarjanjem odjemalca naprave dodate naslednjo kodo:

    ```python
    host_name = "<host_name>"
    ```

    Zamenjajte `<host_name>` z imenom gostitelja svojega IoT Huba. To ime lahko najdete v `HostName` razdelku v `connection_string`. To bo ime vašega IoT Huba, ki se konča z `.azure-devices.net`

1. Pod tem deklarirajte spremenljivko z ID-jem naprave:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Potrebovali boste primerek `X509` razreda, ki vsebuje datoteki X.509. Dodajte `X509` na seznam razredov, uvoženih iz modula `azure.iot.device` :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Ustvarite primerek razreda `X509` z uporabo datotek potrdila in ključa tako, da pod deklaracijo `host_name` dodate to kodo:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    S tem boste ustvarili razred `X509` z uporabo datotek `soil-moisture-sensor-x509-cert.pem` in `soil-moisture-sensor-x509-key.pem` , ustvarjenih prej.

1. Zamenjajte vrstico kode, ki ustvari `device_client` iz povezovalnega niza, z naslednjo:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    S tem se boste povezali s potrdilom X.509 namesto s povezovalnim nizom.
    
1. Izbrišite vrstico s spremenljivko `connection_string` .

1. Zaženite kodo. Spremljajte sporočila, poslana v IoT Hub, in pošljite zahteve za neposredne metode kot prej. Videli boste, da se naprava poveže in pošilja odčitke vlažnosti tal ter prejema zahteve za neposredne metode.

> 💁 To kodo najdete v mapi [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) ali v mapi [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) .

😀 Program vašega senzorja vlažnosti tal je povezan z vašim IoT Hubom s potrdilom X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->