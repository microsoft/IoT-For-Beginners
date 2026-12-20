# IoT 장치에서 재고 수량 세기 - 가상 IoT 하드웨어 및 Raspberry Pi

예측 결과와 경계 상자를 조합하면 이미지에서 재고 수량을 셀 수 있습니다

## 경계 상자 표시

디버깅에 도움이 되는 방법으로 경계 상자를 출력할 뿐 아니라, 이미지를 캡처할 때 디스크에 저장된 이미지에 경계 상자를 그릴 수도 있습니다.

### 작업 - 경계 상자 출력

1. 다음을 확인하세요: `stock-counter` VS Code에서 프로젝트가 열려 있고, 가상 IoT 장치를 사용하는 경우 가상 환경이 활성화되어 있는지 확인합니다.

1. 다음을 변경하세요: `print` 다음의 문을 `for` 루프에서 아래와 같이 바꾸어 경계 상자를 콘솔에 출력합니다:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. 카메라가 선반의 재고를 향하도록 한 상태에서 앱을 실행합니다. 왼쪽, 위쪽, 너비, 높이 값이 0~1 범위로 표시된 경계 상자가 콘솔에 출력됩니다.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### 작업 - 이미지에 경계 상자 그리기

1. Pip 패키지인 [Pillow](https://pypi.org/project/Pillow/) 를 사용하면 이미지에 그림을 그릴 수 있습니다. 다음 명령어로 설치하세요:

    ```sh
    pip3 install pillow
    ```

    가상 IoT 장치를 사용하는 경우, 활성화된 가상 환경 안에서 이 명령어를 실행해야 합니다.

1. 다음 import 문을 `app.py` 파일 상단에 추가합니다:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    이렇게 하면 이미지를 편집하는 데 필요한 코드를 가져옵니다.

1. 다음 코드를 `app.py` 파일 끝에 추가합니다:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    이 코드는 앞서 저장한 이미지를 편집할 수 있도록 엽니다. 그런 다음 예측 결과를 반복해서 살펴보며 경계 상자를 가져오고, 0~1 범위의 경계 상자 값을 사용해 오른쪽 아래 좌표를 계산합니다. 그런 다음 이미지의 해당 차원을 곱해 이를 이미지 좌표로 변환합니다. 예를 들어 너비가 600픽셀인 이미지에서 왼쪽 값이 0.5라면, 이를 변환한 값은 300입니다. (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. 카메라가 선반의 재고를 향하도록 한 상태에서 앱을 실행합니다. VS Code 탐색기에서 `image.jpg` 파일을 확인할 수 있으며, 파일을 선택해 경계 상자를 볼 수 있습니다.

    ![각 캔 주위에 경계 상자가 그려진 토마토 페이스트 캔 4개](../../../../../translated_images/ko/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## 재고 수량 세기

위 이미지에서는 경계 상자가 약간 겹칩니다. 이 겹침이 훨씬 크다면 경계 상자들이 같은 물체를 나타낼 수 있습니다. 물체를 정확히 세려면 상당히 많이 겹치는 상자는 무시해야 합니다.

### 작업 - 겹치는 부분을 무시하고 재고 수량 세기

1. Pip 패키지인 [Shapely](https://pypi.org/project/Shapely/) 를 사용하면 교차 영역을 계산할 수 있습니다. Raspberry Pi를 사용하는 경우 먼저 라이브러리 종속 항목을 설치해야 합니다:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip 패키지를 설치합니다:

    ```sh
    pip3 install shapely
    ```

    가상 IoT 장치를 사용하는 경우, 활성화된 가상 환경 안에서 이 명령어를 실행해야 합니다.

1. 다음 import 문을 `app.py` 파일 상단에 추가합니다:

    ```python
    from shapely.geometry import Polygon
    ```

    이렇게 하면 겹치는 영역을 계산하기 위한 다각형을 만드는 데 필요한 코드를 가져옵니다.

1. 경계 상자를 그리는 코드 위에 다음 코드를 추가합니다:

    ```python
    overlap_threshold = 0.20
    ```

    이 코드는 경계 상자들이 같은 물체로 간주되기 전까지 허용되는 겹침 비율을 정의합니다. 0.20은 20% 겹침을 의미합니다.

1. Shapely를 사용해 겹침을 계산하려면 경계 상자를 Shapely 다각형으로 변환해야 합니다. 이를 수행하는 다음 함수를 추가합니다:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    이 코드는 예측 결과의 경계 상자를 사용해 다각형을 만듭니다.

1. 겹치는 물체를 제거하는 로직은 모든 경계 상자를 비교하고, 예측 결과 쌍 중 경계 상자가 임계값보다 많이 겹치는 경우 예측 결과 하나를 삭제하는 방식으로 동작합니다. 모든 예측 결과를 비교하려면 예측 결과 1을 2, 3, 4 등과 비교한 다음, 2를 3, 4 등과 비교합니다. 다음 코드가 이를 수행합니다:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    겹치는 영역은 Shapely의 `Polygon.intersection` 메서드를 사용해 계산하며, 이 메서드는 겹치는 영역을 나타내는 다각형을 반환합니다. 그런 다음 이 다각형의 면적을 계산합니다. 이 겹침 임계값은 절대값이 아니라 경계 상자에 대한 비율이어야 하므로, 가장 작은 경계 상자를 찾고 그 경계 상자에서 겹침 임계값을 초과하지 않을 수 있는 겹친 영역을 계산하는 데 겹침 비율을 사용합니다. 겹침이 이 값을 초과하면 해당 예측 결과를 삭제 대상으로 표시합니다.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. 카메라가 선반의 재고를 향하도록 한 상태에서 앱을 실행합니다. 출력에 임계값을 초과하는 겹침이 없는 경계 상자의 개수가 표시됩니다. 다음 값을 조정해 `overlap_threshold` 예측 결과가 무시되는 것을 확인해 보세요.

> 이 코드는 다음 폴더에서 확인할 수 있습니다: [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) 또는 [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) 폴더.

😀 재고 카운터 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->