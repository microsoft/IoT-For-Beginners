# Підключення пристрою Інтернету речей до хмари — віртуальне обладнання Інтернету речей і Raspberry Pi

У цій частині уроку ви підключите свій віртуальний пристрій Інтернету речей або Raspberry Pi до IoT Hub, щоб надсилати телеметрію та отримувати команди.

## Підключення пристрою до IoT Hub

Наступний крок — підключити пристрій до IoT Hub.

### Завдання — підключитися до IoT Hub

1. Відкрийте `soil-moisture-sensor` папку у VS Code. Якщо ви використовуєте віртуальний пристрій Інтернету речей, переконайтеся, що в терміналі запущено віртуальне середовище.

1. Установіть додаткові пакети Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` — це бібліотека для обміну даними з IoT Hub.

1. Додайте наведені нижче імпорти на початку файлу `app.py` , нижче наявних імпортів:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Цей код імпортує SDK для обміну даними з IoT Hub.

1. Видаліть `import paho.mqtt.client as mqtt` рядок, оскільки ця бібліотека більше не потрібна. Видаліть увесь код MQTT, зокрема назви тем, увесь код, який використовує `mqtt_client` і `handle_command`. Залиште `while True:` , просто видаліть `mqtt_client.publish` рядок із цього циклу.

1. Додайте наведений нижче код після операторів імпорту:

    ```python
    connection_string = "<connection string>"
    ```

    Замініть `<connection string>` рядком підключення, отриманим раніше в цьому уроці для пристрою.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Після цього коду додайте наведений нижче фрагмент, щоб створити об’єкт клієнта пристрою, який може обмінюватися даними з IoT Hub, і підключити його:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Запустіть цей код. Ви побачите, що пристрій підключився.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Надсилання телеметрії

Тепер, коли пристрій підключено, ви можете надсилати телеметрію до IoT Hub замість брокера MQTT.

### Завдання — надіслати телеметрію

1. Додайте наведений нижче код усередину циклу `while True` , безпосередньо перед затримкою:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Цей код створює повідомлення IoT Hub `Message` із показником вологості ґрунту у вигляді рядка JSON, а потім надсилає його до IoT Hub як повідомлення від пристрою до хмари.

## Обробка команд

Ваш пристрій має обробляти команду від серверного коду для керування реле. Вона надсилається як запит прямого методу.

## Завдання — обробити запит прямого методу

1. Додайте наведений нижче код перед циклом `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Тут визначається метод `handle_method_request`, який викликатиметься, коли IoT Hub викличе прямий метод. Кожен прямий метод має назву, і цей код очікує метод із назвою `relay_on` щоб увімкнути реле, а `relay_off` щоб вимкнути реле.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Для прямих методів потрібна відповідь, яка повідомляє коду, що викликає метод, про його обробку. Додайте наведений нижче код у кінці функції `handle_method_request` , щоб створити відповідь на запит:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Цей код надсилає відповідь на запит прямого методу з кодом стану HTTP 200 і передає її назад до IoT Hub.

1. Додайте наведений нижче код після визначення цієї функції:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Цей код вказує клієнту IoT Hub викликати функцію `handle_method_request` під час виклику прямого методу.

> 💁 Цей код можна знайти в папці [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) або [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Програма датчика вологості ґрунту підключена до IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->