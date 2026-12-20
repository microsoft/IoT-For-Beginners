# 디바이스 코드에서 X.509 인증서 사용 - 가상 IoT 하드웨어 및 Raspberry Pi

이 수업에서는 X.509 인증서를 사용하여 가상 IoT 디바이스 또는 Raspberry Pi를 IoT Hub에 연결합니다.

## 디바이스를 IoT Hub에 연결

다음 단계는 X.509 인증서를 사용하여 디바이스를 IoT Hub에 연결하는 것입니다.

### 작업 - IoT Hub에 연결

1. 키 파일과 인증서 파일을 IoT 디바이스 코드가 들어 있는 폴더로 복사합니다. VS Code Remote SSH를 통해 Raspberry Pi를 사용하고 PC 또는 Mac에서 키를 만들었다면, VS Code의 탐색기로 파일을 끌어다 놓아 복사할 수 있습니다.

1. 다음 파일을 엽니다 `app.py` 파일

1. X.509 인증서를 사용하여 연결하려면 IoT Hub의 호스트 이름과 X.509 인증서가 필요합니다. 먼저 디바이스 클라이언트를 만들기 전에 다음 코드를 추가하여 호스트 이름을 담을 변수를 만듭니다.

    ```python
    host_name = "<host_name>"
    ```

    다음을 바꿉니다 `<host_name>` IoT Hub의 호스트 이름으로 바꿉니다. 호스트 이름은 다음의 `HostName` 섹션에서 확인할 수 있습니다 `connection_string`. IoT Hub 이름 뒤에 `.azure-devices.net`

1. 를 붙인 형식입니다. 아래에 디바이스 ID를 담을 변수를 선언합니다:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. 다음 클래스의 인스턴스가 필요합니다 `X509` X.509 파일을 담을 클래스입니다. 다음을 `X509` 에서 가져오는 클래스 목록에 추가합니다 `azure.iot.device` 모듈:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. 다음을 만듭니다 `X509` 인증서와 키 파일을 사용하여 클래스를 인스턴스화합니다. 다음 코드를 `host_name` 선언 아래에 추가합니다:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    이 코드는 다음 클래스를 만듭니다 `X509` 앞서 만든 `soil-moisture-sensor-x509-cert.pem` 및 `soil-moisture-sensor-x509-key.pem` 파일을 사용하는 클래스입니다.

1. 를 만드는 코드 줄을 바꿉니다 `device_client` 연결 문자열에서 다음 코드로 바꿉니다:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    이 코드는 연결 문자열 대신 X.509 인증서를 사용하여 연결합니다.
    
1. 다음이 포함된 줄을 삭제합니다 `connection_string` 변수.

1. 코드를 실행합니다. IoT Hub로 전송되는 메시지를 모니터링하고, 이전과 같이 직접 메서드 요청을 보냅니다. 디바이스가 연결되어 토양 수분 측정값을 전송하고 직접 메서드 요청을 수신하는 것을 확인할 수 있습니다.

> 💁 이 코드는 다음에서 찾을 수 있습니다 [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) 또는 [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) 폴더.

😀 토양 수분 센서 프로그램이 X.509 인증서를 사용하여 IoT Hub에 연결되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->