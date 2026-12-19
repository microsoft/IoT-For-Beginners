# ភ្ជាប់ឧបករណ៍ IoT របស់អ្នកទៅកាន់ពពក - ឧបករណ៍ IoT និម្មិត និង Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងភ្ជាប់ឧបករណ៍ IoT និម្មិត ឬ Raspberry Pi របស់អ្នកទៅកាន់ IoT Hub របស់អ្នក ដើម្បីផ្ញើទិន្នន័យតេឡេមេទ្រី និងទទួលពាក្យបញ្ជា។

## ភ្ជាប់ឧបករណ៍របស់អ្នកទៅកាន់ IoT Hub

ជំហានបន្ទាប់គឺភ្ជាប់ឧបករណ៍របស់អ្នកទៅកាន់ IoT Hub។

### កិច្ចការ - ភ្ជាប់ទៅកាន់ IoT Hub

1. បើក `soil-moisture-sensor` ថតនៅក្នុង VS Code។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាបរិស្ថាននិម្មិតកំពុងដំណើរការនៅក្នុងស្ថានីយ។

1. ដំឡើងកញ្ចប់ Pip បន្ថែមមួយចំនួន៖

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ជាបណ្ណាល័យសម្រាប់ទាក់ទងជាមួយ IoT Hub របស់អ្នក។

1. បន្ថែមការនាំចូលខាងក្រោមទៅផ្នែកខាងលើនៃ `app.py` ឯកសារ នៅក្រោមការនាំចូលដែលមានស្រាប់៖

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    កូដនេះនាំចូល SDK ដើម្បីទាក់ទងជាមួយ IoT Hub របស់អ្នក។

1. លុប `import paho.mqtt.client as mqtt` ចេញ ព្រោះលែងត្រូវការបណ្ណាល័យនេះទៀតហើយ។ លុបកូដ MQTT ទាំងអស់ រួមទាំងឈ្មោះប្រធានបទ និងកូដទាំងអស់ដែលប្រើ `mqtt_client` និង `handle_command`. រក្សា `while True:` រង្វិលជុំ ប៉ុន្តែលុបបន្ទាត់ `mqtt_client.publish` ចេញពីរង្វិលជុំនេះ។

1. បន្ថែមកូដខាងក្រោមនៅក្រោមសេចក្តីថ្លែងការណ៍នាំចូល៖

    ```python
    connection_string = "<connection string>"
    ```

    ជំនួស `<connection string>` ដោយខ្សែអក្សរតភ្ជាប់ដែលអ្នកបានទាញយកសម្រាប់ឧបករណ៍នេះមុននេះក្នុងមេរៀន។

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. នៅក្រោមកូដនេះ បន្ថែមកូដខាងក្រោម ដើម្បីបង្កើតវត្ថុ device client ដែលអាចទាក់ទងជាមួយ IoT Hub និងភ្ជាប់ទៅកាន់វា៖

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. ដំណើរការកូដនេះ។ អ្នកនឹងឃើញឧបករណ៍របស់អ្នកភ្ជាប់រួច។

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## ផ្ញើទិន្នន័យតេឡេមេទ្រី

ឥឡូវនេះឧបករណ៍របស់អ្នកបានភ្ជាប់ហើយ អ្នកអាចផ្ញើទិន្នន័យតេឡេមេទ្រីទៅកាន់ IoT Hub ជំនួសឱ្យ MQTT broker។

### កិច្ចការ - ផ្ញើទិន្នន័យតេឡេមេទ្រី

1. បន្ថែមកូដខាងក្រោមនៅខាងក្នុង `while True` រង្វិលជុំ នៅមុន sleep៖

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    កូដនេះបង្កើត IoT Hub `Message` ដែលមានតម្លៃសំណើមដីក្នុងទម្រង់ខ្សែអក្សរ JSON ហើយបន្ទាប់មកផ្ញើវាទៅកាន់ IoT Hub ជាសារពីឧបករណ៍ទៅកាន់ពពក។

## ដោះស្រាយពាក្យបញ្ជា

ឧបករណ៍របស់អ្នកត្រូវដោះស្រាយពាក្យបញ្ជាពីកូដម៉ាស៊ីនមេ ដើម្បីគ្រប់គ្រង relay។ ពាក្យបញ្ជានេះត្រូវបានផ្ញើជាសំណើ direct method។

## កិច្ចការ - ដោះស្រាយសំណើ direct method

1. បន្ថែមកូដខាងក្រោមនៅមុន `while True` រង្វិលជុំ៖

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    នេះកំណត់ method មួយឈ្មោះ `handle_method_request`ដែលនឹងត្រូវហៅនៅពេល IoT Hub ហៅ direct method។ Direct method នីមួយៗមានឈ្មោះ ហើយកូដនេះរំពឹងថានឹងមាន method ឈ្មោះ `relay_on` ដើម្បីបើក relay និង `relay_off` ដើម្បីបិទ relay។

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Direct method ត្រូវការការឆ្លើយតប ដើម្បីប្រាប់កូដដែលហៅថា វាត្រូវបានដោះស្រាយរួចហើយ។ បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃអនុគមន៍ `handle_method_request` ដើម្បីបង្កើតការឆ្លើយតបទៅកាន់សំណើ៖

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    កូដនេះផ្ញើការឆ្លើយតបទៅកាន់សំណើ direct method ដោយមានកូដស្ថានភាព HTTP 200 ហើយផ្ញើការឆ្លើយតបនេះត្រឡប់ទៅ IoT Hub។

1. បន្ថែមកូដខាងក្រោមនៅក្រោមនិយមន័យអនុគមន៍នេះ៖

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    កូដនេះប្រាប់ IoT Hub client ឱ្យហៅអនុគមន៍ `handle_method_request` នៅពេលមានការហៅ direct method។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ឬ [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ។

😀 កម្មវិធីឧបករណ៍ចាប់សំណើមដីរបស់អ្នកបានភ្ជាប់ទៅកាន់ IoT Hub របស់អ្នកហើយ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->