# 保護您的植物

![本課程的圖解筆記概覽](../../../../../translated_images/zh-TW/lesson-10.829c86b80b9403bb.webp)

> 圖解筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點選圖片可檢視較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## 簡介

在前幾堂課中，您已建立土壤監測 IoT 裝置並將它連線至雲端。但如果替競爭農夫工作的駭客成功控制了您的 IoT 裝置，會發生什麼事？如果他們傳送土壤濕度偏高的讀數，讓植物一直得不到澆水，或是讓您的澆水系統持續運作，導致植物因澆水過多而死亡，還讓您花掉一大筆水費呢？

在本課程中，您將學習如何保護 IoT 裝置。由於這是本專案的最後一堂課，您也將學習如何清除雲端資源，以降低可能產生的費用。

本課程將涵蓋：

* [為什麼需要保護 IoT 裝置？](#why-do-you-need-to-secure-iot-devices)
* [密碼學](#cryptography)
* [保護您的 IoT 裝置](#secure-your-iot-devices)
* [產生並使用 X.509 憑證](#generate-and-use-an-x.509-certificates)

> 🗑 這是本專案的最後一堂課，因此完成本課程和作業後，別忘了清除您的雲端服務。您需要這些服務才能完成作業，請務必先完成作業。
>
> 如有需要，請參閱 [清除專案指南](../../../clean-up.md) ，了解如何進行。

## 為什麼需要保護 IoT 裝置？

IoT 安全性包括確保只有預期的裝置可以連線至您的雲端 IoT 服務並傳送遙測資料，而且只有您的雲端服務可以向裝置傳送命令。IoT 資料也可能包含個人資料，包括醫療或私密資料，因此整個應用程式都必須考量安全性，以免資料外洩。

如果您的 IoT 應用程式不安全，可能會面臨許多風險：

* 偽造裝置可能傳送錯誤資料，導致應用程式做出錯誤的回應。例如，裝置可能持續傳送土壤濕度偏高的讀數，導致灌溉系統一直不會啟動，植物因缺水而枯死
* 未經授權的使用者可能讀取 IoT 裝置中的資料，包括個人或業務關鍵資料
* 駭客可能傳送命令，以可能損壞裝置或連接硬體的方式控制裝置
* 駭客連線至 IoT 裝置後，可能利用它存取其他網路，進而取得私人系統的存取權
* 惡意使用者可能存取個人資料，並利用這些資料進行勒索

這些都是現實中確實發生的情況，而且屢見不鮮。前幾堂課曾舉過一些例子，以下再列舉幾個：

* 2018 年，駭客利用魚缸溫控器上開放的 WiFi 存取點，進入一家賭場的網路竊取資料。 [The Hacker News－賭場遭駭，攻擊者透過連網魚缸溫度計入侵](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016 年，Mirai 殭屍網路對網際網路服務供應商 Dyn 發動阻斷服務攻擊，造成網際網路大範圍中斷。這個殭屍網路利用惡意軟體連線至使用預設使用者名稱和密碼的 IoT 裝置，例如 DVR 和攝影機，並以這些裝置發動攻擊。 [The Guardian－專家表示，造成網際網路中斷的 DDoS 攻擊是史上規模最大的一次](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys 將其 CloudPets 連網玩具使用者的資料庫公開放在網際網路上。 [Troy Hunt－連網 CloudPets 泰迪熊的資料遭外洩並被勒索，孩童語音訊息曝光](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava 標示出您跑步時經過的跑者，並顯示他們的路線，讓陌生人實際上能知道您的住處。 [Kim Komndo－健身 App 可能讓陌生人直接找到您家——請變更這項設定](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ 做些研究：搜尋更多 IoT 駭客攻擊與 IoT 資料外洩的案例，尤其是網際網路連線的牙刷或體重計等個人用品。想想這些攻擊可能對受害者或顧客造成什麼影響。

> 💁 安全性是個極為廣泛的主題，本課程只會簡單介紹裝置連線至雲端的一些基本概念。其他不在本課程涵蓋範圍內的主題包括監控傳輸中的資料變更、直接駭入裝置，以及變更裝置設定。IoT 駭客攻擊是一項重大威脅，因此已有像 [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) 這樣的工具問世。這些工具類似您電腦上可能使用的防毒和安全性工具，只是專為小型、低功耗的 IoT 裝置設計。

## 密碼學

裝置連線至 IoT 服務時，會使用 ID 識別自己。問題在於這個 ID 可能遭到複製——駭客可以設定惡意裝置，使用與真實裝置相同的 ID，卻傳送虛假資料。

![合法裝置和惡意裝置都可能使用相同的 ID 傳送遙測資料](../../../../../translated_images/zh-TW/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

解決方法是將傳送的資料轉換成亂碼格式，並使用只有裝置和雲端知道的某個值來混淆資料。這個過程稱為 <em>加密</em>, 而用來加密資料的值稱為 <em>加密金鑰</em>.

![使用加密時，只有加密過的訊息會被接受，其他訊息都會遭到拒絕](../../../../../translated_images/zh-TW/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

接著，雲端服務可以透過稱為 <em>解密</em>, 的過程，使用相同的加密金鑰或 <em>解密金鑰</em>. 將資料轉換回可讀格式。如果金鑰無法解密加密訊息，就表示裝置遭到駭客入侵，該訊息會被拒絕。

執行加密和解密的技術稱為 <em>密碼學</em>.

### 早期密碼學

最早的密碼學形式是替換式密碼，可追溯至 3,500 年前。替換式密碼會以一個字母取代另一個字母。例如， [凱撒密碼](https://wikipedia.org/wiki/Caesar_cipher) 會按照指定的位移量移動字母順序，只有加密訊息的傳送者和預期收件者知道要移動多少個字母。

而 [維吉尼亞密碼](https://wikipedia.org/wiki/Vigenère_cipher) 則更進一步，使用單字來加密文字，讓原文中的每個字母都以不同的位移量進行移動，而非總是移動相同數量的字母。

密碼學曾用於各種用途，例如保護古代美索不達米亞的陶器釉料配方、在印度寫下秘密情書，或是保守古埃及魔法咒語的秘密。

### 現代密碼學

現代密碼學先進得多，因此比早期方法更難破解。現代密碼學使用複雜的數學方法加密資料，可能的金鑰數量多到讓暴力破解攻擊難以奏效。

密碼學有許多不同的用途，可用於安全通訊。如果您正在 GitHub 上閱讀此頁面，可能會注意到網站地址以 *HTTPS*, 開頭，這表示您的瀏覽器與 GitHub 網頁伺服器之間的通訊已加密。如果有人能讀取您的瀏覽器與 GitHub 之間傳輸的網際網路流量，也無法讀取其中的資料，因為資料已經加密。您的電腦甚至可能會加密硬碟上的所有資料，這樣即使有人偷走電腦，沒有您的密碼也無法讀取任何資料。

> 🎓 HTTPS 是 HyperText Transfer Protocol **Secure**

的縮寫。很遺憾，並非所有事物都有安全防護。有些裝置完全沒有安全性，有些則使用容易破解的金鑰，甚至同一類型的所有裝置都使用相同金鑰。曾有報告指出，某些非常私密的 IoT 裝置在透過 WiFi 或 Bluetooth 連線時，全部使用相同密碼。如果您可以連線至自己的裝置，就也能連線至別人的裝置。連線後，您可能存取一些非常私密的資料，或控制對方的裝置。

> 💁 儘管現代密碼學相當複雜，而且有人宣稱破解加密可能需要數十億年，但量子運算的興起，讓在極短時間內破解所有已知加密技術成為可能!

### 對稱式與非對稱式金鑰

加密分為兩種類型——對稱式和非對稱式。

<strong>對稱式</strong> 加密使用相同的金鑰來加密和解密資料。傳送者和接收者都必須知道相同的金鑰。這是安全性最低的類型，因為金鑰必須透過某種方式分享。傳送者若要向接收者傳送加密訊息，可能必須先將金鑰傳給接收者。

![對稱式金鑰加密使用相同的金鑰來加密和解密訊息](../../../../../translated_images/zh-TW/send-message-symmetric-key.a2e8ad0d495896ff.webp)

如果金鑰在傳輸途中遭竊，或傳送者或接收者遭到駭客入侵而使金鑰曝光，加密就可能被破解。

![只有在駭客沒有取得金鑰的情況下，對稱式金鑰加密才安全——如果駭客取得金鑰，就能攔截並解密訊息](../../../../../translated_images/zh-TW/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

<strong>非對稱式</strong> 加密使用 2 把金鑰——加密金鑰和解密金鑰，分別稱為公開/金鑰和私密金鑰。公開金鑰用來加密訊息，但不能用來解密；私密金鑰用來解密訊息，但不能用來加密。

![非對稱式加密使用不同的金鑰來加密和解密。加密金鑰會傳送給所有訊息傳送者，讓他們在將訊息傳送給擁有金鑰的接收者之前先進行加密](../../../../../translated_images/zh-TW/send-message-asymmetric.7abe327c62615b8c.webp)

接收者分享自己的公開金鑰，傳送者則使用該金鑰加密訊息。訊息傳送後，接收者會使用私密金鑰解密。非對稱式加密更安全，因為接收者會將私密金鑰妥善保管，絕不分享。任何人都可以取得公開金鑰，因為它只能用來加密訊息。

對稱式加密比非對稱式加密快，而非對稱式加密更安全。有些系統會同時使用兩者——先以非對稱式加密加密並分享對稱式金鑰，再使用對稱式金鑰加密所有資料。如此一來，分享傳送者與接收者之間的對稱式金鑰會更安全，而加密和解密資料的速度也更快。

## 保護您的 IoT 裝置

IoT 裝置可使用對稱式或非對稱式加密來保護。對稱式加密較簡單，但安全性較低。

### 對稱式金鑰

設定 IoT 裝置與 IoT Hub 互動時，您使用了連線字串。連線字串範例如下：

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

這個連線字串由三個以分號分隔的部分組成，每個部分都包含一個鍵和值：

| 鍵 | 值 | 說明 |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | IoT Hub 的 URL |
| DeviceId | `soil-moisture-sensor` | 裝置的唯一 ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | 裝置和 IoT Hub 共用的對稱式金鑰 |

這個連線字串的最後一部分 `SharedAccessKey`是裝置和 IoT Hub 共用的對稱式金鑰。這個金鑰永遠不會從裝置傳送至雲端，也不會從雲端傳送至裝置。取而代之的是，它會用來加密傳送或接收的資料。

✅ 做個實驗。您認為如果變更連線字串中的 `SharedAccessKey` 部分，IoT 裝置連線時會發生什麼事？試試看。

裝置首次嘗試連線時，會傳送共用存取簽章 (SAS) 權杖，其中包含 IoT Hub 的 URL、存取簽章到期的時間戳記 (通常是目前時間起算的 1 天後)以及簽章。這個簽章包含使用連線字串中的共用存取金鑰加密的 URL 和到期時間。

IoT Hub 會使用共用存取金鑰解密這個簽章；如果解密後的值與 URL 和到期時間相符，就允許裝置連線。它也會確認目前時間早於到期時間，以防止惡意裝置擷取真實裝置的 SAS 權杖並加以使用。

這是一種精妙的方式，可驗證傳送者是否為正確的裝置。透過以解密和加密兩種形式傳送已知資料，伺服器可以確認裝置解密加密資料後的結果是否與傳送的解密版本相符，藉此驗證裝置。如果兩者相符，就表示傳送者和接收者擁有相同的對稱式加密金鑰。

> 💁 由於有到期時間，您的 IoT 裝置必須知道正確時間，通常會從 [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) 伺服器讀取。如果時間不準確，連線就會失敗。

連線之後，所有從裝置傳送至 IoT Hub，或從 IoT Hub 傳送至裝置的資料，都會使用共用存取金鑰加密。

✅ 您認為如果多個裝置共用相同的連線字串，會發生什麼事？

> 💁 將這個金鑰儲存在程式碼中是不良的安全做法。如果駭客取得您的原始碼，就能取得您的金鑰。這也會讓程式碼發布變得更麻煩，因為您必須為每台裝置使用更新後的金鑰重新編譯。更好的做法是從硬體安全模組載入這個金鑰；硬體安全模組是 IoT 裝置上的晶片，可儲存程式碼能讀取的加密值。
>
> 學習 IoT 時，將金鑰放在程式碼中通常比較容易，就像您在先前的課程中所做的一樣，但您必須確保這個金鑰不會提交到公開的原始碼版本控制系統。

裝置有 2 個金鑰，以及 2 個對應的連接字串。這讓您可以輪替金鑰，也就是在第一個金鑰遭到入侵時，切換到另一個金鑰，並重新產生第一個金鑰。

### X.509 憑證

當您使用非對稱加密搭配公開/／私密金鑰組時，您需要將公開金鑰提供給任何想傳送資料給您的人。問題是，金鑰的接收者如何確定這確實是您的公開金鑰，而不是有人冒充您？您可以不直接提供金鑰，而是將公開金鑰放在由受信任第三方驗證的憑證中，這種憑證稱為 X.509 憑證。

X.509 憑證是包含公開/／私密金鑰組中公開金鑰部分的數位文件。它們通常由稱為 [憑證授權單位](https://wikipedia.org/wiki/Certificate_authority) (CAs)的受信任機構之一核發，並由 CA 以數位方式簽署，表示金鑰有效且來自您。您信任該憑證，也相信公開金鑰來自憑證所述的對象，因為您信任 CA；這就像您信任簽發護照或駕照的國家，因此信任這些證件一樣。憑證需要付費，因此您也可以為了測試而「自行簽署」，也就是自行建立並簽署憑證。

> 💁 您絕不應在正式環境版本中使用自我簽署憑證。

這些憑證包含許多欄位，包括公開金鑰所屬對象、核發憑證的 CA 詳細資料、有效期限，以及公開金鑰本身。使用憑證前，建議先確認它是由原始 CA 簽署的，以驗證憑證。

✅ 您可以在以下內容中閱讀憑證欄位的完整清單： [Microsoft 的《了解 X.509 公開金鑰憑證》教學](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

使用 X.509 憑證時，傳送者和接收者各自都會有自己的公開金鑰和私密金鑰，也都會有包含公開金鑰的 X.509 憑證。接著，他們會以某種方式交換 X.509 憑證，使用對方的公開金鑰加密自己傳送的資料，並使用自己的私密金鑰解密收到的資料。

![您可以分享憑證，而不是分享公開金鑰。憑證使用者可以向簽署憑證的憑證授權單位查證，以確認憑證來自您。](../../../../../translated_images/zh-TW/send-message-certificate.9cc576ac1e46b76e.webp)

使用 X.509 憑證的一大優點是可以在裝置之間共用。您可以建立一份憑證，將它上傳至 IoT Hub，並用於所有裝置。接著，每台裝置只需要知道私密金鑰，就能解密從 IoT Hub 收到的訊息。

裝置用來加密傳送至 IoT Hub 訊息的憑證由 Microsoft 發布。許多 Azure 服務都使用相同的憑證，有時它也會內建於 SDK 中

> 💁 請記住，公開金鑰就是公開的。Azure 公開金鑰只能用來加密要傳送至 Azure 的資料，不能用來解密資料，因此可以在任何地方分享，包括原始碼中。例如，您可以在以下內容中找到它： [Azure IoT C SDK 原始碼](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509 憑證有許多專業術語。您可以在以下內容中閱讀一些可能會遇到的術語定義： [X.509 憑證術語淺白指南](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## 產生及使用 X.509 憑證

產生 X.509 憑證的步驟如下：

1. 建立公開/／私密金鑰組。其中一種最廣泛使用的公開/／私密金鑰組產生演算法稱為 [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. 提交公開金鑰及相關資料，以便由 CA 簽署，或自行簽署

Azure CLI 提供可在 IoT Hub 中建立新裝置身分識別的命令，並自動產生公開/／私密金鑰組及建立自我簽署憑證。

> 💁 如果您想了解詳細步驟，而不是使用 Azure CLI，可以參閱 [Microsoft IoT Hub 文件中的《使用 OpenSSL 建立自我簽署憑證》教學](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### 工作 - 使用 X.509 憑證建立裝置身分識別

1. 執行下列命令來註冊新的裝置身分識別，並自動產生金鑰和憑證：

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    取代 `<hub_name>` 為您用於 IoT Hub 的名稱。

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### 工作 - 在裝置程式碼中使用 X.509 憑證

按照相關指南，使用 X.509 憑證將 IoT 裝置連線至雲端：

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-x509.md)

---

## 🚀 挑戰

建立、管理及刪除 Azure 服務（例如資源群組和 IoT Hub）有多種方式。其中一種方式是使用 [Azure 入口網站](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ，這是一個以網頁為基礎的介面，提供 GUI 來管理 Azure 服務。

前往 [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) 並探索入口網站。試著使用入口網站建立 IoT Hub，然後將它刪除。

<strong>提示</strong> - 透過入口網站建立服務時，不需要事先建立資源群組；您可以在建立服務時一併建立。完成後請務必將它刪除!

您可以在以下位置找到大量關於 Azure 入口網站的文件、教學和指南： [Azure 入口網站文件](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## 複習與自學

* 閱讀維基百科上的 [密碼學歷史頁面](https://wikipedia.org/wiki/History_of_cryptography).
* 閱讀維基百科上的 [X.509 頁面](https://wikipedia.org/wiki/X.509).

## 作業

[打造新的 IoT 裝置](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->