# 하드웨어

IoT의 **T** 는 <strong>사물</strong> 을 뜻하며 주변 세계와 상호작용하는 장치를 가리킵니다. 각 프로젝트는 학생과 취미 활동가가 사용할 수 있는 실제 하드웨어를 기반으로 합니다. 개인 취향, 프로그래밍 언어 지식이나 선호도, 학습 목표 및 제품의 이용 가능성에 따라 사용할 IoT 하드웨어를 두 가지 중에서 선택할 수 있습니다. 하드웨어를 이용할 수 없거나 구매를 결정하기 전에 더 알아보고 싶은 분들을 위해 '가상 하드웨어' 버전도 마련했습니다.

> 💁 과제를 완료하기 위해 IoT 하드웨어를 구매할 필요는 없습니다. 가상 IoT 하드웨어만으로도 모든 과제를 수행할 수 있습니다.

실제 하드웨어로는 Arduino 또는 Raspberry Pi를 선택할 수 있습니다. 각 플랫폼에는 장단점이 있으며, 초기 강의 중 하나에서 모두 다룹니다. 아직 사용할 하드웨어 플랫폼을 결정하지 않았다면, 어떤 하드웨어 플랫폼을 배우고 싶은지 결정하는 데 [첫 번째 프로젝트의 두 번째 강의](./1-getting-started/lessons/2-deeper-dive/README.md) 을 참고하세요.

강의와 과제의 복잡성을 줄이기 위해 특정 하드웨어를 선택했습니다. 다른 하드웨어도 작동할 수 있지만, 추가 하드웨어 없이 모든 과제가 여러분의 기기에서 지원된다고 보장할 수는 없습니다. 예를 들어, 많은 Arduino 기기에는 클라우드 연결에 필요한 WiFi가 없습니다. Wio Terminal은 WiFi가 내장되어 있어 선택되었습니다.

흙이나 화분 식물, 과일이나 채소처럼 기술과 무관한 물품도 몇 가지 필요합니다.

## 키트 구매

