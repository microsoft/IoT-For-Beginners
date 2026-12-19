# 과일 품질 감지기 학습

![이 강의의 개요를 보여 주는 스케치노트](../../../../../translated_images/ko/lesson-15.843d21afdc6fb2bb.webp)

> 스케치노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.

이 동영상에서는 이번 강의에서 다룰 서비스인 Azure Custom Vision 서비스를 개괄적으로 살펴봅니다.

[![Custom Vision – 머신 러닝을 쉽게 | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 위 이미지를 클릭하면 동영상을 볼 수 있습니다

## 강의 전 퀴즈

[강의 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## 소개

인공 지능 (AI) 및 머신 러닝 (ML) 은 오늘날 개발자에게 다양한 기능을 제공하고 있습니다. ML 모델은 덜 익은 과일을 포함해 이미지 속 여러 대상을 인식하도록 학습시킬 수 있으며, 이를 IoT 장치에 활용하면 수확 중이나 공장 또는 창고에서 가공하는 동안 농산물을 분류하는 데 도움이 됩니다.

이번 강의에서는 이미지 분류, 즉 ML 모델을 사용해 서로 다른 대상의 이미지를 구별하는 방법을 배웁니다. 이미지 분류기를 학습시켜 과일이 덜 익었거나 너무 익었거나 멍들었거나 썩은 경우를 포함해 상태가 좋은 과일과 나쁜 과일을 구별하는 방법을 알아봅니다.

이번 강의에서 다룰 내용:

* [AI와 ML을 사용해 식품 분류하기](#using-ai-and-ml-to-sort-food)
* [머신 러닝을 통한 이미지 분류](#image-classification-via-machine-learning)
* [이미지 분류기 학습시키기](#train-an-image-classifier)
* [이미지 분류기 테스트하기](#test-your-image-classifier)
* [이미지 분류기 재학습시키기](#retrain-your-image-classifier)

## AI와 ML을 사용해 식품 분류하기

전 세계 인구를 먹여 살리는 일은 어렵습니다. 특히 누구나 부담할 수 있는 가격으로 식품을 공급하는 것은 더욱 그렇습니다. 가장 큰 비용 중 하나는 노동력이므로, 농부들은 인건비를 줄이기 위해 자동화와 IoT 같은 도구를 점점 더 많이 활용하고 있습니다. 손으로 수확하는 일은 노동 집약적이고 (허리를 몹시 힘들게 하는 작업이며)기계로 대체되고 있습니다. 특히 부유한 국가에서 그렇습니다. 기계를 사용해 수확 비용을 절감할 수 있지만 단점도 있습니다. 수확하는 동시에 식품을 분류하기 어렵다는 점입니다.

모든 작물이 고르게 익는 것은 아닙니다. 예를 들어 토마토는 대부분이 수확할 때가 되어도 덩굴에 아직 초록색 열매가 남아 있을 수 있습니다. 아직 덜 익은 열매를 수확하는 것은 낭비지만, 농부에게는 기계로 한꺼번에 모두 수확한 뒤 덜 익은 농산물을 나중에 폐기하는 편이 더 저렴하고 쉽습니다.

✅ 농장이나 정원에서 자라는 과일이나 채소 또는 상점에 있는 것을 살펴보세요. 모두 익은 정도가 같은가요, 아니면 차이가 보이나요?

자동 수확이 늘어나면서 농산물 분류 작업은 수확 현장에서 공장으로 옮겨졌습니다. 식품은 긴 컨베이어 벨트를 따라 이동했고, 작업자들은 그중 품질 기준에 맞지 않는 것을 골라내어 제거했습니다. 기계 덕분에 수확 비용은 낮아졌지만, 식품을 수작업으로 분류하는 비용은 여전히 들었습니다.

![빨간 토마토가 감지되면 그대로 이동합니다. 초록 토마토가 감지되면 레버에 의해 폐기물통으로 튕겨 들어갑니다](../../../../../translated_images/ko/optical-tomato-sorting.61aa134bdda4e5b1.webp)

다음 단계에서는 수확기에 내장하거나 가공 공장에 설치한 기계로 농산물을 분류했습니다. 이러한 기계의 1세대는 광학 센서로 색을 감지하고 액추에이터를 제어해 레버나 공기 분사로 초록 토마토를 폐기물통에 밀어 넣고, 빨간 토마토는 컨베이어 벨트망을 따라 계속 이동하게 했습니다.

이 동영상에서는 토마토가 한 컨베이어 벨트에서 다른 컨베이어 벨트로 떨어지는 동안 초록 토마토를 감지하고 레버로 통 안에 튕겨 넣습니다.

✅ 이러한 광학 센서가 제대로 작동하려면 공장이나 밭에 어떤 조건이 필요할까요?

이러한 분류 기계의 최신 세대는 AI와 ML을 활용해 좋은 농산물과 나쁜 농산물을 구별하도록 학습시킨 모델을 사용합니다. 초록 토마토와 빨간 토마토처럼 눈에 띄는 색상 차이뿐 아니라 질병이나 멍을 나타낼 수 있는 미묘한 외관 차이도 구별합니다.

## 머신 러닝을 통한 이미지 분류

전통적인 프로그래밍에서는 데이터를 가져와 알고리즘을 적용하고 결과를 얻습니다. 예를 들어 이전 프로젝트에서는 GPS 좌표와 지오펜스를 가져와 Azure Maps에서 제공하는 알고리즘을 적용하고 해당 지점이 지오펜스 안에 있는지 밖에 있는지 결과를 받았습니다. 데이터를 더 입력하면 결과도 더 얻습니다.

![전통적인 개발에서는 입력과 알고리즘을 사용해 출력을 얻습니다. 머신 러닝에서는 입력 데이터와 출력 데이터를 사용해 모델을 학습시키며, 이 모델은 새로운 입력 데이터를 받아 새로운 출력을 생성할 수 있습니다](../../../../../translated_images/ko/traditional-vs-ml.5c20c169621fa539.webp)

머신 러닝은 이를 반대로 수행합니다. 데이터와 이미 알고 있는 출력값으로 시작하면 머신 러닝 알고리즘이 데이터에서 학습합니다. 그런 다음 학습된 알고리즘을 가져와 *머신 러닝 모델* 또는 <em>모델</em>, 이라고 부르며, 여기에 새로운 데이터를 입력해 새로운 출력을 얻습니다.

> 🎓 머신 러닝 알고리즘이 데이터에서 학습하는 과정을 <em>학습</em>. 이라고 합니다. 입력과 이미 알고 있는 출력값을 *학습 데이터*.

라고 합니다. 예를 들어 덜 익은 바나나 사진 수백만 장을 입력 학습 데이터로 제공하고 학습 출력은 `unripe`로 설정하고, 잘 익은 바나나 사진 수백만 장을 학습 데이터로 제공하며 출력은 `ripe`로 설정할 수 있습니다. 그러면 ML 알고리즘은 이 데이터를 바탕으로 모델을 만듭니다. 그런 다음 이 모델에 새로운 바나나 사진을 보여 주면, 새 사진 속 바나나가 익었는지 덜 익었는지 예측합니다.

> 🎓 ML 모델의 결과를 <em>예측</em>

![바나나 2개. 하나는 잘 익었을 확률 99.7%, 덜 익었을 확률 0.3%로 예측되었고, 다른 하나는 잘 익었을 확률 1.4%, 덜 익었을 확률 98.6%로 예측되었습니다](../../../../../translated_images/ko/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML 모델은 이진 답변을 제공하지 않습니다. 대신 확률을 제공합니다. 예를 들어 모델에 바나나 사진을 입력하면 `ripe` 일 확률은 99.7%, `unripe` 일 확률은 0.3%라고 예측할 수 있습니다. 그러면 코드가 가장 가능성이 높은 예측을 선택해 바나나가 익었다고 판단합니다.

이와 같은 이미지를 감지하는 데 사용되는 ML 모델을 *이미지 분류기* 라고 합니다. 분류기에는 레이블이 지정된 이미지를 제공한 다음, 해당 레이블을 바탕으로 새 이미지를 분류합니다.

> 💁 이는 매우 단순화한 설명입니다. 비지도 학습처럼 레이블이 지정된 출력값이 항상 필요하지는 않은 다른 모델 학습 방법도 많이 있습니다. ML에 대해 더 알아보려면 [머신 러닝 24강 교육 과정인 초보자를 위한 ML](https://aka.ms/ML-beginners).

## 이미지 분류기 학습시키기

이미지 분류기를 성공적으로 학습시키려면 수백만 장의 이미지가 필요합니다. 하지만 다양한 이미지 수백만 또는 수십억 장으로 학습된 이미지 분류기가 있으면, 이를 재사용하고 적은 수의 이미지로 재학습시켜도 훌륭한 결과를 얻을 수 있습니다. 이 과정을 *전이 학습*.

> 🎓 전이 학습은 기존 ML 모델에서 얻은 학습 내용을 새 데이터를 바탕으로 한 새 모델에 전이하는 것입니다.

이미지 분류기를 다양한 이미지로 학습시키면 내부 구조가 모양, 색상 및 패턴을 인식하는 데 매우 뛰어나게 됩니다. 전이 학습을 사용하면 모델이 이미지의 부분을 인식하면서 이미 배운 내용을 활용해 새로운 이미지를 인식할 수 있습니다.

![모양을 인식할 수 있게 되면 모양을 여러 방식으로 배치해 배나 고양이를 만들 수 있습니다](../../../../../translated_images/ko/shapes-to-images.1a309f0ea88dd66f.webp)

이를 어린이용 도형 책에 비유할 수 있습니다. 반원, 직사각형, 삼각형을 인식할 수 있게 되면 이러한 모양의 배치에 따라 범선이나 고양이를 알아볼 수 있습니다. 이미지 분류기는 모양을 인식하고, 전이 학습은 어떤 모양의 조합이 배나 고양이 또는 잘 익은 바나나를 나타내는지 학습시킵니다.

모델 학습을 돕고 웹 API를 통해 모델을 사용할 수 있게 해 주는 클라우드 기반 서비스를 비롯해, 이를 도와주는 다양한 도구가 있습니다.

> 💁 이러한 모델을 학습시키려면 보통 그래픽 처리 장치(GPU)를 통한 많은 컴퓨팅 성능이 필요합니다. Xbox 게임을 멋지게 구현하는 데 사용하는 것과 같은 특수 하드웨어를 머신 러닝 모델 학습에도 사용할 수 있습니다. 클라우드를 사용하면 GPU가 있는 고성능 컴퓨터를 필요한 시간만큼 빌려 모델을 학습시킬 수 있으므로 필요한 컴퓨팅 성능을 이용할 수 있습니다.

## Custom Vision

Custom Vision은 이미지 분류기를 학습시키는 클라우드 기반 도구입니다. 적은 수의 이미지만 사용해 분류기를 학습시킬 수 있습니다. 웹 포털, 웹 API 또는 SDK를 통해 이미지를 업로드하고 각 이미지에 해당 이미지의 분류를 나타내는 <em>태그</em> 를 지정합니다. 그런 다음 모델을 학습시키고 성능을 테스트합니다. 모델이 만족스러우면 웹 API나 SDK를 통해 접근할 수 있도록 모델 버전을 게시할 수 있습니다.

![Azure Custom Vision 로고](../../../../../translated_images/ko/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 분류별 이미지가 5장만 있어도 Custom Vision 모델을 학습시킬 수 있지만, 많을수록 좋습니다. 이미지가 30장 이상이면 더 나은 결과를 얻을 수 있습니다.

Custom Vision은 Cognitive Services라는 Microsoft의 다양한 AI 도구 중 하나입니다. 이 AI 도구는 학습 없이 또는 적은 양의 학습만으로 사용할 수 있습니다. 음성 인식 및 번역, 언어 이해, 이미지 분석 기능이 포함됩니다. 이러한 서비스는 Azure에서 무료 계층으로 제공됩니다.

> 💁 무료 계층만으로도 모델을 만들고 학습시킨 다음 개발 작업에 사용하는 데 충분합니다. 무료 계층의 제한 사항은 [Microsoft 문서의 Custom Vision 제한 및 할당량 페이지](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### 작업 - 인지 서비스 리소스 만들기

Custom Vision을 사용하려면 먼저 Azure CLI를 사용해 Azure에서 인지 서비스 리소스 두 개를 만들어야 합니다. 하나는 Custom Vision 학습용이고 다른 하나는 Custom Vision 예측용입니다.

1. 이 프로젝트의 리소스 그룹을 만들고 이름을 다음과 같이 지정합니다: `fruit-quality-detector`

1. 다음 명령을 사용해 무료 Custom Vision 학습 리소스를 만듭니다:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    다음을 바꿉니다 `<location>` 리소스 그룹을 만들 때 사용한 위치로 바꿉니다.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 다음을 사용하세요 `S0` 이미 Cognitive Services 무료 계정이 있다면 sku를 사용하세요.

1. 다음 명령을 사용해 무료 Custom Vision 예측 리소스를 만듭니다:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    다음을 바꿉니다 `<location>` 리소스 그룹을 만들 때 사용한 위치로 바꿉니다.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### 작업 - 이미지 분류기 프로젝트 만들기

1. 다음 주소에서 Custom Vision 포털을 엽니다: [CustomVision.ai](https://customvision.ai), Azure 계정에 사용한 Microsoft 계정으로 로그인합니다.

1. Microsoft 문서의 분류기 빌드 빠른 시작에서 [새 프로젝트 만들기 섹션](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) 의 안내에 따라 새 Custom Vision 프로젝트를 만듭니다. UI는 변경될 수 있으며 이 문서가 항상 가장 최신 참고 자료입니다.

    프로젝트 이름을 다음과 같이 지정합니다: `fruit-quality-detector`.

    프로젝트를 만들 때 앞서 만든 `fruit-quality-detector-training` 리소스를 사용해야 합니다. 다음을 선택합니다: <em>분류</em> 프로젝트 유형, *다중 클래스* 분류 유형, 그리고 <em>식품</em> 도메인.

    ![이름이 fruit-quality-detector로 설정되고 설명은 비워 둔 Custom Vision 프로젝트의 설정. 리소스는 fruit-quality-detector-training으로 설정하고, 프로젝트 유형은 classification, 분류 유형은 multi class, 도메인은 food로 설정합니다](../../../../../translated_images/ko/custom-vision-create-project.cf46325b92d8b131.webp)

✅ 시간을 내어 이미지 분류기의 Custom Vision UI를 살펴보세요.

### 작업 - 이미지 분류기 프로젝트 학습시키기

이미지 분류기를 학습시키려면 상태가 좋은 과일과 나쁜 과일에 태그를 지정할 여러 장의 사진이 필요합니다. 예를 들어 잘 익은 바나나와 너무 익은 바나나 사진을 사용할 수 있습니다.

> 💁 이러한 분류기는 무엇이든 이미지로 분류할 수 있으므로, 상태가 다른 과일이 없다면 서로 다른 종류의 과일 두 가지나 고양이와 개를 사용할 수 있습니다!

이상적으로는 각 사진에 과일만 있어야 하며, 배경은 일관되거나 다양한 배경으로 구성되어야 합니다. 배경에 잘 익은 과일과 덜 익은 과일을 구별하는 단서가 될 만한 것이 없도록 하세요.

> 💁 각 태그에서 배경이 특정하거나 분류 대상과 관계없는 특정 물건이 있지 않도록 하는 것이 중요합니다. 그렇지 않으면 분류기가 배경만을 기준으로 분류할 수 있습니다. 정상적인 점과 암성 점 사진으로 피부암 분류기를 학습시킨 적이 있는데, 암성 점 사진에는 크기를 재기 위해 항상 자가 함께 찍혀 있었습니다. 결과적으로 분류기는 암성 점이 아니라 사진 속 자를 거의 100% 정확도로 식별했습니다.

이미지 분류기는 매우 낮은 해상도에서 실행됩니다. 예를 들어 Custom Vision은 최대 10240x10240 크기의 학습 및 예측 이미지를 사용할 수 있지만, 227x227 크기의 이미지로 모델을 학습하고 실행합니다. 더 큰 이미지는 이 크기로 축소되므로, 분류하려는 대상이 이미지의 큰 부분을 차지하도록 하세요. 그렇지 않으면 분류기에 사용되는 작은 이미지에서 대상이 너무 작아질 수 있습니다.

1. 분류기에 사용할 사진을 모으세요. 분류기를 학습하려면 각 레이블마다 사진이 최소 5장 필요하지만, 많을수록 좋습니다. 분류기를 테스트할 추가 이미지도 몇 장 필요합니다. 이 이미지들은 모두 같은 대상의 서로 다른 사진이어야 합니다. 예를 들면 다음과 같습니다.

    * 잘 익은 바나나 2개를 사용해 각각을 여러 각도에서 촬영하고, 최소 7장의 사진을 찍습니다 (학습용 5장, 테스트용 2장)이상적으로는 더 많이 찍습니다.

        ![서로 다른 바나나 2개의 사진](../../../../../translated_images/ko/banana-training-images.530eb203346d73bc.webp)

    * 덜 익은 바나나 2개로 같은 과정을 반복합니다

    학습 이미지가 최소 10장(잘 익은 바나나 5장 이상, 덜 익은 바나나 5장 이상), 테스트 이미지가 4장(잘 익은 바나나 2장, 덜 익은 바나나 2장) 있어야 합니다. 이미지는 png 또는 jpeg 형식이어야 하며 크기는 6MB 미만이어야 합니다. 예를 들어 iPhone으로 만든 이미지는 해상도가 높은 HEIC 이미지일 수 있으므로 변환하고 크기를 줄여야 할 수도 있습니다. 이미지는 많을수록 좋고, 잘 익은 바나나와 덜 익은 바나나의 수는 비슷해야 합니다.

    잘 익은 과일과 덜 익은 과일이 모두 없다면 서로 다른 과일이나 주변에서 구할 수 있는 두 가지 물건을 사용해도 됩니다. 사용할 수 있는 잘 익은 바나나와 덜 익은 바나나의 예시 이미지는 다음 위치에서도 찾을 수 있습니다. [이미지](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) 폴더에 있습니다.

1. 다음 안내에 따라 [Microsoft 문서의 분류기 만들기 빠른 시작에서 이미지 업로드 및 태그 지정 섹션](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 학습 이미지를 업로드하세요. 잘 익은 과일에는 `ripe`을, 덜 익은 과일에는 `unripe`.

    ![잘 익은 바나나와 덜 익은 바나나 사진을 업로드하는 대화 상자](../../../../../translated_images/ko/image-upload-bananas.0751639f3815e0ec.webp)

1. 다음 안내에 따라 [Microsoft 문서의 분류기 만들기 빠른 시작에서 분류기 학습 섹션](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) 업로드한 이미지로 이미지 분류기를 학습시키세요.

    학습 유형을 선택하라는 메시지가 표시됩니다. 다음을 선택하세요. **빠른 학습**.

그러면 분류기가 학습을 시작합니다. 학습이 완료되기까지 몇 분 정도 걸립니다.

> 🍌 분류기가 학습되는 동안 과일을 먹기로 했다면, 먼저 테스트에 사용할 이미지가 충분한지 확인하세요!

## 이미지 분류기 테스트

분류기 학습이 완료되면 새 이미지를 분류기에 제공하여 테스트할 수 있습니다.

### 과제 - 이미지 분류기 테스트

1. 다음 안내에 따라 [Microsoft 문서의 모델 테스트 설명서](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) 이미지 분류기를 테스트하세요. 이전에 만든 테스트 이미지를 사용하고, 학습에 사용한 이미지는 사용하지 마세요.

    ![덜 익은 바나나를 덜 익은 바나나로 예측했으며 확률은 98.9%, 잘 익은 바나나일 확률은 1.1%입니다](../../../../../translated_images/ko/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. 사용할 수 있는 테스트 이미지를 모두 시험해 보고 확률을 확인하세요.

## 이미지 분류기 재학습

분류기를 테스트할 때 예상한 결과가 나오지 않을 수 있습니다. 이미지 분류기는 기계 학습을 사용해 이미지에 무엇이 있는지 예측하며, 이미지의 특정 특징이 특정 레이블에 해당하는지를 확률에 따라 판단합니다. 분류기는 이미지에 무엇이 있는지 이해하지 못합니다. 바나나가 무엇인지 알거나 바나나와 보트를 구분하는 특징을 이해하지 못합니다. 분류기가 잘못 분류한 이미지로 다시 학습시키면 분류기를 개선할 수 있습니다.

빠른 테스트 옵션으로 예측할 때마다 이미지와 결과가 저장됩니다. 이 이미지를 사용해 모델을 다시 학습시킬 수 있습니다.

### 과제 - 이미지 분류기 재학습

1. 다음 안내에 따라 [Microsoft 문서의 예측된 이미지를 학습에 사용하는 방법 설명서](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) 각 이미지에 올바른 태그를 사용해 모델을 다시 학습시키세요.

1. 모델을 다시 학습시킨 다음 새로운 이미지로 테스트하세요.

---

## 🚀 도전 과제

바나나로 학습시킨 모델에 딸기 사진, 바나나 모양의 풍선 사진, 바나나 의상을 입은 사람 사진, 심지어 심슨 가족에 나오는 노란색 만화 캐릭터 사진을 사용하면 어떤 결과가 나올까요?

직접 시험해 보고 예측 결과를 확인하세요. 시험해 볼 이미지는 다음을 사용해 찾을 수 있습니다. [Bing 이미지 검색](https://www.bing.com/images/trending).

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## 복습 및 자기 학습

<em> 분류기를 학습시킬 때 다음 값이 표시되었을 것입니다. </em>정밀도<em>, </em>재현율<em>, 및 </em>AP* 이 값들은 만들어진 모델의 성능을 나타냅니다. 다음을 사용해 각 값이 무엇을 의미하는지 알아보세요. [Microsoft 문서의 분류기 만들기 빠른 시작에서 분류기 평가 섹션](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* 다음에서 분류기를 개선하는 방법을 알아보세요. [Microsoft 문서의 Custom Vision 모델 개선 방법](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## 과제

[여러 과일과 채소를 분류하도록 분류기 학습시키기](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->