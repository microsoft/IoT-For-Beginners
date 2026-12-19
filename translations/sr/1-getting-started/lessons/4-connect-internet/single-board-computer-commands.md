# Управљајте ноћним светлом преко интернета — виртуелни IoT хардвер и Raspberry Pi

У овом делу лекције претплатићете се на команде које се шаљу са MQTT брокера на ваш Raspberry Pi или виртуелни IoT уређај.

## Претплатите се на команде

Следећи корак је да се претплатите на команде које се шаљу са MQTT брокера и да реагујете на њих.

### Задатак

Претплатите се на команде.

1. Отворите пројекат за ноћно светло у VS Code-у.

1. Ако користите виртуелни IoT уређај, уверите се да је виртуелно окружење покренуто у терминалу. Ако користите Raspberry Pi, нећете користити виртуелно окружење.

1. Додајте следећи код након дефиниција `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Тема `server_command_topic` је MQTT тема на коју ће се уређај претплатити да би примао команде за LED диоду.

1. Додајте следећи код непосредно изнад главне петље, после `mqtt_client.loop_start()` линије:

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

    Овај код дефинише функцију `handle_command`, која чита поруку као JSON документ и тражи вредност својства `led_on` Ако је подешено на `True` LED диода се укључује, а у супротном се искључује.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Покрените код на исти начин као што сте покренули код из претходног дела задатка. Ако користите виртуелни IoT уређај, уверите се да је апликација CounterFit покренута и да су сензор светлости и LED диода направљени на исправним пиновима.

1. Подесите нивое осветљености које детектује ваш физички или виртуелни уређај. Поруке које се примају и команде које се шаљу исписиваће се у терминалу. LED диода ће се такође укључивати и искључивати у зависности од нивоа осветљености.

> 💁 Овај код можете пронаћи у фасцикли [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) или у фасцикли [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Успешно сте написали код којим ваш уређај реагује на команде MQTT брокера.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->