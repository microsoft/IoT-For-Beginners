# គ្រប់គ្រងពន្លឺរាត្រីរបស់អ្នកតាមអ៊ីនធឺណិត - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងជាវពាក្យបញ្ជាដែលផ្ញើពី MQTT broker ទៅកាន់ Wio Terminal របស់អ្នក។

## ជាវពាក្យបញ្ជា

ជំហានបន្ទាប់គឺជាវពាក្យបញ្ជាដែលផ្ញើពី MQTT broker ហើយឆ្លើយតបទៅនឹងពាក្យបញ្ជាទាំងនោះ។

### កិច្ចការ

ជាវពាក្យបញ្ជា។

1. បើកគម្រោង nightlight នៅក្នុង VS Code។

1. បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃ `config.h` ឯកសារ ដើម្បីកំណត់ឈ្មោះប្រធានបទសម្រាប់ពាក្យបញ្ជា៖

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    នេះ `SERVER_COMMAND_TOPIC` គឺជាប្រធានបទដែលឧបករណ៍នឹងជាវ ដើម្បីទទួលពាក្យបញ្ជា LED។

1. បន្ថែមបន្ទាត់ខាងក្រោមនៅចុងបញ្ចប់នៃ `reconnectMQTTClient` មុខងារ ដើម្បីជាវប្រធានបទពាក្យបញ្ជា នៅពេល MQTT client ភ្ជាប់ឡើងវិញ៖

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. បន្ថែមកូដខាងក្រោមនៅក្រោម `reconnectMQTTClient` មុខងារ។

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    មុខងារនេះនឹងជា callback ដែល MQTT client នឹងហៅ នៅពេលវាទទួលសារពីម៉ាស៊ីនមេ។

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. បន្ថែមកូដខាងក្រោមទៅក្នុង `createMQTTClient` មុខងារ៖

    ```cpp
    client.setCallback(clientCallback);
    ```

    កូដនេះកំណត់ `clientCallback` ជាអ្នក callback ដែលត្រូវហៅ នៅពេលទទួលបានសារពី MQTT broker។

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. ផ្ទុកកូដទៅក្នុង Wio Terminal របស់អ្នក ហើយប្រើ Serial Monitor ដើម្បីមើលកម្រិតពន្លឺដែលត្រូវបានផ្ញើទៅ MQTT broker។

1. កែតម្រូវកម្រិតពន្លឺដែលឧបករណ៍រូបវន្ត ឬនិម្មិតរបស់អ្នករកឃើញ។ អ្នកនឹងឃើញសារដែលទទួលបាន និងពាក្យបញ្ជាដែលបានផ្ញើនៅក្នុង terminal។ អ្នកក៏នឹងឃើញ LED បើក និងបិទ អាស្រ័យលើកម្រិតពន្លឺផងដែរ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) ។

😀 អ្នកបានសរសេរកូដឧបករណ៍របស់អ្នកដោយជោគជ័យ ដើម្បីឱ្យវាឆ្លើយតបទៅនឹងពាក្យបញ្ជាពី MQTT broker។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->