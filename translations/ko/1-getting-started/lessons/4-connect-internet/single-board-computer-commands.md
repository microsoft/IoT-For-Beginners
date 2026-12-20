# 인터넷으로 야간 조명 제어하기 - 가상 IoT 하드웨어 및 Raspberry Pi

이 강의의 이 부분에서는 MQTT 브로커에서 Raspberry Pi 또는 가상 IoT 장치로 전송되는 명령을 구독합니다.

## 명령 구독하기

다음 단계는 MQTT 브로커에서 전송되는 명령을 구독하고 이에 응답하는 것입니다.

### 과제

명령을 구독합니다.

1. VS Code에서 야간 조명 프로젝트를 엽니다.

1. 가상 IoT 장치를 사용하는 경우 터미널에서 가상 환경이 실행 중인지 확인합니다. Raspberry Pi를 사용하는 경우에는 가상 환경을 사용하지 않습니다.

1. 다음 항목의 정의 뒤에 다음 코드를 추가합니다 `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    이 `server_command_topic` 은 장치가 LED 명령을 수신하기 위해 구독할 MQTT 토픽입니다.

1. 메인 루프 바로 위에 있는 다음 `mqtt_client.loop_start()` 줄 다음에 다음 코드를 추가합니다:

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

    이 코드는 다음 함수를 정의합니다 `handle_command`, 이 함수는 메시지를 JSON 문서로 읽고 `led_on` 속성의 값을 확인합니다. 이 값이 `True` 으로 설정되어 있으면 LED가 켜지고, 그렇지 않으면 꺼집니다.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. 과제의 이전 부분에서 코드를 실행한 것과 같은 방식으로 코드를 실행합니다. 가상 IoT 장치를 사용하는 경우 CounterFit 앱이 실행 중이고 광 센서와 LED가 올바른 핀에 생성되어 있는지 확인합니다.

1. 실제 장치 또는 가상 장치에서 감지되는 조도를 조정합니다. 수신되는 메시지와 전송되는 명령이 터미널에 표시됩니다. 조도에 따라 LED도 켜지거나 꺼집니다.

> 💁 이 코드는 [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) 폴더 또는 [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) 폴더에서 찾을 수 있습니다.

😀 MQTT 브로커의 명령에 응답하도록 장치를 성공적으로 코딩했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->