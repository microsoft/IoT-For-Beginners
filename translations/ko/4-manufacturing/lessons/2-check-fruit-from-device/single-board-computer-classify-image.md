# 이미지 분류 - 가상 IoT 하드웨어 및 Raspberry Pi

이 단원에서는 카메라로 캡처한 이미지를 Custom Vision 서비스로 보내 분류합니다.

## 이미지를 Custom Vision으로 보내기

Custom Vision 서비스에는 이미지를 분류하는 데 사용할 수 있는 Python SDK가 있습니다.

### 작업 - 이미지를 Custom Vision으로 보내기

1. 다음 `fruit-quality-detector` 폴더를 VS Code에서 엽니다. 가상 IoT 장치를 사용하는 경우 터미널에서 가상 환경이 실행 중인지 확인합니다.

1. Custom Vision으로 이미지를 보내는 Python SDK는 Pip 패키지로 제공됩니다. 다음 명령을 사용해 설치합니다:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. 다음 import 문을 `app.py` 파일의 맨 위에 추가합니다:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    이 코드는 Custom Vision 라이브러리에서 몇 가지 모듈을 가져옵니다. 하나는 예측 키로 인증하는 데 사용하고, 다른 하나는 Custom Vision을 호출할 수 있는 예측 클라이언트 클래스를 제공합니다.

1. 파일 끝에 다음 코드를 추가합니다:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    다음을 `<prediction_url>` 이 단원 앞부분의 *예측 URL* 대화 상자에서 복사한 URL로 바꿉니다. 다음을 `<prediction key>` 같은 대화 상자에서 복사한 예측 키로 바꿉니다.

1. 다음에서 제공된 예측 URL은 *예측 URL* 대화 상자는 REST 엔드포인트를 직접 호출할 때 사용하도록 되어 있습니다. Python SDK는 URL의 일부를 서로 다른 위치에서 사용합니다. 이 URL을 필요한 부분으로 나누려면 다음 코드를 추가합니다:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    이 코드는 URL을 분할해 엔드포인트를 추출합니다: `https://<location>.api.cognitive.microsoft.com`, 프로젝트 ID, 게시된 반복의 이름

1. 다음 코드를 사용해 예측을 수행할 predictor 객체를 만듭니다:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    이 `prediction_credentials` 는 예측 키를 감쌉니다. 그런 다음 이를 사용해 엔드포인트를 가리키는 예측 클라이언트 객체를 만듭니다.

1. 다음 코드를 사용해 이미지를 Custom Vision으로 보냅니다:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    이 코드는 이미지를 처음으로 되감은 다음 예측 클라이언트로 보냅니다.

1. 마지막으로 다음 코드로 결과를 표시합니다:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    이 코드는 반환된 모든 예측을 반복해 터미널에 표시합니다. 반환되는 확률은 0~1 사이의 부동 소수점 숫자입니다. 0은 태그와 일치할 확률이 0%임을, 1은 100%임을 의미합니다.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. 카메라를 과일이나 적절한 이미지 세트에 향하게 하거나, 가상 IoT 하드웨어를 사용하는 경우 웹캠에 과일이 보이도록 한 다음 코드를 실행합니다. 콘솔에 다음과 같은 출력이 표시됩니다:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    촬영한 이미지와 다음 값을 Custom Vision의 <strong>예측</strong> 탭에서 볼 수 있습니다.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ko/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 이 코드는 다음 위치에서 찾을 수 있습니다: [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) 또는 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) 폴더.

😀 과일 품질 분류기 프로그램이 성공적으로 실행되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->