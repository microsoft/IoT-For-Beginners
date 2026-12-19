# 设置计时器并提供语音反馈

![本课的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-23.f38483e1d4df4828.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## 简介

智能助手不是单向通信设备。你对它们说话，它们会作出回应：

“Alexa，设置一个 3 分钟的计时器”

“好的，已为你设置 3 分钟的计时器”

在前两节课中，你学习了如何将语音转换成文本，然后从文本中提取设置计时器的请求。在本课中，你将学习如何在 IoT 设备上设置计时器、用语音向用户确认计时器已设置，并在计时结束时提醒用户。

本课将涵盖：

* [文本转语音](#text-to-speech)
* [设置计时器](#set-the-timer)
* [将文本转换为语音](#convert-text-to-speech)

## 文本转语音

顾名思义，文本转语音就是将文本转换为包含其朗读内容的音频。其基本原理是将文本中的词语拆分成各自的语音 (音素)，再将这些语音的音频拼接起来；这些音频可以是预先录制的，也可以由 AI 模型生成。

![典型文本转语音系统的三个阶段](../../../../../translated_images/zh-CN/tts-overview.193843cf3f5ee09f.webp)

文本转语音系统通常包含 3 个阶段：

* 文本分析
* 语言分析
* 波形生成

### 文本分析

文本分析涉及处理提供的文本，并将其转换为可用于生成语音的词语。例如，如果转换“Hello world”，就不需要进行文本分析，这两个词可以直接转换为语音。但如果文本是“1234”，则可能需要根据上下文将其转换成“One thousand, two hundred thirty four”（一千二百三十四）或“One, two, three, four”（一、二、三、四）。对于“I have 1234 apples”（我有 1234 个苹果），应转换为“One thousand, two hundred thirty four”；但对于“The child counted 1234”（孩子数到了 1234），则应转换为“One, two, three, four”。

生成的词语不仅因语言而异，也会因该语言所使用的地区而异。例如，在美式英语中，120 是“One hundred twenty”；而在英式英语中则是“One hundred and twenty”，会在百位数后加上“and”。

✅ 其他需要进行文本分析的例子包括：“in”可以是英寸（inch）的缩写，“st”可以是圣人（saint）或街道（street）的缩写。你能想到你的语言中还有哪些脱离上下文就有歧义的词语吗？

确定词语后，就会将它们送去进行语言分析。

### 语言分析

语言分析会将词语拆分成音素。音素不仅取决于所用的字母，也取决于词语中的其他字母。例如，在英语中，“car”和“care”中的“a”发音不同。英语有 26 个字母，却有 44 个不同的音素；有些不同的字母会共用同一个音素，例如“circle”和“serpent”开头使用的就是同一个音素。

✅ 做一些研究：你的语言中有哪些音素？

将词语转换为音素后，还需要添加额外数据来支持语调，也就是根据上下文调整音高或时长。例如，在英语中，可以通过提高音高将陈述句变成疑问句；如果最后一个词的音高上扬，就表示这是一个问题。

例如，“You have an apple”这句话是陈述句，表示你有一个苹果。如果句尾音高上扬，并在“apple”一词处升高，就会变成问题“You have an apple?”，询问你是否有一个苹果。语言分析需要根据句末的问号来决定是否提高音高。

生成音素后，就可以将它们送去进行波形生成，以产生音频输出。

### 波形生成

早期的电子文本转语音系统会为每个音素使用单独的音频录音，因此语音听起来非常单调、机械。语言分析会生成音素，然后从声音数据库中载入对应的音频并拼接起来，形成语音。

✅ 做一些研究：找一些早期语音合成系统的录音，并与现代语音合成进行比较，例如智能助手所使用的语音合成。

较新的波形生成技术会使用通过深度学习构建的 ML 模型 (即规模非常大的神经网络，其运作方式类似于大脑中的神经元) 从而生成听起来更自然、甚至难以与真人声音区分的语音。

> 💁 其中一些 ML 模型可以通过迁移学习重新训练，使其听起来像真人。这意味着，将语音用作安全系统已不再是好主意，而银行越来越多地尝试这样做，因为任何人只要有几分钟的你的语音录音，就能冒充你。

这些大型 ML 模型正在接受训练，以便将全部三个步骤结合起来，构建端到端的语音合成器。

## 设置计时器

要设置计时器，IoT 设备需要调用你使用无服务器代码创建的 REST 端点，然后使用返回的秒数来设置计时器。

### 任务——调用无服务器函数获取计时时长

按照相应指南，从 IoT 设备调用 REST 端点，并设置所需时长的计时器：

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-set-timer.md)

## 将文本转换为语音

你之前用于将语音转换为文本的同一语音服务，也可以用于将文本转换回语音，并通过 IoT 设备上的扬声器播放。需要转换的文本会连同所需的音频类型一起发送到语音服务 (例如采样率)，随后服务会返回包含音频的二进制数据。

发送此请求时，你使用的是 <em>语音合成标记语言</em> (SSML)，这是一种基于 XML 的标记语言，适用于语音合成应用。它不仅定义要转换的文本，还定义文本所用的语言和语音，并且还可以用来设置文本全部或部分内容的语速、音量和音高。

例如，以下 SSML 定义了一个请求：使用名为 `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 大多数文本转语音系统都为不同语言提供多种语音，并包含相应的口音，例如带英格兰口音的英式英语语音，以及带新西兰口音的新西兰英语语音。

### 任务——将文本转换为语音

按照相应指南，使用 IoT 设备将文本转换为语音：

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [单板计算机 - Raspberry Pi](pi-text-to-speech.md)
* [单板计算机 - 虚拟设备](virtual-device-text-to-speech.md)

---

## 🚀 挑战

SSML 提供了多种改变词语朗读方式的方法，例如强调某些词语、添加停顿或改变音高。试着使用其中一些功能，从 IoT 设备发送不同的 SSML 并比较输出效果。你可以阅读更多关于 SSML 的内容，包括如何改变词语的朗读方式，详见 [语音合成标记语言 (SSML) 万维网联盟发布的 1.1 版规范](https://www.w3.org/TR/speech-synthesis11/).

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## 复习与自学

* 在以下页面阅读更多关于语音合成的内容： [维基百科上的语音合成页面](https://wikipedia.org/wiki/Speech_synthesis)
* 在以下报道中阅读更多关于犯罪分子如何利用语音合成盗窃的内容： [BBC 新闻关于“假声音帮助网络罪犯窃取现金”的报道](https://www.bbc.com/news/technology-48908736)
* 在以下文章中了解合成语音对配音演员造成的风险： [Vice 上关于“这起 TikTok 诉讼凸显 AI 如何损害配音演员利益”的文章](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## 作业

[取消计时器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->