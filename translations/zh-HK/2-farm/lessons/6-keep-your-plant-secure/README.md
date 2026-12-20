# 保護你的植物

![本課程的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-10.829c86b80b9403bb.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## 簡介

在之前幾節課中，你建立了土壤監測 IoT 裝置，並將它連接到雲端。但如果為競爭對手工作的黑客成功控制了你的 IoT 裝置，會怎樣？如果他們傳送偏高的土壤濕度讀數，令植物一直得不到澆水；又或者啟動你的灌溉系統，令它不停運作，植物因澆水過多而枯死，還令你浪費大筆水費，會怎樣？

在本課程中，你將了解如何保護 IoT 裝置。由於這是此專案的最後一課，你亦會學習如何清理雲端資源，以減少任何潛在費用。

本課程將涵蓋：

* [為甚麼需要保護 IoT 裝置？](#why-do-you-need-to-secure-iot-devices)
* [密碼學](#cryptography)
* [保護你的 IoT 裝置](#secure-your-iot-devices)
* [產生及使用 X.509 憑證](#generate-and-use-an-x.509-certificates)

> 🗑 這是此專案的最後一課，因此完成本課程及作業後，別忘記清理你的雲端服務。你需要使用這些服務完成作業，所以記得先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) ，了解如何進行。

## 為甚麼需要保護 IoT 裝置？

IoT 安全包括確保只有預期的裝置可以連接到你的雲端 IoT 服務並向它傳送遙測資料，而且只有你的雲端服務可以向裝置傳送命令。IoT 資料亦可能屬於個人資料，包括醫療或私密資料，因此整個應用程式都需要考慮安全性，以防止資料外洩。

如果你的 IoT 應用程式不安全，便會面對多種風險：

* 假冒裝置可能會傳送錯誤資料，令你的應用程式作出錯誤回應。例如，它們可能不斷傳送偏高的土壤濕度讀數，令灌溉系統永遠不會啟動，植物因缺水而枯死
* 未經授權的使用者可能會讀取 IoT 裝置的資料，包括個人或對業務至關重要的資料
* 黑客可能會傳送命令，以可能損壞裝置或連接硬件的方式控制裝置
* 黑客連接到 IoT 裝置後，可能利用它進入其他網絡，進而存取私人系統
* 惡意使用者可能會存取個人資料，並藉此勒索

這些情況在現實中確實會發生，而且屢見不鮮。之前的課程曾提供一些例子，以下再列舉幾個：

* 2018 年，黑客利用魚缸溫度控制器上開放的 WiFi 存取點，進入一間賭場的網絡並竊取資料。 [The Hacker News－賭場透過連接互聯網的魚缸溫度計遭黑客入侵](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016 年，Mirai 僵屍網絡向互聯網服務供應商 Dyn 發動阻斷服務攻擊，令互聯網大範圍癱瘓。這個僵屍網絡利用惡意軟件連接到使用預設用戶名稱和密碼的 IoT 裝置，例如數碼錄影機和攝影機，再藉此發動攻擊。 [《衛報》－專家稱癱瘓互聯網的 DDoS 攻擊是史上規模最大的一次](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys 的 CloudPets 連網玩具用戶資料庫可透過互聯網公開存取。 [Troy Hunt－CloudPets 連網泰迪熊的資料外洩並遭勒索，兒童語音訊息曝光](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava 標記了你跑步時經過的跑手，並顯示他們的路線，令陌生人實際上可以得知你住在哪裏。 [Kim Komndo－健身應用程式可能讓陌生人直接找到你家——請更改這項設定](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ 做一些資料搜集：搜尋更多 IoT 遭入侵及 IoT 資料外洩的例子，尤其是連接互聯網的牙刷或體重磅等個人用品。想一想這些入侵事件可能對受害者或客戶造成甚麼影響。

> 💁 安全是一個非常廣泛的課題，本課程只會簡單介紹將裝置連接到雲端時的一些基本知識。其他不會涵蓋的課題包括監察傳輸中的資料是否被更改、直接入侵裝置，或更改裝置設定。IoT 入侵威脅極大，因此已有一些工具，例如 [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) 應運而生。這些工具類似你可能在電腦上使用的防毒及安全工具，只是專為小型、低功耗的 IoT 裝置而設。

## 密碼學

裝置連接到 IoT 服務時，會使用 ID 識別自己。問題是這個 ID 可以被複製——黑客可以設定一部惡意裝置，使用與真實裝置相同的 ID，但傳送虛假資料。

![有效裝置和惡意裝置都可能使用相同的 ID 傳送遙測資料](../../../../../translated_images/zh-HK/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

解決方法是將傳送中的資料轉換成加密格式，並使用只有裝置和雲端知道的值來加密資料。這個程序稱為 <em>加密</em>, 而用來加密資料的值稱為 <em>加密金鑰</em>.

![如果使用加密，系統便只會接受加密訊息，並拒絕其他訊息](../../../../../translated_images/zh-HK/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

然後，雲端服務可以透過稱為 <em>解密</em>, 的程序，將資料還原成可讀格式；解密時會使用相同的加密金鑰，或使用 <em>解密金鑰</em>. 如果金鑰無法解密加密訊息，便表示裝置已遭入侵，訊息會被拒絕。

進行加密和解密的技術稱為 <em>密碼學</em>.

### 早期密碼學

最早期的密碼學形式是替換式密碼，早在 3,500 年前已出現。替換式密碼會以一個字母代替另一個字母。例如， [凱撒密碼](https://wikipedia.org/wiki/Caesar_cipher) 會按指定幅度移動字母表中的字母，只有加密訊息的傳送者和預定接收者知道要移動多少個字母。

而 [維吉尼亞密碼](https://wikipedia.org/wiki/Vigenère_cipher) 則更進一步，使用詞語來加密文字，令原文中的每個字母都按不同幅度移位，而不是每次都移動相同數目的字母。

密碼學用途廣泛，例如保護古代美索不達米亞陶器的釉料配方、在印度寫秘密情書，或保守古埃及魔法咒語的秘密。

### 現代密碼學

現代密碼學先進得多，比早期方法更難破解。現代密碼學使用複雜數學來加密資料，可能的金鑰數量多得令人無法以暴力破解。

密碼學有很多不同用途，其中一項是保障通訊安全。如果你正在 GitHub 閱讀此頁面，可能會留意到網站地址以 *HTTPS*, 開頭，這表示你的瀏覽器與 GitHub 網頁伺服器之間的通訊已加密。即使有人能讀取你的瀏覽器與 GitHub 之間傳輸的互聯網流量，也無法讀取其中的資料，因為資料已加密。你的電腦甚至可能會加密硬碟上的所有資料，這樣即使有人偷走電腦，沒有你的密碼也無法讀取任何資料。

> 🎓 HTTPS 是 HyperText Transfer Protocol **Secure**

的縮寫。可惜，並非所有東西都安全。有些裝置完全沒有安全措施；有些使用容易破解的金鑰；有時甚至同一類型的所有裝置都使用相同金鑰。據報有些非常私密的 IoT 裝置，在透過 WiFi 或 Bluetooth 連接時全部使用相同密碼。如果你能連接自己的裝置，就可能也能連接別人的裝置。連接後，你或可存取一些非常私密的資料，甚至控制他們的裝置。

> 💁 儘管現代密碼學十分複雜，而且有人聲稱破解加密可能需要數十億年，但量子運算的興起帶來一種可能性：在極短時間內破解所有已知加密方式!

### 對稱式及非對稱式金鑰

加密分為兩種：對稱式和非對稱式。

<strong>對稱式</strong> 加密使用同一把金鑰來加密和解密資料。傳送者和接收者都需要知道同一把金鑰。這是安全性最低的類型，因為金鑰必須以某種方式分享。傳送者要向接收者傳送加密訊息時，可能需要先把金鑰傳給接收者。

![對稱式金鑰加密使用同一把金鑰來加密和解密訊息](../../../../../translated_images/zh-HK/send-message-symmetric-key.a2e8ad0d495896ff.webp)

如果金鑰在傳送途中被竊取，或傳送者或接收者遭入侵而令金鑰外洩，加密便可能被破解。

![只有在黑客無法取得金鑰時，對稱式金鑰加密才安全；否則他們便可以截取並解密訊息](../../../../../translated_images/zh-HK/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

<strong>非對稱式</strong> 加密使用兩把金鑰——一把加密金鑰和一把解密金鑰，稱為公開/私密金鑰組。公開金鑰用來加密訊息，但不能用來解密；私密金鑰用來解密訊息，但不能用來加密。

![非對稱式加密使用不同的金鑰來加密和解密。加密金鑰會傳給所有訊息傳送者，讓他們在傳送訊息給持有這組金鑰的接收者之前先將訊息加密](../../../../../translated_images/zh-HK/send-message-asymmetric.7abe327c62615b8c.webp)

接收者會分享其公開金鑰，傳送者則用它來加密訊息。訊息傳送後，接收者會用其私密金鑰解密。非對稱式加密更安全，因為私密金鑰由接收者保密，絕不會分享。任何人都可以取得公開金鑰，因為它只能用來加密訊息。

對稱式加密比非對稱式加密快，而非對稱式加密則更安全。有些系統會兩者兼用——先用非對稱式加密來加密和分享對稱式金鑰，再用對稱式金鑰加密所有資料。這樣分享對稱式金鑰會更安全，而加密和解密資料的速度亦更快。

## 保護你的 IoT 裝置

IoT 裝置可使用對稱式或非對稱式加密來保護。對稱式加密較簡單，但安全性較低。

### 對稱式金鑰

設定 IoT 裝置與 IoT Hub 互動時，你使用了連接字串。連接字串範例如下：

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

這個連接字串由三部分組成，以分號分隔；每部分都包含一個鍵和值：

| 鍵 | 值 | 說明 |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | IoT Hub 的 URL |
| DeviceId | `soil-moisture-sensor` | 裝置的唯一 ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | 裝置和 IoT Hub 共用的對稱式金鑰 |

此連接字串的最後一部分， `SharedAccessKey`是裝置和 IoT Hub 共用的對稱式金鑰。這把金鑰絕不會由裝置傳送到雲端，亦不會由雲端傳送到裝置。相反，它會用來加密傳送或接收的資料。

✅ 做個實驗。你認為如果連接 IoT 裝置時更改連接字串中的 `SharedAccessKey` 部分，會發生甚麼事？試試看。

裝置首次嘗試連接時，會傳送一個共用存取簽章 (SAS) 權杖，其中包含 IoT Hub 的 URL、存取簽章的到期時間 (通常是由現在起計 1 天)，以及簽章。簽章由 URL 和到期時間組成，並使用連接字串中的共用存取金鑰加密。

IoT Hub 會使用共用存取金鑰解密此簽章；如果解密後的值與 URL 及到期時間相符，便會允許裝置連接。它亦會確認目前時間尚未超過到期時間，以防惡意裝置擷取真實裝置的 SAS 權杖並加以使用。

這是一種巧妙的方法，可確認傳送者是正確的裝置。伺服器透過同時以解密和加密形式傳送已知資料，並確認解密加密資料後的結果與傳送的解密版本相符，便可驗證裝置。如果兩者相符，便表示傳送者和接收者都持有相同的對稱式加密金鑰。

> 💁 由於設有到期時間，你的 IoT 裝置需要知道準確時間，通常會從 [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) 伺服器讀取。如果時間不準確，連接便會失敗。

連接後，所有由裝置傳送到 IoT Hub，或由 IoT Hub 傳送到裝置的資料，都會使用共用存取金鑰加密。

✅ 你認為如果多部裝置共用同一條連接字串，會發生甚麼事？

> 💁 將這個金鑰儲存在程式碼中並非良好的安全做法。如果黑客取得你的原始碼，就可以取得你的金鑰。發布程式碼時也會更麻煩，因為你需要為每部裝置使用更新後的金鑰重新編譯。較好的做法是從硬件安全模組載入這個金鑰——這是 IoT 裝置上的一塊晶片，可儲存經加密的值，並讓你的程式碼讀取。
>
> 學習 IoT 時，將金鑰放在程式碼中通常會較容易，就像你在較早的課堂中所做的一樣；但你必須確保不會將這個金鑰提交到公開的原始碼版本控制系統。

裝置有 2 個金鑰，以及 2 個相應的連接字串。這樣你便可以輪換金鑰，也就是在第一個金鑰遭到洩露時，改用另一個金鑰，並重新產生第一個金鑰。

### X.509 憑證

當你使用非對稱加密，並有一組公鑰/和私鑰時，你需要向任何想傳送資料給你的人提供你的公鑰。問題是，金鑰的接收者如何確定這確實是你的公鑰，而不是有人冒充你？你可以不直接提供金鑰，而是將公鑰放在由可信任第三方驗證的憑證中，這種憑證稱為 X.509 憑證。

X.509 憑證是數碼文件，當中包含公鑰/和私鑰組中的公鑰部分。這些憑證通常由稱為 [憑證授權單位](https://wikipedia.org/wiki/Certificate_authority) (（CA）)的多個可信任機構之一簽發，並由 CA 以數碼方式簽署，表示金鑰有效而且來自你。你信任該憑證，也相信公鑰來自憑證所指的人，因為你信任 CA；這就像你信任簽發護照或駕駛執照的國家，所以相信相關證件一樣。憑證需要付費，因此你也可以為測試用途「自行簽署」，即自行建立並簽署憑證。

> 💁 切勿在正式發布版本中使用自行簽署的憑證。

這些憑證包含多個欄位，包括公鑰所屬對象、簽發憑證的 CA 詳情、有效期，以及公鑰本身。使用憑證前，最好先檢查憑證是否由原始 CA 簽署，以驗證憑證。

✅ 你可以在以下 [Microsoft《了解 X.509 公開金鑰憑證》教學](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

中閱讀憑證欄位的完整清單。使用 X.509 憑證時，傳送者和接收者都會有自己的公鑰和私鑰，也都會有包含公鑰的 X.509 憑證。然後，他們會以某種方式交換 X.509 憑證，使用對方的公鑰加密所傳送的資料，並使用自己的私鑰解密所接收的資料。

![你可以分享憑證，而非分享公鑰。憑證使用者可以向簽署憑證的憑證授權單位查證，確認憑證來自你。](../../../../../translated_images/zh-HK/send-message-certificate.9cc576ac1e46b76e.webp)

使用 X.509 憑證的一大優點是可以在裝置之間共用。你可以建立一個憑證並上載到 IoT Hub，供所有裝置使用。每部裝置只需知道私鑰，便可解密從 IoT Hub 接收的訊息。

裝置用來加密傳送至 IoT Hub 的訊息的憑證由 Microsoft 發布。許多 Azure 服務都使用同一個憑證，有時它也會內置於 SDK 中

> 💁 請記住，公鑰就是公開的。Azure 公鑰只能用來加密傳送至 Azure 的資料，不能用來解密資料，因此可以隨處分享，包括放在原始碼中。例如，你可以在以下位置找到它： [Azure IoT C SDK 原始碼](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509 憑證有很多專門用語。你可以在以下文章中閱讀一些你可能會遇到的術語解釋： [X.509 憑證術語淺白指南](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## 產生及使用 X.509 憑證

產生 X.509 憑證的步驟如下：

1. 建立公鑰/和私鑰組。最常用來產生公鑰/和私鑰組的演算法之一稱為 [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(（RSA）。).

1. 提交公鑰及相關資料，交由 CA 簽署，或自行簽署

Azure CLI 提供指令，可在 IoT Hub 中建立新的裝置身分識別，並自動產生公鑰/和私鑰組，以及建立自行簽署的憑證。

> 💁 如果你想詳細了解這些步驟，而不是使用 Azure CLI，可以參閱 [Microsoft IoT Hub 文件中的《使用 OpenSSL 建立自行簽署憑證》教學](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### 工作 — 使用 X.509 憑證建立裝置身分識別

1. 執行以下指令以註冊新的裝置身分識別，並自動產生金鑰和憑證：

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

### 工作 — 在裝置程式碼中使用 X.509 憑證

按照相關指南，使用 X.509 憑證將 IoT 裝置連接到雲端：

* [Arduino — Wio Terminal](wio-terminal-x509.md)
* [單板電腦 — Raspberry Pi/虛擬 IoT 裝置](single-board-computer-x509.md)

---

## 🚀 挑戰

建立、管理和刪除 Azure 服務（例如資源群組和 IoT Hub）有多種方法。其中一種方法是使用 [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ——一個以網頁為基礎的介面，提供圖形使用者介面，讓你管理 Azure 服務。

前往 [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) 並探索該入口網站。試試看能否使用入口網站建立 IoT Hub，然後將它刪除。

<strong>提示</strong> ——透過入口網站建立服務時，你不必預先建立資源群組；建立服務時可以一併建立。完成後記得將它刪除。!

你可以在以下位置找到大量有關 Azure Portal 的文件、教學和指南： [Azure Portal 文件](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## 複習及自學

* 在以下頁面閱讀密碼學的歷史： [維基百科上的密碼學歷史頁面](https://wikipedia.org/wiki/History_of_cryptography).
* 在以下頁面閱讀 X.509 憑證： [維基百科上的 X.509 頁面](https://wikipedia.org/wiki/X.509).

## 作業

[建置新的 IoT 裝置](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->