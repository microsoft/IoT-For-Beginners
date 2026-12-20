# 인터넷으로 야간 조명 제어하기 - Wio Terminal

이 단원에서는 MQTT 브로커에서 Wio Terminal로 전송된 명령을 구독합니다.

## 명령 구독

다음 단계는 MQTT 브로커에서 전송된 명령을 구독하고 이에 응답하는 것입니다.

### 작업

명령을 구독합니다.

1. VS Code에서 야간 조명 프로젝트를 엽니다.

1. 다음 코드를 `config.h` 파일의 맨 아래에 추가하여 명령의 토픽 이름을 정의합니다:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    는 `SERVER_COMMAND_TOPIC` LED 명령을 수신하기 위해 장치가 구독할 토픽입니다.

1. 다음 줄을 `reconnectMQTTClient` 함수의 끝에 추가하여 MQTT 클라이언트가 다시 연결될 때 명령 토픽을 구독하도록 합니다:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. 다음 코드를 `reconnectMQTTClient` 함수 아래에 추가합니다.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    이 함수는 서버에서 메시지를 수신할 때 MQTT 클라이언트가 호출하는 콜백이 됩니다.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. 다음 코드를 `createMQTTClient` 함수에 추가합니다:

    ```cpp
    client.setCallback(clientCallback);
    ```

    이 코드는 `clientCallback` 를 MQTT 브로커에서 메시지를 수신할 때 호출할 콜백으로 설정합니다.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. 코드를 Wio Terminal에 업로드하고, 시리얼 모니터를 사용해 MQTT 브로커로 전송되는 조명 수준을 확인합니다.

1. 실제 또는 가상 장치가 감지하는 조명 수준을 조정합니다. 터미널에서 메시지가 수신되고 명령이 전송되는 것을 볼 수 있습니다. 조명 수준에 따라 LED가 켜지고 꺼지는 것도 확인할 수 있습니다.

> 💁 이 코드는 [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 MQTT 브로커의 명령에 응답하도록 장치를 성공적으로 코딩했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->