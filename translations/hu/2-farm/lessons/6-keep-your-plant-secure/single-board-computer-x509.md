# Az X.509-tanúsítvány használata az eszköz kódjában – virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében az X.509-tanúsítvány használatával csatlakoztatod a virtuális IoT-eszközödet vagy a Raspberry Pi-t az IoT Hubhoz.

## Eszköz csatlakoztatása az IoT Hubhoz

A következő lépés az eszköz csatlakoztatása az IoT Hubhoz az X.509-tanúsítványok használatával.

### Feladat – csatlakozás az IoT Hubhoz

1. Másold a kulcs- és tanúsítványfájlokat abba a mappába, amely az IoT-eszköz kódját tartalmazza. Ha Raspberry Pi-t használsz a VS Code Remote SSH-n keresztül, és a kulcsokat a PC-den vagy Maceden hoztad létre, a fájlokat a VS Code Intézőjébe húzva másolhatod át.

1. Nyisd meg a `app.py` fájlt

1. Az X.509-tanúsítvánnyal való csatlakozáshoz szükséged lesz az IoT Hub állomásnevére és az X.509-tanúsítványra. Először hozz létre egy, az állomásnevet tartalmazó változót az alábbi kód hozzáadásával, még az eszközklienst létrehozó kód előtt:

    ```python
    host_name = "<host_name>"
    ```

    Cseréld le a `<host_name>` részt az IoT Hub állomásnevére. Ezt a `HostName` szakaszban találod a `connection_string`fájlban. Ez az IoT Hub neve lesz, amelynek végződése `.azure-devices.net`

1. Ez alá deklarálj egy változót az eszközazonosítóval:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Szükséged lesz egy `X509` osztály egy példányára, amely tartalmazza az X.509-fájlokat. Add hozzá a `X509` elemet a `azure.iot.device` modulból importált osztályok listájához:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Hozz létre egy `X509` osztálypéldányt a tanúsítvány- és kulcsfájljaid használatával. Add hozzá ezt a kódot a `host_name` deklaráció alá:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Ez létrehozza a `X509` osztályt a korábban létrehozott `soil-moisture-sensor-x509-cert.pem` és `soil-moisture-sensor-x509-key.pem` fájlok használatával.

1. Cseréld le a `device_client` kapcsolati karakterláncból történő létrehozását végző kódsort az alábbiakra:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Ez a kapcsolati karakterlánc helyett az X.509-tanúsítvánnyal csatlakozik.
    
1. Töröld a sort, amely a `connection_string` változót tartalmazza.

1. Futtasd a kódot. Figyeld az IoT Hubnak küldött üzeneteket, és küldj közvetlen metódushívásokat a korábbiak szerint. Látni fogod, hogy az eszköz csatlakozik, talajnedvesség-méréseket küld, valamint közvetlen metódushívásokat fogad.

> 💁 Ezt a kódot a [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) vagy a [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) mappában találod.

😀 A talajnedvesség-érzékelő programod X.509-tanúsítvánnyal csatlakozik az IoT Hubhoz!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->