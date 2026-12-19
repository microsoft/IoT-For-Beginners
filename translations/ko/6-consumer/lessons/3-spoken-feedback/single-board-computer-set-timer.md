# 타이머 설정 - 가상 IoT 하드웨어 및 Raspberry Pi

이 강의에서는 서버리스 코드를 호출해 음성을 인식하고, 그 결과를 바탕으로 가상 IoT 장치 또는 Raspberry Pi에서 타이머를 설정합니다.

## 타이머 설정

음성-텍스트 변환 호출에서 반환된 텍스트를 서버리스 코드로 보내 LUIS에서 처리하면 타이머의 초 단위 시간이 반환됩니다. 이 초 단위 시간으로 타이머를 설정할 수 있습니다.

타이머는 Python의 `threading.Timer` 클래스를 사용해 설정할 수 있습니다. 이 클래스는 지연 시간과 함수를 전달받으며, 지연 시간이 지나면 함수가 실행됩니다.

### 작업 - 텍스트를 서버리스 함수로 보내기

1. 다음 항목을 엽니다. `smart-timer` VS Code에서 프로젝트를 열고, 가상 IoT 장치를 사용하는 경우 터미널에서 가상 환경이 활성화되어 있는지 확인합니다.

1. 다음 항목 위에 `process_text` 함수 선언을 추가하고, `get_timer_time` REST 엔드포인트를 호출하는 함수를 선언합니다.

    ```python
    def get_timer_time(text):
    ```

1. 이 함수에 다음 코드를 추가해 호출할 URL을 정의합니다.

    ```python
    url = '<URL>'
    ```

    다음을 바꿉니다. `<URL>` 이전 강의에서 컴퓨터 또는 클라우드에 구축한 REST 엔드포인트의 URL로 바꿉니다.

1. 다음 코드를 추가해 호출에 JSON으로 전달할 속성으로 텍스트를 설정합니다.

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. 그 아래에서 응답 페이로드의 `seconds` 값을 가져오고, 호출이 실패하면 0을 반환합니다.

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    성공한 HTTP 호출은 200번대 상태 코드를 반환하며, 텍스트가 처리되어 타이머 설정 인텐트로 인식되면 서버리스 코드도 200을 반환합니다.

### 작업 - 백그라운드 스레드에서 타이머 설정하기

1. threading Python 라이브러리를 가져오려면 파일 맨 위에 다음 import 문을 추가합니다.

    ```python
    import threading
    ```

1. 다음 항목 위에 `process_text` 함수를 추가해 응답을 음성으로 출력합니다. 지금은 콘솔에만 출력하지만, 이 강의의 뒷부분에서는 텍스트를 음성으로 출력하도록 합니다.

    ```python
    def say(text):
        print(text)
    ```

1. 그 아래에 타이머가 완료되었음을 알리는 함수가 추가되도록 합니다.

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    이 함수는 타이머의 분과 초를 받아 타이머가 완료되었다고 알리는 문장을 만듭니다. 분과 초를 확인하고, 값이 있는 시간 단위만 포함합니다. 예를 들어 분이 0이면 메시지에는 초만 포함됩니다. 그런 다음 이 문장을 `say` 함수로 전달합니다.

1. 그 아래에 다음 `create_timer` 함수를 추가해 타이머를 만듭니다.

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    이 함수는 명령으로 전달되는 타이머의 총 초 수를 받아 분과 초로 변환합니다. 그런 다음 총 초 수를 사용해 타이머 객체를 만들고 시작하며, `announce_timer` 함수와 분 및 초가 담긴 목록을 전달합니다. 타이머가 만료되면 `announce_timer` 함수를 호출하고 이 목록의 내용을 매개변수로 전달합니다. 따라서 목록의 첫 번째 항목은 `minutes` 매개변수로 전달되고, 두 번째 항목은 `seconds` 매개변수로 전달됩니다.

1. 다음의 끝에 `create_timer` 함수를 추가해 타이머가 시작된다고 사용자에게 알리는 메시지를 만들 코드를 추가합니다.

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    여기서도 값이 있는 시간 단위만 포함합니다. 그런 다음 이 문장을 `say` 함수로 전달합니다.

1. 다음의 끝에 추가합니다. `process_text` 함수를 호출해 텍스트에서 타이머 시간을 가져온 다음 타이머를 만듭니다.

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    초가 0보다 클 때만 타이머를 만듭니다.

1. 앱을 실행하고 함수 앱도 실행 중인지 확인합니다. 타이머를 몇 개 설정하면 출력에 타이머 설정 메시지가 표시되고, 타이머가 만료되면 만료 메시지가 표시됩니다.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 이 코드는 다음에서 확인할 수 있습니다. [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) 또는 [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) 폴더에서 확인할 수 있습니다.

😀 타이머 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->