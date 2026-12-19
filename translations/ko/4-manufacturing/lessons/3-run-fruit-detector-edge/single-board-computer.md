# IoT Edge 기반 이미지 분류기를 사용하여 이미지 분류하기 - Virtual IoT Hardware 및 Raspberry Pi

이 단원에서는 IoT Edge 장치에서 실행되는 이미지 분류기를 사용합니다.

## IoT Edge 분류기 사용

IoT 장치가 IoT Edge 이미지 분류기를 사용하도록 다시 지정할 수 있습니다. 이미지 분류기의 URL은 `http://<IP address or name>/image`이며, 다음으로 바꾸세요: `<IP address or name>` IoT Edge를 실행하는 컴퓨터의 IP 주소 또는 호스트 이름

Custom Vision용 Python 라이브러리는 클라우드에서 호스팅되는 모델에서만 작동하며, IoT Edge에서 호스팅되는 모델에서는 작동하지 않습니다. 따라서 REST API를 사용해 분류기를 호출해야 합니다.

### 작업 - IoT Edge 분류기 사용

1. 다음 프로젝트를 `fruit-quality-detector` VS Code에서 엽니다(아직 열려 있지 않은 경우). 가상 IoT 장치를 사용하는 경우 가상 환경이 활성화되어 있는지 확인합니다.

1. 다음 `app.py` 파일을 열고, 다음에서 import 문을 제거합니다: `azure.cognitiveservices.vision.customvision.prediction` 및 `msrest.authentication`.

1. 파일 맨 위에 다음 import 문을 추가합니다:

    ```python
    import requests
    ```

1. 이미지를 파일로 저장하는 코드 다음부터 `image_file.write(image.read())` 파일 끝까지의 모든 코드를 삭제합니다.

1. 파일 끝에 다음 코드를 추가합니다:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    다음을 `<URL>` 분류기의 URL로 바꿉니다.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. 카메라를 과일이나 적절한 이미지 세트에 비추거나, 가상 IoT 하드웨어를 사용하는 경우 웹캠에 과일이 보이도록 한 다음 코드를 실행합니다. 콘솔에 다음 출력이 표시됩니다:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 이 코드는 다음 폴더에서 찾을 수 있습니다: [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) 또는 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) 폴더.

😀 과일 품질 분류기 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->