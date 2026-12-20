# 支持多种语言

![本课内容的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-24.4246968ed058510a.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片可查看大图。

本视频概述了 Azure 语音服务，涵盖前几课介绍的语音转文本和文本转语音，以及本课介绍的语音翻译：

[![在 Microsoft Build 2020 上用几行 Python 代码识别语音](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## 简介

在过去的 3 节课中，你了解了如何借助 AI 将语音转换为文本、进行语言理解，以及将文本转换为语音。AI 还能帮助处理人类交流的另一个方面：语言翻译，即从一种语言转换为另一种语言，例如从英语翻译成法语。

本课将介绍如何使用 AI 翻译文本，让你的智能计时器能够用多种语言与用户互动。

本课将介绍：

* [翻译文本](#translate-text)
* [翻译服务](#translation-services)
* [创建翻译器资源](#create-a-translator-resource)
* [在应用程序中通过翻译支持多种语言](#support-multiple-languages-in-applications-with-translations)
* [使用 AI 服务翻译文本](#translate-text-using-an-ai-service)

> 🗑 这是本项目的最后一课，因此完成本课和作业后，别忘了清理你的云服务。完成作业需要用到这些服务，所以请先确保完成作业。
>
> 如有需要，请参阅 [清理项目指南](../../../clean-up.md) ，了解如何执行此操作。

## 翻译文本

文本翻译是计算机科学领域研究了 70 多年的问题。直到现在，得益于 AI 和计算能力的进步，它才接近解决，并达到了几乎与人工翻译一样好的水平。

> 💁 其起源甚至可以追溯到更早以前的 [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi)，他是 9 世纪的阿拉伯密码学家，曾开发语言翻译技术

### 机器翻译

文本翻译最初是一种称为机器翻译的技术 (MT)，可以在不同语言对之间进行翻译。MT 的工作方式是用一种语言的词替换另一种语言的词，并加入一些技术，以便在简单的逐字翻译不通顺时，选择正确的短语或句子片段译法。

> 🎓 当翻译工具支持在一种语言和另一种语言之间进行翻译时，这些语言就称为 <em>语言对</em>. 不同的工具支持不同的语言对，而且支持范围可能并不完整。例如，某个翻译工具可能支持英语到西班牙语以及西班牙语到意大利语这两个语言对，但不支持英语到意大利语。

例如，将英语的“Hello world”翻译成法语，可以通过替换来完成：“Hello”替换为“Bonjour”，“world”替换为“le monde”，从而得到正确译文“Bonjour le monde”。

当不同语言表达同一意思的方式不同时，替换就行不通了。例如，英语句子“My name is Jim”翻译成法语是“Je m'appelle Jim”，字面意思是“我称自己为 Jim”。“Je”是法语的“我”，“moi”是“我自己”，但由于它与以元音开头的动词连用，因此合并为“m'”；“appelle”意为“称呼”；“Jim”是名字，不是可翻译的词，因此不翻译。词序也会带来问题：简单地将“Je m'appelle Jim”替换回英语，就会变成“I myself call Jim”，词序与英语不同。

> 💁 有些词永远不会被翻译——无论用哪种语言介绍我，我的名字都是 Jim。翻译成使用不同字母表或用不同字母表示不同发音的语言时，词语可以进行 <em>音译</em>, 也就是说，选择能表达相应发音的字母或字符，使其读起来与给定的词相同。

习语也给翻译带来了难题。习语是指其约定俗成的含义不同于字面意思的短语。例如，英语习语“I've got ants in my pants”并非真的指衣服里有蚂蚁，而是指坐立不安。如果把它翻译成德语，就会让听者困惑，因为德语版本的字面意思是“我的屁股里有大黄蜂”。

> 💁 不同地区的语言也会带来额外的复杂性。以“ants in your pants”这个习语为例，在美式英语中，“pants”指外裤，而在英式英语中，“pants”指内裤。

✅ 如果你会说多种语言，想想有哪些短语无法直接翻译

机器翻译系统依赖大量规则数据库，这些规则描述了如何翻译特定短语和习语；它还会使用统计方法，从多个候选译文中选出合适的译法。这些统计方法会利用庞大的数据库，其中包含由人工翻译成多种语言的作品，以选出最可能的译文。这种技术称为 <em>统计机器翻译</em>. 其中一些方法会使用语言的中间表示形式，让一种语言先翻译成中间表示，再从中间表示翻译成另一种语言。这样，添加更多语言时，只需添加与中间表示之间的翻译，而不必添加与所有其他语言之间的翻译。

### 神经机器翻译

神经机器翻译利用 AI 的能力进行翻译，通常使用单个模型翻译整个句子。这些模型使用大量人工翻译的数据集进行训练，例如网页、书籍和联合国文档。

神经机器翻译模型通常比机器翻译模型小，因为它们不需要庞大的短语和习语数据库。提供翻译功能的现代 AI 服务通常会混合使用多种技术，包括统计机器翻译和神经机器翻译

任何语言对之间都不存在一一对应的翻译。不同的翻译模型会根据训练数据的不同而产生略有差异的结果。翻译也不总是对称的：将一个句子从一种语言翻译成另一种语言，再翻译回原来的语言，得到的句子可能会略有不同。

✅ 试试不同的在线翻译工具，例如 [Bing 翻译](https://www.bing.com/translator), [Google 翻译](https://translate.google.com)或 Apple 翻译应用。比较几个句子的译文。还可以先用一种工具翻译，再用另一种工具翻译回来。

## 翻译服务

有许多 AI 服务可供应用程序调用，用来翻译语音和文本。

### 认知服务语音服务

![语音服务徽标](../../../../../translated_images/zh-CN/azure-speech-logo.a1f08c4befb0159f.webp)

你在过去几课中使用的语音服务具备语音识别翻译功能。识别语音时，你不仅可以请求以同一种语言返回语音文本，还可以请求以其他语言返回。

> 💁 这项功能仅适用于语音 SDK，REST API 并未内置翻译功能。

### 认知服务翻译器服务

![翻译器服务徽标](../../../../../translated_images/zh-CN/azure-translator-logo.c6ed3a4a433edfd2.webp)

翻译器服务是一项专用翻译服务，可以将文本从一种语言翻译成一种或多种目标语言。除了翻译之外，它还支持许多其他功能，包括屏蔽脏话。你还可以为特定的词或句子指定特定译文，以便处理不想翻译的术语，或指定某个广为人知的译法。

例如，将“I have a Raspberry Pi”翻译成法语等另一种语言时，这句话中的 Raspberry Pi 指的是单板计算机，你会希望保留“Raspberry Pi”这个名称而不翻译，译为“J’ai un Raspberry Pi”，而不是“J’ai une pi aux framboises”。

## 创建翻译器资源

本课需要一个翻译器资源。你将使用 REST API 翻译文本。

### 任务 - 创建翻译器资源

1. 在终端或命令提示符中运行以下命令，在你的 `smart-timer` 资源组中创建翻译器资源。

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    将 `<location>` 替换为创建资源组时所用的位置。

1. 获取翻译器服务的密钥：

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    复制其中一个密钥。

## 在应用程序中通过翻译支持多种语言

理想情况下，整个应用程序都应尽可能支持多种语言，从语音聆听、语言理解到语音响应都应如此。这需要大量工作，因此翻译服务可以缩短应用程序的交付时间。

![智能计时器架构：将日语翻译成英语，以英语进行处理，然后再翻译回日语](../../../../../translated_images/zh-CN/translated-smart-timer.08ac20057fdc5c37.webp)

假设你正在构建一个端到端使用英语的智能计时器：它能理解英语语音并将其转换为文本，以英语进行语言理解、生成英语回复，并以英语语音作答。如果你想添加日语支持，可以先将日语语音翻译成英语文本，然后保持应用程序的核心部分不变，再将回复文本翻译成日语后朗读出来。这样便能快速添加日语支持，之后还可以扩展为全面支持端到端的日语交互。

> 💁 依赖机器翻译的缺点是，不同语言和文化表达同一意思的方式各不相同，因此译文可能无法体现你所期望的表达。

机器翻译也为应用程序和设备带来了新的可能：它们可以在用户创建内容时对其进行翻译。科幻作品经常出现“通用翻译器”，这类设备可以将外星语言翻译成 (通常所说的) 美式英语。如果不考虑外星人这一部分，这些设备就不再是科幻，而是现实。现在已经有应用程序和设备可以实时翻译语音和书面文本，它们结合使用了语音服务和翻译服务。

一个例子是 [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) 手机应用，视频中展示了它的使用方式：

[![Microsoft Translator 实时功能演示](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 点击上方图片观看视频

想象一下，尤其是在旅行或与不懂其语言的人交流时，你能随身使用这样的设备。在机场或医院使用自动翻译设备，可以大幅提升无障碍服务水平。

✅ 做一些调查：市面上有没有可购买的物联网翻译设备？智能设备是否内置了翻译功能？

> 👽 虽然目前还没有能让我们与外星人交谈的真正通用翻译器，但 [Microsoft 翻译器确实支持克林贡语](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn)。Qapla’!

## 使用 AI 服务翻译文本

你可以使用 AI 服务为智能计时器添加翻译功能。

### 任务 - 使用 AI 服务翻译文本

按照相关指南，在物联网设备上完成文本翻译：

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [单板计算机 - Raspberry Pi](pi-translate-speech.md)
* [单板计算机 - 虚拟设备](virtual-device-translate-speech.md)

---

## 🚀 挑战

除了智能设备之外，机器翻译还能如何帮助其他物联网应用？想想翻译可以提供哪些帮助，不仅限于口语，也包括文本。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## 复习与自学

* 在以下页面阅读有关机器翻译的更多内容： [维基百科上的机器翻译页面](https://wikipedia.org/wiki/Machine_translation)
* 在以下页面阅读有关神经机器翻译的更多内容： [维基百科上的神经机器翻译页面](https://wikipedia.org/wiki/Neural_machine_translation)
* 在以下页面查看 Microsoft 语音服务支持的语言列表： [Microsoft Docs 上的语音服务语言和语音支持文档](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## 作业

[构建通用翻译器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->