# GPS 데이터 읽기 - 가상 IoT 하드웨어

이 강의에서는 가상 IoT 장치에 GPS 센서를 추가하고 센서에서 값을 읽습니다.

## 가상 하드웨어

가상 IoT 장치는 직렬 포트를 통해 UART로 액세스할 수 있는 시뮬레이션된 GPS 센서를 사용합니다.

실제 GPS 센서에는 GPS 위성의 전파를 수신하고 GPS 신호를 GPS 데이터로 변환하는 안테나가 있습니다. 가상 버전에서는 위도와 경도를 설정하거나, 원시 NMEA 문장을 보내거나, 여러 위치가 순차적으로 반환되도록 GPX 파일을 업로드하는 방식으로 이를 시뮬레이션합니다.

> 🎓 NMEA 문장은 이 강의의 뒷부분에서 다룹니다

### CounterFit에 센서 추가

가상 GPS 센서를 사용하려면 CounterFit 앱에 센서를 추가해야 합니다

#### 작업 - CounterFit에 센서 추가

CounterFit 앱에 GPS 센서를 추가합니다.

1. 컴퓨터에서 다음 이름의 폴더에 새 Python 앱을 만듭니다 `gps-sensor` 파일 하나만 포함하고 이름은 다음과 같이 지정합니다 `app.py` Python 가상 환경을 만든 다음 CounterFit pip 패키지를 추가합니다.

    > ⚠️ 필요한 경우 다음을 참조하세요 [1강의 CounterFit Python 프로젝트 생성 및 설정 안내](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 직렬 연결을 통해 UART 기반 센서와 통신할 수 있는 CounterFit shim을 설치하는 추가 Pip 패키지를 설치합니다. 가상 환경을 활성화한 터미널에서 설치해야 합니다.

    ```sh
    pip install counterfit-shims-serial
    ```

1. CounterFit 웹 앱이 실행 중인지 확인합니다

1. GPS 센서를 만듭니다:

    1. 다음에서 *센서 만들기* 상자에서 <em>센서</em> 창의 *센서 유형* 상자를 펼쳐 *UART GPS*.

    1. 그대로 둡니다 <em>포트</em> 다음으로 설정된 */dev/ttyAMA0*

    1. 선택합니다 <strong>추가</strong> 버튼을 눌러 포트에 GPS 센서를 만듭니다 `/dev/ttyAMA0`

    ![GPS 센서 설정](../../../../../translated_images/ko/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS 센서가 생성되어 센서 목록에 표시됩니다.

    ![생성된 GPS 센서](../../../../../translated_images/ko/counterfit-gps-sensor.3fbb15af0a536756.webp)

## GPS 센서 프로그래밍

이제 가상 IoT 장치에서 가상 GPS 센서를 사용하도록 프로그래밍할 수 있습니다.

### 작업 - GPS 센서 프로그래밍

GPS 센서 앱을 프로그래밍합니다.

1. 확인합니다 `gps-sensor` 앱이 VS Code에서 열려 있는지

1. 엽니다 `app.py` 파일을

1. 다음 코드를 맨 위에 추가합니다 `app.py` 앱을 CounterFit에 연결하려면:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 필요한 라이브러리와 CounterFit 직렬 포트용 라이브러리를 가져오도록 다음 코드를 아래에 추가합니다:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    이 코드는 다음에서 `serial` 모듈을 가져옵니다 `counterfit_shims_serial` Pip 패키지. 그런 다음 다음에 연결합니다 `/dev/ttyAMA0` 직렬 포트 - 가상 GPS 센서가 UART 포트에 사용하는 직렬 포트 주소입니다.

1. 직렬 포트에서 읽은 값을 콘솔에 출력하도록 다음 코드를 아래에 추가합니다:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    다음 이름의 함수 `print_gps_data` 를 정의합니다. 이 함수는 전달된 줄을 콘솔에 출력합니다.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 이 코드를 실행할 때 CounterFit 앱이 실행 중인 터미널과 다른 터미널을 사용하여 CounterFit 앱이 계속 실행되도록 합니다.

1. CounterFit 앱에서 GPS 센서의 값을 변경합니다. 다음 방법 중 하나를 사용할 수 있습니다:

    * 설정합니다 **Source** 를 `Lat/Lon`, 명시적인 위도, 경도 및 GPS 위치를 확인하는 데 사용한 위성 수를 설정합니다. 이 값은 한 번만 전송되므로 **Repeat** 상자를 선택하면 데이터가 매초 반복해서 전송됩니다.

      ![위도와 경도를 선택한 GPS 센서](../../../../../translated_images/ko/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * 설정합니다 **Source** 를 `NMEA` 텍스트 상자에 NMEA 문장을 추가합니다. 이 값은 모두 전송되며, 새 GGA 문장마다 1초의 지연이 적용됩니다 (위치 확인) 문장을 읽을 수 있습니다.

      ![NMEA 문장이 설정된 GPS 센서](../../../../../translated_images/ko/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      다음과 같은 도구를 사용할 수 있습니다 [nmeagen.org](https://www.nmeagen.org) 지도에 그려 문장을 생성할 수 있습니다. 이 값은 한 번만 전송되므로 **Repeat** 상자를 선택하면 모든 데이터가 전송된 후 1초 뒤에 반복해서 전송됩니다.

    * 설정합니다 **Source** 를 GPX 파일로 설정하고, 트랙 위치가 포함된 GPX 파일을 업로드합니다. 다음과 같은 인기 지도 및 하이킹 사이트에서 GPX 파일을 다운로드할 수 있습니다 [AllTrails](https://www.alltrails.com/). 이 파일에는 트랙으로 연결된 여러 GPS 위치가 포함되어 있으며, GPS 센서는 1초 간격으로 각 위치를 반환합니다.

      ![GPX 파일이 설정된 GPS 센서](../../../../../translated_images/ko/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      이 값은 한 번만 전송되므로 **Repeat** 상자를 선택하면 모든 데이터가 전송된 후 1초 뒤에 반복해서 전송됩니다.

    GPS 설정을 구성했으면 <strong>설정</strong> 버튼을 선택해 센서에 값을 적용합니다.

1. 다음과 같은 GPS 센서의 원시 출력을 확인할 수 있습니다:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 이 코드는 다음에서 찾을 수 있습니다 [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) 폴더.

😀 GPS 센서 프로그램이 성공적으로 실행되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->