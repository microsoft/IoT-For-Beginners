# 마이크와 스피커 구성 - Raspberry Pi

이 수업의 이 부분에서는 Raspberry Pi에 마이크와 스피커를 추가합니다.

## 하드웨어

Raspberry Pi에는 마이크가 필요합니다.

Pi에는 마이크가 내장되어 있지 않으므로 외장 마이크를 추가해야 합니다. 다음과 같은 여러 가지 방법이 있습니다:

* USB 마이크
* USB 헤드셋
* USB 올인원 스피커폰
* 3.5mm 잭이 있는 USB 오디오 어댑터와 마이크
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi에서 모든 Bluetooth 마이크를 지원하는 것은 아니므로, Bluetooth 마이크나 헤드셋이 있다면 페어링하거나 오디오를 캡처하는 데 문제가 생길 수 있습니다.

Raspberry Pi에는 3.5mm 헤드폰 잭이 있습니다. 이 잭을 사용해 헤드폰, 헤드셋 또는 스피커를 연결할 수 있습니다. 다음 장치를 사용해 스피커를 추가할 수도 있습니다:

* 모니터나 TV를 통한 HDMI 오디오
* USB 스피커
* USB 헤드셋
* USB 올인원 스피커폰
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 3.5mm 잭이나 JST 포트에 스피커를 연결한 경우

## 마이크와 스피커 연결 및 구성

마이크와 스피커를 연결하고 구성해야 합니다.

### 작업 - 마이크 연결 및 구성

1. 적절한 방법으로 마이크를 연결합니다. 예를 들어 USB 포트 중 하나에 연결합니다.

1. ReSpeaker 2-Mics Pi HAT을 사용하는 경우 Grove 베이스 HAT을 분리한 다음 그 자리에 ReSpeaker HAT을 장착할 수 있습니다.

    ![ReSpeaker HAT이 장착된 Raspberry Pi](../../../../../translated_images/ko/pi-respeaker-hat.f00fabe7dd039a93.webp)

    이 수업의 뒷부분에서 Grove 버튼이 필요하지만, 이 HAT에는 버튼이 내장되어 있으므로 Grove 베이스 HAT은 필요하지 않습니다.

    HAT을 장착한 후에는 드라이버를 설치해야 합니다. 다음을 참조하세요: [Seeed 시작하기 안내](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) 드라이버 설치 안내입니다.

    > ⚠️ 안내에서는 `git` 를 사용해 저장소를 복제합니다. Pi에 `git` 가 설치되어 있지 않다면 다음 명령을 실행해 설치할 수 있습니다:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. 연결된 마이크에 대한 정보를 확인하려면 Pi의 터미널에서 또는 VS Code와 원격 SSH 세션을 통해 연결한 상태에서 다음 명령을 실행합니다:

    ```sh
    arecord -l
    ```

    연결된 마이크 목록이 표시됩니다. 다음과 비슷한 결과가 나옵니다:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    마이크가 하나만 연결되어 있다고 가정하면 항목 하나만 표시되어야 합니다. Linux에서는 마이크 구성이 까다로울 수 있으므로 마이크 하나만 사용하고 다른 마이크는 모두 분리하는 것이 가장 쉽습니다.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### 작업 - 스피커 연결 및 구성

1. 적절한 방법으로 스피커를 연결합니다.

1. 연결된 스피커에 대한 정보를 확인하려면 Pi의 터미널에서 또는 VS Code와 원격 SSH 세션을 통해 연결한 상태에서 다음 명령을 실행합니다:

    ```sh
    aplay -l
    ```

    연결된 스피커 목록이 표시됩니다. 다음과 비슷한 결과가 나옵니다:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    항상 `card 0: Headphones` 이 표시됩니다. 이것은 내장 헤드폰 잭입니다. USB 스피커와 같은 스피커를 추가했다면 해당 스피커도 여기에 표시됩니다.

1. 내장 헤드폰 잭에 연결된 스피커나 헤드폰이 아닌 추가 스피커를 사용하는 경우 해당 장치를 기본 장치로 구성해야 합니다. 이렇게 하려면 다음 명령을 실행합니다:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    다음 프로그램으로 설정 파일을 엽니다 `nano`는 터미널 기반 텍스트 편집기입니다. 키보드의 화살표 키를 사용해 아래로 스크롤하여 다음 줄을 찾습니다:

    ```output
    defaults.pcm.card 0
    ```

    값을 `0` 에서 명령 실행 결과로 표시된 목록 중 사용하려는 카드의 번호로 변경합니다 `aplay -l`입니다. 예를 들어 위의 출력에는 `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`라는 두 번째 사운드 카드가 있고, 카드 번호는 1입니다. 이 카드를 사용하려면 줄을 다음과 같이 수정합니다:

    ```output
    defaults.pcm.card 1
    ```

    이 값을 해당 카드 번호로 설정합니다. 키보드의 화살표 키를 사용해 해당 숫자로 이동한 다음, 텍스트 파일을 편집할 때처럼 기존 숫자를 지우고 새 숫자를 입력하면 됩니다.

1. 키를 눌러 변경 사항을 저장하고 파일을 닫습니다 `Ctrl+x`를 누릅니다 `y` 를 눌러 파일을 저장한 다음 `return` 를 눌러 파일 이름을 선택합니다.

### 작업 - 마이크와 스피커 테스트

1. 마이크를 통해 오디오를 5초 동안 녹음하려면 다음 명령을 실행합니다:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    명령이 실행되는 동안 말하기, 노래하기, 비트박스하기, 악기 연주 등 원하는 방법으로 마이크에 소리를 냅니다.

1. 5초가 지나면 녹음이 중지됩니다. 오디오를 재생하려면 다음 명령을 실행합니다:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    스피커를 통해 녹음된 오디오가 재생되는 것을 들을 수 있습니다. 필요에 따라 스피커의 출력 볼륨을 조정합니다.

1. 내장 마이크 포트의 볼륨이나 마이크 게인을 조정해야 하는 경우 `alsamixer` 유틸리티를 사용할 수 있습니다. 이 유틸리티에 대한 자세한 내용은 다음에서 확인할 수 있습니다: [Linux alsamixer 매뉴얼 페이지](https://linux.die.net/man/1/alsamixer)

1. 오디오 재생 중 오류가 발생하면 다음으로 설정한 카드가 `defaults.pcm.card` 인지 확인합니다. 이 값은 `alsa.conf` 파일에 있습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->