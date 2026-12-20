# നിങ്ങളുടെ IoT ഉപകരണം ക്ലൗഡുമായി ബന്ധിപ്പിക്കുക - വെർച്വൽ IoT ഹാർഡ്‌വെയറും Raspberry Pi-യും

ഈ പാഠഭാഗത്തിൽ, ടെലിമെട്രി അയയ്ക്കാനും കമാൻഡുകൾ സ്വീകരിക്കാനും നിങ്ങളുടെ വെർച്വൽ IoT ഉപകരണത്തെയോ Raspberry Pi-യെയോ IoT Hub-ുമായി ബന്ധിപ്പിക്കും.

## നിങ്ങളുടെ ഉപകരണം IoT Hub-ുമായി ബന്ധിപ്പിക്കുക

അടുത്തതായി നിങ്ങളുടെ ഉപകരണം IoT Hub-ുമായി ബന്ധിപ്പിക്കണം.

### ചുമതല - IoT Hub-ുമായി ബന്ധിപ്പിക്കുക

1. തുറക്കുക `soil-moisture-sensor` VS Code-ൽ ഫോൾഡർ. നിങ്ങൾ വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, ടെർമിനലിൽ വെർച്വൽ എൻവയോൺമെന്റ് പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.

1. ചില അധിക Pip പാക്കേജുകൾ ഇൻസ്റ്റാൾ ചെയ്യുക:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` നിങ്ങളുടെ IoT Hub-ുമായി ആശയവിനിമയം നടത്താനുള്ള ഒരു ലൈബ്രറിയാണ്.

1. ഇതിന്റ മുകളിലേക്ക് താഴെപ്പറയുന്ന ഇംപോർട്ടുകൾ ചേർക്കുക `app.py` ഫയലിൽ, നിലവിലുള്ള ഇംപോർട്ടുകൾക്ക് താഴെ:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    നിങ്ങളുടെ IoT Hub-ുമായി ആശയവിനിമയം നടത്താനുള്ള SDK ഈ കോഡ് ഇംപോർട്ട് ചെയ്യുന്നു.

1. നീക്കം ചെയ്യുക `import paho.mqtt.client as mqtt` വരി, കാരണം ഇനി ഈ ലൈബ്രറി ആവശ്യമില്ല. വിഷയനാമങ്ങൾ ഉൾപ്പെടെ എല്ലാ MQTT കോഡും, ഉപയോഗിക്കുന്ന എല്ലാ കോഡും നീക്കം ചെയ്യുക `mqtt_client` കൂടാതെ `handle_command`. നിലനിർത്തുക `while True:` ലൂപ്പ്, അതിൽനിന്ന് വെറുതെ നീക്കം ചെയ്യുക `mqtt_client.publish` ഈ ലൂപ്പിൽ നിന്നുള്ള വരി.

1. ഇംപോർട്ട് പ്രസ്താവനകൾക്ക് താഴെ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    connection_string = "<connection string>"
    ```

    മാറ്റിസ്ഥാപിക്കുക `<connection string>` ഈ പാഠത്തിൽ നേരത്തെ ഉപകരണത്തിനായി വീണ്ടെടുത്ത കണക്ഷൻ സ്ട്രിംഗ് ഉപയോഗിച്ച്.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. ഈ കോഡിന് താഴെ, IoT Hub-ുമായി ആശയവിനിമയം നടത്താനും അതിലേക്ക് കണക്റ്റുചെയ്യാനും കഴിയുന്ന ഒരു ഉപകരണ ക്ലയന്റ് ഒബ്ജക്റ്റ് സൃഷ്ടിക്കാൻ താഴെപ്പറയുന്നവ ചേർക്കുക:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. ഈ കോഡ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങളുടെ ഉപകരണം കണക്റ്റുചെയ്യുന്നത് കാണാം.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## ടെലിമെട്രി അയയ്ക്കുക

