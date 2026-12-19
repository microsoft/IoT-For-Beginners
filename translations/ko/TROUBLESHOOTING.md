# 문제 해결 가이드

이 가이드는 초보자를 위한 IoT 교육과정을 진행할 때 흔히 발생하는 문제를 해결하는 데 도움을 줍니다. 쉽게 찾아볼 수 있도록 문제를 범주별로 정리했습니다.

## 목차

- [설치 문제](#installation-issues)
  - [Python 설치](#python-installation)
  - [VS Code 및 확장](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove 라이브러리](#grove-libraries)
- [하드웨어 문제](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [가상 장치 (CounterFit)](#virtual-device-counterfit)
- [연결 문제](#connectivity-issues)
  - [WiFi 연결](#wifi-connection)
  - [클라우드 서비스](#cloud-services)
  - [MQTT](#mqtt)
- [센서 및 액추에이터 문제](#sensor-and-actuator-issues)
  - [Grove 센서](#grove-sensors)
  - [카메라](#camera)
  - [마이크 및 스피커](#microphone-and-speaker)
- [개발 환경 문제](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python 가상 환경](#python-virtual-environments)
  - [종속성](#dependencies)
- [성능 문제](#performance-issues)
- [일반적인 오류 메시지](#common-error-messages)
- [도움 받기](#getting-help)

---

## 설치 문제

### Python 설치

#### 문제: Python 버전이 너무 오래됨
**오류:** `Python 3.6 or higher is required`

**해결 방법:**
1. 최신 Python 3을 다음 사이트에서 다운로드하세요. [python.org](https://www.python.org/downloads/)
2. Windows에서 설치하는 동안 "Add Python to PATH"를 선택하세요.
3. 설치 확인:
   ```bash
   python3 --version
   ```

#### 문제: 여러 Python 버전으로 인한 충돌
**증상:** 잘못된 Python 버전이 실행되거나 패키지가 잘못된 위치에 설치됨

**해결 방법:**
- **Windows:** 다음을 사용하세요. `py -3` 대신 `python` Python 3을 명시적으로 호출하려면
- **macOS/Linux:** 다음을 사용하세요. `python3` 대신 `python`
- 프로젝트에는 항상 가상 환경을 만들고 사용하세요.

#### 문제: pip 명령을 찾을 수 없음
**오류:** `'pip' is not recognized as an internal or external command`

**해결 방법:**
1. 다음을 사용해 보세요. `pip3` 대신 `pip`
2. 또는 다음을 사용하세요. `python -m pip` 또는 `python3 -m pip`
3. Python이 PATH에 추가되어 있는지 확인하세요. (Python을 다시 설치하고 해당 옵션을 선택하세요.)

### VS Code 및 확장

#### 문제: Pylance 확장이 작동하지 않음
**증상:** Python IntelliSense, 코드 자동 완성 또는 유형 검사가 작동하지 않음

**해결 방법:**
1. VS Code 명령 팔레트를 여세요. (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
2. "Python: Select Interpreter"를 실행하세요.
3. 올바른 Python 인터프리터를 선택하세요. (가상 환경을 사용하는 경우)
4. VS Code 창을 다시 로드하세요.

#### 문제: VS Code가 가상 환경을 감지하지 못함
**증상:** 잘못된 Python 인터프리터가 선택됨

**해결 방법:**
1. 터미널에서 가상 환경을 활성화했는지 확인하세요.
2. 명령 팔레트를 열고 "Python: Select Interpreter"를 실행하세요.
3. 다음 폴더에 있는 인터프리터를 선택하세요. `.venv` 폴더
4. 상태 표시줄을 확인하세요. (왼쪽 아래에) 올바른 Python 버전이 표시되는지 확인하세요.

### PlatformIO (Wio Terminal)

#### 문제: PlatformIO를 설치할 수 없음
**오류:** PlatformIO 설치 중 다양한 오류가 발생함

**해결 방법:**
1. VS Code가 최신 버전인지 확인하세요.
2. C/C++ 확장을 먼저 설치하세요.
3. PlatformIO를 설치한 후 VS Code를 다시 시작하세요.
4. 인터넷 연결을 확인하세요. (PlatformIO는 대용량 파일을 다운로드합니다.)

#### 문제: PlatformIO가 보드를 감지하지 못함
**증상:** Wio Terminal에 코드를 업로드할 수 없음

**해결 방법:**
1. 다른 USB 케이블을 사용해 보세요. (일부 케이블은 충전만 지원합니다.)
2. 장치 관리자를 확인하세요. (Windows) 또는 `ls /dev/tty*` (macOS/Linux)
3. USB 드라이버를 설치하거나 업데이트하세요.
4. 다른 USB 포트를 사용해 보세요.
5. Wio Terminal의 전원 스위치를 빠르게 두 번 밀어 부트로더 모드로 진입하세요.

#### 문제: PlatformIO 컴파일 오류
**오류:** `fatal error: Arduino.h: No such file or directory`

**해결 방법:**
1. 삭제하세요. `.pio` 프로젝트의 폴더
2. 명령 팔레트에서 "PlatformIO: Rebuild"를 실행하세요.
3. 다음에 `platformio.ini` 올바른 보드 구성이 있는지 확인하세요:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove 라이브러리

#### 문제: Raspberry Pi에서 Grove 라이브러리를 가져올 수 없음
**오류:** `ModuleNotFoundError: No module named 'grove'`

**해결 방법:**
1. Grove 라이브러리를 다시 설치하세요:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. 가상 환경을 사용하는 경우 전역으로 설치하거나 라이브러리를 복사해야 할 수 있습니다.
3. I2C가 활성화되어 있는지 확인하세요: `sudo raspi-config nonint do_i2c 0`

#### 문제: Grove 센서가 감지되지 않음
**오류:** `IOError: [Errno 121] Remote I/O error`

**해결 방법:**
1. 물리적 연결을 확인하세요. (Grove 케이블이 완전히 꽂혀 있는지 확인하세요.)
2. 센서가 올바른 포트에 연결되어 있는지 확인하세요. (아날로그, 디지털, I2C, UART)
3. 다음을 실행하여 `i2cdetect -y 1` 장치가 I2C 버스에 표시되는지 확인하세요.
4. 다른 Grove 케이블을 사용해 보세요.
5. Grove Base Hat이 Raspberry Pi GPIO 핀에 제대로 장착되어 있는지 확인하세요.

---

## 하드웨어 문제

### Raspberry Pi

#### 문제: Raspberry Pi가 부팅되지 않음
**증상:** 화면이 표시되지 않거나 LED가 작동하지 않거나 무지개 화면이 나타남

**해결 방법:**
1. **전원 공급 장치를 확인하세요.:** Pi 4에는 공식 5V 3A USB-C 전원 공급 장치를 사용하세요.
2. **SD 카드 문제:** 
   - SD 카드를 다시 포맷하고 Raspberry Pi OS를 다시 설치하세요.
   - 다른 SD 카드를 사용해 보세요. (권장 브랜드를 사용하세요.)
   - SD 카드가 제대로 삽입되어 있는지 확인하세요.
3. **HDMI 연결을 확인하세요.:** Pi 4의 HDMI 포트를 모두 사용해 보고, 전원에 가장 가까운 HDMI 포트를 사용하세요.

#### 문제: Raspberry Pi에 SSH로 연결할 수 없음
**증상:** 연결이 거부되거나 시간 초과됨

**해결 방법:**
1. SSH를 활성화하세요:
   - Raspberry Pi Imager로 SD 카드를 기록할 때 고급 옵션에서 SSH를 설정하세요.
   - 또는 다음 이름의 빈 파일을 만드세요. `ssh` (확장자 없음) 부팅 파티션에
2. Pi의 IP 주소를 찾으세요:
   - 라우터에 연결된 장치 목록을 확인하세요.
   - 다음을 사용하세요. `ping raspberrypi.local` (mDNS가 작동하는 경우)
   - 다음과 같은 네트워크 검색 도구를 사용하세요. `nmap` 또는 Angry IP Scanner
3. 네트워크를 확인하세요:
   - Pi와 컴퓨터가 같은 네트워크에 있는지 확인하세요.
   - WiFi 대신 이더넷 연결을 사용해 보세요.
4. 사용자 이름을 확인하세요./비밀번호 (기본값: 사용자 이름 `pi`, 비밀번호 `raspberry`)

#### 문제: Grove Base Hat이 인식되지 않음
**증상:** 센서가 작동하지 않거나 I2C 오류가 발생함

**해결 방법:**
1. Base Hat이 모든 GPIO 핀에 제대로 장착되어 있는지 확인하세요.
2. Pi 또는 Base Hat의 핀이 구부러져 있는지 확인하세요.
3. I2C 인터페이스를 활성화하세요:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. I2C가 작동하는지 확인하세요: `i2cdetect -y 1`

#### 문제: Raspberry Pi가 느리게 실행됨
**증상:** 사용자 인터페이스가 버벅이거나 응답이 느림

**해결 방법:**
1. SD 카드 속도를 확인하세요. (Class 10 이상 또는 USB를 통한 SSD를 사용하세요.)
2. 디스크 공간을 확보하세요: `df -h` 확인하려면 불필요한 파일을 삭제하세요.
3. 에서 GPU 메모리를 줄이세요. `raspi-config` 카메라를 사용하지 않는 경우/디스플레이를 많이 사용하는 경우
4. 불필요한 애플리케이션을 닫으세요.
5. Pi 3 또는 이전 모델을 사용 중이라면 RAM이 더 많은 Pi 4로 업그레이드하는 것을 고려하세요.

### Wio Terminal

#### 문제: Wio Terminal 화면이 계속 빈 상태임
**증상:** 코드 업로드 후 화면이 표시되지 않음

**해결 방법:**
1. 코드에서 디스플레이를 초기화하는지 확인하세요. (TFT_eSPI 라이브러리)
2. 다음에서 Wio Terminal 펌웨어를 업데이트하세요. [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. 디스플레이 초기화 코드를 추가하세요:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. 하드웨어를 테스트하려면 PlatformIO의 예제 스케치를 업로드해 보세요.

#### 문제: Wio Terminal에서 WiFi가 작동하지 않음
**증상:** WiFi에 연결할 수 없거나 네트워크 오류가 발생함

**해결 방법:**
1. **WiFi 펌웨어를 업데이트하세요.:** 다음 지침을 따르세요. [Wio Terminal WiFi 펌웨어 업데이트 가이드](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **WiFi 인증 정보를 확인하세요.:** SSID와 비밀번호가 올바른지 확인하세요.
3. **WiFi 대역:** Wio Terminal은 2.4GHz WiFi만 지원합니다. (5GHz는 지원하지 않음)
4. **신호 강도:** 라우터에 더 가까이 이동하세요.
5. **라우터 설정:** 일부 엔터프라이즈/WPA-Enterprise 네트워크는 작동하지 않을 수 있습니다.

#### 문제: Wio Terminal이 컴퓨터에서 인식되지 않음
**증상:** USB 장치가 감지되지 않음

**해결 방법:**
1. **다른 USB 케이블을 사용해 보세요.:** 충전 전용 케이블이 아닌 데이터 케이블을 사용하세요.
2. **부트로더 모드로 진입하세요.:** 전원 스위치를 빠르게 두 번 아래로 밀어 보세요.
   - 파란색 LED가 깜박이고 장치가 장치 관리자에 "Arduino"로 표시되어야 합니다.
3. **드라이버를 설치하세요. (Windows):**
   - 다운로드하여 설치하세요. [Seeed USB 드라이버](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **다른 USB 포트를 사용해 보세요.:** USB 허브를 피하고 직접 연결하세요.
5. **시스템 USB 드라이버를 업데이트하세요.**

#### 문제: Wio Terminal에서 센서가 작동하지 않음
**증상:** Grove 센서에서 데이터를 읽지 못함

**해결 방법:**
1. Grove 케이블 연결을 확인하세요.
2. 올바른 Grove 포트를 사용하고 있는지 확인하세요. (왼쪽 또는 오른쪽)
3. 센서에 맞는 라이브러리를 포함하세요.
4. 센서의 전원 요구 사항을 확인하세요.
5. 라이브러리의 예제 코드로 센서를 테스트하세요.

### 가상 장치 (CounterFit)

#### 문제: CounterFit 앱이 시작되지 않음
**오류:** CounterFit을 시작할 때 다양한 Python 오류가 발생함

**해결 방법:**
1. 가상 환경이 활성화되어 있는지 확인하세요.
2. 설치/CounterFit을 다시 설치하세요:
   ```bash
   pip install CounterFit
   ```
3. 포트 5000이 이미 사용 중이 아닌지 확인하세요:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. 포트 5000을 사용하는 프로세스를 종료하거나 다른 포트를 사용하세요:
   ```bash
   counterfit --port 5001
   ```

#### 문제: 코드에서 CounterFit에 연결할 수 없음
**오류:** 연결이 거부되거나 시간 초과됨

**해결 방법:**
1. CounterFit이 실행 중인지 확인하세요: 브라우저에서 다음 주소를 여세요. `http://127.0.0.1:5000`
2. 코드의 연결 URL이 CounterFit 주소와 일치하는지 확인하세요.
3. 방화벽이 연결을 차단하고 있지 않은지 확인하세요.
4. CounterFit 앱과 코드를 모두 다시 시작해 보세요.

#### 문제: CounterFit에 센서가 표시되지 않음
**증상:** 만든 센서가 CounterFit 사용자 인터페이스에 표시되지 않음

**해결 방법:**
1. 코드를 실행하기 전에 CounterFit 사용자 인터페이스에서 센서를 만드세요.
2. 브라우저 페이지를 새로 고침하세요.
3. 센서 유형이 코드에서 예상하는 유형과 일치하는지 확인하세요.
4. 브라우저 캐시를 지우세요.

---

## 연결 문제

### WiFi 연결

#### 문제: 장치가 WiFi에 연결할 수 없음
**증상:** 연결 시간 초과, 인증 실패

**해결 방법:**
1. **SSID와 비밀번호를 확인하세요.:** 인증 정보가 올바른지 확인하세요.
2. **WiFi 대역:** 대부분의 IoT 장치는 2.4GHz만 지원합니다. (5GHz는 지원하지 않음)
3. **라우터 설정:**
   - AP 격리가 활성화되어 있다면 비활성화하세요.
   - WPA2-PSK 보안을 사용하세요. (WPA3, WEP 또는 개방형 네트워크는 피하세요.)
   - DHCP가 활성화되어 있는지 확인하세요.
4. **숨겨진 네트워크:** SSID가 숨겨져 있다면 명시적으로 설정해야 할 수 있습니다.
5. **신호 강도:** 장치를 라우터에 더 가까이 옮기세요.
6. **간섭:** 다른 장치, 전자레인지 또는 벽이 간섭을 일으킬 수 있습니다.

#### 문제: WiFi 연결이 자주 끊김
**증상:** 연결이 간헐적으로 끊김

**해결 방법:**
1. 라우터의 안정성을 확인하고 재부팅을 고려하세요.
2. 장치 펌웨어를 업데이트하세요.
3. DHCP 대신 고정 IP를 사용하세요.
4. 라우터와의 거리를 줄이거나 WiFi 확장기를 추가하세요.
5. 다른 장치의 간섭이 있는지 확인하세요.
6. 전원 공급이 충분한지 확인하세요. (특히 Raspberry Pi의 경우)

### 클라우드 서비스

#### 문제: Azure IoT Hub에 연결할 수 없음
**오류:** 인증 실패, 연결 거부

**해결 방법:**
1. **인증 정보를 확인하세요.:**
   - 연결 문자열이 올바른지 확인하세요.
   - 연결 문자열에 여분의 공백이나 줄바꿈이 없는지 확인하세요.
2. **장치 등록을 확인하세요.:** 장치가 IoT Hub에 등록되어 있어야 합니다.
3. **방화벽/프록시:** 아웃바운드 MQTT가 (포트 8883) 또는 HTTPS의 (포트 443) 사용을 허용하는지 확인하세요.
4. **IoT Hub 지역:** IoT Hub가 실행 중이며 지연 시간을 유발하는 다른 지역에 있지 않은지 확인하세요.
5. **할당량 제한:** 무료 계층 제한을 초과했는지 확인하세요.
6. **연결 테스트:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### 문제: Azure Functions가 트리거되지 않음
**증상:** 메시지를 보냈지만 함수가 실행되지 않음

**해결 방법:**
1. Function App이 실행 중인지 확인하세요. (중지된 상태가 아닌지)
2. Function App 설정의 연결 문자열을 확인하세요.
3. Azure Portal에서 함수 로그를 확인하세요.
4. Event Hub 호환 엔드포인트가 올바르게 구성되어 있는지 확인하세요.
5. 메시지 형식이 함수의 기대값과 일치하는지 확인
6. Function App 서비스 계획 확인 (사용량 기반 또는 전용)

### MQTT

#### 문제: MQTT 연결 실패
**오류:** 연결 거부됨, 인증 실패

**해결 방법:**
1. **브로커 주소:** 브로커 URL 확인/IP가 올바른지 확인
2. **포트:** 포트 번호 확인 (암호화되지 않은 경우 1883, TLS의 경우 8883)
3. **인증:** 사용자 이름 확인/필요한 경우 비밀번호 확인
4. **TLS/SSL:** 인증서가 유효하고 신뢰할 수 있는지 확인
5. **방화벽:** 포트가 차단되지 않았는지 확인
6. **MQTT 클라이언트로 테스트:** MQTT Explorer 또는 mosquitto_pub/sub를 사용해 테스트

#### 문제: MQTT 메시지가 수신되지 않음
**증상:** 메시지는 게시되지만 구독자가 받지 못함

**해결 방법:**
1. **토픽 이름:** 구독자 토픽이 게시자 토픽과 정확히 일치하는지 확인
2. **QoS 수준:** 0 대신 QoS 1 또는 2 사용
3. **와일드카드:** 토픽 와일드카드가 올바르게 사용되었는지 확인 (`+` 단일 수준의 경우, `#` 다중 수준의 경우)
4. **메시지 보존:** 게시자가 retain 플래그를 설정해 마지막 메시지를 보존할 수 있음
5. **연결 시점:** 메시지가 게시되기 전에 구독자가 연결되었는지 확인

---

## 센서 및 액추에이터 문제

### Grove 센서

#### 문제: 센서가 잘못된 값을 반환함
**증상:** 측정값이 0, -1 또는 의미 없는 값임

**해결 방법:**
1. **연결 확인:** 센서가 제대로 연결되었는지 확인
2. **올바른 포트:** 센서가 올바른 유형의 포트에 연결되었는지 확인:
   - 아날로그 센서 → 아날로그 포트 (A0, A2, A4)
   - 디지털 센서 → 디지털 포트 (D5, D16, D18 등)
   - I2C 센서 → I2C 포트
3. **보정:** 일부 센서는 보정이 필요함 (토양 수분, 빛)
4. **전원 껐다 켜기:** 센서를 분리했다가 다시 연결
5. **센서 데이터시트:** 센서 사양 및 요구 사항 확인

#### 문제: 정전식 토양 수분 센서가 항상 젖은 것으로 판독됨
**증상:** 건조한 상태에서도 센서가 수분을 높게 판독함

**해결 방법:**
1. **보정 필요:** 토양 센서는 보정이 필요함:
   - 공기 중에서 값 읽기 (건조 기준값)
   - 물속에서 값 읽기 (습윤 기준값)
   - 이 값들 사이에 측정값 매핑
2. **센서 코팅 확인:** 코팅이 손상되면 수분 센서 성능이 저하될 수 있음
3. **설치 위치:** 센서가 흙에 완전히 꽂혔는지 확인

#### 문제: 온도/습도 센서 측정값이 잘못됨
**증상:** DHT11/DHT22가 온도 또는 습도를 잘못 표시함

**해결 방법:**
1. **센서 설치 위치:** 직사광선, 열원 또는 바람이 닿는 곳을 피함
2. **예열 시간:** 전원을 켠 뒤 판독하기 전에 센서가 2초간 안정되도록 함
3. **판독 빈도:** DHT 센서는 판독 사이에 시간이 필요함 (최소 2초)
4. **결로 확인:** 측정값에 영향을 줄 수 있음
5. **센서 품질:** DHT11은 DHT22보다 정확도가 낮음

### 카메라

#### 문제: Raspberry Pi에서 카메라가 감지되지 않음
**오류:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**해결 방법:**
1. **카메라 인터페이스 활성화:**
   ```bash
   sudo raspi-config
   ```
   Interface Options → Camera → Enable로 이동
2. **리본 케이블 확인:** 카메라 케이블이 제대로 꽂혔는지 확인
   - Pi Zero에서는 파란 면이 USB 포트를 향함
   - Pi 4에서는 파란 면이 USB 포지트 반대쪽을 향함
3. **펌웨어 업데이트:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **카메라 테스트:**
   ```bash
   raspistill -o test.jpg
   ```

#### 문제: 카메라 이미지 품질이 낮음
**증상:** 이미지가 흐리거나 어둡거나 색이 바램

**해결 방법:**
1. **초점:** 렌즈의 보호 필름을 제거하고, 조정 가능한 경우 초점을 조절
2. **조명:** 조명이 충분한지 확인
3. **카메라 설정:** 코드에서 노출, ISO, 화이트 밸런스 조정
4. **안정성:** 카메라를 고정하고 필요한 경우 삼각대 사용
5. **해상도:** 카메라의 최대 해상도를 초과하지 않도록 함

### 마이크 및 스피커

#### 문제: 오디오 입력 없음/출력
**증상:** 마이크가 녹음하지 않거나 스피커에서 소리가 나지 않음

**해결 방법:**
1. **연결 확인:** 오디오 장치가 제대로 연결되었는지 확인
2. **하드웨어 테스트:**
   - 스피커: `speaker-test -t wav -c 2`
   - 마이크: `arecord -l` 목록을 표시하려면, `arecord test.wav` 녹음하려면
3. **볼륨 설정:** 볼륨 확인 및 조정:
   ```bash
   alsamixer
   ```
4. **오디오 장치 선택:** 코드에서 올바른 오디오 장치를 지정
5. **드라이버 문제:** ALSA 업데이트 또는 오디오 드라이버 재설치

#### 문제: ReSpeaker hat이 작동하지 않음
**증상:** 오디오 장치가 감지되지 않음

**해결 방법:**
1. **드라이버 설치:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **설치 확인:** `arecord -l` ReSpeaker가 표시되어야 함
3. **펌웨어 업데이트:** 일부 Pi OS 버전은 드라이버 업데이트가 필요함
4. **장착 상태 확인:** hat이 GPIO 핀에 제대로 연결되었는지 확인

---

## 개발 환경 문제

### VS Code

#### 문제: 터미널에서 가상 환경이 자동으로 활성화되지 않음
**증상:** 터미널은 열리지만 venv가 활성화되지 않음

**해결 방법:**
1. **Python 인터프리터 설정:** Command Palette → "Python: Select Interpreter" → venv 선택
2. **VS Code 다시 시작** 인터프리터를 선택한 후
3. **설정 확인:** 에서 `settings.json`다음을 추가:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### 문제: 코드가 장치에서 실행되지 않음
**증상:** 코드는 실행되지만 장치에서 아무 일도 일어나지 않음

**해결 방법:**
1. **코드가 저장되었는지 확인** (파일 탭의 점 표시 확인)
2. **실행 중인 Python 확인:** `which python` 또는 `where python`
3. **Wio Terminal의 경우:** PlatformIO를 통해 코드가 업로드되었는지 확인 (업로드 버튼 클릭)
4. **Raspberry Pi의 경우:** Pi에 SSH로 접속해 그곳에서 코드 실행
5. **출력 창 확인** 오류 확인

#### 문제: IntelliSense에 라이브러리 함수가 표시되지 않음
**증상:** 가져온 모듈의 자동 완성 기능이 없음

**해결 방법:**
1. 현재 환경에 라이브러리가 설치되어 있는지 확인
2. VS Code 창 다시 로드
3. Python 인터프리터가 올바른지 확인
4. 사용할 수 있는 경우 타입 스텁 설치: `pip install types-<library-name>`

### Python 가상 환경

#### 문제: 가상 환경을 만들 수 없음
**오류:** `The virtual environment was not created successfully`

**해결 방법:**
1. **venv 모듈 설치:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Python에 포함되어 있어야 함
   - Windows: 모든 구성 요소를 선택해 Python 재설치
2. **Python 설치 확인:** Python이 제대로 설치되었는지 확인
3. **전체 경로 사용:** 다음을 시도 `python3 -m venv .venv` 명시적으로 python3 호출

#### 문제: 패키지가 잘못된 위치에 설치됨
**증상:** 패키지 설치 후 가져오기 오류 발생

**해결 방법:**
1. **venv가 활성화되었는지 확인:** 명령 프롬프트에 다음이 표시되어야 함 `(.venv)`
2. **pip 위치 확인:** `which pip` 다음을 가리켜야 함 `.venv/bin/pip`
3. **venv에 재설치:** venv를 활성화한 다음 `pip install <package>`
4. **pip와 함께 sudo를 사용하지 않기** 가상 환경에서

#### 문제: 가상 환경을 다른 곳으로 옮길 수 없음
**증상:** venv를 옮기거나 다른 컴퓨터에서 사용하면 작동하지 않음

**해결 방법:**
1. **venv를 옮기지 않기:** 새 위치에서 삭제 후 다시 생성
2. **requirements.txt 사용:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **venv 다시 생성:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### 종속성

#### 문제: 패키지 설치 실패
**오류:** 설치 중 다양한 pip 오류 발생

**해결 방법:**
1. **pip 업데이트:**
   ```bash
   pip install --upgrade pip
   ```
2. **빌드 도구 설치:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Visual Studio Build Tools 설치
3. **인터넷 연결 확인**
4. **다른 패키지 인덱스 사용:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **특정 버전 설치:** `pip install <package>==<version>`

#### 문제: 종속성 충돌
**오류:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**해결 방법:**
1. **새 가상 환경 사용** 프로젝트마다
2. **패키지 업데이트:** `pip install --upgrade <package>`
3. **요구 사항 확인:** 다음을 사용해 `pip check` 충돌 찾기
4. **호환되는 버전 설치:** requirements.txt에 버전 범위 지정

---

## 성능 문제

### 문제: 코드 실행 속도가 느림
**증상:** 지연, 시간 초과, 응답 없음

**해결 방법:**
1. **센서 판독 빈도 줄이기:** 센서를 너무 자주 읽지 않기
2. **루프 최적화:** 바쁜 대기 대신 sleep 사용() 또는 지연
3. **메모리 문제:**
   - 불필요한 애플리케이션 종료
   - 저장 공간 확보
   - 다음을 사용해 모니터링 `top` 또는 `htop` Pi에서
4. **SD 카드 속도:** Raspberry Pi에 더 빠른 SD 카드 또는 SSD 사용
5. **네트워크 지연:** 네트워크 호출에 비동기 작업 사용

### 문제: 메모리 부족 오류
**오류:** `MemoryError` 또는 시스템 멈춤

**해결 방법:**
1. **Raspberry Pi의 경우:**
   - 불필요한 애플리케이션 종료
   - 스왑 공간 늘리기
   - 더 가벼운 OS 사용 (Lite 버전)
   - RAM 업그레이드 (Pi 4에는 2/4/8GB 옵션)
2. **Wio Terminal의 경우:**
   - 버퍼 크기 줄이기
   - 더 작은 이미지 사용
   - 문자열 사용 최적화
   - 메모리 누수 확인 (해제되지 않은 메모리)

### 문제: 데이터 손실 또는 손상
**증상:** 메시지 누락, 파일 손상

**해결 방법:**
1. **SD 카드 문제:**
   - 품질이 좋은 SD 카드 사용 (저가형 제품 및/위조품 피하기)
   - 정기적으로 백업
   - 정상적으로 종료 (전원을 뽑지 않기)
2. **버퍼 오버플로:** 코드에서 버퍼 크기 늘리기
3. **네트워크 안정성:** 재시도 로직 및 오류 처리 구현
4. **서비스 품질:** 중요한 메시지에는 MQTT QoS 1 또는 2 사용

---

## 일반적인 오류 메시지

### `ModuleNotFoundError: No module named 'X'`
**원인:** 패키지가 설치되지 않았거나 가상 환경이 활성화되지 않음

**해결 방법:**
```bash
pip install X
```
먼저 가상 환경이 활성화되었는지 확인하세요.

### `Permission denied` Linux에서/macOS
**원인:** 높은 권한이 필요하거나 파일 권한 문제임

**해결 방법:**
- 시스템 작업의 경우: 다음 사용 `sudo`
- pip의 경우: venv에서 sudo를 사용하지 말고, 먼저 venv를 활성화
- 직렬 포트의 경우: 사용자를 dialout 그룹에 추가: `sudo usermod -a -G dialout $USER`, 그런 다음 로그아웃/로그인

### `OSError: [Errno 98] Address already in use`
**원인:** 다른 프로세스가 이미 포트를 사용 중임

**해결 방법:**
1. 포트를 사용하는 프로세스 찾기: `lsof -i :<port>` 또는 `netstat -ano | findstr :<port>`
2. 프로세스를 종료하거나 코드에서 다른 포트 사용

### `SSL: CERTIFICATE_VERIFY_FAILED`
**원인:** SSL 인증서 유효성 검사 실패

**해결 방법:**
1. 인증서 업데이트: `pip install --upgrade certifi`
2. 시스템 시간이 올바른지 확인: `date`
3. 개발용으로만 (프로덕션 환경에서는 사용하지 않음): 코드에서 검증 비활성화

### `IndentationError: unexpected indent`
**원인:** Python 들여쓰기 문제 (탭과/공백을 혼용함)

**해결 방법:**
1. 일관된 들여쓰기 사용 (Python 표준은 공백 4칸)
2. 탭 대신 공백을 사용하도록 편집기 설정
3. VS Code: 다음 설정 `"editor.insertSpaces": true` 및 `"editor.tabSize": 4`

### `UnicodeDecodeError` 또는 `UnicodeEncodeError`
**원인:** 문자 인코딩 문제

**해결 방법:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## 도움 받기

이 문제 해결 단계를 시도한 후에도 문제가 계속되면:

### 1. 기존 자료 확인
- **문서:** 다음 문서 검토 [README](README.md) 및 강의 안내
- **하드웨어 가이드:** 다음 확인 [hardware.md](hardware.md) 하드웨어 관련 정보
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) Grove 구성 요소 관련 정보

### 2. 유사한 문제 검색
- **GitHub Issues:** 다음에서 검색 [기존 이슈](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** 오류 메시지 검색
- **장치 포럼:** Raspberry Pi 포럼 또는 Arduino 포럼 확인

### 3. GitHub 이슈 만들기
해결책을 찾을 수 없는 경우:
1. 다음으로 이동 [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. "New Issue" 클릭
3. 다음 내용 제공:
   - 문제에 대한 명확한 설명
   - 재현 단계
   - 오류 메시지 (전체 텍스트)
   - 하드웨어/소프트웨어 버전
   - 이미 시도한 방법
   - 관련이 있는 경우 스크린샷

### 4. 커뮤니티 참여
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. 좋은 버그 보고서 작성
좋은 버그 보고서에는 다음이 포함됩니다:
- **환경:** OS, Python 버전, 사용한 하드웨어
- **재현 단계:** 문제를 일으키는 정확한 단계
- **예상 동작:** 어떤 동작이 예상되는지
- **실제 동작:** 실제로 어떤 일이 발생하는지
- **오류 메시지:** 스크린샷이 아닌 전체 오류 텍스트
- **코드:** 문제를 재현하는 최소한의 코드 예제

---

## 예방 팁

### 일반적인 모범 사례
1. **백업 유지:** 작동 중인 SD 카드/코드의 정기적인 백업
2. **변경 사항 문서화:** 작동하는 내용을 주석에 기록
3. **버전 관리:** git을 사용해 코드 변경 사항 추적
4. **점진적으로 테스트:** 작은 변경 사항을 결합하기 전에 테스트
5. **오류 메시지 읽기:** 오류 메시지는 종종 무엇이 잘못됐는지 정확히 알려줍니다
6. **정기적으로 업데이트:** 소프트웨어/펌웨어를 최신 상태로 유지
7. **품질 좋은 부품 사용:** 저렴한 케이블/전원 공급 장치는 피하기
8. **안정적인 전원:** 적절한 전원 공급 장치 사용 (특히 Pi에는)

### 개발 워크플로
1. **간단하게 시작:** 작동하는 예제 코드로 시작
2. **한 번에 하나씩 변경:** 무엇이 문제를 일으키는지 찾기 쉬움
3. **자주 테스트:** 문제를 조기에 발견
4. **깔끔하게 유지:** 파일과 코드를 논리적으로 정리
5. **코드에 주석 달기:** 미래의 자신이 고마워할 것입니다

---

*이 문제 해결 가이드는 커뮤니티에서 관리합니다. 여기에 나열되지 않은 문제의 해결 방법을 찾았다면, 다른 사람들을 돕기 위해 [기여하는 것을](CONTRIBUTING.md) 고려해 주세요!!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->