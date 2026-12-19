# 保障植物安全

![本課程的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-10.829c86b80b9403bb.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## 簡介

在最近幾課中，你已建立土壤監測物聯網裝置，並將它連接至雲端。但如果為競爭農場工作的黑客成功控制了你的物聯網裝置，會怎樣？如果他們傳送高土壤濕度讀數，令植物一直得不到澆水；又或者啟動你的灌溉系統，使它不停運作，導致植物因澆水過量而死亡，還讓你付出一大筆水費，會怎樣？

本課將介紹如何保障物聯網裝置的安全。由於這是本專案的最後一課，你亦會學習如何清理雲端資源，以減少可能產生的費用。

本課將涵蓋：

* [為甚麼需要保障物聯網裝置的安全？](#why-do-you-need-to-secure-iot-devices)
* [密碼學](#cryptography)
* [保障物聯網裝置的安全](#secure-your-iot-devices)
* [產生及使用 X.509 憑證](#generate-and-use-an-x.509-certificates)

> 🗑 這是本專案的最後一課，因此完成本課及作業後，別忘了清理你的雲端服務。你需要使用這些服務完成作業，所以請先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) 了解如何進行。

## 為甚麼需要保障物聯網裝置的安全？

物聯網安全涉及確保只有預期的裝置可以連接至你的雲端物聯網服務並向其傳送遙測資料，而只有你的雲端服務可以向裝置傳送指令。物聯網資料亦可能屬於個人資料，包括醫療或私密資料，因此整個應用程式都需要考慮安全問題，以防止資料外洩。

如果你的物聯網應用程式不安全，便會面對多種風險：

* 虛假裝置可能會傳送錯誤資料，導致應用程式作出錯誤回應。例如，對方可能持續傳送高土壤濕度讀數，令灌溉系統一直不啟動，植物因缺水而死亡
* 未經授權的使用者可能會讀取物聯網裝置中的資料，包括個人資料或對業務至關重要的資料
* 黑客可能會傳送指令，以可能損壞裝置或已連接硬件的方式控制裝置
* 黑客連接至物聯網裝置後，可能利用它進入其他網絡，進而存取私人系統
* 惡意使用者可能會存取個人資料，並利用資料勒索他人

這些情況確實會在現實中發生，而且時有出現。早前的課程已舉過一些例子，以下再列出更多例子：

* 2018 年，黑客利用魚缸恆溫器上一個開放的 WiFi 存取點，進入一家賭場的網絡竊取資料。 [The Hacker News－賭場透過連接互聯網的魚缸溫度計遭黑客入侵](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016 年，Mirai 殭屍網絡向互聯網服務供應商 Dyn 發動阻斷服務攻擊，令互聯網多個大型區域癱瘓。這個殭屍網絡利用惡意軟件連接至使用預設用戶名稱及密碼的物聯網裝置，例如數碼錄影機和攝影機，並以此發動攻擊。 [The Guardian－專家稱，導致互聯網中斷的 DDoS 攻擊是史上規模最大的一次](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys 曾將其 CloudPets 連網玩具用戶的資料庫公開放在互聯網上。 [Troy Hunt－連網 CloudPets 泰迪熊的資料外洩並遭勒索，兒童語音訊息亦被曝光](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava 標記了你跑步時經過的跑手並顯示他們的路線，讓陌生人實際上可以知道你住在哪裏。 [Kim Komndo－健身應用程式可能讓陌生人直接找到你家——請更改此設定](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ 做一些資料搜集：搜尋更多物聯網遭黑客入侵及物聯網資料外洩的例子，尤其是涉及連接互聯網的牙刷或體重磅等個人用品的例子。想想這些攻擊可能對受害者或客戶造成甚麼影響。

> 💁 安全是一個非常廣泛的議題，本課只會簡單介紹將裝置連接至雲端時的一些基本知識。其他未涵蓋的主題包括監察資料在傳輸過程中是否被更改、直接入侵裝置，以及更改裝置設定。物聯網遭黑客入侵的威脅如此嚴重，因此推出了 [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) 等工具。這些工具類似你電腦上可能安裝的防毒及安全工具，但專為體積小、耗電量低的物聯網裝置而設。

## 密碼學

裝置連接至物聯網服務時，會使用 ID 識別自己。問題是這個 ID 可以被複製——黑客可以設置一個使用與真實裝置相同 ID、卻傳送虛假資料的惡意裝置。

![有效裝置和惡意裝置都可能使用相同 ID 傳送遙測資料](../../../../../translated_images/zh-MO/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

解決方法是將傳送的資料轉換成經擾亂的格式，並使用只有裝置和雲端知道的值來擾亂資料。這個過程稱為 <em>加密</em>, 而用來加密資料的值稱為 <em>加密金鑰</em>.

![如果使用加密，系統便只會接受已加密的訊息，其他訊息都會被拒絕](../../../../../translated_images/zh-MO/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

之後，雲端服務便可透過稱為 <em>解密</em>, 的過程將資料還原為可讀格式，過程中會使用相同的加密金鑰，或使用 <em>解密金鑰</em>. 如果金鑰無法解密已加密的訊息，便代表裝置遭到黑客入侵，訊息亦會被拒絕。

執行加密和解密的技術稱為 <em>密碼學</em>.

### 早期密碼學

最早的密碼學形式是替換式密碼，可追溯至 3,500 年前。替換式密碼會以一個字母代替另一個字母。例如， [凱撒密碼](https://wikipedia.org/wiki/Caesar_cipher) 會按指定幅度移動字母表；只有加密訊息的發送者和預期接收者知道要移動多少個字母。

而 [維吉尼亞密碼](https://wikipedia.org/wiki/Vigenère_cipher) 則進一步利用詞語加密文字，讓原文中的每個字母按不同幅度移位，而非總是移動相同數目的字母。

密碼學用途廣泛，例如保護古代美索不達米亞陶藝師的釉料配方、在印度寫秘密情書，或隱藏古埃及的魔法咒語。

### 現代密碼學

現代密碼學先進得多，比早期方法更難破解。現代密碼學使用複雜的數學方法加密資料，可用的金鑰數量非常龐大，令暴力破解攻擊難以奏效。

密碼學有多種用途，可用於安全通訊。如果你正在 GitHub 閱讀此頁，可能會留意到網站地址以 *HTTPS*, 開頭，這表示你的瀏覽器與 GitHub 網絡伺服器之間的通訊已加密。如果有人能讀取瀏覽器與 GitHub 之間傳輸的互聯網流量，也無法讀取其中的資料，因為資料已經加密。你的電腦甚至可能會加密硬碟上的所有資料，這樣即使有人偷走電腦，沒有你的密碼也無法讀取任何資料。

> 🎓 HTTPS 是 HyperText Transfer Protocol **Secure（安全）**

可惜，並非所有東西都安全。有些裝置完全沒有安全防護，有些使用容易破解的金鑰，也有些同類裝置甚至全都使用相同金鑰。曾有報告指出，一些非常私密的物聯網裝置全部使用相同密碼，讓人透過 WiFi 或 Bluetooth 連接。如果你能連接自己的裝置，也能連接別人的裝置。連接後，你便可能存取非常私密的資料，或控制對方的裝置。

> 💁 儘管現代密碼學十分複雜，而且有人聲稱破解加密可能需要數十億年，量子運算的興起卻帶來了在極短時間內破解所有已知加密技術的可能性!

### 對稱式與非對稱式金鑰

加密分為兩種：對稱式和非對稱式。

<strong>對稱式</strong> 加密使用相同的金鑰來加密及解密資料。發送者和接收者都需要知道同一把金鑰。這是安全性最低的一種加密方式，因為必須以某種方式分享金鑰。發送者要向接收者傳送加密訊息時，可能需要先把金鑰傳給接收者。

![對稱式金鑰加密使用相同的金鑰加密及解密訊息](../../../../../translated_images/zh-MO/send-message-symmetric-key.a2e8ad0d495896ff.webp)

如果金鑰在傳輸途中被盜，或發送者或接收者遭到黑客入侵，令金鑰被發現，加密便可能被破解。

![只有黑客拿不到金鑰，對稱式金鑰加密才安全；否則，他們便能截取並解密訊息](../../../../../translated_images/zh-MO/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

<strong>非對稱式</strong> 加密使用兩把金鑰——加密金鑰和解密金鑰，稱為公開/及私密金鑰組。公開金鑰用於加密訊息，但不能用來解密；私密金鑰則用於解密訊息，但不能用來加密。

![非對稱式加密使用不同的金鑰進行加密和解密。加密金鑰會傳送給所有訊息發送者，讓他們先加密訊息，再傳送給持有這組金鑰的接收者](../../../../../translated_images/zh-MO/send-message-asymmetric.7abe327c62615b8c.webp)

接收者會分享其公開金鑰，發送者則用它加密訊息。訊息傳送後，接收者會用其私密金鑰解密。非對稱式加密更安全，因為私密金鑰由接收者保管，絕不會分享。任何人都可以取得公開金鑰，因為它只能用來加密訊息。

對稱式加密比非對稱式加密快，而非對稱式加密則更安全。有些系統兩者兼用——先使用非對稱式加密來加密並分享對稱金鑰，再使用對稱金鑰加密所有資料。這樣既能更安全地在發送者和接收者之間分享對稱金鑰，又能加快資料的加密和解密。

## 保障物聯網裝置的安全

物聯網裝置可使用對稱式或非對稱式加密來保障安全。對稱式加密較容易使用，但安全性較低。

### 對稱式金鑰

設定物聯網裝置與 IoT Hub 互動時，你使用了連接字串。連接字串範例如下：

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

此連接字串由三個以分號分隔的部分組成，每個部分均包含一個金鑰和值：

| 金鑰 | 值 | 說明 |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | IoT Hub 的 URL |
| DeviceId | `soil-moisture-sensor` | 裝置的唯一 ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | 裝置和 IoT Hub 都知道的對稱式金鑰 |

此連接字串的最後一部分 `SharedAccessKey`是裝置和 IoT Hub 都知道的對稱式金鑰。這把金鑰不會由裝置傳送至雲端，亦不會由雲端傳送至裝置，而是用來加密所傳送或接收的資料。

✅ 做個實驗。你認為連接物聯網裝置時，如果更改連接字串中的 `SharedAccessKey` 部分，會發生甚麼事？試一試。

裝置首次嘗試連接時，會傳送共享存取簽章 (SAS) 權杖，其中包含 IoT Hub 的 URL、存取簽章到期的時間戳記 (通常是由現在起計 1 日)以及簽章。此簽章由連接字串中的共享存取金鑰加密，內容包括 URL 和到期時間。

IoT Hub 會使用共享存取金鑰解密此簽章；如果解密後的值與 URL 及到期時間相符，便會允許裝置連接。它亦會確認目前時間尚未超過到期時間，防止惡意裝置截取真實裝置的 SAS 權杖並加以使用。

這是一種巧妙的方式，可確認發送者是正確的裝置。伺服器透過以已解密和已加密兩種形式傳送一些已知資料，便可確認裝置：解密已加密的資料後，結果必須與傳送的已解密版本相符。如果相符，便表示發送者和接收者都持有相同的對稱式加密金鑰。

> 💁 由於有到期時間，你的物聯網裝置必須知道準確時間，通常會從 [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) 伺服器讀取。如果時間不準確，連接便會失敗。

連接後，所有由裝置傳送至 IoT Hub，或由 IoT Hub 傳送至裝置的資料，都會使用共享存取金鑰加密。

✅ 你認為如果多個裝置共用同一個連接字串，會發生甚麼事？

> 💁 將此金鑰儲存在程式碼中並不是良好的安全做法。如果黑客取得你的原始碼，他們便能取得你的金鑰。發布程式碼時也會較為麻煩，因為你需要為每部裝置使用更新後的金鑰重新編譯。較好的做法是從硬件安全模組載入此金鑰；這是 IoT 裝置上的一枚晶片，用來儲存經加密且可供程式碼讀取的值。
>
> 學習 IoT 時，將金鑰放在程式碼中通常會較容易，就像你在較早的課堂中所做的一樣，但你必須確保此金鑰不會提交到公開原始碼版本控制系統。

裝置有 2 把金鑰，以及 2 個相應的連接字串。這樣你便可以輪替金鑰，也就是在第一把金鑰外洩時切換到另一把，並重新產生第一把金鑰。

### X.509 憑證

當你使用非對稱加密及一組公開/／私人金鑰配對時，你需要向任何想傳送資料給你的人提供你的公開金鑰。問題是，金鑰接收者如何確定這確實是你的公開金鑰，而不是有人冒充你？你可以改為在由可信任第三方驗證的憑證中提供公開金鑰，而不是直接提供金鑰；這種憑證稱為 X.509 憑證。

X.509 憑證是包含公開/／私人金鑰配對中的公開金鑰部分的數碼文件。它們通常由多個稱為 [憑證授權機構](https://wikipedia.org/wiki/Certificate_authority) (CA)的可信任機構之一發出，並由 CA 以數碼方式簽署，表示金鑰有效且來自你。你信任該憑證，也相信公開金鑰來自憑證所指明的人，因為你信任 CA；這就像你信任護照或駕駛執照，是因為你信任簽發它的國家。憑證需要付費，因此你也可以為測試用途「自行簽署」，也就是自行建立並簽署憑證。

> 💁 切勿在正式發布版本中使用自我簽署的憑證。

這些憑證包含多個欄位，包括公開金鑰的擁有者、簽發憑證的 CA 詳情、有效期，以及公開金鑰本身。使用憑證之前，最好先檢查憑證是否由原來的 CA 簽署，以驗證憑證。

✅ 你可以在以下 [Microsoft《了解 X.509 公開金鑰憑證》教學中，閱讀憑證欄位的完整清單](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

使用 X.509 憑證時，傳送者和接收者都會有自己的公開和私人金鑰，也都會有包含公開金鑰的 X.509 憑證。然後，他們會以某種方式互相交換 X.509 憑證，使用對方的公開金鑰加密所傳送的資料，並使用自己的私人金鑰解密所接收的資料。

![你可以分享憑證，而不是分享公開金鑰。憑證使用者可以向簽署憑證的憑證授權機構查核，確認憑證是否來自你。](../../../../../translated_images/zh-MO/send-message-certificate.9cc576ac1e46b76e.webp)

使用 X.509 憑證的一大優點是可以在裝置之間共用。你可以建立一個憑證、將它上傳至 IoT Hub，並將它用於所有裝置。之後，每部裝置只需知道私人金鑰，便可解密從 IoT Hub 接收的訊息。

你的裝置用來加密傳送至 IoT Hub 的訊息所使用的憑證由 Microsoft 發布。許多 Azure 服務都使用同一個憑證，有時它也會內置於 SDK 中

> 💁 請記住，公開金鑰就是公開的。Azure 公開金鑰只可用來加密傳送至 Azure 的資料，不能用來解密資料，因此可以在任何地方分享，包括原始碼中。例如，你可以在 [Azure IoT C SDK 原始碼](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509 憑證涉及不少專門用語。你可以在以下內容中查看一些你可能會遇到的詞彙的定義： [X.509 憑證術語淺明指南](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## 產生及使用 X.509 憑證

產生 X.509 憑證的步驟如下：

1. 建立一組公開/／私人金鑰配對。最廣泛使用的公開/／私人金鑰配對產生演算法之一稱為 [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. 提交公開金鑰及相關資料，以供 CA 簽署，或自行簽署

Azure CLI 提供建立 IoT Hub 新裝置身分識別的命令，並會自動產生公開/／私人金鑰配對及建立自我簽署憑證。

> 💁 如果你想詳細了解相關步驟，而不是使用 Azure CLI，可以參閱 [Microsoft IoT Hub 文件中的《使用 OpenSSL 建立自我簽署憑證》教學](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### 工作：使用 X.509 憑證建立裝置身分識別

1. 執行以下命令來註冊新的裝置身分識別，並自動產生金鑰和憑證：

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你用於 IoT Hub 的名稱。

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### 工作：在裝置程式碼中使用 X.509 憑證

按照相關指南，使用 X.509 憑證將 IoT 裝置連接至雲端：

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-x509.md)

---

## 🚀 挑戰

建立、管理及刪除 Azure 服務（例如資源群組和 IoT Hub）的方法有很多。其中一種方法是使用 [Azure 入口網站](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ——這是一個網頁介面，提供圖形使用者介面，讓你管理 Azure 服務。

前往 [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) 並探索此入口網站。看看你能否使用入口網站建立 IoT Hub，然後將它刪除。

<strong>提示</strong> ：透過入口網站建立服務時，你無需預先建立資源群組；建立服務時即可建立資源群組。完成後，記得將它刪除。!

你可以在以下位置找到大量有關 Azure 入口網站的文件、教學和指南： [Azure 入口網站文件](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## 複習及自學

* 在以下頁面閱讀密碼學的歷史： [維基百科的密碼學歷史頁面](https://wikipedia.org/wiki/History_of_cryptography).
* 在以下頁面閱讀 X.509 憑證： [維基百科的 X.509 頁面](https://wikipedia.org/wiki/X.509).

## 作業

[建立新的 IoT 裝置](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->