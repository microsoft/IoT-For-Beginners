# គ្រប់គ្រងភ្លើងពេលយប់របស់អ្នកតាមអ៊ីនធឺណិត - ឧបករណ៍ IoT និម្មិត និង Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងជាវពាក្យបញ្ជាដែលបានផ្ញើពី MQTT broker ទៅកាន់ Raspberry Pi ឬឧបករណ៍ IoT និម្មិតរបស់អ្នក។

## ជាវពាក្យបញ្ជា

ជំហានបន្ទាប់គឺជាវពាក្យបញ្ជាដែលបានផ្ញើពី MQTT broker ហើយឆ្លើយតបទៅនឹងពាក្យបញ្ជាទាំងនោះ។

### កិច្ចការ

ជាវពាក្យបញ្ជា។

1. បើកគម្រោងភ្លើងពេលយប់នៅក្នុង VS Code។

1. ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថា terminal កំពុងដំណើរការបរិស្ថាននិម្មិត។ ប្រសិនបើអ្នកកំពុងប្រើ Raspberry Pi អ្នកនឹងមិនប្រើបរិស្ថាននិម្មិតទេ។

1. បន្ថែមកូដខាងក្រោមបន្ទាប់ពីការកំណត់របស់ `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    គឺជា `server_command_topic` ដែលឧបករណ៍នឹងជាវ ដើម្បីទទួលពាក្យបញ្ជា LED។

1. បន្ថែមកូដខាងក្រោមនៅពីលើរង្វិលជុំសំខាន់ បន្ទាប់ពីបន្ទាត់ `mqtt_client.loop_start()` ៖

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    កូដនេះកំណត់អនុគមន៍មួយឈ្មោះ `handle_command`ដែលអានសារជាឯកសារ JSON ហើយស្វែងរកតម្លៃរបស់លក្ខណៈសម្បត្តិ `led_on` ។ ប្រសិនបើវាត្រូវបានកំណត់ជា `True` នោះ LED នឹងបើក បើមិនដូច្នោះទេ វានឹងបិទ។

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. ដំណើរការកូដតាមរបៀបដូចគ្នានឹងពេលអ្នកដំណើរការកូដពីផ្នែកមុននៃកិច្ចការ។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាកម្មវិធី CounterFit កំពុងដំណើរការ ហើយឧបករណ៍ចាប់សញ្ញាពន្លឺ និង LED ត្រូវបានបង្កើតនៅលើ pin ត្រឹមត្រូវ។

1. កែសម្រួលកម្រិតពន្លឺដែលឧបករណ៍ពិត ឬនិម្មិតរបស់អ្នករកឃើញ។ សារដែលទទួលបាន និងពាក្យបញ្ជាដែលបានផ្ញើ នឹងត្រូវបានសរសេរបង្ហាញនៅក្នុង terminal។ LED ក៏នឹងបើក និងបិទទៅតាមកម្រិតពន្លឺផងដែរ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ឬថត [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) ។

😀 អ្នកបានសរសេរកូដឧបករណ៍របស់អ្នកដោយជោគជ័យ ដើម្បីឆ្លើយតបទៅនឹងពាក្យបញ្ជាពី MQTT broker។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->