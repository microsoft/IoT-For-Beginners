# Повежите свој IoT уређај са облаком – виртуелни IoT хардвер и Raspberry Pi

У овом делу лекције повезаћете свој виртуелни IoT уређај или Raspberry Pi са услугом IoT Hub, да бисте слали телеметрију и примали команде.

## Повежите уређај са услугом IoT Hub

Следећи корак је да повежете уређај са услугом IoT Hub.

### Задатак – повезивање са услугом IoT Hub

1. Отворите `soil-moisture-sensor` фасциклу у програму VS Code. Ако користите виртуелни IoT уређај, проверите да ли је виртуелно окружење покренуто у терминалу.

1. Инсталирајте још неке Pip пакете:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` је библиотека за комуникацију са услугом IoT Hub.

1. Додајте следеће увозе на почетак датотеке `app.py` , испод постојећих увоза:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Овај код увози SDK за комуникацију са услугом IoT Hub.

1. Уклоните линију `import paho.mqtt.client as mqtt` , јер ова библиотека више није потребна. Уклоните сав MQTT код, укључујући називе тема и сав код који користи `mqtt_client` и `handle_command`. Задржите `while True:` петљу, само избришите линију `mqtt_client.publish` из ове петље.

1. Додајте следећи код испод наредби за увоз:

    ```python
    connection_string = "<connection string>"
    ```

    Замените `<connection string>` ниском за повезивање коју сте раније у овој лекцији преузели за уређај.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Испод овог кода додајте следеће да бисте креирали објекат клијента уређаја који може да комуницира са услугом IoT Hub, и повежите га:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Покрените овај код. Видећете да се уређај повезује.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Слање телеметрије

Сада када је уређај повезан, можете да шаљете телеметрију услузи IoT Hub уместо MQTT брокеру.

### Задатак – слање телеметрије

1. Додајте следећи код унутар петље `while True` , непосредно пре паузе:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Овај код креира IoT Hub поруку `Message` која садржи очитавање влаге у земљишту као JSON ниску, а затим је шаље услузи IoT Hub као поруку од уређаја ка облаку.

## Обрада команди

Уређај треба да обради команду из кода сервера за управљање релејем. Команда се шаље као захтев директног метода.

## Задатак – обрада захтева директног метода

1. Додајте следећи код пре петље `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Ово дефинише метод `handle_method_request`, који ће бити позван када IoT Hub позове директни метод. Сваки директни метод има назив, а овај код очекује метод под називом `relay_on` за укључивање релеја, а `relay_off` за искључивање релеја.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Директни методи захтевају одговор којим се позивајући код обавештава да су обрађени. Додајте следећи код на крај функције `handle_method_request` да бисте креирали одговор на захтев:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Овај код шаље одговор на захтев директног метода са HTTP статусним кодом 200 и прослеђује га услузи IoT Hub.

1. Додајте следећи код испод дефиниције ове функције:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Овај код упућује IoT Hub клијента да позове функцију `handle_method_request` када се позове директни метод.

> 💁 Овај код можете пронаћи у фасцикли [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) или [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 Програм сензора влаге у земљишту повезан је са услугом IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->