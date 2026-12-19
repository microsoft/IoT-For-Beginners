# Yuz di X.509 certificate for your device code - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go connect your virtual IoT device or Raspberry Pi to your IoT Hub wit di X.509 certificate.

## Connect your device to IoT Hub

Di next step na to connect your device to IoT Hub wit di X.509 certificates.

### Task - connect to IoT Hub

1. Copy di key and certificate files go di folder wey get your IoT device code. If you dey use Raspberry Pi through VS Code Remote SSH and you create di keys for your PC or Mac, you fit drag and drop di files inside di explorer for VS Code to copy dem.

1. Open di `app.py` file

1. To connect wit X.509 certificate, you go need di host name of di IoT Hub, and di X.509 certificate. Start by creating one variable wey get di host name, by adding dis code before dem create di device client:

    ```python
    host_name = "<host_name>"
    ```

    Replace `<host_name>` wit your IoT Hub host name. You fit get am from di `HostName` section inside di `connection_string`. Na di name of your IoT Hub, and e go end wit `.azure-devices.net`

1. Below dis, declare one variable wit di device ID:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. You go need one instance of di `X509` class wey get di X.509 files. Add `X509` to di list of classes wey you import from di `azure.iot.device` module:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Create one `X509` class instance wit your certificate and key files by adding dis code below di `host_name` declaration:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Dis go create di `X509` class using di `soil-moisture-sensor-x509-cert.pem` and `soil-moisture-sensor-x509-key.pem` files wey you create earlier.

1. Replace di line of code wey dey create di `device_client` from a connection string, wit dis one:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Dis go connect using di X.509 certificate instead of connection string.
    
1. Delete di line wey get `connection_string` variable.

1. Run your code. Monitor di messages wey dem send to IoT Hub, and send direct method requests like before. You go see di device connecting and sending soil moisture readings, as well as receiving direct method requests.

> 💁 You fit find dis code inside di [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) or [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) folder.

😀 Your soil moisture sensor program don connect to your IoT Hub using X.509 certificate!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->