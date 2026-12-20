# 在邊緣裝置上執行水果偵測器

![本課程的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-17.bc333c3c35ba8e42.webp)

> 手繪筆記： [Nitya Narasimhan](https://github.com/nitya)。按一下圖片可查看較大的版本。

這段影片概述如何在物聯網裝置上執行影像分類器，這正是本課程涵蓋的主題。

[![Azure IoT Edge 上的 Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## 簡介

在上一課中，你使用影像分類器將成熟和未成熟的水果分類，並透過互聯網將物聯網裝置上的相機拍攝的影像傳送到雲端服務。這些呼叫需要時間和費用，而且視乎你使用的影像資料類型，亦可能涉及私隱問題。

在本課中，你將了解如何在邊緣裝置上執行機器學習 (ML) 模型，即在你自己的網絡上執行的物聯網裝置上，而非在雲端執行。你將了解邊緣運算相對於雲端運算的優點和缺點、如何將 AI 模型部署到邊緣裝置，以及如何從物聯網裝置存取模型。

本課將涵蓋：

* [邊緣運算](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [註冊 IoT Edge 裝置](#register-an-iot-edge-device)
* [設定 IoT Edge 裝置](#set-up-an-iot-edge-device)
* [匯出模型](#export-your-model)
* [準備容器以供部署](#prepare-your-container-for-deployment)
* [部署容器](#deploy-your-container)
* [使用 IoT Edge 裝置](#use-your-iot-edge-device)

## 邊緣運算

邊緣運算是指讓電腦盡可能在接近物聯網資料產生的位置處理資料。處理工作不再放在雲端，而是移到雲端的邊緣，也就是你的內部網絡。

![顯示雲端中的互聯網服務，以及本地網絡上的物聯網裝置的架構圖](../../../../../translated_images/zh-HK/cloud-without-edge.b4da641f6022c95e.webp)

在之前的課程中，你一直讓裝置收集資料並將資料傳送到雲端進行分析，並在雲端執行無伺服器函式或 AI 模型。

![顯示本地網絡上的物聯網裝置連接至邊緣裝置，而邊緣裝置再連接至雲端的架構圖](../../../../../translated_images/zh-HK/cloud-with-edge.1e26462c62c126fe.webp)

邊緣運算是指將部分雲端服務移離雲端，放到與物聯網裝置位於同一網絡的電腦上，並只在有需要時才與雲端通訊。例如，你可以在邊緣裝置上執行 AI 模型，以分析水果是否成熟，並只將分析結果傳送回雲端，例如成熟與未成熟水果的數量。

✅ 想一想你至今建立的物聯網應用程式。當中有哪些部分可以移到邊緣裝置上？

### 優點

邊緣運算的優點包括：

1. <strong>速度</strong> — 邊緣運算非常適合處理對時間敏感的資料，因為相關動作會在與裝置相同的網絡上執行，而無須透過互聯網發出呼叫。這樣速度更快，因為內部網絡的速度可以遠高於互聯網連線，而且資料傳送的距離也短得多。

    > 💁 雖然互聯網連線使用光纖線纜，讓資料可以光速傳送，但資料仍需時間才能環繞世界傳送至雲端服務供應商。例如，如果你從歐洲將資料傳送到美國的雲端服務，資料至少需要 28ms 才能透過光纖線纜橫越大西洋；這還未計算資料傳送到跨大西洋線纜、轉換成光訊號並在另一端轉回電訊號，以及從光纖線纜傳送到雲端服務供應商所需的時間。

    邊緣運算所需的網絡流量也較少，因此可降低互聯網連線的有限頻寬因擠塞而令資料傳輸速度減慢的風險。

1. <strong>遠端存取</strong> — 當連線有限、沒有連線，或持續連線的成本過高時，邊緣運算仍可運作。例如，在基礎設施有限的人道救援災區工作，或在發展中國家工作時。

1. <strong>降低成本</strong> — 在邊緣裝置上收集、儲存和分析資料，以及觸發動作，可減少雲端服務的使用量，從而降低物聯網應用程式的整體成本。近年愈來愈多專為邊緣運算而設的裝置出現，例如 NVIDIA 的 AI 加速器板 [NVIDIA 的 Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)，它可在價格低於 100 美元的裝置上使用以 GPU 為基礎的硬件執行 AI 工作負載$100.

1. <strong>私隱和安全性</strong> — 使用邊緣運算時，資料會保留在你的網絡內，不會上載到雲端。對於敏感資料和個人身份識別資料，這通常是較理想的做法；尤其是分析資料後毋須再儲存資料，能大幅降低資料外洩的風險。醫療資料和保安攝錄機片段便是例子。

1. <strong>處理不安全的裝置</strong> — 如果你有已知存在安全漏洞，而且不想直接連接到網絡或互聯網的裝置，可以將它們連接到獨立網絡中的 IoT Edge 閘道裝置。這個邊緣裝置亦可連接到更廣泛的網絡或互聯網，並管理雙向資料流。

1. <strong>支援不相容的裝置</strong> — 如果有裝置無法連接至 IoT Hub，例如只可使用 HTTP 連線，或只可透過 Bluetooth 連接的裝置，你可以使用 IoT Edge 裝置作為閘道裝置，將訊息轉發至 IoT Hub。

✅ 做些資料搜集：邊緣運算還可能有哪些其他優點？

### 缺點

邊緣運算亦有缺點，在某些情況下雲端可能是較理想的選擇：

1. <strong>擴展能力和彈性</strong> — 雲端運算可透過增加或減少伺服器和其他資源，即時配合網絡和資料需求。若要增加邊緣電腦，則需要手動新增更多裝置。

1. <strong>可靠性和復原能力</strong> — 雲端運算通常會在多個位置提供多部伺服器，以作備援和災難復原。若要在邊緣裝置上達到相同程度的備援，則需要大量投資和不少設定工作。

1. <strong>維護</strong> — 雲端服務供應商會負責系統維護和更新。

✅ 做些資料搜集：邊緣運算還可能有哪些其他缺點？

邊緣運算的缺點，基本上就是使用雲端的優點的相反：你必須自行建立和管理這些裝置，而不能依賴雲端服務供應商的專業知識和規模優勢。

邊緣運算本身的特性可減低部分風險。例如，如果你在工廠內使用邊緣裝置收集機器資料，就毋須考慮某些災難復原情境。如果工廠停電，你便毋須準備備用邊緣裝置，因為產生邊緣裝置所處理資料的機器也會因而停電。

對於物聯網系統，你通常會希望結合雲端和邊緣運算，按照系統、客戶和維護人員的需要，善用各項服務。

## Azure IoT Edge

![Azure IoT Edge 標誌](../../../../../translated_images/zh-HK/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge 是一項服務，可協助你將工作負載從雲端移到邊緣裝置。你可以將裝置設定為邊緣裝置，然後從雲端將程式碼部署到該裝置。這讓你可以結合雲端和邊緣裝置的功能。

> 🎓 <em>工作負載</em> 是指任何執行某類工作的服務，例如 AI 模型、應用程式或無伺服器函式。

例如，你可以在雲端訓練影像分類器，然後從雲端將它部署到邊緣裝置。你的物聯網裝置接着會將影像傳送到邊緣裝置進行分類，而不是透過互聯網傳送影像。如果你需要部署模型的新版本，可以在雲端訓練模型，再使用 IoT Edge 將邊緣裝置上的模型更新至新版本。

> 🎓 部署到 IoT Edge 的軟件稱為 <em>模組</em>. IoT Edge 預設會執行與 IoT Hub 通訊的模組，例如 `edgeAgent` 和 `edgeHub` 模組。部署影像分類器時，它會以額外模組的形式部署。

IoT Edge 已整合到 IoT Hub，因此你可以使用管理物聯網裝置的同一項服務管理邊緣裝置，並享有相同的安全性。

IoT Edge 會從 <em>容器</em> 執行程式碼。容器是獨立執行、與電腦上其他應用程式隔離的應用程式。容器執行時，就像是在你的電腦內運作的另一部獨立電腦，擁有自己的軟件、服務和應用程式。除非你選擇與容器分享資料夾等項目，否則容器大多無法存取電腦上的任何內容。容器會透過開啟的連接埠提供服務，你可以連線至該連接埠，或將其開放給網絡使用。

![將網頁要求重新導向至容器](../../../../../translated_images/zh-HK/container-web-browser.4ee81dd4f0d8838c.webp)

例如，你可以讓容器在連接埠 80（預設的 HTTP 連接埠）上執行網站，然後也可以在電腦的連接埠 80 上公開該網站。

✅ 做些資料搜集：進一步了解容器和 Docker 或 Moby 等服務。

你可以使用 Custom Vision 下載影像分類器，並將它們部署為容器，直接在裝置上執行或透過 IoT Edge 部署。容器執行後，可以使用與雲端版本相同的 REST API 存取，只需將端點指向執行容器的邊緣裝置即可。

## 註冊 IoT Edge 裝置

若要使用 IoT Edge 裝置，必須先在 IoT Hub 中註冊。

### 工作 — 註冊 IoT Edge 裝置

1. 在 `fruit-quality-detector` 資源群組中建立 IoT Hub。為它設定一個以 `fruit-quality-detector`.

1. 為基礎的獨特名稱。在 IoT Hub 中註冊名為 `fruit-quality-detector-edge` 的 IoT Edge 裝置。執行此操作的命令與註冊非邊緣裝置的命令相似，但需要傳入 `--edge-enabled` 旗標。

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 換成 IoT Hub 的名稱。

1. 使用以下命令取得裝置的連接字串：

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 換成 IoT Hub 的名稱。

    Take a copy of the connection string that is shown in the output.

## 設定 IoT Edge 裝置

在 IoT Hub 中建立邊緣裝置註冊項目後，便可以設定邊緣裝置。

### 工作 — 安裝並啟動 IoT Edge Runtime

**IoT Edge Runtime 只會執行 Linux 容器。.** 它可在 Linux 上執行，亦可透過 Linux 虛擬機器在 Windows 上執行。

* 如果你使用 Raspberry Pi 作為物聯網裝置，它會執行受支援的 Linux 版本，並可執行 IoT Edge Runtime。請按照 [Microsoft 文件中的「安裝適用於 Linux 的 Azure IoT Edge」指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 安裝 IoT Edge 並設定連接字串。

    > 💁 請記住，Raspberry Pi OS 是 Debian Linux 的一個版本。

* 如果你使用的不是 Raspberry Pi，但有一部 Linux 電腦，便可以在該電腦上執行 IoT Edge Runtime。請按照 [Microsoft 文件中的「安裝適用於 Linux 的 Azure IoT Edge」指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 安裝 IoT Edge 並設定連接字串。

<em> 如果你使用 Windows，可以按照 [Microsoft 文件中「將第一個 IoT Edge 模組部署到 Windows 裝置」快速入門的「安裝並啟動 IoT Edge Runtime」部分](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)安裝 Linux 虛擬機器上的 IoT Edge Runtime。到達 </em>部署模組* 部分時即可停止。

* 如果你使用 macOS，可以在雲端建立一部虛擬機器 (VM) 作為 IoT Edge 裝置使用。這些是你可以在雲端建立並透過互聯網存取的電腦。你可以建立一部已安裝 IoT Edge 的 Linux VM。請按照 [建立執行 IoT Edge 的虛擬機器指南](vm-iotedge.md) 中的指示操作。

## 匯出模型

若要在邊緣裝置上執行分類器，必須先從 Custom Vision 匯出。Custom Vision 可以產生兩種類型的模型：標準模型和精簡模型。精簡模型會運用不同技術縮小模型，令模型足夠小，可以下載並部署到物聯網裝置上。

建立影像分類器時，你使用了 *Food* 網域，這個模型版本已針對食物影像的訓練作出最佳化。在 Custom Vision 中，你可以更改專案的網域，並使用訓練資料以新網域訓練新模型。Custom Vision 支援的所有網域均提供標準和精簡版本。

### 工作 — 使用 Food (compact) 網域訓練模型

1. 前往 Custom Vision 入口網站 [CustomVision.ai](https://customvision.ai) ，如果尚未登入，請先登入。然後開啟你的 `fruit-quality-detector` 專案。

1. 選取 <strong>設定</strong> 按鈕 (（⚙ 圖示）)

1. 在 <em>網域</em> 清單中，選取 *Food (compact)*

1. 在 <em>匯出功能</em>, 確保 *基本平台 (Tensorflow、CoreML、ONNX 等)* 已選取。

1. 在「設定」頁面底部，選取 <strong>儲存變更</strong>.

1. 使用 <strong>訓練</strong> 按鈕重新訓練模型，並選取 <em>快速訓練</em>.

### 工作 - 匯出模型

模型訓練完成後，便需要將其匯出為容器。

1. 選取 <strong>效能</strong> 索引標籤，然後找出使用精簡網域訓練的最新反覆項目。

1. 選取 <strong>匯出</strong> 按鈕。

1. 選取 **DockerFile**, 然後選擇符合邊緣裝置的版本：

    * 如果你在 Linux 電腦、Windows 電腦或虛擬機器上執行 IoT Edge，請選取 *Linux* 版本。
    * 如果你在 Raspberry Pi 上執行 IoT Edge，請選取 *ARM (Raspberry Pi 3)* 版本。

    > 🎓 Docker 是其中一種最流行的容器管理工具，而 DockerFile 則是一組有關如何設定容器的指示。

1. 選取 <strong>匯出</strong> 以讓 Custom Vision 建立相關檔案，然後 <strong>下載</strong> 以 ZIP 檔案下載。

1. 將檔案儲存到電腦，然後解壓縮資料夾。

## 準備容器以供部署

![容器會先建置，再推送至容器登錄，然後使用 IoT Edge 從容器登錄部署到邊緣裝置](../../../../../translated_images/zh-HK/container-edge-flow.c246050dd60ceefd.webp)

下載模型後，需要將其建置成容器，再推送到容器登錄；容器登錄是用來儲存容器的線上位置。IoT Edge 接着便可以從登錄下載容器，並推送到你的裝置。

![Azure Container Registry 標誌](../../../../../translated_images/zh-HK/azure-container-registry-logo.09494206991d4b29.webp)

本課程會使用 Azure Container Registry 作為容器登錄。這並非免費服務，因此為了節省費用，請確保在完成後 [清理你的專案](../../../clean-up.md) 。

> 💁 你可以在 [Azure Container Registry 定價頁面](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### 工作 - 安裝 Docker

若要建置及部署分類器，你可能需要安裝 [Docker](https://www.docker.com/).

只有在你打算從與安裝 IoT Edge 不同的裝置建置容器時，才需要執行此步驟；安裝 IoT Edge 時，系統會為你安裝 Docker。

1. 如果你在與 IoT Edge 裝置不同的裝置上建置 Docker 容器，請按照 [Docker 安裝頁面](https://www.docker.com/products/docker-desktop) 上的 Docker 安裝指示安裝 Docker Desktop 或 Docker 引擎。安裝後請確保 Docker 正在執行。

### 工作 - 建立容器登錄資源

1. 在終端機或命令提示字元中執行以下命令，以建立 Azure Container Registry 資源：

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    將 `<Container registry name>` 取代為容器登錄的唯一名稱，只能使用字母和數字。請以 `fruitqualitydetector`為基礎設定名稱。此名稱會成為存取容器登錄的 URL 一部分，因此必須在全球範圍內唯一。

1. 使用以下命令登入 Azure Container Registry：

    ```sh
    az acr login --name <Container registry name>
    ```

    將 `<Container registry name>` 取代為你用於容器登錄的名稱。

1. 使用以下命令將容器登錄設為管理員模式，以便產生密碼：

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    將 `<Container registry name>` 取代為你用於容器登錄的名稱。

1. 使用以下命令為容器登錄產生密碼：

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    將 `<Container registry name>` 取代為你用於容器登錄的名稱。

    Take a copy of the value of `PASSWORD`, as you will need this later.

### 工作 - 建置容器

你從 Custom Vision 下載的檔案包含 DockerFile，其中載有如何建置容器的指示，以及會在容器內執行的應用程式程式碼，用來裝載自訂視覺模型，並提供可呼叫該模型的 REST API。你可以使用 Docker 根據 DockerFile 建置已加上標籤的容器，然後將其推送到容器登錄。

> 🎓 容器會獲派標籤，以指定其名稱和版本。需要更新容器時，你可以使用相同標籤建置較新版本。

1. 開啟終端機或命令提示字元，並前往從 Custom Vision 下載後解壓縮的模型資料夾。

1. 執行以下命令以建置映像並加上標籤：

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    將 `<platform>` 取代為此容器要執行的平台。如果你在 Raspberry Pi 上執行 IoT Edge，請將此值設為 `linux/armhf`，否則請設為 `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### 工作 - 將容器推送到容器登錄

1. 使用以下命令將容器推送到容器登錄：

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    將 `<Container registry name>` 取代為你用於容器登錄的名稱。

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. 若要確認推送成功，可以使用以下命令列出登錄中的容器：

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    將 `<Container registry name>` 取代為你用於容器登錄的名稱。

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    你會在輸出中看到所列出的分類器。

## 部署容器

現在可以將容器部署到 IoT Edge 裝置。若要部署，你需要定義部署資訊清單，即列出要部署到邊緣裝置的模組的 JSON 文件。

### 工作 - 建立部署資訊清單

1. 建立一個名為 `deployment.json` 的新檔案，並儲存在電腦上的任意位置。

1. 將以下內容加入此檔案：

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 你可以在 [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) 資料夾中找到此檔案。

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. 在包含部署資訊清單的資料夾中，執行以下命令：

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    將 `<hub_name>` 取代為 IoT Hub 的名稱。

    The image classifier module will be deployed to your edge device.

### 工作 - 確認分類器正在執行

1. 連接至 IoT Edge 裝置：

    * 如果你使用 Raspberry Pi 執行 IoT Edge，可以在終端機透過 SSH 連接，或在 VS Code 中使用遠端 SSH 工作階段連接
    * 如果你在 Windows 上的 Linux 容器中執行 IoT Edge，請按照 [確認設定成功指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) 中的步驟連接至 IoT Edge 裝置。
    * 如果你在虛擬機器上執行 IoT Edge，可以使用建立虛擬機器時設定的 `adminUsername` 和 `password` ，並使用 IP 位址或 DNS 名稱透過 SSH 連接至該電腦：

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        或者：

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        系統提示時輸入密碼

1. 連接後，執行以下命令以取得 IoT Edge 模組清單：

    ```sh
    iotedge list
    ```

    > 💁 你可能需要使用 `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. 使用以下命令檢查影像分類器模組的記錄：

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 你可能需要使用 `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### 工作 - 測試影像分類器

1. 你可以使用執行 IoT Edge 代理程式的電腦的 IP 位址或主機名稱，以 CURL 測試影像分類器。找出 IP 位址：

    * 如果你使用 IoT Edge 所在的同一部電腦，可以使用 `localhost` 作為主機名稱。
    * 如果你使用虛擬機器，可以使用虛擬機器的 IP 位址或 DNS 名稱
    * 否則，你可以取得執行 IoT Edge 的電腦的 IP 位址：
      * 在 Windows 10 上，請參閱 [尋找 IP 位址指南](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * 在 macOS 上，請參閱 [如何在 Mac 上尋找 IP 位址指南](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * 在 Linux 上，請參閱 [如何在 Linux 中尋找 IP 位址指南](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. 你可以使用以下 curl 命令，以本機檔案測試容器：

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    將 `<IP address or name>` 取代為執行 IoT Edge 的電腦的 IP 位址或主機名稱。將 `<file_Name>` 取代為要測試的檔案名稱。

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 這裏不需要提供預測金鑰，因為此處並未使用 Azure 資源。相反，安全性會根據內部安全需求在內部網絡上設定，而不是依賴公用端點和 API 金鑰。

## 使用 IoT Edge 裝置

現在影像分類器已部署到 IoT Edge 裝置，你可以從 IoT 裝置使用它。

### 工作 - 使用 IoT Edge 裝置

按照相關指南，使用 IoT Edge 分類器分類影像：

* [Arduino - Wio Terminal](wio-terminal.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer.md)

### 重新訓練模型

在 IoT Edge 上執行影像分類器的其中一個缺點，是它們不會連接到 Custom Vision 專案。如果你查看 Custom Vision 中的 <strong>預測</strong> 索引標籤，便不會看到使用 Edge 分類器分類的影像。

這是預期行為 - 影像不會傳送到雲端進行分類，因此不會在雲端中提供。使用 IoT Edge 的其中一個好處是保障私隱，確保影像不會離開你的網絡；另一個好處是能夠離線工作，因此裝置沒有網絡連線時，也不需要依賴上載影像。缺點是改善模型會較困難 - 你需要另行實作影像儲存方式，以便手動重新分類影像，從而改善及重新訓練影像分類器。

✅ 想想有哪些方法可以上載影像，以重新訓練分類器。

---

## 🚀 挑戰

在邊緣裝置上執行 AI 模型可能比在雲端快，因為網絡傳輸距離較短。但也可能較慢，因為執行模型的硬件未必如雲端般強大。

進行一些測試，比較呼叫邊緣裝置與呼叫雲端的速度，看看哪一種較快或較慢。想想造成差異或沒有差異的原因。研究如何使用專用硬件，提升在邊緣裝置上執行 AI 模型的速度。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## 檢視及自學

* 在以下頁面深入了解容器： [維基百科上的作業系統層級虛擬化頁面](https://wikipedia.org/wiki/OS-level_virtualization)
* 在以下文章中深入了解邊緣運算，尤其是 5G 如何協助擴展邊緣運算： [NetworkWorld 上的「甚麼是邊緣運算，以及它為何重要？」文章](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* 觀看以下內容，進一步了解如何在 IoT Edge 中執行 AI 服務： [Microsoft Channel9 Learn Live 節目中，了解如何在 Edge 上使用 Azure IoT Edge 的預先建置 AI 服務進行語言偵測](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## 作業

[在邊緣裝置上執行其他服務](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->