# IoT 장치를 클라우드에 연결하기 - 가상 IoT 하드웨어 및 Raspberry Pi

이 과정에서는 가상 IoT 장치 또는 Raspberry Pi를 IoT Hub에 연결하여 원격 분석 데이터를 보내고 명령을 받습니다.

## 장치를 IoT Hub에 연결하기

다음 단계는 장치를 IoT Hub에 연결하는 것입니다.

### 작업 - IoT Hub에 연결하기

1. 다음 `soil-moisture-sensor` 폴더를 VS Code에서 엽니다. 가상 IoT 장치를 사용하는 경우 터미널에서 가상 환경이 실행 중인지 확인합니다.

1. 추가 Pip 패키지를 설치합니다:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` 은 IoT Hub와 통신하기 위한 라이브러리입니다.

1. 기존 가져오기 문 아래에 다음 가져오기 문을 `app.py` 파일의 맨 위에 추가합니다:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    이 코드는 IoT Hub와 통신하기 위한 SDK를 가져옵니다.

1. 다음 `import paho.mqtt.client as mqtt` 줄은 이 라이브러리가 더 이상 필요하지 않으므로 제거합니다. 토픽 이름을 포함한 모든 MQTT 코드를 제거하고, 모든 코드에서 사용하는 `mqtt_client` 와 `handle_command`. `while True:` 루프는 유지하고 `mqtt_client.publish` 줄은 이 루프에서 삭제합니다.

1. 가져오기 문 아래에 다음 코드를 추가합니다:

    ```python
    connection_string = "<connection string>"
    ```

    다음을 `<connection string>` 이 과정의 앞부분에서 장치에 대해 가져온 연결 문자열로 바꿉니다.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. 이 코드 아래에 다음 코드를 추가하여 IoT Hub와 통신할 수 있는 장치 클라이언트 객체를 만들고 연결합니다:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. 이 코드를 실행합니다. 장치가 연결되는 것을 볼 수 있습니다.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## 원격 분석 데이터 보내기

이제 장치가 연결되었으므로 MQTT 브로커 대신 IoT Hub로 원격 분석 데이터를 보낼 수 있습니다.

### 작업 - 원격 분석 데이터 보내기

1. 다음 코드를 `while True` 루프 안에서 sleep 바로 앞에 추가합니다:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    이 코드는 토양 수분 측정값을 JSON 문자열로 포함하는 IoT Hub `Message` 를 만든 다음, 이를 장치-클라우드 메시지로 IoT Hub에 보냅니다.

## 명령 처리하기

장치는 릴레이를 제어하기 위해 서버 코드에서 보내는 명령을 처리해야 합니다. 이 명령은 직접 메서드 요청으로 전송됩니다.

## 작업 - 직접 메서드 요청 처리하기

1. 다음 코드를 `while True` 루프 앞에 추가합니다:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    이 코드는 메서드 `handle_method_request`, 즉 IoT Hub에서 직접 메서드가 호출될 때 호출되는 메서드를 정의합니다. 각 직접 메서드에는 이름이 있으며, 이 코드는 릴레이를 켜는 메서드 이름이 `relay_on` 이고 릴레이를 끄는 메서드 이름이 `relay_off` 일 것으로 예상합니다.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. 직접 메서드는 호출한 코드에 처리가 완료되었음을 알리는 응답이 필요합니다. 요청에 대한 응답을 만들려면 `handle_method_request` 함수의 끝에 다음 코드를 추가합니다:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    이 코드는 HTTP 상태 코드 200을 사용하여 직접 메서드 요청에 응답하고, 응답을 IoT Hub로 보냅니다.

1. 이 함수 정의 아래에 다음 코드를 추가합니다:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    이 코드는 IoT Hub 클라이언트가 직접 메서드가 호출될 때 `handle_method_request` 함수를 호출하도록 설정합니다.

> 💁 이 코드는 [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) 또는 [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) 폴더에서 찾을 수 있습니다.

😀 토양 수분 센서 프로그램이 IoT Hub에 연결되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->