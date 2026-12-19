# 이미지 캡처 - 가상 IoT 하드웨어

이 단원에서는 가상 IoT 장치에 카메라 센서를 추가하고, 카메라에서 이미지를 읽습니다.

## 하드웨어

가상 IoT 장치에서는 파일이나 웹캠의 이미지를 전송하는 시뮬레이션 카메라를 사용합니다.

### CounterFit에 카메라 추가

가상 카메라를 사용하려면 CounterFit 앱에 카메라를 추가해야 합니다

#### 작업 - CounterFit에 카메라 추가

CounterFit 앱에 카메라를 추가합니다.

1. 컴퓨터에서 새 Python 앱을 만들고 폴더 이름을 `fruit-quality-detector` 로 지정한 다음, 파일 이름을 `app.py` 로 지정한 단일 파일과 Python 가상 환경을 만들고 CounterFit pip 패키지를 추가합니다.

    > ⚠️ 필요한 경우 [1단원에서 CounterFit Python 프로젝트를 만들고 설정하는 방법을 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Camera 센서를 시뮬레이션하여 일부 [Picamera pip 패키지](https://pypi.org/project/picamera/)와 통신할 수 있는 CounterFit shim을 설치하려면 추가 Pip 패키지를 설치합니다. 가상 환경을 활성화한 터미널에서 설치해야 합니다.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. CounterFit 웹 앱이 실행 중인지 확인합니다

1. 카메라를 만듭니다:

    1. 앱에서 *센서 만들기* 상자에서 <em>센서</em> 창에서 *센서 유형* 상자를 열고 <em>카메라</em>.

    1. 을(를) 설정합니다: <em>이름</em> 을(를) `Picamera`

    1. 를 선택하고 <strong>추가</strong> 버튼을 눌러 카메라를 만듭니다

    ![카메라 설정](../../../../../translated_images/ko/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    카메라가 생성되어 센서 목록에 표시됩니다.

    ![생성된 카메라](../../../../../translated_images/ko/counterfit-camera.001ec52194c8ee5d.webp)

## 카메라 프로그래밍

이제 가상 IoT 장치가 가상 카메라를 사용하도록 프로그래밍할 수 있습니다.

### 작업 - 카메라 프로그래밍

장치를 프로그래밍합니다.

1. 다음 파일이 `fruit-quality-detector` VS Code에서 열려 있는지 확인합니다

1. 다음 `app.py` 파일을 엽니다

1. 앱을 CounterFit에 연결하려면 다음 코드를 `app.py` 맨 위에 추가합니다:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 다음 코드를 `app.py` 파일에 추가합니다:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    이 코드는 다음을 포함한 몇 가지 필수 라이브러리를 가져옵니다: `PiCamera` 다음 라이브러리의 클래스를 counterfit_shims_picamera 라이브러리에서 가져옵니다.

1. 카메라를 초기화하려면 아래에 다음 코드를 추가합니다:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    이 코드는 PiCamera 객체를 만들고 해상도를 640x480으로 설정합니다. 더 높은 해상도도 지원되지만, 이미지 분류기는 훨씬 더 작은 이미지로 작동합니다 (227x227) 따라서 더 큰 이미지를 캡처해 전송할 필요가 없습니다.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. 이미지를 바이너리 데이터로 캡처하려면 아래에 다음 코드를 추가합니다:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    이 코드는 바이너리 데이터를 저장할 `BytesIO` 객체를 만듭니다. 카메라에서 이미지를 JPEG 파일로 읽어 이 객체에 저장합니다. 이 객체에는 데이터에서 현재 위치를 나타내는 위치 표시자가 있어 필요한 경우 끝에 데이터를 더 쓸 수 있습니다. 따라서 `image.seek(0)` 줄은 나중에 모든 데이터를 읽을 수 있도록 위치를 시작 부분으로 되돌립니다.

1. 그 아래에 이미지를 파일로 저장하는 다음 코드를 추가합니다:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    이 코드는 `image.jpg` 라는 파일을 쓰기 모드로 연 다음 `BytesIO` 객체의 모든 데이터를 읽어 파일에 씁니다.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFit 카메라가 캡처할 이미지를 설정합니다. <em>소스</em> 를 <em>파일</em>, 로 설정한 다음 이미지 파일을 업로드하거나, <em>소스</em> 를 <em>웹캠</em>, 으로 설정하여 웹캠에서 이미지를 캡처할 수 있습니다. 사진을 선택하거나 웹캠을 선택한 후 <strong>설정</strong> 버튼을 눌러야 합니다.

    ![이미지 소스로 파일을 설정하고, 미리보기에 바나나를 들고 있는 사람의 모습이 표시되도록 웹캠을 설정한 CounterFit](../../../../../translated_images/ko/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. 이미지가 캡처되어 현재 폴더에 `image.jpg` 로 저장됩니다. VS Code 탐색기에서 이 파일을 볼 수 있습니다. 파일을 선택하면 이미지를 확인할 수 있습니다. 회전이 필요하면 `camera.rotation = 0` 줄을 적절히 수정하고 사진을 다시 촬영합니다.

> 💁 이 코드는 [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) 폴더에서 찾을 수 있습니다.

카메라 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->