ഇപ്പോൾ നിങ്ങളുടെ ഉപകരണം കണക്റ്റുചെയ്തതിനാൽ, MQTT ബ്രോക്കറിന് പകരം IoT Hub-ിലേക്ക് ടെലിമെട്രി അയയ്ക്കാം.

### ചുമതല - ടെലിമെട്രി അയയ്ക്കുക

1. താഴെപ്പറയുന്ന കോഡ് ഇതിനുള്ളിൽ ചേർക്കുക `while True` ലൂപ്പിൽ, sleep-ന് തൊട്ടുമുമ്പ്:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    ഈ കോഡ് ഒരു IoT Hub സൃഷ്ടിക്കുന്നു `Message` മണ്ണിലെ ഈർപ്പം റീഡിംഗ് JSON സ്ട്രിംഗായി അടങ്ങിയിരിക്കുന്നതും, തുടർന്ന് ഇത് ഉപകരണത്തിൽ നിന്ന് ക്ലൗഡിലേക്കുള്ള സന്ദേശമായി IoT Hub-ിലേക്ക് അയയ്ക്കുന്നതുമായ.

## കമാൻഡുകൾ കൈകാര്യം ചെയ്യുക

റിലേ നിയന്ത്രിക്കുന്നതിന് സെർവർ കോഡിൽ നിന്നുള്ള ഒരു കമാൻഡ് നിങ്ങളുടെ ഉപകരണം കൈകാര്യം ചെയ്യണം. ഇത് നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥനയായി അയയ്ക്കുന്നു.

## ചുമതല - നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥന കൈകാര്യം ചെയ്യുക

1. ഇതിന് മുമ്പ് താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക `while True` ലൂപ്പ്:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    ഇത് ഒരു മെത്തഡ് നിർവചിക്കുന്നു, `handle_method_request`, IoT Hub നേരിട്ടുള്ള മെത്തഡ് വിളിക്കുമ്പോൾ ഇത് വിളിക്കപ്പെടും. ഓരോ നേരിട്ടുള്ള മെത്തഡിനും ഒരു പേരുണ്ട്; ഈ കോഡ് എന്ന പേരിലുള്ള ഒരു മെത്തഡ് പ്രതീക്ഷിക്കുന്നു `relay_on` റിലേ ഓണാക്കാൻ, കൂടാതെ `relay_off` റിലേ ഓഫാക്കാൻ.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. കൈകാര്യം ചെയ്തതായി വിളിക്കുന്ന കോഡിനെ അറിയിക്കുന്നതിന് നേരിട്ടുള്ള മെത്തഡുകൾക്ക് ഒരു പ്രതികരണം ആവശ്യമാണ്. അഭ്യർത്ഥനയ്ക്കുള്ള പ്രതികരണം സൃഷ്ടിക്കാൻ ഇതിന്റെ അവസാനത്തിൽ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക `handle_method_request` ഫംഗ്ഷൻ:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    ഈ കോഡ് HTTP സ്റ്റാറ്റസ് കോഡ് 200 സഹിതം നേരിട്ടുള്ള മെത്തഡ് അഭ്യർത്ഥനയ്ക്ക് പ്രതികരണം അയയ്ക്കുകയും അത് IoT Hub-ിലേക്ക് തിരിച്ചയയ്ക്കുകയും ചെയ്യുന്നു.

1. ഈ ഫംഗ്ഷൻ നിർവചനത്തിന് താഴെ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    നേരിട്ടുള്ള മെത്തഡ് വിളിക്കുമ്പോൾ `handle_method_request` ഫംഗ്ഷൻ വിളിക്കാൻ ഈ കോഡ് IoT Hub ക്ലയന്റിനോട് പറയുന്നു.

> ഈ കോഡ് ഇവിടെ കണ്ടെത്താം [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) അല്ലെങ്കിൽ [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ മണ്ണിലെ ഈർപ്പം സെൻസർ പ്രോഗ്രാം നിങ്ങളുടെ IoT Hub-ുമായി ബന്ധിപ്പിച്ചിരിക്കുന്നു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->