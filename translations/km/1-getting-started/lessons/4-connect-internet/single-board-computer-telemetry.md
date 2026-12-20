# គ្រប់គ្រងភ្លើងពេលយប់របស់អ្នកតាមអ៊ីនធឺណិត - ឧបករណ៍ IoT និម្មិត និង Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងផ្ញើទិន្នន័យ telemetry ដែលមានកម្រិតពន្លឺពី Raspberry Pi ឬឧបករណ៍ IoT និម្មិតរបស់អ្នកទៅកាន់ MQTT broker។

## បោះផ្សាយទិន្នន័យ telemetry

ជំហានបន្ទាប់គឺបង្កើតឯកសារ JSON ដែលមានទិន្នន័យ telemetry ហើយផ្ញើវាទៅ MQTT broker។

### កិច្ចការ

បោះផ្សាយទិន្នន័យ telemetry ទៅកាន់ MQTT broker។

1. បើកគម្រោងភ្លើងពេលយប់នៅក្នុង VS Code។

1. ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថា terminal កំពុងដំណើរការបរិស្ថាននិម្មិត។ ប្រសិនបើអ្នកកំពុងប្រើ Raspberry Pi អ្នកនឹងមិនប្រើបរិស្ថាននិម្មិតទេ។

1. បន្ថែម import ខាងក្រោមនៅផ្នែកខាងលើនៃ `app.py` ឯកសារ៖

    ```python
    import json
    ```

    បណ្ណាល័យ `json` ត្រូវបានប្រើដើម្បីអ៊ិនកូដទិន្នន័យ telemetry ជាឯកសារ JSON។

1. បន្ថែមខាងក្រោមបន្ទាប់ពី `client_name` ការប្រកាស៖

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    ប្រធានបទ MQTT `client_telemetry_topic` គឺជាប្រធានបទដែលឧបករណ៍នឹងបោះផ្សាយកម្រិតពន្លឺទៅ។

1. ជំនួសមាតិកានៃ `while True:` រង្វិលជុំនៅចុងបញ្ចប់ឯកសារដោយកូដខាងក្រោម៖

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    កូដនេះវេចខ្ចប់កម្រិតពន្លឺជាឯកសារ JSON ហើយបោះផ្សាយវាទៅ MQTT broker។ បន្ទាប់មក វាផ្អាកដំណើរការមួយរយៈ ដើម្បីកាត់បន្ថយប្រេកង់នៃការផ្ញើសារ។

1. ដំណើរការកូដតាមរបៀបដូចគ្នានឹងពេលដែលអ្នកបានដំណើរការកូដពីផ្នែកមុននៃកិច្ចការ។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាកម្មវិធី CounterFit កំពុងដំណើរការ ហើយឧបករណ៍ចាប់សញ្ញាពន្លឺ និង LED ត្រូវបានបង្កើតនៅលើ pin ត្រឹមត្រូវ។

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ឬនៅក្នុងថត [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) ។

😀 អ្នកបានផ្ញើទិន្នន័យ telemetry ពីឧបករណ៍របស់អ្នកដោយជោគជ័យ។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->