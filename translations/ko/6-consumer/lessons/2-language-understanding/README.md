# 언어 이해

![이 강의의 스케치노트 개요](../../../../../translated_images/ko/lesson-22.6148ea28500d9e00.webp)

> 스케치노트 작성: [Nitya Narasimhan](https://github.com/nitya). 이미지를 클릭하면 더 크게 볼 수 있습니다.

## 강의 시작 전 퀴즈

[강의 시작 전 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## 소개

지난 강의에서는 음성을 텍스트로 변환했습니다. 스마트 타이머를 프로그래밍하는 데 이 기능을 사용하려면, 코드가 사용자가 말한 내용을 이해해야 합니다. 사용자가 "3분 타이머 설정"처럼 정해진 문구를 말한다고 가정하고, 타이머를 얼마나 설정해야 하는지 알아내기 위해 해당 표현을 분석할 수도 있지만, 이는 사용자 친화적이지 않습니다. 사용자가 "3분으로 타이머 설정해 줘"라고 말하면 여러분이나 저는 무슨 뜻인지 이해하겠지만, 코드는 이해하지 못합니다. 코드가 정해진 문구만 예상하기 때문입니다.

이럴 때 언어 이해가 필요합니다. AI 모델을 사용해 텍스트를 해석하고 필요한 세부 정보를 반환합니다. 예를 들어 "3분 타이머 설정"과 "3분으로 타이머 설정해 줘"를 모두 입력받아 타이머를 3분으로 설정해야 한다는 것을 이해할 수 있습니다.

이 강의에서는 언어 이해 모델에 대해 알아보고, 모델을 만들고 학습시키는 방법과 코드에서 사용하는 방법을 배웁니다.

이 강의에서 다룰 내용은 다음과 같습니다.

* [언어 이해](#language-understanding)
* [언어 이해 모델 만들기](#create-a-language-understanding-model)
* [의도와 엔터티](#intents-and-entities)
* [언어 이해 모델 사용하기](#use-the-language-understanding-model)

## 언어 이해

인간은 수십만 년 동안 언어를 사용해 의사소통해 왔습니다. 우리는 단어, 소리 또는 행동으로 소통하며, 말한 내용뿐 아니라 단어, 소리 또는 행동의 의미와 맥락도 이해합니다. 진심과 빈정거림을 구분할 수 있으므로, 말투에 따라 같은 단어도 다른 의미로 받아들입니다.

✅ 최근에 나눈 대화를 떠올려 보세요. 맥락이 필요하기 때문에 컴퓨터가 이해하기 어려운 대화는 얼마나 될까요?

언어 이해는 자연어 이해라고도 하며, 자연어 처리 (또는 NLP)라는 인공지능 분야의 일부로, 읽기 이해와 단어 또는 문장의 세부 내용을 파악하는 일을 다룹니다. Alexa나 Siri 같은 음성 비서를 사용해 본 적이 있다면 언어 이해 서비스를 사용한 것입니다. 이러한 서비스는 "Alexa, Taylor Swift의 최신 앨범을 재생해 줘"라는 말을 딸아이가 거실에서 좋아하는 음악에 맞춰 춤추는 상황으로 바꾸는, 보이지 않는 곳에서 작동하는 AI 서비스입니다.

> 💁 컴퓨터는 많은 발전을 이루었지만, 텍스트를 진정으로 이해하려면 아직 갈 길이 멉니다. 컴퓨터의 언어 이해를 이야기할 때는 인간의 의사소통처럼 고도로 발전된 수준을 뜻하는 것이 아닙니다. 몇 가지 단어를 받아 핵심 세부 정보를 추출하는 것을 뜻합니다.

인간은 별다른 생각을 하지 않고도 언어를 이해합니다. 누군가에게 "Taylor Swift의 최신 앨범을 재생해 줘"라고 부탁하면 상대방은 본능적으로 무슨 뜻인지 알 것입니다. 하지만 컴퓨터에는 이것이 더 어렵습니다. 음성을 텍스트로 변환한 다음, 다음과 같은 정보를 알아내야 합니다.

* 음악을 재생해야 함
* 음악의 아티스트는 Taylor Swift임
* 재생할 음악은 여러 트랙이 순서대로 담긴 앨범 전체임
* Taylor Swift의 앨범은 여러 개이므로 연대순으로 정렬해야 하며, 가장 최근에 발매된 앨범을 재생해야 함

✅ 커피를 주문하거나 가족에게 물건을 건네 달라고 부탁하는 등, 무언가를 요청할 때 했던 다른 말을 떠올려 보세요. 컴퓨터가 문장을 이해하기 위해 추출해야 하는 정보로 나누어 보세요.

언어 이해 모델은 언어에서 특정 세부 정보를 추출하도록 학습된 AI 모델이며, Custom Vision 모델을 소량의 이미지로 학습시킨 것과 같은 방식으로 전이 학습을 사용해 특정 작업에 맞게 학습할 수 있습니다. 모델을 가져와 이해시키려는 텍스트를 사용해 학습시킬 수 있습니다.

## 언어 이해 모델 만들기

![LUIS 로고](../../../../../translated_images/ko/luis-logo.5cb4f3e88c020ee6.webp)

Cognitive Services의 일부인 Microsoft 언어 이해 서비스 LUIS를 사용하여 언어 이해 모델을 만들 수 있습니다.

### 작업 - 작성 리소스 만들기

LUIS를 사용하려면 작성 리소스를 만들어야 합니다.

1. 다음 명령을 사용하여 `smart-timer` 리소스 그룹에 작성 리소스를 만듭니다.

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    다음을 바꿉니다. `<location>` 리소스 그룹을 만들 때 사용한 위치로 바꿉니다.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > 다른 지역을 선택하세요.

    This will create a free-tier LUIS authoring resource.

### 작업 - 언어 이해 앱 만들기

1. 브라우저에서 LUIS 포털 [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) 을 열고 Azure에 사용한 것과 같은 계정으로 로그인합니다.

1. 대화 상자의 안내에 따라 Azure 구독을 선택한 다음 `smart-timer-luis-authoring` 방금 만든 리소스를 선택합니다.

1. 목록에서 *대화 앱* 을 선택하고 **새 앱** 버튼을 눌러 새 애플리케이션을 만듭니다. 새 앱의 이름을 `smart-timer`으로 지정하고 <em>문화권</em> 을 사용할 언어로 설정합니다.

    > 💁 예측 리소스를 지정하는 필드가 있습니다. 예측 전용 리소스를 하나 더 만들 수도 있지만, 무료 작성 리소스에서는 한 달에 1,000회의 예측을 사용할 수 있어 개발에는 충분하므로 이 필드는 비워 두어도 됩니다.

1. 앱을 만든 뒤 나타나는 가이드를 읽고 언어 이해 모델을 학습시키기 위해 진행해야 할 단계를 파악하세요. 다 읽었으면 가이드를 닫습니다.

## 의도와 엔터티

언어 이해는 <em>의도</em> 와 <em>엔터티</em>. 를 기반으로 합니다. 의도는 단어가 나타내는 목적입니다. 예를 들어 음악 재생, 타이머 설정 또는 음식 주문이 있습니다. 엔터티는 의도가 가리키는 대상이며, 앨범, 타이머의 길이 또는 음식 종류 등이 이에 해당합니다. 모델이 해석하는 각 문장에는 하나 이상의 의도가 있어야 하며, 엔터티는 선택적으로 하나 이상 포함할 수 있습니다.

예를 들면 다음과 같습니다.

| 문장                                            | 의도           | 엔터티                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Taylor Swift의 최신 앨범을 재생해 줘"             | *음악 재생*     | *Taylor Swift의 최신 앨범*         |
| "3분 타이머 설정"                              | *타이머 설정*    | *3분*                                |
| "내 타이머 취소해 줘"                                   | *타이머 취소* | 없음                                       |
| "큰 파인애플 피자 3개와 시저 샐러드 하나 주문해 줘" | *음식 주문*     | *큰 파인애플 피자 3개*, *시저 샐러드* |

✅ 앞에서 생각해 본 문장에서 의도는 무엇이고 엔터티에는 어떤 것이 있을까요?

LUIS를 학습시키려면 먼저 엔터티를 설정합니다. 엔터티는 고정된 용어 목록일 수도 있고 텍스트에서 학습할 수도 있습니다. 예를 들어 메뉴에서 판매하는 음식의 고정 목록과 각 단어의 변형 (또는 동의어) (예: *egg plant* 와 *aubergine* 은 *aubergine*. 의 변형)을 제공할 수 있습니다. LUIS에는 숫자나 위치처럼 사용할 수 있는 사전 구축 엔터티도 있습니다.

타이머를 설정하는 경우, 시간에는 사전 구축된 숫자 엔터티를 사용하고 단위에는 분과 초 같은 엔터티를 사용하는 방식으로 엔터티를 두 개 만들 수 있습니다. 각 단위에는 단수형과 복수형을 포함하도록 minute와 minutes처럼 여러 변형을 설정할 수 있습니다.

엔터티를 정의한 다음에는 의도를 만듭니다. 의도는 여러분이 제공하는 예시 문장 ((발화라고 함))을 바탕으로 모델이 학습합니다. 예를 들어 *타이머 설정* 의도에는 다음과 같은 문장을 제공할 수 있습니다.

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

그런 다음 LUIS에 문장의 어느 부분이 엔터티에 해당하는지 알려줍니다.

!["1분 12초 타이머 설정" 문장을 엔터티로 나눈 예시](../../../../../translated_images/ko/sentence-as-intent-entities.301401696f992259.webp)

문장 `set a timer for 1 minute and 12 seconds` 의도는 `set timer`입니다. 또한 각각 두 개의 값을 가진 엔터티가 두 개 있습니다.

|            | 시간 | 단위   |
| ---------- | ---: | ------ |
| 1분   | 1    | 분 |
| 12초 | 12   | 초 |

좋은 모델을 학습시키려면 사람들이 같은 것을 요청하는 다양한 방식을 포괄할 수 있도록 여러 가지 예시 문장을 제공해야 합니다.

> 💁 모든 AI 모델과 마찬가지로 학습에 사용하는 데이터가 많고 정확할수록 모델의 성능이 좋아집니다.

✅ 같은 것을 요청하면서도 사람이 이해할 것으로 기대할 수 있는 다양한 표현을 생각해 보세요.

### 작업 - 언어 이해 모델에 엔터티 추가하기

타이머의 경우 엔터티를 두 개 추가해야 합니다. 하나는 시간 단위인 (분 또는 초)이고, 다른 하나는 분 또는 초의 개수를 나타냅니다.

LUIS 포털 사용 방법은 다음 문서에서 확인할 수 있습니다. [빠른 시작: Microsoft Docs의 LUIS 포털에서 앱 빌드](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUIS 포털에서 <em>엔터티</em> 탭을 선택하고 <em>숫자</em> 사전 구축 엔터티를 선택하여 추가합니다. 먼저 **사전 구축 엔터티 추가** 버튼을 누른 다음 <em>숫자</em> 를 목록에서 선택합니다.

1. 시간 단위의 새 엔터티를 만들려면 <strong>만들기</strong> 버튼을 누릅니다. 엔터티 이름을 `time unit` 으로 지정하고 유형을 <em>목록</em>. 으로 설정합니다. 다음 값을 `minute` 및 `second` 을 *표준화된 값* 목록에 추가하고, 단수형과 복수형은 <em>동의어</em> 목록에 추가합니다. 동의어를 추가할 때마다 `return` 키를 눌러 목록에 추가합니다.

    | 표준화된 값 | 동의어        |
    | ---------------- | --------------- |
    | 분           | 분, 분들 |
    | 초           | 초, 초들 |

### 작업 - 언어 이해 모델에 의도 추가하기

1. 탭에서 <em>의도</em> 를 선택하고 <strong>만들기</strong> 버튼을 눌러 새 의도를 만듭니다. 이 의도의 이름을 `set timer`.

1. 으로 지정합니다. 예시에는 분, 초 또는 분과 초를 함께 사용해 타이머를 설정하는 다양한 표현을 입력합니다. 예를 들면 다음과 같습니다.

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    모델이 단어와 숫자 형식을 모두 처리하도록 숫자를 단어와 숫자로 섞어 입력합니다.

1. 예시를 입력하면 LUIS가 엔터티를 감지하기 시작하고, 찾은 엔터티에 밑줄을 긋고 레이블을 표시합니다.

    ![LUIS가 숫자와 시간 단위에 밑줄을 표시한 예시](../../../../../translated_images/ko/luis-intent-examples.25716580b2d2723c.webp)

### 작업 - 모델 학습 및 테스트

1. 엔터티와 의도를 구성한 후에는 상단 메뉴의 <strong>학습</strong> 버튼을 사용해 모델을 학습시킬 수 있습니다. 이 버튼을 선택하면 몇 초 안에 모델 학습이 완료됩니다. 학습 중에는 버튼이 회색으로 비활성화되며, 학습이 끝나면 다시 활성화됩니다.

1. 상단 메뉴에서 <strong>테스트</strong> 버튼을 선택하여 언어 이해 모델을 테스트합니다. 다음과 같은 텍스트를 입력합니다. `set a timer for 5 minutes and 4 seconds` 그리고 Enter 키를 누릅니다. 입력한 문장은 텍스트 상자 아래의 상자에 표시되며, 그 아래에는 *최상위 의도*, 또는 가장 높은 확률로 감지된 의도가 표시됩니다. 이 의도는 `set timer`여야 합니다. 의도 이름 뒤에는 감지된 의도가 올바른 의도일 확률이 표시됩니다.

1. 를 선택합니다. <strong>검사</strong> 옵션을 선택하면 결과를 자세히 확인할 수 있습니다. 가장 높은 점수를 받은 의도와 그 확률이 백분율로 표시되며, 감지된 엔터티 목록도 볼 수 있습니다.

1. 테스트가 끝나면 <em>테스트</em> 창을 닫습니다.

### 작업 - 모델 게시

코드에서 이 모델을 사용하려면 게시해야 합니다. LUIS에서 게시할 때는 테스트용 스테이징 환경이나 정식 릴리스를 위한 프로덕션 환경을 선택할 수 있습니다. 이 강의에서는 스테이징 환경으로 충분합니다.

1. LUIS 포털에서 상단 메뉴의 <strong>게시</strong> 버튼을 선택합니다.

1. 가 선택되어 있는지 확인한 다음 *스테이징 슬롯* 을 선택하고 <strong>완료</strong>. 를 선택합니다. 앱이 게시되면 알림이 표시됩니다.

1. curl을 사용하여 테스트할 수 있습니다. curl 명령을 만들려면 엔드포인트, 애플리케이션 ID ((앱 ID)) 및 API 키, 이렇게 세 가지 값이 필요합니다. 이 값은 상단 메뉴에서 선택할 수 있는 <strong>관리</strong> 탭에서 확인할 수 있습니다.

    1. 의 <em>설정</em> 섹션에서 앱 ID를 복사합니다.

    1. 의 *Azure 리소스* 섹션에서 *작성 리소스*, 를 선택하고 *기본 키* 와 *엔드포인트 URL*

1. 을 복사합니다. 명령 프롬프트 또는 터미널에서 다음 curl 명령을 실행합니다.

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    다음을 바꿉니다. `<endpoint url>` 를 *Azure 리소스* 섹션의 엔드포인트 URL로 바꿉니다.

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. 이 호출의 출력은 쿼리, 최상위 의도, 유형별로 분류된 엔터티 목록을 자세히 보여 주는 JSON 문서입니다.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    위 JSON은 다음을 사용해 쿼리한 결과입니다 `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## 언어 이해 모델 사용

게시한 LUIS 모델은 코드에서 호출할 수 있습니다. 이전 단원에서는 IoT Hub를 사용해 클라우드 서비스와 통신하고, 텔레메트리를 전송하며 명령을 수신했습니다. 이 방식은 매우 비동기적입니다. 텔레메트리를 전송한 후에도 코드가 응답을 기다리지 않으며 클라우드 서비스가 중단되어도 알 수 없습니다.

스마트 타이머의 경우 타이머가 설정되었다고 사용자에게 알리거나 클라우드 서비스를 사용할 수 없다고 알려 줄 수 있도록 즉시 응답을 받고자 합니다. 이를 위해 IoT 장치는 IoT Hub에 의존하는 대신 웹 엔드포인트를 직접 호출합니다.

IoT 장치에서 LUIS를 호출하는 대신 HTTP 트리거라는 다른 종류의 트리거를 사용하는 서버리스 코드를 사용할 수 있습니다. 이렇게 하면 함수 앱이 REST 요청을 수신하고 이에 응답할 수 있습니다. 이 함수는 장치에서 호출할 수 있는 REST 엔드포인트가 됩니다.

> 💁 IoT 장치에서 직접 LUIS를 호출할 수도 있지만, 서버리스 코드와 같은 것을 사용하는 편이 더 좋습니다. 이렇게 하면 더 나은 모델을 학습시키거나 다른 언어로 모델을 학습시키는 등 호출할 LUIS 앱을 변경할 때, 수천 또는 수백만 대의 IoT 장치에 코드를 다시 배포하지 않고 클라우드 코드만 업데이트하면 됩니다.

### 작업 - 서버리스 함수 앱 만들기

1. Azure Functions 앱을 만들고 이름을 `smart-timer-trigger`으로 지정한 다음 VS Code에서 엽니다

1. 이 앱에 HTTP 트리거를 추가하고 이름을 `speech-trigger` 으로 지정합니다. VS Code 터미널에서 다음 명령을 실행하세요:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    그러면 다음 이름의 HTTP 트리거가 생성됩니다 `text-to-timer`.

1. 함수 앱을 실행하여 HTTP 트리거를 테스트합니다. 실행되면 출력에 엔드포인트가 표시됩니다:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    다음 항목을 열어 테스트합니다 [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) 브라우저에서 URL을 엽니다.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### 작업 - 언어 이해 모델 사용

1. LUIS용 SDK는 Pip 패키지로 제공됩니다. 다음 줄을 `requirements.txt` 파일에 추가하여 이 패키지에 대한 종속성을 추가합니다:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. VS Code 터미널에서 가상 환경이 활성화되어 있는지 확인한 후 다음 명령을 실행하여 Pip 패키지를 설치합니다:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 오류가 발생하면 다음 명령으로 pip를 업그레이드해야 할 수 있습니다:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 다음 파일에 새 항목을 추가합니다 `local.settings.json` 파일에 LUIS API 키, 엔드포인트 URL, 앱 ID를 추가합니다. 이 값들은 LUIS 포털의 **MANAGE** 탭에서 확인할 수 있습니다:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    다음을 다음 값으로 바꿉니다 `<endpoint url>` 의 엔드포인트 URL로 바꿉니다 *Azure Resources* 섹션의 **MANAGE** 탭에 있는 값입니다. 이 값은 다음과 같습니다 `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. 다음 가져오기를 `__init__.py` 파일에 추가합니다:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    이 코드는 일부 시스템 라이브러리와 LUIS와 상호 작용하는 라이브러리를 가져옵니다.

1. 의 내용을 삭제합니다 `main` 메서드에 다음 코드를 추가합니다:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    이 코드는 다음 파일에 추가한 값을 불러옵니다 `local.settings.json` 파일에서 LUIS 앱의 값을 불러오고, API 키로 자격 증명 개체를 만든 다음 LUIS 앱과 상호 작용할 LUIS 클라이언트 개체를 만듭니다.

1. 이 HTTP 트리거는 이해할 텍스트를 JSON으로 전달받으며, 텍스트는 다음 속성에 포함됩니다 `text`. 다음 코드는 HTTP 요청 본문에서 값을 추출해 콘솔에 기록합니다. 이 코드를 `main` 함수에 추가합니다:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. 예측 요청, 즉 예측할 텍스트가 포함된 JSON 문서를 전송하여 LUIS에 예측을 요청합니다. 다음 코드로 이를 만듭니다:

    ```python
    prediction_request = { 'query' : text }
    ```

1. 그런 다음 앱이 게시된 스테이징 슬롯을 사용하여 이 요청을 LUIS로 보낼 수 있습니다:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. 예측 응답에는 최상위 의도, 즉 예측 점수가 가장 높은 의도와 엔터티가 포함됩니다. 최상위 의도가 다음과 같으면 `set timer`, 엔터티를 읽어 타이머에 필요한 시간을 알아낼 수 있습니다:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    다음 `number` 엔터티는 숫자 배열입니다. 예를 들어 다음과 같이 말하면 *"4분 17초 타이머를 설정해 줘."*, 그러면 다음 `number` 배열에는 정수 2개, 즉 4와 17이 포함됩니다.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    이 코드는 타이머의 총 시간(초)을 저장하는 변수도 정의합니다. 이 변수에는 엔터티의 값이 채워집니다.

1. 엔터티들은 연결되어 있지 않지만 몇 가지 가정을 할 수 있습니다. 엔터티들은 말한 순서대로 배열되므로 배열의 위치를 사용해 어떤 숫자가 어떤 시간 단위에 해당하는지 판단할 수 있습니다. 예를 들면 다음과 같습니다:

    * *"30초 타이머를 설정해 줘"* - 여기에는 숫자 하나인 `30`와 시간 단위 하나인 `second` 이 있으므로 숫자 하나가 시간 단위 하나에 해당합니다.
    * *"2분 30초 타이머를 설정해 줘"* - 여기에는 숫자 두 개, 즉 `2` 와 `30`이 있으며 시간 단위도 두 개, 즉 `minute` 와 `second` 이 있으므로 첫 번째 숫자는 첫 번째 시간 단위에 해당합니다 (2분), 두 번째 숫자는 두 번째 시간 단위에 해당합니다 (30초).

    다음 코드는 숫자 엔터티의 항목 수를 구하고, 이를 사용해 각 배열에서 첫 번째 항목을 추출한 다음 두 번째 항목 등을 추출합니다. 이 코드를 다음 블록 안에 추가합니다 `if` 블록 안에 추가합니다.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    다음의 경우 *"4분 17초 타이머를 설정해 줘."*, 이 코드는 두 번 반복되며 다음 값을 제공합니다:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. 이 반복문 안에서 숫자와 시간 단위를 사용해 타이머의 총 시간을 계산합니다. 분마다 60초를 더하고, 초가 있으면 해당 초를 더합니다.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. 엔터티를 순회하는 반복문 바깥에서 타이머의 총 시간을 기록합니다:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. 초 단위의 숫자를 HTTP 응답으로 함수에서 반환해야 합니다. 다음 코드 블록의 끝에 `if` 블록 끝에 다음을 추가합니다:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    이 코드는 타이머의 총 초 수를 포함하는 페이로드를 만들고 JSON 문자열로 변환한 다음, 호출이 성공했음을 나타내는 상태 코드 200과 함께 HTTP 결과로 반환합니다.

1. 마지막으로 다음 코드 블록 바깥에서 `if` 블록 바깥에서 의도를 인식하지 못한 경우를 처리하고 오류 코드를 반환합니다:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404는 다음을 나타내는 상태 코드입니다 *찾을 수 없음*.

1. 함수 앱을 실행하고 curl을 사용해 테스트합니다.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    다음을 바꿉니다 `<text>` 요청 텍스트로 바꿉니다. 예를 들면 다음과 같습니다 `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    curl 호출은 다음을 반환합니다:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    타이머의 초 수는 다음 값에 있습니다 `"seconds"` 값.

> 💁 이 코드는 다음에서 확인할 수 있습니다 [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) 폴더.

### 작업 - IoT 장치에서 함수를 사용할 수 있게 만들기

1. IoT 장치가 REST 엔드포인트를 호출하려면 URL을 알아야 합니다. 앞서 엔드포인트에 액세스할 때는 다음을 사용했습니다 `localhost`. 이는 로컬 컴퓨터의 REST 엔드포인트에 액세스하는 간편한 방법입니다. IoT 장치에서 액세스하도록 하려면 클라우드에 게시하거나 로컬에서 액세스할 수 있도록 IP 주소를 알아내야 합니다.

    > ⚠️ Wio Terminal을 사용하는 경우에는 함수 앱을 로컬에서 실행하는 편이 더 쉽습니다. 라이브러리 종속성 때문에 이전과 같은 방식으로 함수 앱을 배포할 수 없기 때문입니다. 함수 앱을 로컬에서 실행하고 컴퓨터의 IP 주소를 통해 액세스하세요. 클라우드에 배포하려는 경우에는 나중 단원에서 방법을 안내합니다.

    * Functions 앱 게시 - 이전 단원의 안내에 따라 Functions 앱을 클라우드에 게시합니다. 게시한 후 URL은 다음과 같습니다 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`. 여기서 `<APP_NAME>` 은 Functions 앱의 이름입니다. 로컬 설정도 함께 게시해야 합니다.

      HTTP 트리거는 기본적으로 함수 앱 키로 보호됩니다. 이 키를 가져오려면 다음 명령을 실행합니다:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      다음 항목의 값을 복사합니다 `default` 항목을 다음의 `functionKeys` 섹션에서 복사합니다.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      이 키를 URL에 쿼리 매개 변수로 추가해야 하므로 최종 URL은 다음과 같습니다 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`. 여기서 `<APP_NAME>` 은 Functions 앱의 이름이고  `<FUNCTION_KEY>` 은 기본 함수 키입니다.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. curl을 사용해 엔드포인트에 접근하여 테스트하세요.

---

## 🚀 챌린지

타이머를 설정하는 것처럼 같은 작업을 요청하는 방법은 여러 가지가 있습니다. 이를 수행하는 다양한 방법을 생각해 보고, LUIS 앱에서 예시로 사용하세요. 여러 방식으로 타이머를 요청했을 때 모델이 얼마나 잘 처리하는지 테스트해 보세요.

## 강의 후 퀴즈

[강의 후 퀴즈](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## 복습 및 자기 학습

* LUIS와 그 기능에 관한 자세한 내용은 [언어 이해 (LUIS) Microsoft 문서의 문서 페이지에서 확인하세요](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* 언어 이해에 대한 자세한 내용은 [위키백과의 자연어 이해 페이지에서 확인하세요](https://wikipedia.org/wiki/Natural-language_understanding)
* HTTP 트리거에 대한 자세한 내용은 [Microsoft 문서의 Azure Functions HTTP 트리거 설명서에서 확인하세요](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## 과제

[타이머 취소](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->