# 保护你的植物

![本课内容的图解笔记概览](../../../../../translated_images/zh-CN/lesson-10.829c86b80b9403bb.webp)

> 图解笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## 简介

在前几节课中，你创建了一个土壤监测 IoT 设备，并将其连接到了云端。但如果为竞争对手农场工作的黑客设法控制了你的 IoT 设备，会怎么样？如果他们发送土壤湿度过高的读数，让你的植物一直得不到浇水；或者打开浇水系统，让它一直运行，导致植物因浇水过多而死亡，还让你在水费上花掉一大笔钱，又会怎么样？

本课将介绍如何保护 IoT 设备。由于这是本项目的最后一课，你还将学习如何清理云资源，以减少潜在费用。

本课将介绍：

* [为什么需要保护 IoT 设备？](#why-do-you-need-to-secure-iot-devices)
* [密码学](#cryptography)
* [保护你的 IoT 设备](#secure-your-iot-devices)
* [生成和使用 X.509 证书](#generate-and-use-an-x.509-certificates)

> 🗑 这是本项目的最后一课，因此完成本课和作业后，别忘了清理你的云服务。你需要这些服务来完成作业，所以请先完成作业。
>
> 如有需要，请参阅 [项目清理指南](../../../clean-up.md) ，了解如何执行此操作。

## 为什么需要保护 IoT 设备？

IoT 安全涉及确保只有预期设备能够连接到云 IoT 服务并向其发送遥测数据，并且只有你的云服务能够向设备发送命令。IoT 数据也可能是个人数据，包括医疗或私密数据，因此整个应用都需要考虑安全性，以防止这些数据泄露。

如果你的 IoT 应用不安全，就会面临多种风险：

* 伪造设备可能会发送错误数据，导致应用作出错误响应。例如，它们可能持续发送土壤湿度过高的读数，导致灌溉系统始终不启动，植物因缺水而死亡
* 未经授权的用户可能会读取 IoT 设备中的数据，包括个人或业务关键数据
* 黑客可能发送命令，以可能损坏设备或连接硬件的方式控制设备
* 黑客可以通过连接 IoT 设备，将其作为入口访问其他网络和私有系统
* 恶意用户可能会访问个人数据，并利用这些数据进行勒索

这些都是真实发生的情况，而且时有发生。前面的课程中提到了一些例子，下面再介绍几个：

* 2018 年，黑客利用鱼缸恒温器上的开放 WiFi 接入点，进入一家赌场的网络窃取数据。 [The Hacker News - 黑客通过联网鱼缸温度计入侵赌场](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016 年，Mirai 僵尸网络对互联网服务提供商 Dyn 发起拒绝服务攻击，导致互联网大片区域瘫痪。该僵尸网络利用恶意软件连接使用默认用户名和密码的 IoT 设备，例如 DVR 和摄像头，并以此发动攻击。 [The Guardian - 专家称，扰乱互联网的 DDoS 攻击是有史以来规模最大的一次](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys 曾将其联网玩具 CloudPets 用户的数据库公开在互联网上。 [Troy Hunt - 联网 CloudPets 泰迪熊的数据遭泄露并被勒索，儿童语音消息曝光](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava 会标记你跑步时经过的跑者，并显示他们的路线，让陌生人实际上可以看到你的住处。 [Kim Komndo - 健身应用可能让陌生人直接找到你家——请更改此设置](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ 做一些调查：搜索更多 IoT 黑客攻击和 IoT 数据泄露的案例，尤其是涉及联网牙刷或体重秤等个人物品的案例。思考这些攻击可能会对受害者或客户造成什么影响。

> 💁 安全是一个庞大的主题，本课只会介绍将设备连接到云端时的一些基础知识。其他未涵盖的主题包括监控传输中的数据变化、直接攻击设备，或更改设备配置。IoT 黑客攻击是如此严重的威胁，因此开发了诸如 [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) 这样的工具。这些工具类似于你可能在电脑上使用的防病毒和安全工具，只不过是专为低功耗的小型 IoT 设备设计的。

## 密码学

设备连接到 IoT 服务时，会使用一个 ID 来标识自身。问题在于，这个 ID 可以被克隆——黑客可以设置一个恶意设备，使用与真实设备相同的 ID，却发送虚假数据。

![有效设备和恶意设备都可以使用同一个 ID 发送遥测数据](../../../../../translated_images/zh-CN/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

解决方法是将发送的数据转换为乱码形式，并使用某种只有设备和云端才知道的值来打乱数据。这个过程称为 <em>加密</em>, 用于加密数据的值称为 <em>加密密钥</em>.

![如果使用了加密，则只接受加密消息，其他消息都会被拒绝](../../../../../translated_images/zh-CN/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

然后，云服务可以通过一个称为 <em>解密</em>, 的过程，将数据转换回可读格式；解密时可以使用相同的加密密钥，也可以使用 <em>解密密钥</em>. 如果密钥无法解密加密消息，则说明设备已遭到攻击，消息会被拒绝。

执行加密和解密的技术称为 <em>密码学</em>.

### 早期密码学

最早的密码学形式是替换密码，可追溯至 3,500 年前。替换密码会用一个字母替换另一个字母。例如， [凯撒密码](https://wikipedia.org/wiki/Caesar_cipher) 会按照指定的位数移动字母表，只有加密消息的发送者和预期接收者知道要移动多少个字母。

而 [维吉尼亚密码](https://wikipedia.org/wiki/Vigenère_cipher) 则更进一步，使用单词加密文本，使原文中的每个字母都按照不同的位数移动，而不是始终移动相同数量的字母。

密码学曾用于各种用途，例如保护古代美索不达米亚的陶器釉料配方、在印度书写秘密情书，或保守古埃及魔法咒语的秘密。

### 现代密码学

现代密码学先进得多，比早期方法更难破解。现代密码学使用复杂的数学方法加密数据，可能的密钥数量极其庞大，因此暴力破解攻击难以奏效。

密码学在安全通信中有许多不同用途。如果你正在 GitHub 上阅读此页面，可能会注意到网站地址以 *HTTPS*, 开头，这表示你的浏览器与 GitHub Web 服务器之间的通信经过了加密。如果有人能够读取浏览器与 GitHub 之间传输的互联网流量，也无法读懂其中的数据，因为这些数据已被加密。你的电脑甚至可能会加密硬盘上的所有数据，这样即使有人偷走了电脑，没有密码也无法读取其中的任何数据。

> 🎓 HTTPS 是 HyperText Transfer Protocol **Secure（安全）**

不幸的是，并非所有东西都是安全的。有些设备没有任何安全措施，有些设备使用容易破解的密钥保护，有时同一类型的所有设备甚至都使用相同的密钥。曾有报道称，一些非常私密的 IoT 设备都使用相同的密码，通过 WiFi 或 Bluetooth 连接。如果你能连接自己的设备，就也能连接别人的设备。连接后，你可能会访问非常私密的数据，或控制对方的设备。

> 💁 尽管现代密码学非常复杂，而且有人声称破解加密可能需要数十亿年，但量子计算的兴起带来了在极短时间内破解所有已知加密技术的可能性!

### 对称密钥和非对称密钥

加密分为两种类型：对称加密和非对称加密。

<strong>对称</strong> 加密使用同一个密钥来加密和解密数据。发送方和接收方都需要知道这个密钥。这是安全性最低的一种加密方式，因为密钥需要通过某种方式共享。发送方要向接收方发送加密消息时，可能需要先把密钥发送给接收方。

![对称密钥加密使用同一个密钥来加密和解密消息](../../../../../translated_images/zh-CN/send-message-symmetric-key.a2e8ad0d495896ff.webp)

如果密钥在传输过程中被窃取，或者发送方或接收方遭到攻击并导致密钥泄露，加密就可能被破解。

![只有黑客拿不到密钥时，对称密钥加密才是安全的；否则，他们就能拦截并解密消息](../../../../../translated_images/zh-CN/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

<strong>非对称</strong> 加密使用两个密钥——一个加密密钥和一个解密密钥，称为公钥/和私钥组成的密钥对。公钥用于加密消息，但不能用于解密；私钥用于解密消息，但不能用于加密。

![非对称加密使用不同的密钥进行加密和解密。加密密钥会发送给所有消息发送者，以便他们在将消息发送给拥有这对密钥的接收者之前对其进行加密](../../../../../translated_images/zh-CN/send-message-asymmetric.7abe327c62615b8c.webp)

接收方共享其公钥，发送方使用该公钥加密消息。消息发送后，接收方使用其私钥解密。非对称加密更加安全，因为私钥由接收方保密，绝不会共享。任何人都可以拥有公钥，因为它只能用于加密消息。

对称加密比非对称加密速度快，而非对称加密更安全。有些系统会同时使用两者——先用非对称加密对对称密钥进行加密和共享，然后使用对称密钥加密所有数据。这样既能更安全地在发送方和接收方之间共享对称密钥，又能更快地加密和解密数据。

## 保护你的 IoT 设备

可以使用对称或非对称加密来保护 IoT 设备。对称加密更简单，但安全性较低。

### 对称密钥

设置 IoT 设备与 IoT Hub 交互时，你使用了连接字符串。连接字符串示例如下：

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

此连接字符串由三个以分号分隔的部分组成，每个部分包含一个键和值：

| 键 | 值 | 说明 |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | IoT Hub 的 URL |
| DeviceId | `soil-moisture-sensor` | 设备的唯一 ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | 设备和 IoT Hub 知道的对称密钥 |

此连接字符串的最后一部分，即 `SharedAccessKey`，是设备和 IoT Hub 都知道的对称密钥。此密钥绝不会从设备发送到云端，也不会从云端发送到设备。相反，它用于加密发送或接收的数据。

✅ 做个实验。你认为连接 IoT 设备时，如果更改连接字符串中的 `SharedAccessKey` 部分，会发生什么？试试看。

设备首次尝试连接时，会发送一个共享访问签名 (SAS) 令牌，其中包含 IoT Hub 的 URL、访问签名的过期时间戳 (通常为当前时间起 1 天后)，以及签名。该签名由连接字符串中的共享访问密钥加密 IoT Hub 的 URL 和过期时间而成。

IoT Hub 使用共享访问密钥解密该签名。如果解密后的值与 URL 和过期时间相符，就允许设备连接。它还会验证当前时间是否早于过期时间，以防恶意设备截获真实设备的 SAS 令牌并加以使用。

这是验证发送方是否为正确设备的一种巧妙方法。服务器通过同时发送某些已知数据的解密形式和加密形式，可以验证设备：服务器解密加密数据后，确保结果与发送的解密版本一致即可。如果两者相符，就说明发送方和接收方拥有相同的对称加密密钥。

> 💁 由于存在过期时间，你的 IoT 设备需要知道准确时间，通常从 [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) 服务器读取。如果时间不准确，连接就会失败。

连接建立后，设备发送到 IoT Hub 的所有数据，以及 IoT Hub 发送到设备的所有数据，都会使用共享访问密钥加密。

✅ 你认为如果多个设备共享同一个连接字符串，会发生什么？

> 💁 将此密钥存储在代码中是不安全的做法。如果黑客获取了你的源代码，就能拿到你的密钥。发布代码时也会更麻烦，因为你需要为每台设备都使用更新后的密钥重新编译。更好的做法是从硬件安全模块加载此密钥——它是 IoT 设备上的一块芯片，用于存储代码可读取的加密值。
>
> 学习 IoT 时，通常把密钥放在代码中会比较容易，就像你在前面的课程中所做的那样，但你必须确保不会将此密钥提交到公共源代码管理系统中。

设备有 2 个密钥，以及对应的 2 个连接字符串。这样你就可以轮换密钥——也就是在第一个密钥遭到泄露时切换到另一个密钥，然后重新生成第一个密钥。

### X.509 证书

当你使用非对称加密和公钥/私钥密钥对时，需要向任何想给你发送数据的人提供你的公钥。问题是，接收者如何确定你的密钥确实是你的公钥，而不是有人冒充你？你可以不直接提供密钥，而是将公钥放在由可信第三方验证的证书中，这种证书称为 X.509 证书。

X.509 证书是包含公钥/私钥密钥对中的公钥部分的数字文档。它们通常由称为 [证书颁发机构](https://wikipedia.org/wiki/Certificate_authority) (CA)的可信组织之一颁发，并由 CA 进行数字签名，以表明密钥有效且确实来自你。你信任该证书，也相信公钥确实来自证书所声明的来源，因为你信任 CA；这类似于你信任签发护照或驾照的国家，因此也信任护照或驾照。证书需要付费，因此你也可以为了测试而“自签名”，也就是自行创建并签署证书。

> 💁 切勿在生产版本中使用自签名证书。

这些证书包含多个字段，包括公钥所属者、签发证书的 CA 的详细信息、有效期以及公钥本身。使用证书之前，最好先验证证书，检查它是否由原始 CA 签名。

✅ 你可以在 [Microsoft《了解 X.509 公钥证书》教程](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

使用 X.509 证书时，发送方和接收方都各自拥有公钥和私钥，也都拥有包含公钥的 X.509 证书。然后，它们会以某种方式交换 X.509 证书，使用对方的公钥加密发送的数据，并使用自己的私钥解密收到的数据。

![你可以共享证书，而不是共享公钥。证书的使用者可以向签署该证书的证书颁发机构进行核验，以确认该证书确实来自你。](../../../../../translated_images/zh-CN/send-message-certificate.9cc576ac1e46b76e.webp)

使用 X.509 证书的一大优势是，它们可以在设备之间共享。你可以创建一个证书并将其上传到 IoT Hub，然后将它用于所有设备。之后，每台设备只需知道私钥，就能解密从 IoT Hub 收到的消息。

设备用来加密发送到 IoT Hub 的消息的证书由 Microsoft 发布。许多 Azure 服务都使用同一个证书，有时它也会内置在 SDK 中

> 💁 请记住，公钥就是公开的。Azure 公钥只能用于加密发送到 Azure 的数据，不能用于解密数据，因此可以随处共享，包括放在源代码中。例如，你可以在 [Azure IoT C SDK 源代码](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509 证书中有很多专业术语。你可以在 [X.509 证书术语通俗指南](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## 生成并使用 X.509 证书

生成 X.509 证书的步骤如下：

1. 创建一对公钥/私钥密钥对。其中，生成公钥/私钥密钥对最常用的算法之一称为 [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. 提交公钥及相关数据，以便由 CA 签名，或者自行签名

Azure CLI 提供了相关命令，可在 IoT Hub 中创建设备身份，并自动生成公钥/私钥密钥对并创建自签名证书。

> 💁 如果你想查看详细步骤，而不是使用 Azure CLI，可以参考 [Microsoft IoT Hub 文档中的《使用 OpenSSL 创建自签名证书》教程](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### 任务 - 使用 X.509 证书创建设备身份

1. 运行以下命令注册新的设备身份，并自动生成密钥和证书：

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你所用的 IoT Hub 名称。

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### 任务 - 在设备代码中使用 X.509 证书

按照相应指南，使用 X.509 证书将 IoT 设备连接到云：

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-x509.md)

---

## 🚀 挑战

创建、管理和删除 Azure 服务（例如资源组和 IoT Hub）有多种方式。其中一种是使用 [Azure 门户](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ——一个基于 Web 的界面，提供用于管理 Azure 服务的图形界面。

前往 [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) 并探索该门户。试试看能否使用门户创建 IoT Hub，然后将其删除。

<strong>提示</strong> - 通过门户创建服务时，你不必预先创建资源组；创建服务时可以一并创建。完成后请确保将其删除!

你可以在 [Azure 门户文档](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## 复习与自学

* 阅读维基百科上的 [密码学历史页面](https://wikipedia.org/wiki/History_of_cryptography).
* 阅读维基百科上的 [X.509 页面](https://wikipedia.org/wiki/X.509).

## 作业

[构建一个新的 IoT 设备](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->