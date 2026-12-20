# Kontrolin ang iyong nightlight sa Internet - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, mag-su-subscribe ka sa mga command na ipinapadala mula sa MQTT broker papunta sa iyong Raspberry Pi o virtual IoT device.

## Mag-subscribe sa mga command

Ang susunod na hakbang ay mag-subscribe sa mga command na ipinapadala mula sa MQTT broker at tumugon sa mga ito.

### Gawain

Mag-subscribe sa mga command.

1. Buksan ang nightlight project sa VS Code.

1. Kung virtual IoT device ang ginagamit mo, tiyaking pinapatakbo ng terminal ang virtual environment. Kung Raspberry Pi ang ginagamit mo, hindi ka gagamit ng virtual environment.

1. Idagdag ang sumusunod na code pagkatapos ng mga depinisyon ng `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Ang `server_command_topic` ay ang MQTT topic kung saan mag-su-subscribe ang device para makatanggap ng mga LED command.

1. Idagdag ang sumusunod na code sa itaas mismo ng main loop, pagkatapos ng `mqtt_client.loop_start()` linya:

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

    Tinutukoy ng code na ito ang isang function `handle_command`, na nagbabasa ng mensahe bilang JSON document at hinahanap ang value ng `led_on` property. Kung nakatakda ito sa `True` bubuksan ang LED; kung hindi, papatayin ito.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Patakbuhin ang code gaya ng pagpapatakbo mo sa code mula sa nakaraang bahagi ng takdang-aralin. Kung virtual IoT device ang ginagamit mo, tiyaking tumatakbo ang CounterFit app at nagawa ang light sensor at LED sa mga tamang pin.

1. Isaayos ang mga antas ng liwanag na natutukoy ng iyong pisikal o virtual na device. Isusulat sa terminal ang mga natatanggap na mensahe at ipinapadalang command. Bubuksan at papatayin din ang LED depende sa antas ng liwanag.

> Mahahanap mo ang code na ito sa [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) na folder o sa [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) na folder.

😀 Matagumpay mong na-code ang iyong device upang tumugon sa mga command mula sa isang MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->