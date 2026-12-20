# Подключение устройства Интернета вещей к облаку — виртуальное оборудование Интернета вещей и Raspberry Pi

В этой части урока вы подключите виртуальное устройство Интернета вещей или Raspberry Pi к IoT Hub, чтобы отправлять телеметрию и получать команды.

## Подключение устройства к IoT Hub

Следующий шаг — подключить устройство к IoT Hub.

### Задание — подключение к IoT Hub

1. Откройте `soil-moisture-sensor` папку в VS Code. Если вы используете виртуальное устройство Интернета вещей, убедитесь, что в терминале запущена виртуальная среда.

1. Установите дополнительные пакеты Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` — это библиотека для взаимодействия с IoT Hub.

1. Добавьте следующие инструкции импорта в начало файла `app.py` , ниже существующих инструкций импорта:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Этот код импортирует SDK для взаимодействия с IoT Hub.

1. Удалите `import paho.mqtt.client as mqtt` строку, так как эта библиотека больше не нужна. Удалите весь код MQTT, включая имена тем, весь код, в котором используются `mqtt_client` и `handle_command`. Оставьте цикл `while True:` , просто удалите из него строку `mqtt_client.publish` .

1. Добавьте следующий код после инструкций импорта:

    ```python
    connection_string = "<connection string>"
    ```

    Замените `<connection string>` строкой подключения, которую вы получили для устройства ранее в этом уроке.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Добавьте следующий код после этого, чтобы создать объект клиента устройства, который может взаимодействовать с IoT Hub, и подключить его:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Запустите этот код. Вы увидите, что устройство подключилось.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Отправка телеметрии

Теперь, когда устройство подключено, вы можете отправлять телеметрию в IoT Hub, а не брокеру MQTT.

### Задание — отправка телеметрии

1. Добавьте следующий код внутрь цикла `while True` , непосредственно перед задержкой:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Этот код создаёт сообщение IoT Hub `Message` с показанием влажности почвы в виде строки JSON, а затем отправляет его в IoT Hub как сообщение от устройства к облаку.

## Обработка команд

Устройство должно обрабатывать команду от кода сервера для управления реле. Она отправляется в виде запроса прямого метода.

## Задание — обработка запроса прямого метода

1. Добавьте следующий код перед циклом `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Здесь определяется метод `handle_method_request`, который будет вызываться при вызове прямого метода из IoT Hub. У каждого прямого метода есть имя, и этот код ожидает метод с именем `relay_on` для включения реле и `relay_off` для его выключения.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Для прямых методов требуется ответ, сообщающий вызывающему коду, что запрос обработан. Добавьте следующий код в конец функции `handle_method_request` , чтобы сформировать ответ на запрос:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Этот код отправляет ответ на запрос прямого метода со статусом HTTP 200 и передаёт его обратно в IoT Hub.

1. Добавьте следующий код после определения этой функции:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Этот код указывает клиенту IoT Hub вызывать функцию `handle_method_request` при вызове прямого метода.

> 💁 Этот код можно найти в папке [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) или [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Программа датчика влажности почвы подключена к IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->