# 理解语言

![本课内容概览手绘笔记](../../../../../translated_images/zh-CN/lesson-22.6148ea28500d9e00.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片可查看大图。

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## 简介

在上一课中，你将语音转换成了文本。要将其用于智能计时器的编程，你的代码需要理解说了什么。你可以假设用户会说一个固定短语，例如“设置一个 3 分钟的计时器”，然后解析这个表达来获取计时器应设定的时长，但这样对用户来说并不友好。如果用户说“设置一个计时器，计时 3 分钟”，你或我都能理解他们的意思，但你的代码却不行，因为它期待的是一个固定短语。

这时就需要用到语言理解：借助 AI 模型来解释文本，并返回所需的详细信息。例如，它能够处理“设置一个 3 分钟的计时器”和“设置一个计时器，计时 3 分钟”这两种说法，并理解用户需要一个 3 分钟的计时器。

在本课中，你将了解语言理解模型，以及如何创建和训练它们，并在代码中使用它们。

本课将涵盖：

* [语言理解](#language-understanding)
* [创建语言理解模型](#create-a-language-understanding-model)
* [意图和实体](#intents-and-entities)
* [使用语言理解模型](#use-the-language-understanding-model)

## 语言理解

数十万年来，人类一直使用语言进行交流。我们通过词语、声音或动作交流，并理解对方所说的内容，包括词语、声音或动作的含义及其上下文。我们能理解真诚和讽刺，因此相同的话语会因语气不同而有不同含义。

✅ 想想你最近进行过的一些对话。其中有多少内容会因为需要结合上下文而难以让计算机理解？

语言理解，也称为自然语言理解，是人工智能的一个领域——自然语言处理 (，简称 NLP，)它涉及阅读理解，试图理解词语或句子的细节。如果你使用过 Alexa 或 Siri 这样的语音助手，就用过语言理解服务。这些幕后 AI 服务会将“Alexa，播放 Taylor Swift 的最新专辑”转换成我女儿在客厅里随着她最喜欢的歌曲翩翩起舞的场景。

> 💁 尽管计算机取得了长足进步，但要真正理解文本，它们还有很长的路要走。我们所说的计算机语言理解，并不是指接近人类交流水平的理解能力，而是指从一些词语中提取关键信息。

作为人类，我们无需刻意思考就能理解语言。如果我请另一个人“播放 Taylor Swift 的最新专辑”，对方会自然而然地明白我的意思。对计算机来说，这就困难得多。它需要处理从语音转换成的文本，并推断出以下信息：

* 需要播放音乐
* 音乐是艺术家 Taylor Swift 的作品
* 要播放的是一张包含多首曲目的完整专辑，曲目需要按顺序播放
* Taylor Swift 有很多张专辑，因此需要按时间顺序排列，并选择最新发行的专辑

✅ 想想你提出请求时说过的其他句子，例如点咖啡，或请家人递给你某样东西。试着将这些句子拆解成计算机需要提取的信息，以便理解句子的意思。

语言理解模型是经过训练、能够从语言中提取特定细节的 AI 模型；之后还会通过迁移学习针对特定任务进行训练，就像你使用少量图像训练 Custom Vision 模型一样。你可以选取一个模型，然后用你希望它理解的文本对其进行训练。

## 创建语言理解模型

![LUIS 徽标](../../../../../translated_images/zh-CN/luis-logo.5cb4f3e88c020ee6.webp)

你可以使用 LUIS 创建语言理解模型。LUIS 是 Microsoft 提供的语言理解服务，属于 Cognitive Services 的一部分。

### 任务 - 创建创作资源

要使用 LUIS，你需要创建一个创作资源。

1. 使用以下命令在你的 `smart-timer` 资源组中创建创作资源：

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    将 `<location>` 替换为你创建资源组时使用的位置。

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > 选择其他区域。

    This will create a free-tier LUIS authoring resource.

### 任务 - 创建语言理解应用

1. 在浏览器中打开 LUIS 门户： [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) 然后使用你一直用于 Azure 的同一帐户登录。

1. 按照对话框中的说明选择 Azure 订阅，然后选择 `smart-timer-luis-authoring` 你刚刚创建的资源。

1. 在 <em>对话应用</em> 列表中，选择 <strong>新建应用</strong> 按钮以创建新应用。将新应用命名为 `smart-timer`，并将 <em>区域设置</em> 设为你的语言。

    > 💁 页面上有一个预测资源字段。你可以专门为预测创建第二个资源，不过免费的创作资源每月允许进行 1,000 次预测，足以用于开发，因此可以将此字段留空。

1. 阅读创建应用后显示的指南，了解训练语言理解模型所需的步骤。阅读完毕后关闭指南。

## 意图和实体

语言理解围绕 <em>意图</em> 和 <em>实体</em>. 展开。意图是指话语表达的目的，例如播放音乐、设置计时器或点餐。实体是意图所指的内容，例如专辑、计时器时长或食物类型。模型解释的每个句子都应至少包含一个意图，也可以包含一个或多个实体。

示例：

| 句子                                            | 意图           | 实体                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| “播放 Taylor Swift 的最新专辑”             | <em>播放音乐</em>     | *Taylor Swift 的最新专辑*         |
| “设置一个 3 分钟的计时器”                              | <em>设置计时器</em>    | *3 分钟*                                |
| “取消我的计时器”                                   | <em>取消计时器</em> | 无                                       |
| “订购 3 个大号菠萝披萨和一份凯撒沙拉” | <em>点餐</em>     | *3 个大号菠萝披萨*, <em>凯撒沙拉</em> |

✅ 想想你之前考虑过的句子，它们的意图是什么？其中包含哪些实体？

要训练 LUIS，首先要设置实体。这些实体可以是固定的术语列表，也可以从文本中学习。例如，你可以提供菜单中可供选择的食物固定列表，并为每个词添加变体 (或同义词) ，例如 *egg plant* 和 *aubergine* 作为 *aubergine*. 的变体。LUIS 还提供可供使用的预置实体，例如数字和位置。

对于设置计时器，你可以使用一个实体来表示时间，并使用预置的数字实体；再使用另一个实体表示单位，例如分钟和秒。每个单位都可以有多个变体，以涵盖单数和复数形式，例如 minute 和 minutes。

定义实体后，就可以创建意图。模型会根据你提供的示例句子学习这些意图 (这些示例句子称为话语)。例如，对于 <em>设置计时器</em> 这一意图，你可以提供以下句子：

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

然后告诉 LUIS 这些句子的哪些部分对应哪些实体：

![将“设置一个 1 分 12 秒的计时器”拆分为实体的示意图](../../../../../translated_images/zh-CN/sentence-as-intent-entities.301401696f992259.webp)

句子 `set a timer for 1 minute and 12 seconds` 的意图是 `set timer`。它还包含 2 个实体，每个实体有 2 个值：

|            | 时间 | 单位   |
| ---------- | ---: | ------ |
| 1 分钟   | 1    | 分钟 |
| 12 秒 | 12   | 秒 |

要训练出优秀的模型，你需要提供各种不同的示例句子，以涵盖人们表达相同需求的多种方式。

> 💁 与任何 AI 模型一样，用于训练的数据越多、越准确，模型效果就越好。

✅ 想想你可能会用哪些不同的方式表达同一件事，并期待人类能够理解。

### 任务 - 向语言理解模型添加实体

对于计时器，你需要添加 2 个实体：一个用于表示时间单位 (分钟或秒)，另一个用于表示分钟数或秒数。

有关如何使用 LUIS 门户的说明，请参阅 [Microsoft 文档中的《快速入门：在 LUIS 门户中构建应用》](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. 在 LUIS 门户中，选择 <em>实体</em> 选项卡，然后添加 <em>数字</em> 预置实体：选择 <strong>添加预置实体</strong> 按钮，然后从列表中选择 <em>数字</em> 。

1. 使用 <strong>创建</strong> 按钮为时间单位创建一个新实体。将实体命名为 `time unit` 并将类型设为 <em>列表</em>. 将以下值添加到 `minute` 和 `second` 的 <em>规范化值</em> 列表中，并将单数和复数形式添加到 <em>同义词</em> 列表中。添加每个同义词后，按 `return` 将其添加到列表中。

    | 规范化值 | 同义词        |
    | ---------------- | --------------- |
    | 分钟           | minute、minutes |
    | 秒           | second、seconds |

### 任务 - 向语言理解模型添加意图

1. 在 <em>意图</em> 选项卡中，选择 <strong>创建</strong> 按钮以创建新意图。将此意图命名为 `set timer`.

1. 在示例中，输入多种设置计时器的说法，涵盖分钟、秒，以及分钟和秒的组合。例如：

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

    将数字写法和数值写法混合使用，让模型学会处理这两种形式。

1. 输入每个示例时，LUIS 会开始检测实体，并为找到的实体加上下划线和标签。

    ![LUIS 为数字和时间单位加上下划线的示例](../../../../../translated_images/zh-CN/luis-intent-examples.25716580b2d2723c.webp)

### 任务 - 训练和测试模型

1. 配置好实体和意图后，你可以使用顶部菜单中的 <strong>训练</strong> 按钮训练模型。选择此按钮，模型应会在几秒内完成训练。训练期间按钮会变灰，训练完成后会重新启用。

1. 选择顶部菜单中的 <strong>测试</strong> 按钮来测试语言理解模型。输入诸如 `set a timer for 5 minutes and 4 seconds` 这样的文本，然后按回车键。该句子会显示在你输入文本的文本框下方，再往下是 <em>首选意图</em>, ，也就是检测到的概率最高的意图。它应该是 `set timer`。意图名称后面会显示该意图判定正确的概率。

1. 选择 <strong>检查</strong> 选项以查看结果明细。你会看到得分最高的意图及其概率百分比，以及检测到的实体列表。

1. 完成测试后，关闭 <em>测试</em> 窗格。

### 任务 - 发布模型

要在代码中使用此模型，需要先发布它。从 LUIS 发布时，可以发布到用于测试的暂存环境，也可以发布到用于正式发布的生产环境。本课中使用暂存环境即可。

1. 在 LUIS 门户中，选择顶部菜单中的 <strong>发布</strong> 按钮。

1. 确保已选中 <em>暂存槽</em> ，然后选择 <strong>完成</strong>. 应用发布后，你会看到一条通知。

1. 你可以使用 curl 测试此模型。要构建 curl 命令，需要三个值：终结点、应用程序 ID (应用 ID) 和 API 密钥。这些信息可以在顶部菜单中选择的 <strong>管理</strong> 选项卡中找到。

    1. 在 <em>设置</em> 部分中，复制应用 ID

    1. 在 *Azure 资源* 部分中，选择 <em>创作资源</em>, 并复制 <em>主密钥</em> 和 *终结点 URL*

1. 在命令提示符或终端中运行以下 curl 命令：

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    将 `<endpoint url>` 替换为 *Azure 资源* 部分中的终结点 URL。

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. 此调用的输出将是一个 JSON 文档，其中详细列出查询内容、首要意图以及按类型分类的实体列表。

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

    上面的 JSON 是通过查询以下内容得到的 `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## 使用语言理解模型

发布后，可以在代码中调用 LUIS 模型。在之前的课程中，你使用 IoT Hub 处理与云服务的通信，发送遥测数据并侦听命令。这种方式是异步的——发送遥测数据后，代码不会等待响应；如果云服务不可用，你也不会知道。

对于智能计时器，我们希望立即得到响应，这样就可以告知用户计时器已设置，或提醒他们云服务不可用。为此，我们的 IoT 设备将直接调用 Web 终结点，而不是依赖 IoT Hub。

你可以使用另一种类型的触发器——HTTP 触发器，通过无服务器代码调用 LUIS，而不是从 IoT 设备直接调用。这样，函数应用就可以侦听 REST 请求并对其作出响应。这个函数将是设备可以调用的 REST 终结点。

> 💁 虽然你可以直接从 IoT 设备调用 LUIS，但最好使用无服务器代码之类的方式。这样，当你想更改所调用的 LUIS 应用时，例如训练出更好的模型或训练其他语言的模型，只需更新云端代码，而不必重新部署代码到可能成千上万甚至数百万台 IoT 设备。

### 任务 - 创建无服务器函数应用

1. 创建一个名为 `smart-timer-trigger`的 Azure Functions 应用，并在 VS Code 中打开它

1. 向此应用添加一个名为 `speech-trigger` 的 HTTP 触发器，在 VS Code 终端中运行以下命令：

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    这将创建一个名为 `text-to-timer`.

1. 的 HTTP 触发器。运行函数应用来测试 HTTP 触发器。运行时，你会在输出中看到终结点：

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    通过加载以下内容来测试： [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL。

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### 任务 - 使用语言理解模型

1. LUIS 的 SDK 可通过 Pip 软件包获取。将以下行添加到 `requirements.txt` 文件中，以添加对此软件包的依赖项：

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. 确保 VS Code 终端已激活虚拟环境，然后运行以下命令来安装 Pip 软件包：

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 如果遇到错误，可能需要使用以下命令升级 pip：
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 在 `local.settings.json` 文件中添加新条目，填写 LUIS API Key、Endpoint URL 和 App ID，这些信息位于 LUIS 门户的 <strong>管理</strong> 选项卡中：

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    将 `<endpoint url>` 替换为 *Azure 资源* 部分中的 <strong>管理</strong> 选项卡中的 Endpoint URL。此项的值应为 `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. 将以下导入项添加到 `__init__.py` 文件中：

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    这会导入一些系统库，以及用于与 LUIS 交互的库。

1. 删除 `main` 方法中的内容，并添加以下代码：

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    这会从 `local.settings.json` 文件中加载你为 LUIS 应用添加的值，使用 API key 创建凭据对象，然后创建一个 LUIS 客户端对象，以便与 LUIS 应用交互。

1. 调用此 HTTP 触发器时，会以 JSON 形式传入要理解的文本，该文本位于名为 `text`的属性中。以下代码会从 HTTP 请求正文中提取该值，并将其记录到控制台。将此代码添加到 `main` 函数中：

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. 向 LUIS 发送预测请求即可获取预测结果——这是一个包含待预测文本的 JSON 文档。使用以下代码创建该请求：

    ```python
    prediction_request = { 'query' : text }
    ```

1. 然后可以使用应用发布到的暂存槽，将此请求发送给 LUIS：

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. 预测响应包含首要意图（预测分数最高的意图）以及实体。如果首要意图是 `set timer`，则可以读取实体以获取计时器所需的时间：

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    这些 `number` 实体将是一个数字数组。例如，如果你说 *"设置一个四分钟十七秒的计时器."*, ，那么 `number` 数组中将包含两个整数：4 和 17。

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

    此代码还定义了计时器总时长的秒数计数。该值将由实体中的值填充。

1. 实体之间没有关联，但我们可以对它们作出一些假设。它们会按照说出的顺序排列，因此可以根据数组中的位置确定每个数字对应哪个时间单位。例如：

    * *"设置一个 30 秒的计时器"* ——这将有一个数字， `30`以及一个时间单位， `second` 因此这个数字将对应这个时间单位。
    * *"设置一个 2 分 30 秒的计时器"* ——这将有两个数字， `2` 和 `30`，以及两个时间单位， `minute` 和 `second` 因此第一个数字对应第一个时间单位 (2 分钟)，第二个数字对应第二个时间单位 (30 秒).

    以下代码会获取数字实体中的项目数，并据此从每个数组中提取第一项，然后依次提取第二项等。将此代码添加到 `if` 代码块中。

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    对于 *"设置一个四分钟十七秒的计时器."*, ，此循环将执行两次，产生以下值：

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. 在此循环中，使用数字和时间单位计算计时器的总时长：每分钟增加 60 秒，并为秒数增加相应的秒数。

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. 在遍历实体的循环外，记录计时器的总时长：

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. 函数需要将秒数作为 HTTP 响应返回。在 `if` 代码块末尾添加以下内容：

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    此代码会创建一个包含计时器总秒数的载荷，将其转换为 JSON 字符串，并以状态代码 200 作为 HTTP 结果返回，表示调用成功。

1. 最后，在 `if` 代码块外部，处理意图未被识别的情况，并返回错误代码：

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 是表示 <em>未找到</em>.

1. 的状态代码。运行函数应用并使用 curl 测试。

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    将 `<text>` 替换为请求文本，例如 `set a 2 minutes 27 second timer`.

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

    curl 调用将返回以下内容：

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    计时器的秒数位于 `"seconds"` 值中。

> 你可以在 [代码/函数](../../../../../6-consumer/lessons/2-language-understanding/code/functions) 文件夹中找到此代码。

### 任务 - 让 IoT 设备能够访问你的函数

1. 要让 IoT 设备调用 REST 终结点，它需要知道 URL。之前访问该终结点时，你使用了 `localhost`，这是用于访问本机 REST 终结点的快捷方式。要让 IoT 设备能够访问它，你需要将其发布到云端，或者获取你的 IP 地址以便在本地访问。

    > ⚠️ 如果你使用的是 Wio Terminal，在本地运行函数应用会更简单，因为它依赖某些库，导致你无法像之前那样部署函数应用。在本地运行函数应用，并通过你计算机的 IP 地址访问它。如果确实想将其部署到云端，后续课程会介绍具体方法。

    * 发布 Functions 应用——按照之前课程中的说明将函数应用发布到云端。发布后，URL 将为 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`，其中 `<APP_NAME>` 将是你的函数应用名称。还要确保发布本地设置。

      默认情况下，HTTP 触发器使用函数应用密钥进行保护。要获取此密钥，请运行以下命令：

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      复制 `default` 部分中的 `functionKeys` 条目的值。

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      需要将此密钥作为查询参数添加到 URL 中，因此最终 URL 将为 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`，其中 `<APP_NAME>` 将是你的函数应用名称，而  `<FUNCTION_KEY>` 将是你的默认函数密钥。

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. 使用 curl 访问端点进行测试。

---

## 🚀 挑战

请求同一事物有很多种方式，例如设置计时器。请设想不同的实现方式，并将它们作为示例用于你的 LUIS 应用中。测试这些方式，看看你的模型应对多种计时器请求方式的能力如何。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## 复习与自主学习

* 在以下页面上进一步了解 LUIS 及其功能： [语言理解 (（LUIS）) Microsoft 文档中的文档页面](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* 在以下页面上进一步了解语言理解： [维基百科上的自然语言理解页面](https://wikipedia.org/wiki/Natural-language_understanding)
* 在以下文档中进一步了解 HTTP 触发器： [Microsoft 文档中的 Azure Functions HTTP 触发器文档](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## 作业

[取消计时器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->