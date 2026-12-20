# Свързване на вашето IoT устройство с облака — виртуален IoT хардуер и Raspberry Pi

В тази част от урока ще свържете виртуалното си IoT устройство или Raspberry Pi с вашия IoT Hub, за да изпращате телеметрични данни и да получавате команди.

## Свързване на устройството с IoT Hub

Следващата стъпка е да свържете устройството си с IoT Hub.

### Задача — свързване с IoT Hub

1. Отворете папката `soil-moisture-sensor` във VS Code. Ако използвате виртуално IoT устройство, уверете се, че виртуалната среда работи в терминала.

1. Инсталирайте няколко допълнителни Pip пакета:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` е библиотека за комуникация с вашия IoT Hub.

1. Добавете следните импорти в началото на `app.py` файла, след съществуващите импорти:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Този код импортира SDK за комуникация с вашия IoT Hub.

1. Премахнете реда `import paho.mqtt.client as mqtt` тъй като тази библиотека вече не е необходима. Премахнете целия MQTT код, включително имената на темите, както и целия код, който използва `mqtt_client` и `handle_command`. Оставете цикъла `while True:` , просто изтрийте реда `mqtt_client.publish` от този цикъл.

1. Добавете следния код след операторите за импортиране:

    ```python
    connection_string = "<connection string>"
    ```

    Заменете `<connection string>` с низа за връзка, който извлякохте за устройството по-рано в този урок.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Под този код добавете следното, за да създадете обект на клиент за устройството, който може да комуникира с IoT Hub, и да го свържете:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Изпълнете този код. Ще видите, че устройството ви се свързва.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Изпращане на телеметрични данни

След като устройството ви е свързано, можете да изпращате телеметрични данни към IoT Hub вместо към MQTT брокера.

### Задача — изпращане на телеметрични данни

1. Добавете следния код вътре в цикъла `while True` , точно преди командата за изчакване:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Този код създава обект на IoT Hub `Message` съдържащ показанието за влажността на почвата като JSON низ, след което го изпраща към IoT Hub като съобщение от устройство към облак.

## Обработка на команди

Устройството ви трябва да обработва команда от кода на сървъра за управление на релето. Тя се изпраща като заявка за директен метод.

## Задача — обработка на заявка за директен метод

1. Добавете следния код преди цикъла `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Той дефинира метод `handle_method_request`, който ще бъде извикан, когато IoT Hub извика директен метод. Всеки директен метод има име и този код очаква метод с име `relay_on` за включване на релето и `relay_off` за изключването му.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. За директните методи е необходим отговор, който да уведоми извикващия код, че са обработени. Добавете следния код в края на функцията `handle_method_request` , за да създадете отговор на заявката:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Този код изпраща отговор на заявката за директен метод с HTTP код на състоянието 200 и го връща към IoT Hub.

1. Добавете следния код след дефиницията на тази функция:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Този код указва на клиента на IoT Hub да извика функцията `handle_method_request` при извикване на директен метод.

> 💁 Можете да намерите този код в папката [с код за/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) или [с код за/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Програмата на сензора за влажност на почвата вече е свързана с вашия IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->