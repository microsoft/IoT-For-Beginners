# GPS 데이터 디코딩 - Virtual IoT 하드웨어 및 Raspberry Pi

이 단원에서는 Raspberry Pi 또는 Virtual IoT 장치가 GPS 센서에서 읽은 NMEA 메시지를 디코딩하고 위도와 경도를 추출합니다.

## GPS 데이터 디코딩

시리얼 포트에서 원시 NMEA 데이터를 읽은 후 오픈 소스 NMEA 라이브러리를 사용해 디코딩할 수 있습니다.

### 작업 - GPS 데이터 디코딩

GPS 데이터를 디코딩하도록 장치를 프로그래밍하세요.

1. 아직 열려 있지 않다면 `gps-sensor` 앱 프로젝트를 여세요

1. 다음 패키지를 설치하세요: `pynmea2` . 이 Pip 패키지에는 NMEA 메시지를 디코딩하는 코드가 들어 있습니다.

    ```sh
    pip3 install pynmea2
    ```

1. 다음 코드를 `app.py` 파일의 import 문에 추가하여 `pynmea2` 모듈을 가져오세요:

    ```python
    import pynmea2
    ```

1. 다음 `print_gps_data` 함수의 내용을 다음과 같이 바꾸세요:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    이 코드는 `pynmea2` 라이브러리를 사용해 UART 시리얼 포트에서 읽은 줄을 구문 분석합니다.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. 코드를 실행하세요. 가상 IoT 장치를 사용 중이라면 CounterFit 앱이 실행 중이고 GPS 데이터가 전송되고 있는지 확인하세요.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 이 코드는 [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) 폴더 또는 [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) 폴더에서 찾을 수 있습니다.

😀 데이터 디코딩 기능이 있는 GPS 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->