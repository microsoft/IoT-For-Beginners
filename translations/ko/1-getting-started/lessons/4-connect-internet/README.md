# 장치를 인터넷에 연결하기

![이 강의의 개요를 담은 스케치노트](../../../../../translated_images/ko/lesson-4.7344e074ea68fa54.webp)

> 스케치노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.

이 강의는 다음의 일부로 진행되었습니다: [Hello IoT 시리즈](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) 의 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). 강의는 동영상 2개로 진행되었습니다. 1시간 분량의 강의와 강의의 일부 내용을 더 깊이 살펴보고 질문에 답하는 1시간 분량의 오피스 아워입니다.

[![강의 4: 장치를 인터넷에 연결하기](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![강의 4: 장치를 인터넷에 연결하기 - 오피스 아워](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 위의 이미지를 클릭하면 동영상을 볼 수 있습니다

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 소개

IoT의 **I** 는 **Internet** 을 의미합니다. 즉, 장치에 연결된 센서에서 측정값을 수집하는 것부터 액추에이터를 제어하는 메시지를 보내는 것까지, IoT 장치의 여러 기능을 가능하게 하는 클라우드 연결과 서비스를 뜻합니다. IoT 장치는 일반적으로 표준 통신 프로토콜을 사용해 하나의 클라우드 IoT 서비스에 연결되며, 이 서비스는 데이터를 바탕으로 현명한 결정을 내리는 AI 서비스부터 제어 또는 보고를 위한 웹 앱까지 IoT 애플리케이션의 나머지 부분과 연결됩니다.

> 🎓 센서에서 수집해 클라우드로 보내는 데이터를 원격 측정 데이터라고 합니다.

IoT 장치는 클라우드에서 메시지를 받을 수 있습니다. 이 메시지에는 명령이 포함되는 경우가 많습니다. 즉, 내부적으로 작업을 수행하라는 지시입니다. (예를 들어 재부팅하거나 펌웨어를 업데이트하는 것)하거나 액추에이터를 사용하는 것 (예를 들어 조명을 켜는 것).

이 강의에서는 IoT 장치가 클라우드에 연결하는 데 사용할 수 있는 통신 프로토콜과 주고받을 수 있는 데이터 유형을 소개합니다. 또한 직접 실습하면서 야간 조명에 인터넷 제어 기능을 추가하고, LED 제어 로직을 로컬에서 실행되는 '서버' 코드로 옮깁니다.

이 강의에서 다룰 내용:

* [통신 프로토콜](#communication-protocols)
* [메시지 큐잉 원격 측정 전송 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [원격 측정 데이터](#telemetry)
* [명령](#commands)

## 통신 프로토콜

IoT 장치가 인터넷과 통신하는 데 사용하는 인기 있는 통신 프로토콜은 여러 가지입니다. 가장 널리 사용되는 프로토콜은 어떤 형태로든 브로커를 통해 발행/-구독 메시징을 사용하는 방식입니다. IoT 장치는 브로커에 연결해 원격 측정 데이터를 발행하고 명령을 구독합니다. 클라우드 서비스도 브로커에 연결해 모든 원격 측정 메시지를 구독하고, 특정 장치나 장치 그룹에 명령을 발행합니다.

![IoT 장치는 브로커에 연결해 원격 측정 데이터를 발행하고 명령을 구독합니다. 클라우드 서비스는 브로커에 연결해 모든 원격 측정 데이터를 구독하고 특정 장치에 명령을 보냅니다.](../../../../../translated_images/ko/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT는 IoT 장치에서 가장 널리 사용되는 통신 프로토콜이며, 이 강의에서 다룹니다. 그 밖의 프로토콜로는 AMQP와 HTTP/HTTPS가 있습니다.

## 메시지 큐잉 원격 측정 전송 (MQTT)

[MQTT](http://mqtt.org) 는 장치 간에 메시지를 보낼 수 있는 경량 개방형 표준 메시징 프로토콜입니다. 1999년에 석유 파이프라인을 모니터링하기 위해 설계되었으며, 15년 뒤 IBM이 개방형 표준으로 공개했습니다.

MQTT에는 브로커 하나와 여러 클라이언트가 있습니다. 모든 클라이언트는 브로커에 연결되고, 브로커는 관련 클라이언트로 메시지를 전달합니다. 메시지는 개별 클라이언트에 직접 전송되는 대신 이름이 지정된 토픽을 통해 전달됩니다. 클라이언트는 토픽에 메시지를 발행할 수 있으며, 해당 토픽을 구독하는 모든 클라이언트가 메시지를 받습니다.

![원격 측정 데이터를 발행하는 IoT 장치 /원격 측정 토픽을 구독하는 클라우드 서비스](../../../../../translated_images/ko/mqtt.cbf7f21d9adc3e17.webp)

✅ 조사해 보세요. IoT 장치가 많을 때 MQTT 브로커가 모든 메시지를 처리하도록 하려면 어떻게 해야 할까요?

### IoT 장치를 MQTT에 연결하기

야간 조명에 인터넷 제어 기능을 추가하는 첫 번째 단계는 MQTT 브로커에 연결하는 것입니다.

#### 작업

장치를 MQTT 브로커에 연결하세요.

이 강의의 이 부분에서는 IoT 야간 조명을 인터넷에 연결해 원격으로 제어할 수 있도록 합니다. 이후에는 IoT 장치가 조도 정보를 MQTT를 통해 공개 MQTT 브로커로 원격 측정 메시지로 보냅니다. 여러분이 작성할 서버 코드가 이 메시지를 받아 조도를 확인한 뒤, LED를 켜거나 끄라는 명령 메시지를 장치에 돌려보냅니다.

이러한 설정을 실제로 활용하는 예로는 경기장처럼 조명이 많은 장소에서 여러 조도 센서의 데이터를 수집한 뒤 조명을 켤지 결정하는 경우를 들 수 있습니다. 이렇게 하면 센서 하나만 구름이나 새에 가려졌지만 다른 센서들은 조도가 충분하다고 감지한 상황에서 조명이 켜지는 것을 방지할 수 있습니다.

✅ 명령을 보내기 전에 여러 센서의 데이터를 평가해야 하는 다른 상황에는 무엇이 있을까요?

이 과제의 일부로 MQTT 브로커를 직접 설정하는 복잡한 절차를 거치는 대신, 다음을 실행하는 공개 테스트 서버를 사용할 수 있습니다: [Eclipse Mosquitto](https://www.mosquitto.org), 오픈 소스 MQTT 브로커입니다. 이 테스트 브로커는 [test.mosquitto.org](https://test.mosquitto.org)에서 공개적으로 이용할 수 있으며 계정을 만들 필요가 없어 MQTT 클라이언트와 서버를 테스트하기에 좋습니다.

> 💁 이 테스트 브로커는 공개되어 있고 안전하지 않습니다. 누구나 여러분이 발행하는 내용을 들여다볼 수 있으므로, 비공개로 유지해야 하는 데이터에는 사용하지 마세요.

![조도 측정 및 확인, LED 제어 과정을 보여주는 과제의 흐름도](../../../../../translated_images/ko/assignment-1-internet-flow.3256feab5f052fd2.webp)

아래에서 해당하는 단계를 따라 장치를 MQTT 브로커에 연결하세요:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [싱글 보드 컴퓨터 - Raspberry Pi/가상 IoT 장치](single-board-computer-mqtt.md)

### MQTT 자세히 알아보기

토픽은 계층 구조를 가질 수 있으며, 클라이언트는 와일드카드를 사용해 계층의 서로 다른 수준을 구독할 수 있습니다. 예를 들어 온도 원격 측정 메시지는 `/telemetry/temperature` 토픽에, 습도 메시지는 `/telemetry/humidity` 토픽에 보낸 다음 클라우드 앱에서 `/telemetry/*` 토픽을 구독해 온도와 습도 원격 측정 메시지를 모두 받을 수 있습니다.

메시지는 서비스 품질 (QoS)수준을 지정해 보낼 수 있으며, 이 수준은 메시지 수신을 얼마나 보장할지 결정합니다.

* 최대 한 번 - 메시지를 한 번만 보내며, 클라이언트와 브로커는 전송을 확인하기 위한 추가 조치를 하지 않습니다. (전송 후 확인 안 함).
* 최소 한 번 - 확인 응답을 받을 때까지 송신자가 메시지를 여러 번 다시 보냅니다. (전송 확인).
* 정확히 한 번 - 송신자와 수신자가 2단계 핸드셰이크를 수행해 메시지 사본이 하나만 수신되도록 합니다. (전달 보장).

✅ 전송 후 확인하지 않는 메시지보다 전달이 보장되는 메시지가 필요한 상황은 무엇일까요?

이름은 메시지 큐잉 (MQTT의 약자)이지만 실제로 메시지 큐를 지원하지는 않습니다. 즉, 클라이언트 연결이 끊겼다가 다시 연결되더라도 연결이 끊겨 있는 동안 전송된 메시지는 받지 못합니다. 단, QoS 처리 과정에 따라 이미 처리를 시작한 메시지는 예외입니다. 메시지에 유지 플래그를 설정할 수 있습니다. 이 플래그가 설정되면 MQTT 브로커는 해당 플래그가 있는 토픽에 마지막으로 전송된 메시지를 저장하고, 나중에 해당 토픽을 구독하는 클라이언트에게 이를 보냅니다. 따라서 클라이언트는 항상 최신 메시지를 받게 됩니다.

또한 MQTT는 메시지 사이에 긴 간격이 있어도 연결이 계속 유지되는지 확인하는 연결 유지 기능을 지원합니다.

> 🦟 [Eclipse Foundation의 Mosquitto](https://mosquitto.org) 는 MQTT를 실험할 때 직접 실행할 수 있는 무료 MQTT 브로커와 코드를 테스트하는 데 사용할 수 있는 공개 MQTT 브로커를 제공합니다. 공개 브로커는 다음 주소에서 호스팅됩니다: [test.mosquitto.org](https://test.mosquitto.org).

MQTT 연결은 공개 상태로 개방할 수도 있고, 사용자 이름과 암호 또는 인증서를 사용해 암호화하고 보호할 수도 있습니다.

> 💁 MQTT는 TCP/IP를 통해 통신합니다. HTTP와 동일한 기반 네트워크 프로토콜을 사용하지만 포트는 다릅니다. 또한 웹 브라우저에서 실행되는 웹 앱과 통신하거나 방화벽 또는 기타 네트워크 규칙으로 표준 MQTT 연결이 차단되는 상황에서는 웹소켓을 통해 MQTT를 사용할 수도 있습니다.

## 원격 측정 데이터

텔레메트리라는 단어는 원격으로 측정한다는 뜻의 그리스어 어근에서 유래했습니다. 원격 측정은 센서에서 데이터를 수집해 클라우드로 보내는 작업입니다.

> 💁 최초의 원격 측정 장치 중 하나는 1874년 프랑스에서 발명되어 몽블랑의 실시간 날씨와 적설량을 파리로 전송했습니다. 당시에는 무선 기술을 사용할 수 없어 물리적인 전선을 이용했습니다.

1강에서 살펴본 스마트 온도 조절기 예시를 다시 살펴보겠습니다.

![여러 실내 센서를 사용하는 인터넷 연결 온도 조절기](../../../../../translated_images/ko/telemetry.21e5d8b97649d2eb.webp)

온도 조절기에는 원격 측정 데이터를 수집하는 온도 센서가 있습니다. 온도 조절기에 온도 센서가 하나 내장되어 있을 가능성이 높으며, 다음과 같은 무선 프로토콜을 통해 여러 외부 온도 센서에 연결할 수도 있습니다: [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

전송할 원격 측정 데이터의 예는 다음과 같습니다:

| 이름 | 값 | 설명 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 온도 조절기에 내장된 온도 센서가 측정한 온도 |
| `livingroom_temperature` | 19°C | 이름이 지정된 원격 온도 센서가 측정한 온도 `livingroom` 센서가 설치된 방을 식별하기 위해 |
| `bedroom_temperature` | 21°C | 이름이 지정된 원격 온도 센서가 측정한 온도 `bedroom` 센서가 설치된 방을 식별하기 위해 |

그러면 클라우드 서비스는 이 원격 측정 데이터를 사용해 난방을 제어하기 위해 어떤 명령을 보낼지 결정할 수 있습니다.

### IoT 장치에서 원격 측정 데이터 보내기

야간 조명에 인터넷 제어 기능을 추가하는 다음 단계는 조도 원격 측정 데이터를 MQTT 브로커의 원격 측정 토픽으로 보내는 것입니다.

#### 작업 - IoT 장치에서 원격 측정 데이터 보내기

조도 원격 측정 데이터를 MQTT 브로커로 보내세요.

데이터는 JSON, 즉 JavaScript Object Notation으로 인코딩해 전송합니다. 이는 키/값 쌍을 사용해 텍스트로 데이터를 인코딩하는 표준입니다.

✅ JSON을 접해 본 적이 없다면 다음에서 자세히 알아볼 수 있습니다: [JSON.org 설명서](https://www.json.org/).

아래에서 해당하는 단계를 따라 장치에서 MQTT 브로커로 원격 측정 데이터를 보내세요:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [싱글 보드 컴퓨터 - Raspberry Pi/가상 IoT 장치](single-board-computer-telemetry.md)

### MQTT 브로커에서 원격 측정 데이터 받기

원격 측정 데이터를 수신할 곳이 없다면 데이터를 보내는 것은 의미가 없습니다. 조도 원격 측정 데이터를 처리하려면 이를 수신하는 대상이 필요합니다. 이 '서버' 코드는 대규모 IoT 애플리케이션의 일부로 클라우드 서비스에 배포할 코드와 같은 종류의 코드입니다. 하지만 여기서는 이 코드를 컴퓨터에서 로컬로 실행합니다. (또는 Raspberry Pi에서 직접 코딩한다면 Raspberry Pi에서)실행할 수 있습니다. 서버 코드는 조도 원격 측정 메시지를 MQTT를 통해 수신하는 Python 앱으로 구성됩니다. 이 강의의 뒷부분에서는 LED를 켜거나 끄라는 지시가 담긴 명령 메시지로 응답하도록 만들 것입니다.

✅ 조사해 보세요. 수신 대기 중인 클라이언트가 없으면 MQTT 메시지는 어떻게 될까요?

#### Python 및 VS Code 설치하기

Python과 VS Code가 로컬에 설치되어 있지 않다면 서버 코드를 작성하기 위해 둘 다 설치해야 합니다. 가상 IoT 장치를 사용하거나 Raspberry Pi에서 작업하는 경우에는 이미 설치 및 구성되어 있을 것이므로 이 단계를 건너뛰어도 됩니다.

##### 작업 - Python 및 VS Code 설치하기

Python 및 VS Code를 설치하세요.

1. Python을 설치하세요. 최신 버전의 Python을 설치하는 방법은 [Python 다운로드 페이지](https://www.python.org/downloads/) 의 안내를 참조하세요.

1. Visual Studio Code를 설치하세요 (VS Code)입니다. Python으로 가상 장치 코드를 작성할 때 사용할 편집기입니다. VS Code 설치 방법은 [VS Code 설명서](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 의 안내를 참조하세요.

    > 💁 선호하는 도구가 있다면 이 강의에서 어떤 Python IDE나 편집기를 사용해도 됩니다. 다만 강의에서는 VS Code를 기준으로 안내합니다.

1. VS Code용 Pylance 확장을 설치하세요. 이 확장은 VS Code에서 Python 언어를 지원합니다. 이 확장을 설치하는 방법은 [Pylance 확장 설명서](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 의 안내를 참조하세요.

#### Python 가상 환경 구성하기

Python의 강력한 기능 중 하나는 [pip 패키지](https://pypi.org) 를 설치할 수 있다는 것입니다. 이는 다른 사람이 작성해 인터넷에 공개한 코드 패키지입니다. 명령 하나로 컴퓨터에 pip 패키지를 설치한 다음 코드에서 사용할 수 있습니다. MQTT 통신에 사용할 패키지를 설치할 때 pip를 사용합니다.

기본적으로 패키지를 설치하면 컴퓨터 어디서나 사용할 수 있습니다. 이로 인해 패키지 버전과 관련한 문제가 발생할 수 있습니다. 예를 들어 한 애플리케이션이 특정 버전의 패키지에 의존하는데, 다른 애플리케이션을 위해 새 버전을 설치하면 기존 애플리케이션이 작동하지 않을 수 있습니다. 이 문제를 해결하려면 전용 폴더에 Python을 복사해 둔 것과 같은 [Python 가상 환경](https://docs.python.org/3/library/venv.html)을 사용할 수 있습니다. pip 패키지를 설치하면 해당 폴더에만 설치됩니다.

##### 작업 - Python 가상 환경 구성

Python 가상 환경을 구성하고 MQTT pip 패키지를 설치합니다.

1. 터미널 또는 명령줄에서 원하는 위치로 이동한 뒤 다음 명령을 실행해 새 디렉터리를 만들고 해당 디렉터리로 이동합니다:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 이제 다음을 실행해 `.venv` 폴더에 가상 환경을 만듭니다

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Python 3 외에 Python 2도 설치되어 있을 수 있으므로, 가상 환경을 만들 때는 명시적으로 `python3` 을 호출해야 합니다 (최신 버전)을 사용하세요. Python2가 설치되어 있다면 `python` 을 호출할 경우 Python 3 대신 Python 2가 사용됩니다

1. 가상 환경을 활성화합니다:

    * Windows의 경우:
        * 명령 프롬프트를 사용하거나 Windows Terminal에서 명령 프롬프트를 사용하는 경우 다음을 실행합니다:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell을 사용하는 경우 다음을 실행합니다:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS 또는 Linux의 경우 다음을 실행합니다:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 이 명령은 가상 환경을 만들 때 명령을 실행했던 것과 같은 위치에서 실행해야 합니다. `.venv` 폴더 안으로 이동할 필요는 없습니다. 가상 환경을 만들 때 있던 폴더에서 항상 활성화 명령을 실행하고 패키지를 설치하거나 코드를 실행해야 합니다.

1. 가상 환경이 활성화되면 기본 `python` 명령은 가상 환경을 만들 때 사용한 Python 버전을 실행합니다. 버전을 확인하려면 다음을 실행합니다:

    ```sh
    python --version
    ```

    출력은 다음과 비슷할 것입니다:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 현재 지원되는 Python 버전을 사용하세요. Paho-MQTT 2에는 Python 3.7 이상이 필요합니다. Python 버전이 너무 오래되었다면 지원되는 버전을 설치하고 이 가상 환경을 다시 만드세요.

1. 다음 명령을 실행해 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)의 pip 패키지를 설치합니다. 널리 사용되는 MQTT 라이브러리입니다.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    이 pip 패키지는 가상 환경에만 설치되며, 가상 환경 밖에서는 사용할 수 없습니다.

#### 서버 코드 작성

이제 Python으로 서버 코드를 작성할 수 있습니다.

##### 작업 - 서버 코드 작성

서버 코드를 작성합니다.

1. 터미널 또는 명령줄에서 가상 환경 내부에서 다음을 실행해 `app.py`:

    * 라는 Python 파일을 만듭니다. Windows에서는 다음을 실행합니다:

        ```cmd
        type nul > app.py
        ```

    * macOS 또는 Linux에서는 다음을 실행합니다:

        ```cmd
        touch app.py
        ```

1. 현재 폴더를 VS Code에서 엽니다:

    ```sh
    code .
    ```

1. VS Code가 시작되면 Python 가상 환경이 활성화됩니다. 아래쪽 상태 표시줄에서 이를 확인할 수 있습니다:

    ![선택한 가상 환경을 표시하는 VS Code](../../../../../translated_images/ko/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code가 시작될 때 VS Code Terminal이 이미 실행 중이면 해당 터미널에서는 가상 환경이 활성화되지 않습니다. 가장 쉬운 방법은 **활성 터미널 인스턴스 종료** 버튼을 누르는 것입니다:

    ![VS Code의 활성 터미널 인스턴스 종료 버튼](../../../../../translated_images/ko/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. 다음을 선택해 새 VS Code Terminal을 시작합니다: *Terminal -> New Terminal을 선택하거나 `` CTRL+` ``을 누릅니다. 새 터미널에서는 가상 환경이 로드되며, 터미널에 활성화 명령이 표시됩니다. 가상 환경 이름도 (`.venv`) 프롬프트에 표시됩니다:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. VS Code 탐색기에서 `app.py` 파일을 열고 다음 코드를 추가합니다:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    6행의 `<ID>` 을 기기 코드를 만들 때 사용한 고유 ID로 바꿉니다.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. VS Code 터미널에서 다음을 실행해 Python 앱을 실행합니다:

    ```sh
    python app.py
    ```

    앱이 IoT 기기에서 오는 메시지를 수신하기 시작합니다.

1. 기기가 실행 중이며 원격 분석 메시지를 보내고 있는지 확인합니다. 실제 또는 가상 기기에서 감지되는 조명 수준을 조절합니다. 수신한 메시지가 터미널에 출력됩니다.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    메시지를 받으려면 nightlight 가상 환경의 app.py 파일과 nightlight-server 가상 환경의 app.py 파일이 실행 중이어야 합니다.

> 💁 이 코드는 [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 폴더에서 찾을 수 있습니다.

### 원격 분석은 얼마나 자주 전송해야 할까요?

원격 분석에서 중요한 고려 사항 중 하나는 데이터를 얼마나 자주 측정하고 전송할지입니다. 답은 상황에 따라 다릅니다. 자주 측정하면 측정값의 변화에 더 빨리 대응할 수 있지만, 전력과 대역폭을 더 많이 사용하고 데이터가 더 많이 생성되며 처리에 더 많은 클라우드 리소스가 필요합니다. 충분히 자주 측정하되 지나치게 자주 측정하지 않아야 합니다.

온도는 자주 변하지 않으므로 온도 조절기의 경우 몇 분마다 측정해도 충분할 것입니다. 하루에 한 번만 측정한다면 화창한 날 한낮에 밤 시간대의 기온을 기준으로 집을 난방하게 될 수 있습니다. 반면 매초 측정한다면 불필요하게 중복된 온도 측정값이 수천 개씩 생겨 사용자의 인터넷 속도와 대역폭을 차지하게 됩니다 (대역폭이 제한된 요금제를 사용하는 사람들에게 문제가 되며)전력을 더 많이 사용해 원격 센서처럼 배터리로 작동하는 기기에는 문제가 될 수 있고, 데이터를 처리하고 저장하는 클라우드 컴퓨팅 리소스 제공업체의 비용도 증가합니다.

고장 나면 막대한 피해와 수백만 달러의 매출 손실을 초래할 수 있는 공장 기계를 모니터링한다면 초당 여러 번 측정해야 할 수도 있습니다. 기계를 멈춰 고치기 전에 기계가 멈춰야 한다는 신호를 보내는 원격 분석을 놓치는 것보다 대역폭을 낭비하는 편이 낫습니다.

> 💁 이런 상황에서는 인터넷에 대한 의존도를 줄이기 위해 원격 분석을 먼저 처리하는 엣지 기기를 고려할 수 있습니다.

### 연결 끊김

인터넷 연결은 불안정하고 중단이 흔히 발생합니다. 이런 상황에서 IoT 기기는 어떻게 해야 할까요? 데이터를 잃어야 할까요, 아니면 연결이 복구될 때까지 저장해야 할까요? 여기서도 답은 상황에 따라 다릅니다.

온도 조절기라면 새로운 온도 측정값을 얻는 즉시 이전 데이터를 버려도 괜찮을 것입니다. 온도가 지금 19°C라면 난방 시스템은 20분 전에 20.5°C였다는 사실에 신경 쓰지 않습니다. 난방을 켤지 끌지는 현재 온도에 따라 결정되기 때문입니다.

기계의 경우 데이터에서 추세를 찾는 데 사용한다면 데이터를 보관하는 것이 좋을 수 있습니다. 정해진 기간의 데이터를 살펴보면서 데이터 스트림에서 이상을 감지하는 머신러닝 모델이 있습니다 (예를 들어 지난 한 시간) 을 살펴보고 이상 데이터를 찾아냅니다. 이는 예측 유지보수에 자주 사용되며, 곧 무언가 고장 날 수 있다는 징후를 찾아 실제로 문제가 발생하기 전에 수리하거나 교체할 수 있게 합니다. 이상 감지를 위해 기계의 원격 분석을 빠짐없이 전송해야 할 수도 있으므로, IoT 기기는 인터넷 연결이 복구되면 인터넷 중단 시간 동안 생성된 원격 분석을 모두 전송합니다.

IoT 기기 설계자는 위치에 따른 신호 손실이나 인터넷 중단 상황에서도 IoT 기기를 사용할 수 있는지 고려해야 합니다. 스마트 온도 조절기는 인터넷 중단으로 인해 클라우드에 원격 분석을 보낼 수 없더라도 난방을 제어하기 위한 제한적인 결정을 내릴 수 있어야 합니다.

[![휴대전화 신호가 잡히지 않는 지하에서 업그레이드를 시도한 탓에 벽돌이 된 페라리](../../../../../translated_images/ko/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

MQTT에서 연결이 끊어지는 상황을 처리하려면 필요한 경우 기기와 서버 코드가 메시지 전달을 보장해야 합니다. 예를 들어 전송한 모든 메시지에 대해 응답 토픽으로 추가 메시지를 보내도록 요구하고, 응답이 없으면 나중에 다시 재생할 수 있도록 메시지를 직접 대기열에 넣을 수 있습니다.

## 명령

명령은 클라우드에서 기기로 전송되어 기기가 어떤 동작을 하도록 지시하는 메시지입니다. 대부분 액추에이터를 통해 어떤 출력을 내도록 하지만, 재부팅하거나 추가 원격 분석을 수집해 명령에 대한 응답으로 반환하는 것처럼 기기 자체에 지시를 내릴 수도 있습니다.

![난방을 켜라는 명령을 수신하는 인터넷 연결 온도 조절기](../../../../../translated_images/ko/commands.d6c06bbbb3a02cce.webp)

온도 조절기는 클라우드에서 난방을 켜라는 명령을 받을 수 있습니다. 모든 센서의 원격 분석 데이터를 바탕으로 클라우드 서비스가 난방을 켜야 한다고 판단하면 관련 명령을 전송합니다.

### MQTT 브로커로 명령 보내기

인터넷으로 제어하는 야간 조명의 다음 단계는 서버 코드가 IoT 기기가 감지하는 조명 수준에 따라 조명을 제어하는 명령을 IoT 기기로 다시 보내도록 하는 것입니다.

1. VS Code에서 서버 코드를 엽니다

1. 다음 줄을 `client_telemetry_topic` 선언 뒤에 추가해 명령을 보낼 토픽을 정의합니다:

    ```python
    server_command_topic = id + '/commands'
    ```

1. 다음 코드를 `handle_telemetry` 함수의 끝에 추가합니다:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    이 코드는 값이 `led_on` 인 JSON 메시지를 명령 토픽으로 보냅니다. 조명 수준이 300 미만인지에 따라 true 또는 false로 설정됩니다. 조명 수준이 300 미만이면 true를 보내 기기가 LED를 켜도록 지시합니다.

1. 앞에서와 같이 코드를 실행합니다

1. 실제 또는 가상 기기에서 감지되는 조명 수준을 조절합니다. 수신되는 메시지와 전송되는 명령이 터미널에 출력됩니다:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 원격 분석과 명령은 각각 하나의 토픽에서 전송됩니다. 즉, 여러 기기의 원격 분석이 같은 원격 분석 토픽에 표시되고 여러 기기로 보내는 명령이 같은 명령 토픽에 표시됩니다. 특정 기기에 명령을 보내려면 고유 기기 ID를 사용해 이름을 지정한 여러 토픽을 만들 수 있습니다. 예를 들면 `/commands/device1`, `/commands/device2`과 같습니다. 이렇게 하면 기기는 자신에게만 해당하는 메시지를 수신할 수 있습니다.

> 💁 이 코드는 [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) 폴더에서 찾을 수 있습니다.

### IoT 기기에서 명령 처리

이제 서버에서 명령을 전송하고 있으므로 IoT 기기에 명령을 처리하고 LED를 제어하는 코드를 추가할 수 있습니다.

MQTT 브로커의 명령을 수신하려면 아래에서 해당하는 단계를 따릅니다:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [단일 보드 컴퓨터 - Raspberry Pi/가상 IoT 기기](single-board-computer-commands.md)

이 코드를 작성하고 실행한 다음 조명 수준을 바꿔 보세요. 서버와 기기의 출력을 확인하고, 조명 수준을 바꿀 때 LED도 살펴보세요.

### 연결 끊김

오프라인 상태인 IoT 기기에 클라우드 서비스가 명령을 보내야 한다면 어떻게 해야 할까요? 여기서도 답은 상황에 따라 다릅니다.

최신 명령이 이전 명령을 덮어쓴다면 이전 명령은 무시해도 될 것입니다. 클라우드 서비스가 난방을 켜라는 명령을 보낸 다음 끄라는 명령을 보낸다면, 켜라는 명령은 무시하고 다시 보내지 않아도 됩니다.

로봇 팔을 올린 다음 집게를 닫는 것처럼 명령을 순서대로 처리해야 한다면 연결이 복구된 후 명령을 순서대로 전송해야 합니다.

✅ 필요한 경우 MQTT에서 명령이 항상 순서대로 전송되고 처리되도록 기기 또는 서버 코드에서 어떻게 보장할 수 있을까요?

---

## 🚀 도전 과제

지난 세 강의의 도전 과제는 집, 학교 또는 직장에 있는 IoT 기기를 최대한 많이 나열하고, 각 기기가 마이크로컨트롤러를 기반으로 하는지, 단일 보드 컴퓨터를 기반으로 하는지, 아니면 둘을 혼합해 사용하는지 판단한 다음 어떤 센서와 액추에이터를 사용하는지 생각해 보는 것이었습니다.

이러한 기기들이 어떤 메시지를 보내거나 받을지 생각해 보세요. 어떤 원격 분석 데이터를 전송하나요? 어떤 메시지나 명령을 받을 수 있나요? 안전하다고 생각하나요?

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 복습 및 자기 주도 학습

다음에서 MQTT에 대해 더 읽어 보세요: [MQTT Wikipedia 페이지](https://wikipedia.org/wiki/MQTT).

다음을 사용해 직접 MQTT 브로커를 실행해 보세요 [Mosquitto](https://www.mosquitto.org) 그리고 IoT 장치 및 서버 코드에서 연결하세요.

> 💁 팁 - 기본적으로 Mosquitto는 익명 연결을 허용하지 않습니다 (즉 사용자 이름과 비밀번호 없이 연결하는 것), 그리고 실행 중인 컴퓨터 외부에서의 연결도 허용하지 않습니다.
> 다음 내용을 포함하는 [`mosquitto.conf` 구성 파일](https://www.mosquitto.org/man/mosquitto-conf-5.html) 을 사용하면 해결할 수 있습니다:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## 과제

[MQTT와 다른 통신 프로토콜을 비교하고 대조하세요](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->