![Seeed Studios 로고](../../translated_images/ko/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios에서 모든 하드웨어를 쉽게 구매할 수 있는 키트로 제공해 주셨습니다:

### Arduino - Wio Terminal

**[Seeed 및 Microsoft와 함께하는 초보자를 위한 IoT - Wio Terminal 스타터 키트](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal 하드웨어 키트](../../translated_images/ko/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed 및 Microsoft와 함께하는 초보자를 위한 IoT - Raspberry Pi 4 스타터 키트](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal 하드웨어 키트](../../translated_images/ko/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino용 모든 장치 코드는 C++로 작성되어 있습니다. 모든 과제를 완료하려면 다음이 필요합니다:

### Arduino 하드웨어

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
<em> </em>선택 사항* - USB-C 케이블 또는 USB-A-USB-C 어댑터. Wio Terminal에는 USB-C 포트가 있으며 USB-C-USB-A 케이블이 함께 제공됩니다. PC 또는 Mac에 USB-C 포트만 있는 경우 USB-C 케이블이나 USB-A-USB-C 어댑터가 필요합니다.

### Arduino 전용 센서 및 액추에이터

다음은 Wio Terminal Arduino 장치에서만 사용되며 Raspberry Pi를 사용하는 경우에는 필요하지 않습니다.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [브레드보드 점퍼 와이어](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm 잭이 있는 헤드폰 또는 기타 스피커, 혹은 다음과 같은 JST 스피커:
  * [밀폐형 모노 스피커 - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB 이하의 microSD 카드. 컴퓨터에 SD 카드 슬롯이 내장되어 있지 않다면 SD 카드를 컴퓨터에 연결할 카드 리더기도 필요합니다. <strong>참고</strong> - Wio Terminal은 최대 16GB SD 카드만 지원하며, 그보다 큰 용량은 지원하지 않습니다.

## Raspberry Pi

Raspberry Pi용 모든 장치 코드는 Python으로 작성되어 있습니다. 모든 과제를 완료하려면 다음이 필요합니다:

### Raspberry Pi 하드웨어

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B 이상 버전은 이 강의의 과제에서 작동해야 합니다. Pi에서 직접 VS Code를 실행하려면 RAM이 2GB 이상인 Pi 4가 필요합니다. Pi에 원격으로 접속할 계획이라면 Pi 2B 이상이면 모두 사용할 수 있습니다.
* microSD 카드 (microSD 카드가 포함된 Raspberry Pi 키트를 구입할 수 있습니다). 컴퓨터에 SD 카드 슬롯이 내장되어 있지 않다면 SD 카드를 컴퓨터에 연결할 카드 리더기도 필요합니다.
* USB 전원 공급 장치 (전원 공급 장치가 포함된 Raspberry Pi 4 키트를 구입할 수 있습니다). Raspberry Pi 4를 사용하는 경우 USB-C 전원 공급 장치가 필요하며, 이전 기기에는 micro-USB 전원 공급 장치가 필요합니다.

### Raspberry Pi 전용 센서 및 액추에이터

다음은 Raspberry Pi에서만 사용되며 Arduino 장치를 사용하는 경우에는 필요하지 않습니다.

* [Grove Pi 베이스 햇](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi 카메라 모듈](https://www.raspberrypi.org/products/camera-module-v2/)
* 마이크 및 스피커:

  다음 중 하나를 사용하세요 (또는 이에 준하는 제품):
  * USB 마이크와 USB 스피커, 3.5mm 잭 케이블이 있는 스피커, 또는 Raspberry Pi가 스피커가 있는 모니터나 TV에 연결된 경우 HDMI 오디오 출력
  * 마이크가 내장된 USB 헤드셋
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 와 함께
    * 3.5mm 잭이 있는 헤드폰 또는 기타 스피커, 혹은 다음과 같은 JST 스피커:
    * [밀폐형 모노 스피커 - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB 스피커폰](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove 조도 센서](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove 버튼](https://www.seeedstudio.com/Grove-Button.html)

## 센서 및 액추에이터

필요한 센서와 액추에이터 대부분은 Arduino 및 Raspberry Pi 학습 과정에서 모두 사용됩니다:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove 습도 및 온도 센서](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove 정전식 토양 수분 센서](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove 릴레이](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove 비행시간 거리 센서](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## 선택 하드웨어

자동 급수 강의에서는 릴레이를 사용합니다. 선택 사항으로 아래에 나열된 하드웨어를 사용해 이 릴레이를 USB 전원 방식의 워터 펌프에 연결할 수 있습니다.

* [6V 워터 펌프](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB 단자](https://www.adafruit.com/product/3628)
* 실리콘 튜브
* 빨간색 및 검은색 전선
* 작은 일자 드라이버

## 가상 하드웨어

가상 하드웨어 학습 과정에서는 Python으로 구현된 센서 및 액추에이터 시뮬레이터를 제공합니다. 사용할 수 있는 하드웨어에 따라 Mac이나 PC 같은 일반 개발 기기에서 실행하거나, Raspberry Pi에서 실행해 보유하지 않은 하드웨어만 시뮬레이션할 수 있습니다. 예를 들어 Raspberry Pi 카메라는 있지만 Grove 센서는 없다면, Pi에서 가상 장치 코드를 실행해 Grove 센서를 시뮬레이션하면서 실제 카메라를 사용할 수 있습니다.

가상 하드웨어는 [CounterFit 프로젝트](https://github.com/CounterFit-IoT/CounterFit).

이 강의를 완료하려면 웹캠, 마이크 및 스피커나 헤드폰과 같은 오디오 출력 장치가 필요합니다. 이러한 장치는 내장형 또는 외장형일 수 있으며, 운영 체제에서 작동하도록 설정되어 있고 모든 애플리케이션에서 사용할 수 있어야 합니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->