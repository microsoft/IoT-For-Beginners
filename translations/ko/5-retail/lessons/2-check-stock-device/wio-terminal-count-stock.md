# IoT 장치에서 재고 수 세기 - Wio Terminal

예측 결과와 경계 상자를 조합하면 이미지에서 재고를 셀 수 있습니다.

## 재고 수 세기

![각 캔 주위에 경계 상자가 표시된 토마토 페이스트 캔 4개](../../../../../translated_images/ko/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

위 이미지에서 경계 상자들이 약간 겹쳐 있습니다. 이 겹침이 훨씬 더 크다면 경계 상자들이 같은 물체를 나타낼 수 있습니다. 물체를 정확하게 세려면 상당히 겹치는 상자는 무시해야 합니다.

### 작업 - 겹침을 무시하고 재고 수 세기

1. 다음 `stock-counter` 프로젝트가 아직 열려 있지 않다면 엽니다.

1. 다음 `processPredictions` 함수 위에 다음 코드를 추가합니다:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    이 코드는 경계 상자를 같은 물체로 간주하기 전에 허용할 겹침 비율을 정의합니다. 0.20은 20%의 겹침을 의미합니다.

1. 이 코드 아래, 다음 `processPredictions` 함수 위에 두 사각형 사이의 겹침을 계산하는 다음 코드를 추가합니다:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    이 코드는 `Point` 이미지의 점을 저장하는 구조체와, 왼쪽 위 및 오른쪽 아래 좌표를 사용해 사각형을 정의하는 `Rect` 구조체를 정의합니다. 그런 다음 왼쪽 위 및 오른쪽 아래 좌표를 사용해 사각형의 면적을 계산하는 `area` 함수를 정의합니다.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. 다음 `overlappingArea` 함수 아래에 경계 상자를 `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    로 변환하는 함수를 선언합니다. 이 함수는 객체 감지기의 예측 결과를 받아 경계 상자를 추출하고, 경계 상자의 값을 사용해 사각형을 정의합니다. 오른쪽 변은 왼쪽 좌표에 너비를 더해 계산합니다. 아래쪽 변은 위쪽 좌표에 높이를 더해 계산합니다.

1. 예측 결과끼리 서로 비교해야 합니다. 두 예측 결과가 임계값보다 많이 겹치면 둘 중 하나를 삭제해야 합니다. 겹침 임계값은 백분율이므로, 겹침이 이미지 전체의 주어진 백분율이 아니라 경계 상자 크기의 주어진 백분율을 초과하는지 확인하려면 가장 작은 경계 상자의 크기를 곱해야 합니다. 먼저 `processPredictions` 함수의 내용을 삭제합니다.

1. 비어 있는 다음 `processPredictions` 함수에 다음 코드를 추가합니다:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    이 코드는 겹치지 않는 예측 결과를 저장할 벡터를 선언합니다. 그런 다음 모든 예측 결과를 반복하면서 경계 상자로부터 `Rect` 를 생성합니다.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. 그런 다음 다음 코드를 추가해 통과한 예측 결과의 세부 정보를 시리얼 모니터로 보냅니다:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    이 코드는 통과한 예측 결과를 반복하고 세부 정보를 시리얼 모니터에 출력합니다.

1. 그 아래에 코드 수를 세어 시리얼 모니터에 출력하는 코드를 추가합니다:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    그런 다음 이를 IoT 서비스로 보내 재고가 부족할 때 알림을 보낼 수 있습니다.

1. 코드를 업로드하고 실행합니다. 카메라를 선반 위의 물체에 대고 C 버튼을 누릅니다. 다음 `overlap_threshold` 값을 조정해 어떤 예측 결과가 무시되는지 확인해 보세요.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) 폴더.

😀 재고 계수 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->