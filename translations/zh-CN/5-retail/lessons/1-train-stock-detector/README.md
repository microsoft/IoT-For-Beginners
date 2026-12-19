# 训练库存检测器

![本课内容概览手绘笔记](../../../../../translated_images/zh-CN/lesson-19.cf6973cecadf080c.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

本视频概述了对象检测以及 Azure Custom Vision 服务；本课将介绍这项服务。

[![Custom Vision 2 - 轻松实现对象检测 | Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## 简介

在上一个项目中，你使用 AI 训练了一个图像分类器——这种模型能够判断图像中是否包含某种事物，例如成熟或未成熟的水果。另一种可用于图像的 AI 模型是对象检测模型。这类模型不会根据标签对图像进行分类，而是经过训练来识别对象，并在图像中找到这些对象；它们不仅能检测图像中是否存在对象，还能检测对象在图像中的位置。这样你就可以统计图像中的对象数量。

本课将介绍对象检测及其在零售业中的应用。你还将学习如何在云端训练对象检测器。

本课将介绍：

* [对象检测](#object-detection)
* [在零售业中使用对象检测](#use-object-detection-in-retail)
* [训练对象检测器](#train-an-object-detector)
* [测试对象检测器](#test-your-object-detector)
* [重新训练对象检测器](#retrain-your-object-detector)

## 对象检测

对象检测是指使用 AI 检测图像中的对象。与上一个项目中训练的图像分类器不同，对象检测并非要预测整幅图像最符合哪个标签，而是要在图像中找到一个或多个对象。

### 对象检测与图像分类的区别

图像分类是对整幅图像进行分类——也就是判断整幅图像与每个标签匹配的概率。你会得到模型训练时使用的每个标签对应的概率。

![腰果和番茄酱的图像分类](../../../../../translated_images/zh-CN/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

上面的示例中，使用一个经过训练、用于对腰果罐和番茄酱罐进行分类的模型，对两张图像进行了分类。第一张图像是一罐腰果，图像分类器给出了两个结果：

| 标签            | 概率 |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

第二张图像是一罐番茄酱，结果如下：

| 标签            | 概率 |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

你可以使用这些值和一个阈值百分比来预测图像中的内容。但如果图像中有多罐番茄酱，或者同时包含腰果和番茄酱呢？结果可能无法满足你的需求。这正是对象检测的用武之地。

对象检测需要训练模型来识别对象。你不再只是向模型提供包含对象的图像，并告诉它每张图像属于某个标签，而是要突出显示图像中包含特定对象的区域，并为其添加标签。你可以为图像中的单个对象或多个对象添加标签。这样，模型就能学习对象本身的外观，而不仅仅是学习包含该对象的图像是什么样子。

之后使用模型预测图像时，你得到的将不再是标签和百分比列表，而是检测到的对象列表，以及每个对象的边界框和该对象与指定标签匹配的概率。

> 🎓 <em>边界框</em> 是围绕对象的框。

![腰果和番茄酱的对象检测](../../../../../translated_images/zh-CN/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

上图同时包含一罐腰果和三罐番茄酱。对象检测器检测到了腰果，并返回了包含腰果的边界框，以及该边界框中包含该对象的概率；在本例中为 97.6%。对象检测器还检测到了三罐番茄酱，并为每个检测到的罐子分别提供了一个边界框，每个边界框都有一个表示其中包含番茄酱罐的概率。

✅ 想想你可能希望在哪些不同场景中使用基于图像的 AI 模型。哪些场景需要分类，哪些需要对象检测？

### 对象检测的工作原理

对象检测使用复杂的 ML 模型。这些模型会将图像划分为多个单元格，然后检查边界框的中心是否是与用于训练模型的某张图像相匹配的图像中心。你可以把它想象成在图像的不同区域运行图像分类器来查找匹配项。

> 💁 这只是非常粗略的概述。对象检测有许多不同的技术，你可以在 [维基百科的“对象检测”页面](https://wikipedia.org/wiki/Object_detection).

有许多不同的模型可以执行对象检测。其中一个尤其著名的模型是 [YOLO (只看一次)](https://pjreddie.com/darknet/yolo/)，它速度极快，能够检测 20 种不同类别的对象，例如人、狗、瓶子和汽车。

✅ 了解 YOLO 模型，访问 [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

对象检测模型可以使用迁移学习重新训练，以检测自定义对象。

## 在零售业中使用对象检测

对象检测在零售业有多种用途，包括：

* <strong>库存检查与计数</strong> ——识别货架上的库存何时不足。如果库存过低，可以向员工或机器人发送通知，让他们补充货架。
* <strong>口罩检测</strong> ——在发生公共卫生事件、要求佩戴口罩的商店中，对象检测可以识别戴口罩和未戴口罩的人。
* <strong>自动结账</strong> ——检测顾客从货架上取下的商品，并在自动化商店中据此向顾客收费。
* <strong>危险情况检测</strong> ——识别地板上的破损物品或洒出的液体，并通知清洁人员。

✅ 做一些研究：对象检测在零售业还有哪些应用场景？

## 训练对象检测器

你可以使用 Custom Vision 训练对象检测器，方法与训练图像分类器类似。

### 任务——创建对象检测器

1. 为此项目创建一个名为 `stock-detector`

1. 创建一个免费的 Custom Vision 训练资源和一个免费的 Custom Vision 预测资源，并将它们放在 `stock-detector` 资源组中。将它们命名为 `stock-detector-training` 和 `stock-detector-prediction`.

    > 💁 你只能拥有一个免费的训练资源和预测资源，因此请确保已清理之前课程中的项目。

    > ⚠️ 如有需要，请参阅 [项目 4 第 1 课中创建训练和预测资源的说明](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. 打开 Custom Vision 门户 [CustomVision.ai](https://customvision.ai)，并使用 Azure 帐户对应的 Microsoft 帐户登录。

1. 按照 [Microsoft 文档“构建对象检测器”快速入门中的“创建新项目”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) 创建新的 Custom Vision 项目。用户界面可能会发生变化，这些文档始终是最新的参考资料。

    将项目命名为 `stock-detector`.

    创建项目时，请确保使用之前创建的 `stock-detector-training` 资源。使用 <em>对象检测</em> 项目类型和 <em>货架上的商品</em> 域。

    ![Custom Vision 项目的设置：名称为 fruit-quality-detector，无描述，资源设为 fruit-quality-detector-training，项目类型设为分类，分类类型设为多类，域设为食品](../../../../../translated_images/zh-CN/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ “货架上的商品”域专门用于检测商店货架上的库存。要了解不同域的更多信息，请参阅 [Microsoft Docs 上的“选择域”文档](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ 花些时间探索对象检测器的 Custom Vision 用户界面。

### 任务——训练对象检测器

要训练模型，你需要准备一组包含要检测对象的图像。

1. 收集包含待检测对象的图像。每种待检测对象至少需要 15 张图像，拍摄角度和光照条件应各不相同；越多越好。此对象检测器使用 <em>货架上的商品</em> 域，因此请尝试将对象摆放得像是在商店货架上一样。你还需要准备几张用于测试模型的图像。如果要检测多个对象，则需要准备一些包含所有这些对象的测试图像。

    > 💁 包含多个不同对象的图像，可以计入图像中所有对象各自的 15 张最低图像数量。

    图像应为 png 或 jpeg 格式，且小于 6MB。例如，如果使用 iPhone 拍摄，图像可能是高分辨率的 HEIC 格式，因此需要转换格式，并且可能还需要缩小图像。图像越多越好，成熟和未成熟对象的图像数量应大致相同。

    该模型专为货架上的商品设计，因此请尝试拍摄摆放在货架上的对象。

    你可以在以下位置找到一些可用的示例图像： [images](../../../../../5-retail/lessons/1-train-stock-detector/images) 腰果和番茄酱文件夹。

1. 按照 [Microsoft 文档“构建对象检测器”快速入门中的“上传并标记图像”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 上传训练图像。根据要检测的对象类型创建相应的标签。

    ![上传对话框，显示正在上传成熟和未成熟香蕉的图片](../../../../../translated_images/zh-CN/image-upload-object-detector.77c7892c3093cb59.webp)

    为对象绘制边界框时，应紧贴对象边缘。为所有图像绘制边界框可能需要一些时间，但该工具会检测它认为可能是边界框的区域，从而加快操作速度。

    ![为一些番茄酱添加标签](../../../../../translated_images/zh-CN/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 如果每种对象有超过 15 张图像，可以先用 15 张图像进行训练，然后使用 <strong>建议标签</strong> 功能。该功能会使用已训练的模型检测未标记图像中的对象。之后你可以确认检测到的对象，也可以拒绝结果并重新绘制边界框。这样可以节省 <em>大量</em> 时间。

1. 按照 [Microsoft 文档“构建对象检测器”快速入门中的“训练检测器”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) 使用已标记的图像训练对象检测器。

    系统会让你选择训练类型。请选择 <strong>快速训练</strong>.

随后对象检测器将开始训练。训练完成需要几分钟时间。

## 测试对象检测器

对象检测器训练完成后，你可以提供新图像来测试它检测对象的效果。

### 任务——测试对象检测器

1. 使用 <strong>快速测试</strong> 按钮上传测试图像，并验证是否检测到了对象。请使用之前创建的测试图像，而不是用于训练的图像。

    ![检测到 3 罐番茄酱，概率分别为 38%、35.5% 和 34.6%](../../../../../translated_images/zh-CN/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. 尝试使用所有可用的测试图像，并观察概率。

## 重新训练对象检测器

与上一个项目中的图像分类器类似，测试对象检测器时，它可能无法给出你期望的结果。你可以使用模型检测错误的图像重新训练对象检测器，从而改进它。

每次使用快速测试选项进行预测时，图像和结果都会被保存。你可以使用这些图像重新训练模型。

1. 使用 <strong>预测</strong> 选项卡查找用于测试的图像

1. 确认准确的检测结果，删除错误的检测结果，并添加遗漏的对象。

1. 重新训练并再次测试模型。

---

## 🚀 挑战

如果使用对象检测器检测外观相似的商品，例如同一品牌的番茄酱罐和切碎番茄罐，会发生什么情况？

如果你有任何外观相似的商品，可以向对象检测器添加这些商品的图像并进行测试。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## 复习与自学

<em> 训练对象检测器时，你应该会看到以下指标的值： </em>精确率<em>, </em>召回率<em>, 和 </em>mAP* 这些指标用于评估所创建的模型。使用以下资料了解这些值的含义： [Microsoft 文档“构建对象检测器”快速入门中的“评估检测器”部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* 在以下页面了解有关对象检测的更多信息： [维基百科的“对象检测”页面](https://wikipedia.org/wiki/Object_detection)

## 作业

[比较域](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->