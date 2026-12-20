# Gamitin ang X.509 certificate sa code ng iyong device - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, ikokonekta mo ang iyong virtual na IoT device o Raspberry Pi sa iyong IoT Hub gamit ang X.509 certificate.

## Ikonekta ang iyong device sa IoT Hub

Ang susunod na hakbang ay ikonekta ang iyong device sa IoT Hub gamit ang mga X.509 certificate.

### Gawain - kumonekta sa IoT Hub

1. Kopyahin ang mga key at certificate file sa folder na naglalaman ng code ng iyong IoT device. Kung gumagamit ka ng Raspberry Pi sa pamamagitan ng VS Code Remote SSH at ginawa mo ang mga key sa iyong PC o Mac, maaari mong i-drag at i-drop ang mga file sa explorer sa VS Code para kopyahin ang mga ito.

1. Buksan ang `app.py` file

1. Para kumonekta gamit ang X.509 certificate, kakailanganin mo ang host name ng IoT Hub at ang X.509 certificate. Magsimula sa paggawa ng variable na naglalaman ng host name sa pamamagitan ng pagdaragdag ng sumusunod na code bago gawin ang device client:

    ```python
    host_name = "<host_name>"
    ```

    Palitan ang `<host_name>` ng host name ng iyong IoT Hub. Makukuha mo ito mula sa `HostName` seksyong nasa `connection_string`. Ito ang magiging pangalan ng iyong IoT Hub, na nagtatapos sa `.azure-devices.net`

1. Sa ibaba nito, magdeklara ng variable na may device ID:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Kakailanganin mo ng instance ng `X509` class na naglalaman ng mga X.509 file. Idagdag ang `X509` sa listahan ng mga class na ini-import mula sa `azure.iot.device` module:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Gumawa ng instance ng `X509` class gamit ang iyong mga certificate at key file sa pamamagitan ng pagdaragdag ng code na ito sa ibaba ng deklarasyon ng `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Gagawa ito ng class na `X509` gamit ang mga `soil-moisture-sensor-x509-cert.pem` at `soil-moisture-sensor-x509-key.pem` file na ginawa kanina.

1. Palitan ang linya ng code na gumagawa ng `device_client` mula sa isang connection string, ng sumusunod:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Kokonekta ito gamit ang X.509 certificate sa halip na connection string.
    
1. Tanggalin ang linyang may `connection_string` variable.

1. Patakbuhin ang iyong code. Subaybayan ang mga mensaheng ipinapadala sa IoT Hub, at magpadala ng mga direktang method request gaya ng dati. Makikita mong kumokonekta ang device at nagpapadala ng mga sukat ng kahalumigmigan ng lupa, gayundin ang pagtanggap nito ng mga direktang method request.

> 💁 Mahahanap mo ang code na ito sa [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) o [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) folder.

😀 Nakakonekta ang programa ng iyong sensor ng kahalumigmigan ng lupa sa iyong IoT Hub gamit ang X.509 certificate!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->