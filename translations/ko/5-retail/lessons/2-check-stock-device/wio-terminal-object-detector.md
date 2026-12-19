# IoT 디바이스에서 객체 감지기 호출하기 - Wio Terminal

객체 감지기를 게시한 후에는 IoT 디바이스에서 사용할 수 있습니다.

## 이미지 분류기 프로젝트 복사하기

재고 감지기의 대부분은 이전 단원에서 만든 이미지 분류기와 동일합니다.

### 작업 - 이미지 분류기 프로젝트 복사하기

1. 제조 프로젝트의 [2단원](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    카메라를 한 위치에 고정하는 것도 좋습니다. 예를 들어 케이블을 상자나 캔 위에 걸거나, 양면테이프로 카메라를 상자에 고정할 수 있습니다.

1. PlatformIO를 사용해 완전히 새로운 Wio Terminal 프로젝트를 만드세요. 프로젝트 이름을 다음과 같이 지정하세요. `stock-counter`.

1. 제조 프로젝트의 [2단원](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 의 단계를 따라 카메라에서 이미지를 캡처하세요.

1. 제조 프로젝트의 [2단원](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 의 단계를 따라 이미지 분류기를 호출하세요. 이 코드의 대부분은 객체 감지에도 재사용됩니다.

## 분류기 코드를 이미지 감지기로 변경하기

이미지 분류에 사용한 코드는 객체 감지 코드와 매우 비슷합니다. 주요 차이점은 Custom Vision에서 가져온 호출 URL과 호출 결과입니다.

### 작업 - 분류기 코드를 이미지 감지기로 변경하기

1. 다음 include 지시문을 파일 맨 위에 추가하세요. `main.cpp` 파일:

    ```cpp
    #include <vector>
    ```

1. 다음과 같이 이름을 변경하세요: `classifyImage` 함수를 `detectStock`로 변경하세요. 함수 이름과 `buttonPressed` 함수 내 호출도 변경하세요.

1. 다음 함수 위에 `detectStock` 확률이 낮은 감지 결과를 걸러내기 위한 임계값을 선언하세요:

    ```cpp
    const float threshold = 0.3f;
    ```

    태그마다 결과 하나만 반환하는 이미지 분류기와 달리 객체 감지기는 여러 결과를 반환하므로, 확률이 낮은 결과는 모두 걸러내야 합니다.

1. 다음 함수 위에 `detectStock` 예측 결과를 처리하는 함수를 선언하세요:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    이 함수는 예측 결과 목록을 받아 시리얼 모니터에 출력합니다.

1. 다음 `detectStock` 함수에서 `for` 예측 결과를 반복하는 루프의 내용을 다음과 같이 바꾸세요:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    이 코드는 예측 결과를 반복하면서 확률을 임계값과 비교합니다. 확률이 임계값보다 높은 모든 예측 결과를 `list` 에 추가한 뒤 `processPredictions` 함수에 전달합니다.

1. 코드를 업로드하고 실행하세요. 카메라를 선반 위의 물체에 맞추고 C 버튼을 누르세요. 시리얼 모니터에 다음과 같이 출력됩니다:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 이미지에 맞는 적절한 값으로 `threshold` 을 조정해야 할 수 있습니다.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ko/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 이 코드는 [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 재고 카운터 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->