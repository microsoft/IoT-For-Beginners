# ഇന്റർനെറ്റിലൂടെ നിങ്ങളുടെ നൈറ്റ്‌ലൈറ്റ് നിയന്ത്രിക്കുക - വെർച്വൽ IoT ഹാർഡ്‌വെയറും Raspberry Piയും

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ Raspberry Pi-യിലേക്കോ വെർച്വൽ IoT ഉപകരണത്തിലേക്കോ ഒരു MQTT ബ്രോക്കർ അയക്കുന്ന കമാൻഡുകൾ നിങ്ങൾക്ക് സബ്‌സ്‌ക്രൈബ് ചെയ്യാം.

## കമാൻഡുകൾ സബ്‌സ്‌ക്രൈബ് ചെയ്യുക

അടുത്ത ഘട്ടം MQTT ബ്രോക്കർ അയക്കുന്ന കമാൻഡുകൾ സബ്‌സ്‌ക്രൈബ് ചെയ്ത് അവയോട് പ്രതികരിക്കുകയാണ്.

### ചെയ്യേണ്ടത്

കമാൻഡുകൾ സബ്‌സ്‌ക്രൈബ് ചെയ്യുക.

1. VS Code-ൽ നൈറ്റ്‌ലൈറ്റ് പ്രോജക്റ്റ് തുറക്കുക.

1. നിങ്ങൾ വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, ടെർമിനലിൽ വെർച്വൽ എൻവയോൺമെന്റ് പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. Raspberry Pi ആണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, നിങ്ങൾ വെർച്വൽ എൻവയോൺമെന്റ് ഉപയോഗിക്കേണ്ടതില്ല.

1. നിർവചനങ്ങൾക്ക് ശേഷം താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    ഈ `server_command_topic` ഉപകരണം LED കമാൻഡുകൾ സ്വീകരിക്കുന്നതിനായി സബ്‌സ്‌ക്രൈബ് ചെയ്യുന്ന MQTT വിഷയമാണ്.

1. പ്രധാന ലൂപ്പിന് തൊട്ടുമുകളിൽ, ഈ `mqtt_client.loop_start()` വരിക്ക് ശേഷം, താഴെക്കൊടുത്തിരിക്കുന്ന കോഡ് ചേർക്കുക:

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

    ഈ കോഡ് ഒരു ഫംഗ്ഷൻ നിർവചിക്കുന്നു, `handle_command`, അത് ഒരു സന്ദേശം JSON ഡോക്യുമെന്റായി വായിക്കുകയും `led_on` പ്രോപ്പർട്ടിയുടെ മൂല്യം പരിശോധിക്കുകയും ചെയ്യുന്നു. അത് `True` ആയി സജ്ജീകരിച്ചിട്ടുണ്ടെങ്കിൽ LED ഓണാകും; അല്ലാത്തപക്ഷം അത് ഓഫ് ചെയ്യും.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. അസൈൻമെന്റിന്റെ മുൻഭാഗത്തെ കോഡ് പ്രവർത്തിപ്പിച്ച അതേ രീതിയിൽ ഈ കോഡ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങൾ വെർച്വൽ IoT ഉപകരണമാണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, CounterFit ആപ്പ് പ്രവർത്തിക്കുന്നുണ്ടെന്നും ലൈറ്റ് സെൻസറും LED-യും ശരിയായ പിന്നുകളിൽ സൃഷ്ടിച്ചിട്ടുണ്ടെന്നും ഉറപ്പാക്കുക.

1. നിങ്ങളുടെ ഭൗതികമോ വെർച്വലോ ആയ ഉപകരണം കണ്ടെത്തുന്ന പ്രകാശനില ക്രമീകരിക്കുക. ലഭിക്കുന്ന സന്ദേശങ്ങളും അയയ്ക്കുന്ന കമാൻഡുകളും ടെർമിനലിൽ എഴുതപ്പെടും. പ്രകാശനിലയെ ആശ്രയിച്ച് LED ഓണാകുകയും ഓഫാകുകയും ചെയ്യും.

> ഈ കോഡ് കണ്ടെത്താനാകുന്നത് [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ഫോൾഡറിലോ [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) ഫോൾഡറിലോ ആണ്.

😀 ഒരു MQTT ബ്രോക്കറിൽ നിന്നുള്ള കമാൻഡുകളോട് പ്രതികരിക്കുന്ന തരത്തിൽ നിങ്ങളുടെ ഉപകരണത്തിന് വിജയകരമായി കോഡ് എഴുതിയിരിക്കുന്നു.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->