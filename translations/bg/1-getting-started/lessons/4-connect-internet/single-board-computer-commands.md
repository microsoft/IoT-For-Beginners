# Управлявайте нощната си лампа през интернет – виртуален IoT хардуер и Raspberry Pi

В тази част на урока ще се абонирате за командите, изпращани от MQTT брокер до вашия Raspberry Pi или виртуално IoT устройство.

## Абониране за команди

Следващата стъпка е да се абонирате за командите, изпращани от MQTT брокера, и да реагирате на тях.

### Задача

Абонирайте се за командите.

1. Отворете проекта за нощната лампа във VS Code.

1. Ако използвате виртуално IoT устройство, уверете се, че терминалът работи във виртуалната среда. Ако използвате Raspberry Pi, няма да използвате виртуална среда.

1. Добавете следния код след дефинициите на `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Променливата `server_command_topic` е MQTT темата, за която устройството ще се абонира, за да получава команди за светодиода.

1. Добавете следния код точно над основния цикъл, след реда `mqtt_client.loop_start()` :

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

    Този код дефинира функция, `handle_command`, която прочита съобщение като JSON документ и търси стойността на свойството `led_on` Ако то е зададено на `True` светодиодът се включва, в противен случай се изключва.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Стартирайте кода по същия начин, както стартирахте кода от предишната част на задачата. Ако използвате виртуално IoT устройство, уверете се, че приложението CounterFit работи и че сензорът за светлина и светодиодът са създадени на правилните пинове.

1. Променяйте нивата на осветеност, засичани от физическото или виртуалното ви устройство. Получаваните съобщения и изпращаните команди ще се показват в терминала. Светодиодът също ще се включва и изключва в зависимост от нивото на осветеност.

> 💁 Можете да намерите този код в папката [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) или в папката [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Успешно програмирахте устройството си да реагира на команди от MQTT брокер.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->