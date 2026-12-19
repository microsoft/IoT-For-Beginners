# 이미지 캡처 - Raspberry Pi

이번 강의에서는 Raspberry Pi에 카메라 센서를 추가하고, 카메라에서 이미지를 읽어옵니다.

## 하드웨어

Raspberry Pi에는 카메라가 필요합니다.

사용할 카메라는 [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)입니다. 이 카메라는 Raspberry Pi와 함께 작동하도록 설계되었으며, Pi의 전용 커넥터에 연결됩니다.

> 💁 이 카메라는 [Camera Serial Interface(Mobile Industry Processor Interface Alliance의 프로토콜)](https://wikipedia.org/wiki/Camera_Serial_Interface)를 사용합니다. MIPI-CSI라고도 하며, 이미지를 전송하기 위한 전용 프로토콜입니다

## 카메라 연결하기

리본 케이블을 사용해 카메라를 Raspberry Pi에 연결할 수 있습니다.

### 작업 - 카메라 연결하기

![Raspberry Pi 카메라](../../../../../translated_images/ko/pi-camera-module.4278753c31bd6e75.webp)

1. Pi의 전원을 끕니다.

1. 카메라에 함께 제공된 리본 케이블을 카메라에 연결합니다. 이렇게 하려면 홀더의 검은색 플라스틱 클립을 살짝 당겨 조금 빼낸 다음, 파란색 면이 렌즈 반대쪽을 향하고 금속 핀 스트립이 렌즈 쪽을 향하도록 케이블을 소켓에 밀어 넣습니다. 케이블을 끝까지 넣은 다음 검은색 플라스틱 클립을 눌러 제자리에 끼웁니다.

    클립을 열고 케이블을 삽입하는 방법을 보여 주는 애니메이션은 [Raspberry Pi 카메라 모듈 시작하기 문서](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![카메라 모듈에 삽입된 리본 케이블](../../../../../translated_images/ko/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Pi에서 Grove Base Hat을 분리합니다.

1. 리본 케이블을 Grove Base Hat의 카메라 슬롯에 통과시킵니다. 케이블의 파란색 면이 다음과 같이 표시된 아날로그 포트를 향하는지 확인합니다 **A0**, **A1** 등

    ![Grove Base Hat을 통과하는 리본 케이블](../../../../../translated_images/ko/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. 리본 케이블을 Pi의 카메라 포트에 삽입합니다. 다시 검은색 플라스틱 클립을 위로 당겨 올리고, 케이블을 삽입한 다음 클립을 다시 눌러 넣습니다. 케이블의 파란색 면은 USB 및 이더넷 포트를 향해야 합니다.

    ![Pi의 카메라 소켓에 연결된 리본 케이블](../../../../../translated_images/ko/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hat을 다시 장착합니다

## 카메라 프로그래밍

이제 Raspberry Pi에서 [PiCamera](https://pypi.org/project/picamera/) Python 라이브러리를 사용해 카메라를 프로그래밍할 수 있습니다.

### 작업 - 레거시 카메라 모드 활성화하기

안타깝게도 Raspberry Pi OS Bullseye가 출시되면서 OS에 포함된 카메라 소프트웨어가 변경되어, 기본적으로 PiCamera가 더 이상 작동하지 않습니다. PiCamera2라는 대체 소프트웨어가 개발 중이지만 아직 사용할 준비가 되지 않았습니다.

현재는 Pi를 레거시 카메라 모드로 설정해 PiCamera를 사용할 수 있습니다. 카메라 소켓도 기본적으로 비활성화되어 있지만, 레거시 카메라 소프트웨어를 켜면 소켓이 자동으로 활성화됩니다.

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다

1. Pi에서 직접 또는 Remote SSH 확장을 통해 연결하여 VS Code를 실행합니다.

1. 터미널에서 다음 명령을 실행합니다:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    이 명령은 레거시 카메라 소프트웨어를 활성화하는 설정을 전환한 다음, 설정을 적용하기 위해 Pi를 재부팅합니다.

1. Pi가 재부팅될 때까지 기다린 다음 VS Code를 다시 실행합니다.

### 작업 - 카메라 프로그래밍하기

장치를 프로그래밍합니다.

1. 터미널에서 새 폴더를 만듭니다. 폴더는 `pi` 사용자 홈 디렉터리에 만들고, 이름은 `fruit-quality-detector`. 이 폴더 안에 다음 이름의 파일을 만듭니다 `app.py`.

1. 이 폴더를 VS Code에서 엽니다

1. 카메라를 사용하려면 PiCamera Python 라이브러리를 이용할 수 있습니다. 다음 명령으로 Pip 패키지를 설치합니다:

    ```sh
    pip3 install picamera
    ```

1. 다음 코드를 `app.py` 파일에 추가합니다:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    이 코드는 `PiCamera` 라이브러리를 비롯해 필요한 몇 가지 라이브러리를 가져옵니다.

1. 카메라를 초기화하려면 다음 코드를 아래에 추가합니다:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    이 코드는 PiCamera 객체를 만들고 해상도를 640x480으로 설정합니다. 더 높은 해상도도 지원되지만 (최대 3280x2464까지)이미지 분류기는 훨씬 작은 이미지로 작동하므로 (227x227) 더 큰 이미지를 캡처해 전송할 필요는 없습니다.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/ko/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    카메라를 시작하는 데 몇 초가 걸리므로 `time.sleep(2)`

1. 이미지를 바이너리 데이터로 캡처하려면 다음 코드를 아래에 추가합니다:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    이 코드는 바이너리 데이터를 저장할 `BytesIO` 객체를 만듭니다. 카메라에서 이미지를 JPEG 파일로 읽어 이 객체에 저장합니다. 이 객체에는 데이터에서 현재 위치를 나타내는 위치 표시기가 있어, 필요한 경우 뒤에 데이터를 더 쓸 수 있습니다. 따라서 `image.seek(0)` 줄은 나중에 모든 데이터를 읽을 수 있도록 위치를 처음으로 되돌립니다.

1. 그 아래에 다음 코드를 추가해 이미지를 파일로 저장합니다:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    쓰기 모드로 `image.jpg` 라는 파일을 연 다음, `BytesIO` 객체에서 모든 데이터를 읽어 파일에 씁니다.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. 카메라를 무언가를 향하게 하고 이 코드를 실행합니다.

1. 이미지가 캡처되어 현재 폴더에 `image.jpg` 라는 이름으로 저장됩니다. VS Code 탐색기에서 이 파일을 볼 수 있습니다. 파일을 선택해 이미지를 확인합니다. 회전해야 한다면 `camera.rotation = 0` 줄을 필요한 대로 수정하고 사진을 다시 찍습니다.

> 💁 이 코드는 [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) 폴더에서 찾을 수 있습니다.

😀 카메라 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->