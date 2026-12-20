# നിങ്ങളുടെ നൈറ്റ്‌ലൈറ്റ് ഇന്റർനെറ്റിലൂടെ നിയന്ത്രിക്കുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, MQTT ബ്രോക്കറിൽ നിന്ന് നിങ്ങളുടെ Wio Terminal-ലേക്ക് അയയ്ക്കുന്ന കമാൻഡുകൾ നിങ്ങൾ സബ്‌സ്‌ക്രൈബ് ചെയ്യും.

## കമാൻഡുകൾ സബ്‌സ്‌ക്രൈബ് ചെയ്യുക

അടുത്തതായി, MQTT ബ്രോക്കറിൽ നിന്ന് അയയ്ക്കുന്ന കമാൻഡുകൾ സബ്‌സ്‌ക്രൈബ് ചെയ്ത് അവയോട് പ്രതികരിക്കണം.

### ചുമതല

കമാൻഡുകൾ സബ്‌സ്‌ക്രൈബ് ചെയ്യുക.

1. VS Code-ൽ നൈറ്റ്‌ലൈറ്റ് പ്രോജക്റ്റ് തുറക്കുക.

1. കമാൻഡുകൾക്കായുള്ള ടോപ്പിക് പേര് നിർവചിക്കാൻ, താഴെപ്പറയുന്ന കോഡ് `config.h` ഫയലിന്റെ അടിയിൽ ചേർക്കുക:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    ഈ `SERVER_COMMAND_TOPIC` എന്നത് LED കമാൻഡുകൾ സ്വീകരിക്കുന്നതിനായി ഉപകരണം സബ്‌സ്‌ക്രൈബ് ചെയ്യുന്ന ടോപ്പിക്കാണ്.

1. കമാൻഡ് ടോപ്പിക്കിലേക്ക് സബ്‌സ്‌ക്രൈബ് ചെയ്യുന്നതിനായി, MQTT ക്ലയന്റ് വീണ്ടും കണക്റ്റ് ചെയ്യുമ്പോൾ `reconnectMQTTClient` ഫംഗ്ഷന്റെ അവസാനം താഴെപ്പറയുന്ന വരി ചേർക്കുക:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. താഴെപ്പറയുന്ന കോഡ് `reconnectMQTTClient` ഫംഗ്ഷന് താഴെ ചേർക്കുക.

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

    സെർവറിൽ നിന്ന് ഒരു സന്ദേശം ലഭിക്കുമ്പോൾ MQTT ക്ലയന്റ് വിളിക്കുന്ന callback ആയിരിക്കും ഈ ഫംഗ്ഷൻ.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. താഴെപ്പറയുന്ന കോഡ് `createMQTTClient` ഫംഗ്ഷനിൽ ചേർക്കുക:

    ```cpp
    client.setCallback(clientCallback);
    ```

    ഈ കോഡ് `clientCallback` MQTT ബ്രോക്കറിൽ നിന്ന് ഒരു സന്ദേശം ലഭിക്കുമ്പോൾ വിളിക്കേണ്ട callback ആയി സജ്ജമാക്കുന്നു.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. നിങ്ങളുടെ Wio Terminal-ലേക്ക് കോഡ് അപ്‌ലോഡ് ചെയ്ത്, MQTT ബ്രോക്കറിലേക്ക് അയയ്ക്കുന്ന പ്രകാശനിലകൾ കാണാൻ Serial Monitor ഉപയോഗിക്കുക.

1. നിങ്ങളുടെ ഭൗതികമോ വെർച്വലോ ആയ ഉപകരണം കണ്ടെത്തുന്ന പ്രകാശനിലകൾ ക്രമീകരിക്കുക. ടെർമിനലിൽ സന്ദേശങ്ങൾ ലഭിക്കുന്നതും കമാൻഡുകൾ അയയ്ക്കുന്നതും നിങ്ങൾക്ക് കാണാം. പ്രകാശനില അനുസരിച്ച് LED ഓണാകുന്നതും ഓഫാകുന്നതും കാണാം.

> ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകും: [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) ഫോൾഡറിൽ.

😀 MQTT ബ്രോക്കറിൽ നിന്നുള്ള കമാൻഡുകളോട് പ്രതികരിക്കുന്നതിന് നിങ്ങളുടെ ഉപകരണത്തിന് കോഡ് വിജയകരമായി എഴുതി.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->