# Управляйте ночником через Интернет — виртуальное оборудование IoT и Raspberry Pi

В этой части урока вы подпишетесь на команды, отправляемые брокером MQTT на Raspberry Pi или виртуальное устройство IoT.

## Подписка на команды

Следующий шаг — подписаться на команды, отправляемые брокером MQTT, и реагировать на них.

### Задание

Подпишитесь на команды.

1. Откройте проект ночника в VS Code.

1. Если вы используете виртуальное устройство IoT, убедитесь, что в терминале запущена виртуальная среда. Если вы используете Raspberry Pi, виртуальная среда вам не понадобится.

1. Добавьте следующий код после определений `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Топик `server_command_topic` — это топик MQTT, на который устройство будет подписываться, чтобы получать команды для светодиода.

1. Добавьте следующий код непосредственно перед основным циклом, после строки `mqtt_client.loop_start()` :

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

    Этот код определяет функцию, `handle_command`, которая читает сообщение как документ JSON и ищет значение свойства `led_on` . Если оно равно `True` , светодиод включается, в противном случае он выключается.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Запустите код так же, как вы запускали код из предыдущей части задания. Если вы используете виртуальное устройство IoT, убедитесь, что приложение CounterFit запущено, а датчик освещённости и светодиод созданы для правильных контактов.

1. Изменяйте уровень освещённости, определяемый физическим или виртуальным устройством. Получаемые сообщения и отправляемые команды будут отображаться в терминале. Светодиод также будет включаться и выключаться в зависимости от уровня освещённости.

> 💁 Этот код можно найти в папке [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) или в папке [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Вы успешно написали код, позволяющий устройству реагировать на команды брокера MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->