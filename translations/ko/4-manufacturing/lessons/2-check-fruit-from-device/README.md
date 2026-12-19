# IoT 장치에서 과일 품질 확인하기

![이 강의의 스케치 노트 개요](../../../../../translated_images/ko/lesson-16.215daf18b00631fb.webp)

> 스케치 노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 크게 볼 수 있습니다.

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## 소개

지난 강의에서는 이미지 분류기에 대해 알아보고, 좋은 과일과 나쁜 과일을 감지하도록 분류기를 학습시키는 방법을 배웠습니다. IoT 애플리케이션에서 이 이미지 분류기를 사용하려면 카메라 같은 장치로 이미지를 캡처하고, 분류를 위해 이미지를 클라우드로 전송할 수 있어야 합니다.

이번 강의에서는 카메라 센서와 IoT 장치에서 카메라 센서를 사용해 이미지를 캡처하는 방법을 알아봅니다. 또한 IoT 장치에서 이미지 분류기를 호출하는 방법도 배웁니다.

이번 강의에서 다룰 내용:

* [카메라 센서](#camera-sensors)
* [IoT 장치를 사용해 이미지 캡처하기](#capture-an-image-using-an-iot-device)
* [이미지 분류기 게시하기](#publish-your-image-classifier)
* [IoT 장치에서 이미지 분류하기](#classify-images-from-your-iot-device)
* [모델 개선하기](#Improve-the-model)

## 카메라 센서

이름에서 알 수 있듯이 카메라 센서는 IoT 장치에 연결할 수 있는 카메라입니다. 정지 이미지를 촬영하거나 스트리밍 비디오를 캡처할 수 있습니다. 일부 카메라는 원시 이미지 데이터를 반환하고, 다른 카메라는 이미지 데이터를 JPEG나 PNG 같은 이미지 파일로 압축합니다. 일반적으로 IoT 장치에서 작동하는 카메라는 익숙한 카메라보다 훨씬 작고 해상도가 낮지만, 최고급 휴대폰에 필적하는 고해상도 카메라도 사용할 수 있습니다. 다양한 교환식 렌즈, 여러 대의 카메라 설정, 적외선 열화상 카메라 또는 자외선 카메라를 사용할 수 있습니다.

![장면에서 나온 빛은 렌즈를 통과해 CMOS 센서에 초점이 맞춰집니다](../../../../../translated_images/ko/cmos-sensor.75f9cd74decb1371.webp)

대부분의 카메라 센서는 각 픽셀이 포토다이오드인 이미지 센서를 사용합니다. 렌즈가 이미지를 이미지 센서에 초점을 맞추면, 수천 또는 수백만 개의 포토다이오드가 각 포토다이오드에 닿는 빛을 감지하고 이를 픽셀 데이터로 기록합니다.

> 💁 렌즈는 이미지를 거꾸로 맺고, 카메라 센서는 이미지를 다시 올바른 방향으로 뒤집습니다. 눈도 마찬가지입니다. 눈 뒤쪽에는 보이는 것이 거꾸로 감지되고, 뇌가 이를 바로잡습니다.

> 🎓 이미지 센서는 활성 픽셀 센서 (APS)라고도 하며, 가장 널리 사용되는 APS 유형은 상보성 금속 산화막 반도체 센서, 즉 CMOS입니다. 카메라 센서에 CMOS 센서라는 용어가 사용되는 것을 들어 봤을 수도 있습니다.

카메라 센서는 디지털 센서로, 보통 통신 기능을 제공하는 라이브러리를 사용해 이미지 데이터를 디지털 데이터로 전송합니다. 카메라는 SPI 같은 프로토콜을 사용해 연결되며, 이를 통해 많은 양의 데이터를 전송할 수 있습니다. 이미지는 온도 센서 같은 센서에서 얻는 단일 숫자보다 훨씬 크기 때문입니다.

✅ IoT 장치에서 이미지 크기에는 어떤 제한이 있을까요? 특히 마이크로컨트롤러 하드웨어의 제약을 생각해 보세요.

## IoT 장치를 사용해 이미지 캡처하기

IoT 장치를 사용해 분류할 이미지를 캡처할 수 있습니다.

### 과제 - IoT 장치를 사용해 이미지 캡처하기

관련 가이드를 따라 IoT 장치에서 이미지를 캡처해 보세요:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [싱글 보드 컴퓨터 - Raspberry Pi](pi-camera.md)
* [싱글 보드 컴퓨터 - 가상 장치](virtual-device-camera.md)

## 이미지 분류기 게시하기

지난 강의에서 이미지 분류기를 학습시켰습니다. IoT 장치에서 사용하려면 먼저 모델을 게시해야 합니다.

### 모델 반복

지난 강의에서 모델을 학습시켰을 때, <strong>성능</strong> 탭 옆에 반복 항목이 표시되는 것을 볼 수 있습니다. 모델을 처음 학습시켰을 때는 학습 항목에 *반복 1* 이 표시되었을 것입니다. 예측 이미지를 사용해 모델을 개선했을 때는 학습 항목에 *반복 2* 가 표시되었을 것입니다.

모델을 학습시킬 때마다 새로운 반복이 생성됩니다. 이를 통해 서로 다른 데이터 세트로 학습한 모델의 여러 버전을 추적할 수 있습니다. **빠른 테스트**, 를 실행하면 반복 항목을 선택할 수 있는 드롭다운이 표시되므로 여러 반복의 결과를 비교할 수 있습니다.

반복 결과에 만족하면 게시하여 외부 애플리케이션에서 사용할 수 있도록 할 수 있습니다. 이렇게 하면 장치에서 사용하는 게시 버전을 유지하면서 여러 반복에 걸쳐 새 버전을 작업한 뒤, 결과에 만족했을 때 새 버전을 게시할 수 있습니다.

### 과제 - 반복 게시하기

반복은 Custom Vision 포털에서 게시합니다.

1. 다음에서 Custom Vision 포털을 엽니다: [CustomVision.ai](https://customvision.ai) 이미 열려 있지 않다면 로그인한 다음 `fruit-quality-detector` 프로젝트를 엽니다.

1. 상단 옵션에서 <strong>성능</strong> 탭을 선택합니다

1. 옆에 있는 <em>반복</em> 목록에서 최신 반복을 선택합니다

1. 해당 반복의 <strong>게시</strong> 버튼을 선택합니다

    ![게시 버튼](../../../../../translated_images/ko/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. 의 *모델 게시* 대화 상자에서 *예측 리소스* 를 `fruit-quality-detector-prediction` 지난 강의에서 만든 리소스로 설정합니다. 이름은 그대로 두고 `Iteration2`를 선택한 다음 <strong>게시</strong> 버튼을 선택합니다.

1. 게시가 완료되면 **예측 URL** 버튼을 선택합니다. 예측 API 세부 정보가 표시되며, IoT 장치에서 모델을 호출하려면 이 정보가 필요합니다. 아래쪽 섹션의 이름은 *이미지 파일이 있는 경우*, 이며, 여기에 필요한 정보가 표시됩니다. 표시된 URL을 복사해 두세요. URL은 다음과 같은 형식입니다:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    여기서 `<location>` 는 사용자 지정 비전 리소스를 만들 때 사용한 위치이고, `<id>` 는 문자와 숫자로 구성된 긴 ID입니다.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/ko/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 새 반복을 게시하면 이름이 달라집니다. IoT 장치에서 사용하는 반복을 어떻게 변경할 수 있을까요?

## IoT 장치에서 이미지 분류하기

이제 이러한 연결 세부 정보를 사용해 IoT 장치에서 이미지 분류기를 호출할 수 있습니다.

### 과제 - IoT 장치에서 이미지 분류하기

관련 가이드를 따라 IoT 장치에서 이미지를 분류해 보세요:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [싱글 보드 컴퓨터 - Raspberry Pi/가상 IoT 장치](single-board-computer-classify-image.md)

## 모델 개선하기

IoT 장치에 연결된 카메라를 사용할 때 얻는 결과가 예상과 다를 수 있습니다. 컴퓨터에서 업로드한 이미지를 사용할 때보다 예측이 항상 정확하지는 않습니다. 이는 모델을 학습시킬 때 사용한 데이터와 예측에 사용되는 데이터가 서로 다르기 때문입니다.

이미지 분류기에서 최상의 결과를 얻으려면 예측에 사용할 이미지와 최대한 비슷한 이미지로 모델을 학습시켜야 합니다. 예를 들어 휴대폰 카메라로 학습용 이미지를 캡처했다면, 이미지 품질과 선명도, 색상이 IoT 장치에 연결된 카메라의 이미지와 다를 수 있습니다.

![바나나 사진 2장: 조명이 좋지 않고 해상도가 낮은 IoT 장치 사진과 조명이 좋은 고해상도 휴대폰 사진](../../../../../translated_images/ko/banana-picture-compare.174df164dc326a42.webp)

위 이미지에서 왼쪽 바나나 사진은 Raspberry Pi Camera로 촬영했고, 오른쪽 사진은 같은 장소에서 같은 바나나를 iPhone으로 촬영했습니다. 품질 차이가 뚜렷합니다. iPhone 사진은 더 선명하고 색상이 밝으며 대비가 더 강합니다.

✅ IoT 장치에서 캡처한 이미지의 예측이 틀리는 원인은 또 무엇일까요? IoT 장치가 사용될 수 있는 환경과 이미지 캡처에 영향을 미치는 요소를 생각해 보세요.

모델을 개선하려면 IoT 장치에서 캡처한 이미지로 다시 학습시킬 수 있습니다.

### 과제 - 모델 개선하기

1. IoT 장치를 사용해 익은 과일과 덜 익은 과일의 이미지를 여러 장 분류합니다.

1. Custom Vision 포털에서 <em>예측</em> 탭의 이미지를 사용해 모델을 다시 학습시킵니다.

    > ⚠️ 필요한 경우 [강의 1의 분류기 재학습 지침을 참고하세요](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. 이미지가 원래 학습에 사용한 이미지와 매우 다르다면, *학습 이미지* 탭에서 원본 이미지를 모두 선택한 다음 <strong>삭제</strong> 버튼을 선택해 삭제할 수 있습니다. 이미지를 선택하려면 커서를 이미지 위로 가져갑니다. 확인 표시가 나타나면 해당 표시를 선택해 이미지를 선택하거나 선택 해제합니다.

1. 위의 단계를 따라 모델을 새 반복으로 학습시키고 게시합니다.

1. 코드의 엔드포인트 URL을 업데이트하고 앱을 다시 실행합니다.

1. 예측 결과에 만족할 때까지 이 단계를 반복합니다.

---

## 🚀 도전 과제

이미지 해상도나 조명은 예측에 얼마나 영향을 미칠까요?

장치 코드에서 이미지 해상도를 변경해 이미지 품질이 달라지는지 확인해 보세요. 조명도 바꿔 보세요.

농장이나 공장에 판매할 제품용 장치를 만든다면, 언제나 일관된 결과를 제공하도록 어떻게 보장할 수 있을까요?

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## 복습 및 자기 학습

포털을 사용해 사용자 지정 비전 모델을 학습시켰습니다. 이 방법은 이미지를 확보할 수 있어야 합니다. 실제 환경에서는 장치 카메라로 캡처할 이미지와 일치하는 학습 데이터를 구하지 못할 수도 있습니다. 학습 API를 사용해 장치에서 직접 학습시키면 이 문제를 해결할 수 있습니다. IoT 장치에서 캡처한 이미지로 모델을 학습시키는 방식입니다.

* 학습 API에 대해 알아보려면 다음을 읽어 보세요: [Custom Vision SDK 빠른 시작 사용](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## 과제

[분류 결과에 응답하기](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->