# 训练水果品质检测器

![本课内容的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-15.843d21afdc6fb2bb.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

本视频概述 Azure Custom Vision 服务，本课将介绍这项服务。

[![Custom Vision – 让机器学习变得简单 | Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## 简介

人工智能的兴起 (AI) 和机器学习 (ML) 正在为当今的开发者提供广泛的能力。可以训练 ML 模型识别图像中的不同事物，包括未成熟的水果；这项技术可用于 IoT 设备，帮助在采收时或在工厂、仓库加工期间对农产品进行分类。

本课将介绍图像分类——使用 ML 模型区分不同事物的图像。你将学习如何训练图像分类器，以区分品质良好的水果和品质不佳的水果，例如未成熟、过熟、碰伤或腐烂的水果。

本课将涵盖：

* [使用 AI 和 ML 对食物进行分类](#using-ai-and-ml-to-sort-food)
* [通过机器学习进行图像分类](#image-classification-via-machine-learning)
* [训练图像分类器](#train-an-image-classifier)
* [测试图像分类器](#test-your-image-classifier)
* [重新训练图像分类器](#retrain-your-image-classifier)

## 使用 AI 和 ML 对食物进行分类

养活全球人口并非易事，尤其是要让食物价格人人都能负担得起。劳动力是最大的成本之一，因此农民越来越多地采用自动化和 IoT 等工具来降低劳动力成本。手工采收劳动强度很大 (而且往往非常辛苦)，因此正在被机械取代，尤其是在较富裕的国家。使用机械采收虽然节省了成本，但也有一个缺点——采收时无法对食物进行分类。

并非所有农作物都会均匀成熟。例如，番茄藤上可能仍有一些绿色果实，而大部分番茄已经成熟。虽然提前采收这些果实是一种浪费，但对农民来说，使用机械一次性采收所有果实，之后再处理未成熟的农产品，成本更低、操作也更容易。

✅ 看看附近农场或自家花园里种植的水果或蔬菜，或者去商店看看：它们的成熟度都一样吗？还是有所不同？

自动化采收的发展使农产品分类从采收现场转移到了工厂。食物会沿着长长的传送带运送，由一组工人挑拣农产品，剔除不符合质量标准的部分。机械让采收成本降低了，但人工分拣食物仍然需要花费成本。

![检测到红色番茄时，它会继续传送，不受干扰。检测到绿色番茄时，杠杆会将它弹入废料箱](../../../../../translated_images/zh-CN/optical-tomato-sorting.61aa134bdda4e5b1.webp)

接下来，人们开始使用机器进行分拣，这些机器可以安装在采收机上，也可以设在加工厂中。第一代机器使用光学传感器检测颜色，并控制执行器通过杠杆或气流将绿色番茄推入废料箱，让红色番茄继续沿传送带网络前进。

在这段视频中，番茄从一条传送带落到另一条传送带时，机器会检测绿色番茄，并用杠杆将它们弹入箱中。

✅ 要让这些光学传感器正常工作，工厂或田间需要具备什么条件？

最新一代的分拣机器利用 AI 和 ML，通过经过训练的模型来区分优质和劣质农产品。它们不只是根据绿色番茄与红色番茄这类明显的颜色差异来判断，还能识别外观上更细微的差异，从而发现病害或碰伤。

## 通过机器学习进行图像分类

传统编程是指获取数据，对数据应用算法，然后得到输出。例如，在上一个项目中，你获取了 GPS 坐标和地理围栏，应用 Azure Maps 提供的算法，然后得出该点位于地理围栏内还是外。输入更多数据，就会得到更多输出。

![传统开发通过输入和算法得到输出。机器学习则利用输入数据和输出数据来训练模型，再由模型接收新的输入数据并生成新的输出](../../../../../translated_images/zh-CN/traditional-vs-ml.5c20c169621fa539.webp)

机器学习则反其道而行——从数据和已知输出开始，由机器学习算法从数据中学习。然后，你可以使用这个经过训练的算法，也就是所谓的 <em>机器学习模型</em> 或 <em>模型</em>, 并输入新数据，得到新的输出。

> 🎓 机器学习算法从数据中学习的过程称为 <em>训练</em>. 输入和已知输出称为 <em>训练数据</em>.

例如，你可以向模型提供数百万张未成熟香蕉的图片作为输入训练数据，并将训练输出设为 `unripe`；再提供数百万张成熟香蕉的图片作为训练数据，并将输出设为 `ripe`。然后，ML 算法会根据这些数据创建模型。接着，你向模型提供一张新的香蕉图片，它就会预测这张图片中的香蕉是成熟还是未成熟。

> 🎓 ML 模型的结果称为 <em>预测</em>

![两根香蕉：一根成熟，预测成熟的概率为 99.7%、未成熟的概率为 0.3%；另一根未成熟，预测成熟的概率为 1.4%、未成熟的概率为 98.6%](../../../../../translated_images/zh-CN/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML 模型不会给出二元答案，而是给出概率。例如，向模型提供一张香蕉图片后，它可能预测这根香蕉 `ripe` 成熟的概率为 99.7%，而 `unripe` 未成熟的概率为 0.3%。然后，你的代码会选取最有可能的预测，并判定这根香蕉已经成熟。

用于检测此类图像的 ML 模型称为 <em>图像分类器</em> ——向它提供带标签的图像后，它就会根据这些标签对新图像进行分类。

> 💁 这是一种过度简化的说法；训练模型还有许多其他方法，并不总是需要带标签的输出，例如无监督学习。想进一步了解 ML，请查看 [《机器学习入门》：一套包含 24 课的机器学习课程](https://aka.ms/ML-beginners).

## 训练图像分类器

要成功训练图像分类器，你需要数百万张图像。事实证明，当你使用数百万或数十亿张各类图像训练好一个图像分类器后，可以重复使用它，并通过少量图像重新训练它，获得出色的效果；这个过程称为 <em>迁移学习</em>.

> 🎓 迁移学习是指将现有 ML 模型学到的知识迁移到基于新数据构建的新模型中。

图像分类器经过多种图像的训练后，其内部机制便擅长识别形状、颜色和图案。迁移学习让模型能够利用已学会的图像组成部分识别能力，来识别新的图像。

![一旦能够识别形状，就可以将它们以不同方式组合成帆船或猫](../../../../../translated_images/zh-CN/shapes-to-images.1a309f0ea88dd66f.webp)

你可以把这想成儿童形状图书：学会识别半圆形、矩形和三角形后，就能根据这些形状的组合识别帆船或猫。图像分类器能够识别这些形状，而迁移学习则教会它哪些形状组合代表帆船、猫或成熟的香蕉。

有许多工具可以帮助你完成这项工作，包括云服务；它们可以帮助你训练模型，然后通过 Web API 使用模型。

> 💁 训练这些模型需要大量计算能力，通常要使用图形处理器（GPU）。让 Xbox 游戏画面精彩绝伦的同类专用硬件，也可用于训练机器学习模型。借助云服务，你可以租用配备 GPU 的高性能计算机来训练这些模型，在需要的时间内获得所需的计算能力。

## Custom Vision

Custom Vision 是一款基于云的图像分类器训练工具。它只需少量图像即可训练分类器。你可以通过 Web 门户、Web API 或 SDK 上传图像，并为每张图像添加一个 <em>标签</em> ，注明该图像所属的类别。然后训练模型并进行测试，查看其表现如何。对模型满意后，你可以发布它的版本，并通过 Web API 或 SDK 访问。

![Azure Custom Vision 徽标](../../../../../translated_images/zh-CN/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 每个类别只需 5 张图像就能训练自定义视觉模型，但图像越多越好。至少使用 30 张图像可以获得更好的结果。

Custom Vision 是 Microsoft 提供的一系列 AI 工具的一部分，这些工具统称为认知服务。这些 AI 工具无需训练或只需少量训练即可使用，包括语音识别和翻译、语言理解以及图像分析。这些服务在 Azure 中提供免费层。

> 💁 免费层足以创建模型、训练模型，并将其用于开发工作。你可以在以下页面查看免费层的限制： [Microsoft 文档中的 Custom Vision 限制和配额页面](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### 任务 - 创建认知服务资源

要使用 Custom Vision，首先需要通过 Azure CLI 在 Azure 中创建两个认知服务资源：一个用于 Custom Vision 训练，另一个用于 Custom Vision 预测。

1. 为此项目创建一个名为 `fruit-quality-detector`

1. 使用以下命令创建免费的 Custom Vision 训练资源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    将 `<location>` 替换为创建资源组时使用的位置。

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 如果你已经有一个使用任何认知服务的免费帐户，请使用 `S0` SKU。

1. 使用以下命令创建免费的 Custom Vision 预测资源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    将 `<location>` 替换为创建资源组时使用的位置。

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### 任务 - 创建图像分类器项目

1. 启动 Custom Vision 门户： [CustomVision.ai](https://customvision.ai)，然后使用你的 Azure 帐户所关联的 Microsoft 帐户登录。

1. 按照 Microsoft 文档中分类器快速入门的 [“创建新项目”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) 创建一个新的 Custom Vision 项目。用户界面可能会发生变化，这些文档始终是最新的参考资料。

    将项目命名为 `fruit-quality-detector`.

    创建项目时，请确保使用之前创建的 `fruit-quality-detector-training` 资源。选择 <em>分类</em> 项目类型，选择 <em>多类</em> 分类类型，并选择 <em>食物</em> 域。

    ![Custom Vision 项目设置：名称为 fruit-quality-detector，无描述，资源为 fruit-quality-detector-training，项目类型为分类，分类类型为多类，域为食物](../../../../../translated_images/zh-CN/custom-vision-create-project.cf46325b92d8b131.webp)

✅ 花些时间探索 Custom Vision 用户界面，了解图像分类器。

### 任务 - 训练图像分类器项目

要训练图像分类器，你需要多张品质好坏各异的水果图片，并将它们标记为优质或劣质，例如成熟和过熟的香蕉。

> 💁 这些分类器可以对任何事物的图像进行分类，因此，如果手边没有品质不同的水果，可以使用两种不同的水果，或者猫和狗!

理想情况下，每张图片中只应有水果，背景应保持一致，或者具有多种不同的背景。确保背景中没有任何只与成熟或未成熟水果相关的内容。

> 💁 每个标签对应的图片都不应有特定背景或与分类对象无关的特定物品，否则分类器可能只根据背景进行分类。有一个用于检测皮肤癌的分类器，它使用正常和癌变的痣进行训练，而癌变的痣旁边都放着用于测量大小的尺子。结果发现，该分类器识别图片中尺子的准确率几乎达到 100%，而不是识别癌变的痣。

图像分类器以非常低的分辨率运行。例如，Custom Vision 可以接受最高 10240x10240 的训练和预测图像，但会使用 227x227 的图像来训练和运行模型。较大的图像会缩小到此尺寸，因此请确保要分类的对象在图像中占据较大部分，否则它在分类器使用的小尺寸图像中可能会太小。

1. 为分类器收集图片。训练分类器时，每个标签至少需要 5 张图片，但越多越好。你还需要一些额外的图片来测试分类器。这些图片都应该是同一事物的不同图像。例如：

    * 使用 2 根成熟的香蕉，从几个不同角度分别拍摄它们，至少拍 7 张 (5 张用于训练，2 张用于测试)，但理想情况下应该更多。

        ![2 根不同香蕉的照片](../../../../../translated_images/zh-CN/banana-training-images.530eb203346d73bc.webp)

    * 用 2 根未成熟的香蕉重复相同的过程

    你应该至少有 10 张训练图像，其中至少 5 张是成熟的、5 张是未成熟的；还要有 4 张测试图像，其中 2 张是成熟的、2 张是未成熟的。图像应为 png 或 jpeg 格式，且小于 6MB。例如，如果使用 iPhone 创建图像，它们可能是高分辨率 HEIC 图像，因此需要转换格式，并可能还需要缩小尺寸。图像越多越好，而且成熟和未成熟图像的数量应该大致相同。

    如果你没有成熟和未成熟的水果，可以使用不同的水果，或手边任意两种物品。你还可以在以下文件夹中找到一些示例图像： [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) 其中有成熟和未成熟香蕉的图片，可供你使用。

1. 按照 [Microsoft 文档中“构建分类器”快速入门的“上传和标记图像”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 上传训练图像。将成熟水果标记为 `ripe`，将未成熟水果标记为 `unripe`.

    ![显示上传成熟和未成熟香蕉图片的上传对话框](../../../../../translated_images/zh-CN/image-upload-bananas.0751639f3815e0ec.webp)

1. 按照 [Microsoft 文档中“构建分类器”快速入门的“训练分类器”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) 使用上传的图像训练图像分类器。

    系统会让你选择训练类型。请选择 <strong>快速训练</strong>.

随后分类器将开始训练。训练需要几分钟才能完成。

> 🍌 如果你决定在分类器训练期间吃掉水果，请先确保有足够的图像可用于测试!

## 测试图像分类器

分类器训练完成后，你可以提供一张新的图像来测试它。

### 任务 - 测试图像分类器

1. 按照 [Microsoft 文档中的“测试模型”说明](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) 测试图像分类器。使用你之前创建的测试图像，不要使用任何训练图像。

    ![一根未成熟的香蕉被预测为未成熟的概率为 98.9%，成熟的概率为 1.1%](../../../../../translated_images/zh-CN/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. 尝试使用你能找到的所有测试图像，并观察预测概率。

## 重新训练图像分类器

测试分类器时，结果可能并非如你所料。图像分类器使用机器学习来预测图像中包含的内容，它根据图像的某些特征与特定标签匹配的概率进行判断。它并不理解图像中的内容——它不知道什么是香蕉，也不理解香蕉与船有什么区别。你可以使用它判断错误的图像重新训练分类器，从而改进分类器。

每次使用快速测试选项进行预测时，图像和结果都会被保存。你可以使用这些图像重新训练模型。

### 任务 - 重新训练图像分类器

1. 按照 [Microsoft 文档中“使用预测图像进行训练”的说明](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) 使用每张图像的正确标签重新训练模型。

1. 模型重新训练后，使用新图像进行测试。

---

## 🚀 挑战

你觉得如果使用香蕉训练的模型来处理草莓图片、充气香蕉图片、穿香蕉服装的人物图片，甚至是《辛普森一家》里某个黄色卡通人物的图片，会发生什么？

试试看，观察预测结果。你可以使用以下方式查找图片进行尝试： [Bing 图片搜索](https://www.bing.com/images/trending).

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## 复习与自学

<em> 训练分类器时，你应该会看到以下指标的数值： </em>精确率<em>, </em>召回率<em>, 和 </em>AP* 它们用于评估所创建的模型。通过以下内容了解这些指标： [Microsoft 文档中“构建分类器”快速入门的“评估分类器”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* 通过以下内容了解如何改进分类器： [Microsoft 文档中的“如何改进 Custom Vision 模型”](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## 作业

[训练你的分类器以识别多种水果和蔬菜](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->