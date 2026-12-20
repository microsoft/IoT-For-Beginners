# Керуйте нічником через Інтернет — віртуальний IoT-пристрій і Raspberry Pi

У цій частині уроку ви підпишетеся на команди, які надсилає брокер MQTT на ваш Raspberry Pi або віртуальний IoT-пристрій.

## Підпишіться на команди

Наступний крок — підписатися на команди, які надсилає брокер MQTT, і реагувати на них.

### Завдання

Підпишіться на команди.

1. Відкрийте проєкт нічника у VS Code.

1. Якщо ви використовуєте віртуальний IoT-пристрій, переконайтеся, що термінал працює у віртуальному середовищі. Якщо ви використовуєте Raspberry Pi, віртуальне середовище вам не потрібне.

1. Додайте наведений нижче код після визначень `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Тема `server_command_topic` — це тема MQTT, на яку пристрій підписуватиметься, щоб отримувати команди для світлодіода.

1. Додайте наведений нижче код безпосередньо перед основним циклом, після `mqtt_client.loop_start()` рядка:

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

    Цей код визначає функцію, `handle_command`яка зчитує повідомлення як документ JSON і шукає значення властивості `led_on` Якщо для неї встановлено значення `True` світлодіод вмикається, інакше вимикається.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Запустіть код так само, як ви запускали код із попередньої частини завдання. Якщо ви використовуєте віртуальний IoT-пристрій, переконайтеся, що застосунок CounterFit запущено, а датчик освітленості та світлодіод створено на правильних контактах.

1. Змініть рівень освітленості, який визначає ваш фізичний або віртуальний пристрій. Отримані повідомлення та надіслані команди відображатимуться в терміналі. Світлодіод також вмикатиметься й вимикатиметься залежно від рівня освітленості.

> 💁 Цей код можна знайти в папці [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) або в папці [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) папці.

😀 Ви успішно написали код, щоб ваш пристрій реагував на команди брокера MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->