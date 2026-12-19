# IoT 장치에서 객체 감지기 호출하기 - 가상 IoT 하드웨어 및 Raspberry Pi

객체 감지기를 게시하면 IoT 장치에서 사용할 수 있습니다.

## 이미지 분류기 프로젝트 복사

재고 감지기의 대부분은 이전 강의에서 만든 이미지 분류기와 동일합니다.

### 작업 - 이미지 분류기 프로젝트 복사

1. 다음 이름으로 폴더를 만듭니다: `stock-counter` 가상 IoT 장치를 사용하는 경우 컴퓨터에, Raspberry Pi를 사용하는 경우 Raspberry Pi에 만듭니다. 가상 IoT 장치를 사용하는 경우 가상 환경을 설정해야 합니다.

1. 카메라 하드웨어를 설정합니다.

    * Raspberry Pi를 사용하는 경우 PiCamera를 장착해야 합니다. 카메라를 한 위치에 고정하는 것도 좋습니다. 예를 들어 케이블을 상자나 캔 위로 늘어뜨리거나, 양면테이프로 카메라를 상자에 고정할 수 있습니다.
    * 가상 IoT 장치를 사용하는 경우 CounterFit과 CounterFit PyCamera shim을 설치해야 합니다. 정지 이미지를 사용할 예정이라면 객체 감지기가 아직 보지 못한 이미지를 몇 장 캡처합니다. 웹캠을 사용할 예정이라면 감지하려는 재고를 볼 수 있도록 웹캠의 위치를 조정합니다.

1. 다음 단계를 따라 합니다: [제조 프로젝트의 2강](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 카메라에서 이미지를 캡처합니다.

1. 다음 단계를 따라 합니다: [제조 프로젝트의 2강](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 이미지 분류기를 호출합니다. 이 코드의 대부분은 객체 감지에도 재사용됩니다.

## 분류기 코드를 이미지 감지기로 변경

이미지를 분류하는 데 사용한 코드는 객체를 감지하는 코드와 매우 비슷합니다. 가장 큰 차이점은 Custom Vision SDK에서 호출하는 메서드와 호출 결과입니다.

### 작업 - 분류기 코드를 이미지 감지기로 변경

1. 이미지를 분류하고 예측 결과를 처리하는 다음 세 줄의 코드를 삭제합니다:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    이 세 줄을 제거합니다.

1. 이미지에서 객체를 감지하려면 다음 코드를 추가합니다:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    이 코드는 `detect_image` 예측기에서 메서드를 호출하여 객체 감지기를 실행합니다. 그런 다음 확률이 임계값보다 높은 예측 결과를 모두 모아 콘솔에 출력합니다.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. 이 코드를 실행하면 이미지가 캡처되어 객체 감지기로 전송되고, 감지된 객체가 출력됩니다. 가상 IoT 장치를 사용하는 경우 CounterFit에 적절한 이미지가 설정되어 있거나 웹캠이 선택되어 있는지 확인합니다. Raspberry Pi를 사용하는 경우 카메라가 선반 위의 객체를 향하도록 합니다.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 다음 값을 조정해야 할 수도 있습니다: `threshold` 이미지에 적절한 값으로 설정합니다.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ko/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) 또는 [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) 폴더.

😀 재고 집계 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->