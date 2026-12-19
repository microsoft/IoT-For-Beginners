# 在邊緣裝置上執行水果探測器

![本課程的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-17.bc333c3c35ba8e42.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。按一下圖片以檢視較大版本。

這段影片概述如何在 IoT 裝置上執行影像分類器，這正是本課程涵蓋的主題。

[![Azure IoT Edge 上的 Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## 簡介

在上一課中，你使用影像分類器將成熟和未成熟的水果分類，並透過互聯網將 IoT 裝置上的相機拍攝的影像傳送到雲端服務。這些呼叫需要時間、會產生費用，而且視乎你使用的影像資料類型，亦可能涉及私隱問題。

在本課中，你將了解如何在邊緣裝置上執行機器學習 (ML) 模型——在你自己的網絡上運作的 IoT 裝置上執行，而非在雲端執行。你將了解邊緣運算相對於雲端運算的優點和缺點、如何將 AI 模型部署到邊緣裝置，以及如何從 IoT 裝置存取模型。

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

邊緣運算是指讓電腦盡可能靠近 IoT 資料的產生位置來處理資料。這些處理工作不在雲端進行，而是移至雲端邊緣——即你的內部網絡。

![架構圖，顯示雲端中的互聯網服務，以及本地網絡上的 IoT 裝置](../../../../../translated_images/zh-MO/cloud-without-edge.b4da641f6022c95e.webp)

在之前的課程中，你使用裝置收集資料並將資料傳送到雲端進行分析，並在雲端執行無伺服器函式或 AI 模型。

![架構圖，顯示本地網絡上的 IoT 裝置連接至邊緣裝置，而邊緣裝置則連接至雲端](../../../../../translated_images/zh-MO/cloud-with-edge.1e26462c62c126fe.webp)

邊緣運算是指將部分雲端服務從雲端移至與 IoT 裝置位於同一網絡的電腦上，只有在需要時才與雲端通訊。例如，你可以在邊緣裝置上執行 AI 模型，以分析水果是否成熟，並只將分析結果傳回雲端，例如成熟水果與未成熟水果的數量。

✅ 想一想你迄今建構的 IoT 應用程式。當中哪些部分可以移至邊緣裝置？

### 優點

邊緣運算的優點包括：

1. <strong>速度</strong> ——邊緣運算非常適合對時間敏感的資料，因為相關操作會在與裝置相同的網絡上執行，而非透過互聯網發出呼叫。這樣可提高速度，因為內部網絡的速度可以遠高於互聯網連線，而且資料需要傳輸的距離短得多。

    > 💁 雖然互聯網連線使用光纖線纜，讓資料能以光速傳輸，但資料傳送到世界各地的雲端服務供應商仍需時間。例如，若你從歐洲向美國的雲端服務傳送資料，資料至少需要 28ms 才能透過光纖線纜橫越大西洋；這還未計算資料傳送至跨大西洋光纖線纜、由電訊號轉換為光訊號並在另一端轉回電訊號，以及從光纖線纜傳送至雲端服務供應商所需的時間。

    邊緣運算亦可減少網絡流量，降低因互聯網連線的有限頻寬出現擠塞而令資料傳輸變慢的風險。

1. <strong>可在偏遠地區使用</strong> ——當連線有限、沒有連線，或持續使用連線的成本過高時，邊緣運算仍可運作。例如，在基礎設施有限的人道救援災區工作，或在發展中國家工作時。

1. <strong>成本較低</strong> ——在邊緣裝置上執行資料收集、儲存、分析及觸發操作，可減少雲端服務的使用量，從而降低 IoT 應用程式的整體成本。近年，專為邊緣運算設計的裝置日漸普及，例如 NVIDIA 的 AI 加速器板 [NVIDIA 的 Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)，它能使用以 GPU 為基礎的硬件在價格低於 US$100 的裝置上執行 AI 工作負載。$100.

1. <strong>私隱和安全性</strong> ——使用邊緣運算時，資料會保留在你的網絡內，不會上載到雲端。這通常較適合敏感資料和個人識別資料，尤其是因為資料在分析後不必儲存，大大降低了資料外洩的風險。例子包括醫療資料和閉路電視畫面。

1. <strong>處理不安全的裝置</strong> ——如果你有存在已知安全漏洞、而且不想直接連接至網絡或互聯網的裝置，可以將它們連接至另一個網絡，並透過 IoT Edge 閘道裝置連接。這部邊緣裝置亦可連接至你的更大範圍網絡或互聯網，並管理雙向資料流。

1. <strong>支援不相容的裝置</strong> ——如果你有無法連接至 IoT Hub 的裝置，例如只能使用 HTTP 連線，或只能透過 Bluetooth 連接的裝置，可以使用 IoT Edge 裝置作為閘道裝置，將訊息轉發至 IoT Hub。

✅ 做些資料搜集：邊緣運算還可能有哪些其他優點？

### 缺點

邊緣運算也有缺點，在某些情況下雲端可能是較佳選擇：

1. <strong>擴展性和靈活性</strong> ——雲端運算可即時因應網絡和資料需求，增加或減少伺服器及其他資源。若要增加邊緣電腦，則需要手動新增更多裝置。

1. <strong>可靠性和復原能力</strong> ——雲端運算通常會在多個地點提供多部伺服器，以作冗餘和災難復原。若要在邊緣裝置上達到相同程度的冗餘，則需要大量投資和許多設定工作。

1. <strong>維護</strong> ——雲端服務供應商會負責系統維護和更新。

✅ 做些資料搜集：邊緣運算還可能有哪些其他缺點？

這些缺點其實正好與使用雲端的優點相反——你必須自行建構和管理這些裝置，而非依靠雲端服務供應商的專業知識和規模。

邊緣運算的特性本身可降低部分風險。例如，如果你有一部邊緣裝置在工廠內收集機器資料，就不必考慮某些災難復原情況。如果工廠停電，你便不需要備用邊緣裝置，因為產生資料的機器，以及處理這些資料的邊緣裝置，都會同時斷電。

對於 IoT 系統，你通常會希望結合雲端和邊緣運算，按系統、客戶和維護人員的需要運用各項服務。

## Azure IoT Edge

![Azure IoT Edge 標誌](../../../../../translated_images/zh-MO/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge 是一項服務，可協助你將工作負載從雲端移至邊緣。你可以將裝置設定為邊緣裝置，並從雲端將程式碼部署到該邊緣裝置。這讓你可以結合雲端和邊緣的功能。

> 🎓 <em>工作負載</em> 是指任何執行某類工作的服務，例如 AI 模型、應用程式或無伺服器函式。

例如，你可以在雲端訓練影像分類器，然後從雲端將它部署到邊緣裝置。你的 IoT 裝置之後會將影像傳送到邊緣裝置進行分類，而非透過互聯網傳送影像。如果你需要部署模型的新版本，可以在雲端訓練模型，然後使用 IoT Edge 將邊緣裝置上的模型更新至新版本。

> 🎓 部署到 IoT Edge 的軟件稱為 <em>模組</em>. IoT Edge 預設會執行與 IoT Hub 通訊的模組，例如 `edgeAgent` 和 `edgeHub` 模組。部署影像分類器時，它會作為額外模組部署。

IoT Edge 已整合至 IoT Hub，因此你可以使用管理 IoT 裝置的同一項服務來管理邊緣裝置，並享有相同級別的安全性。

IoT Edge 會執行來自 <em>容器</em> 的程式碼——容器是獨立執行、與電腦上的其他應用程式隔離的應用程式。執行容器時，它就像是在你的電腦內運作的一部獨立電腦，擁有自己的軟件、服務和應用程式。除非你選擇與容器共用資料夾等項目，否則容器大多無法存取電腦上的任何內容。容器會透過開放連接埠提供服務，你可以連接該連接埠，或將它開放至你的網絡。

![網頁請求被重新導向至容器](../../../../../translated_images/zh-MO/container-web-browser.4ee81dd4f0d8838c.webp)

例如，你可以在容器中執行一個使用連接埠 80（預設 HTTP 連接埠）的網站，然後亦可以在電腦上透過連接埠 80 開放該網站。

✅ 做些資料搜集：了解容器，以及 Docker 或 Moby 等服務。

你可以使用 Custom Vision 下載影像分類器，並將它們部署為容器，直接在裝置上執行，或透過 IoT Edge 部署。它們在容器內執行後，可以使用與雲端版本相同的 REST API 存取，但端點會指向執行該容器的邊緣裝置。

## 註冊 IoT Edge 裝置

若要使用 IoT Edge 裝置，必須先在 IoT Hub 中註冊。

### 工作——註冊 IoT Edge 裝置

1. 在 `fruit-quality-detector` 資源群組中建立 IoT Hub。為它設定一個以 `fruit-quality-detector`.

1. 為基礎的唯一名稱。在 IoT Hub 中註冊名為 `fruit-quality-detector-edge` 的 IoT Edge 裝置。所用指令與註冊非邊緣裝置的指令相似，但要傳入 `--edge-enabled` 旗標。

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你的 IoT Hub 名稱。

1. 使用以下指令取得裝置的連線字串：

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你的 IoT Hub 名稱。

    Take a copy of the connection string that is shown in the output.

## 設定 IoT Edge 裝置

在 IoT Hub 中建立邊緣裝置註冊項目後，就可以設定邊緣裝置。

### 工作——安裝並啟動 IoT Edge Runtime

**IoT Edge runtime 只會執行 Linux 容器.** 它可以在 Linux 上執行，亦可以在 Windows 上使用 Linux 虛擬機器執行。

* 如果你使用 Raspberry Pi 作為 IoT 裝置，它會執行受支援的 Linux 版本，並可託管 IoT Edge runtime。請按照 [Microsoft 文件中的安裝 Linux 版 Azure IoT Edge 指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 安裝 IoT Edge 並設定連線字串。

    > 💁 請記住，Raspberry Pi OS 是 Debian Linux 的一個版本。

* 如果你沒有使用 Raspberry Pi，但有一部 Linux 電腦，便可以在該電腦上執行 IoT Edge runtime。請按照 [Microsoft 文件中的安裝 Linux 版 Azure IoT Edge 指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 安裝 IoT Edge 並設定連線字串。

<em> 如果你使用 Windows，可以按照 [Microsoft 文件中「將第一個 IoT Edge 模組部署至 Windows 裝置快速入門」的「安裝並啟動 IoT Edge runtime」部分](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)安裝 Linux 虛擬機器中的 IoT Edge runtime。到達 </em>部署模組* 部分時即可停止。

* 如果你使用 macOS，可以在雲端建立一部虛擬機器 (VM) ，用作 IoT Edge 裝置。這些是你可以在雲端建立並透過互聯網存取的電腦。你可以建立一部已安裝 IoT Edge 的 Linux VM。請按照 [建立執行 IoT Edge 的虛擬機器指南](vm-iotedge.md) 中的指示操作。

## 匯出模型

若要在邊緣裝置上執行分類器，必須先從 Custom Vision 匯出。Custom Vision 可以產生兩種模型——標準模型和精簡模型。精簡模型使用各種技術縮小模型的大小，令模型小得足以下載並部署至 IoT 裝置。

建立影像分類器時，你使用了 *Food* 網域，這是經過最佳化、適合使用食品影像進行訓練的模型版本。在 Custom Vision 中，你可以更改專案的網域，並使用訓練資料以新網域訓練新模型。Custom Vision 支援的所有網域均有標準和精簡版本。

### 工作——使用 Food (精簡) 網域訓練模型

1. 前往 Custom Vision 入口網站： [CustomVision.ai](https://customvision.ai) ；如果尚未登入，請登入。然後開啟你的 `fruit-quality-detector` 專案。

1. 選擇 <strong>設定</strong> 按鈕 (⚙ 圖示)

1. 在 <em>網域</em> 清單中，選擇 *Food (精簡)*

1. 在 <em>匯出功能</em>, 確保 *基本平台 (Tensorflow、CoreML、ONNX 等)* 已選取。

1. 在「設定」頁面底部，選取 <strong>儲存變更</strong>.

1. 使用 <strong>訓練</strong> 按鈕重新訓練模型，並選取 <em>快速訓練</em>.

### 任務 - 匯出模型

模型訓練完成後，需要將其匯出為容器。

1. 選取 <strong>效能</strong> 索引標籤，並找出使用精簡網域訓練的最新反覆項目。

1. 選取 <strong>匯出</strong> 按鈕。

1. 選取 **DockerFile**, 然後選擇符合邊緣裝置的版本：

    * 如果你在 Linux 電腦、Windows 電腦或虛擬機器上執行 IoT Edge，請選取 *Linux* 版本。
    * 如果你在 Raspberry Pi 上執行 IoT Edge，請選取 *ARM (Raspberry Pi 3)* 版本。

    > 🎓 Docker 是最常用的容器管理工具之一，而 DockerFile 是一組有關如何設定容器的指示。

1. 選取 <strong>匯出</strong> 以讓 Custom Vision 建立所需的檔案，然後 <strong>下載</strong> 以 ZIP 檔案下載這些檔案。

1. 將檔案儲存到電腦，然後解壓縮資料夾。

## 準備容器以供部署

![容器會先建置，再推送至容器登錄，然後使用 IoT Edge 從容器登錄部署到邊緣裝置](../../../../../translated_images/zh-MO/container-edge-flow.c246050dd60ceefd.webp)

下載模型後，需要將其建置成容器，再推送至容器登錄，也就是可供你儲存容器的線上位置。然後 IoT Edge 就可以從登錄下載容器，並推送到你的裝置。

![Azure Container Registry 標誌](../../../../../translated_images/zh-MO/azure-container-registry-logo.09494206991d4b29.webp)

本課程將使用 Azure Container Registry 作為容器登錄。這項服務並非免費，因此為了節省費用，請確保在完成後 [清理你的專案](../../../clean-up.md) 。

> 💁 你可以在 [Azure Container Registry 定價頁面](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### 任務 - 安裝 Docker

要建置及部署分類器，你可能需要安裝 [Docker](https://www.docker.com/).

只有在你計劃使用與安裝 IoT Edge 不同的裝置來建置容器時，才需要這樣做；安裝 IoT Edge 時，Docker 已隨之安裝。

1. 如果你在與 IoT Edge 裝置不同的裝置上建置 Docker 容器，請按照 [Docker 安裝頁面](https://www.docker.com/products/docker-desktop) 上的 Docker 安裝指示，安裝 Docker Desktop 或 Docker 引擎。安裝後，請確保 Docker 正在執行。

### 任務 - 建立容器登錄資源

1. 在終端機或命令提示字元中執行以下命令，以建立 Azure Container Registry 資源：

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為容器登錄的唯一名稱，且只使用英文字母和數字。名稱可 `fruitqualitydetector`為此名稱的一部分。這個名稱會成為存取容器登錄的 URL 一部分，因此必須在全球範圍內唯一。

1. 使用以下命令登入 Azure Container Registry：

    ```sh
    az acr login --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為你為容器登錄所使用的名稱。

1. 使用以下命令將容器登錄設為管理員模式，以便產生密碼：

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為你為容器登錄所使用的名稱。

1. 使用以下命令為容器登錄產生密碼：

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為你為容器登錄所使用的名稱。

    Take a copy of the value of `PASSWORD`, as you will need this later.

### 任務 - 建置容器

你從 Custom Vision 下載的是一個 DockerFile，其中包含如何建置容器的指示，以及將在容器內執行的應用程式程式碼，用來託管自訂視覺模型並提供可供呼叫的 REST API。你可以使用 Docker 從 DockerFile 建置帶有標籤的容器，然後將其推送至容器登錄。

> 🎓 容器會獲配一個用來表示其名稱和版本的標籤。需要更新容器時，你可以使用相同的標籤建置容器，但指定較新的版本。

1. 開啟終端機或命令提示字元，並前往從 Custom Vision 下載後解壓縮的模型資料夾。

1. 執行以下命令以建置映像並加上標籤：

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    將 `<platform>` 替換為此容器將執行的平台。如果你在 Raspberry Pi 上執行 IoT Edge，請將此項設為 `linux/armhf`；否則請將此項設為 `linux/amd64`.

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

### 任務 - 將容器推送至容器登錄

1. 使用以下命令將容器推送至容器登錄：

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    將 `<Container registry name>` 替換為你為容器登錄所使用的名稱。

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

    將 `<Container registry name>` 替換為你為容器登錄所使用的名稱。

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    你會在輸出中看到列出的分類器。

## 部署容器

現在可以將容器部署到 IoT Edge 裝置。若要部署，你需要定義部署資訊清單，也就是列出將部署到邊緣裝置之模組的 JSON 文件。

### 任務 - 建立部署資訊清單

1. 建立一個名為 `deployment.json` 的新檔案，並將其存放在電腦上的某個位置。

1. 在此檔案中加入以下內容：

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

    將 `<hub_name>` 替換為你的 IoT Hub 名稱。

    The image classifier module will be deployed to your edge device.

### 任務 - 確認分類器正在執行

1. 連線至 IoT Edge 裝置：

    * 如果你使用 Raspberry Pi 執行 IoT Edge，可以在終端機中使用 SSH 連線，或透過 VS Code 中的遠端 SSH 工作階段連線
    * 如果你在 Windows 上的 Linux 容器中執行 IoT Edge，請按照 [確認設定成功指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) 中的步驟連線至 IoT Edge 裝置。
    * 如果你在虛擬機器上執行 IoT Edge，可以使用建立 VM 時設定的 `adminUsername` 和 `password` 透過 SSH 登入該電腦，並使用 IP 位址或 DNS 名稱：

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        或：

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        在系統提示時輸入密碼

1. 連線後，執行以下命令以取得 IoT Edge 模組清單：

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

1. 使用以下命令檢查 Image classifier 模組的記錄：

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

### 任務 - 測試影像分類器

1. 你可以使用執行 IoT Edge 代理程式之電腦的 IP 位址或主機名稱，以 CURL 測試影像分類器。找出 IP 位址：

    * 如果你正在執行 IoT Edge 的同一部電腦上操作，可以使用 `localhost` 作為主機名稱。
    * 如果你使用 VM，可以使用 VM 的 IP 位址或 DNS 名稱
    * 否則，你可以取得執行 IoT Edge 的電腦 IP 位址：
      * 在 Windows 10 上，請按照 [尋找你的 IP 位址指南](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * 在 macOS 上，請按照 [如何在 Mac 上尋找 IP 位址指南](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * 在 Linux 上，請參閱 [如何在 Linux 中尋找 IP 位址指南](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. 你可以執行以下 curl 命令，使用本機檔案測試容器：

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    將 `<IP address or name>` 替換為執行 IoT Edge 的電腦 IP 位址或主機名稱。將 `<file_Name>` 替換為要測試的檔案名稱。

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

    > 💁 這裡不需要提供預測金鑰，因為這並未使用 Azure 資源。相反地，應根據內部安全需求在內部網絡上設定安全性，而非依賴公開端點和 API 金鑰。

## 使用 IoT Edge 裝置

現在，影像分類器已部署到 IoT Edge 裝置，你可以從 IoT 裝置使用它。

### 任務 - 使用 IoT Edge 裝置

按照相關指南，使用 IoT Edge 分類器分類影像：

* [Arduino - Wio Terminal](wio-terminal.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer.md)

### 重新訓練模型

在 IoT Edge 上執行影像分類器的一個缺點是，它們並未連線到你的 Custom Vision 專案。如果你查看 Custom Vision 中的 <strong>預測</strong> 索引標籤，將不會看到使用以 Edge 為基礎的分類器分類的影像。

這是預期中的行為：影像不會傳送到雲端進行分類，因此不會在雲端中提供。使用 IoT Edge 的其中一項優點是保障私隱，確保影像不會離開你的網絡；另一項優點是可以離線操作，因此裝置沒有網絡連線時也不必依賴上載影像。缺點是改善模型會較困難：你需要另行實作儲存影像的方法，以便手動重新分類影像，從而改善並重新訓練影像分類器。

✅ 想一想有哪些方法可以上載影像，以重新訓練分類器。

---

## 🚀 挑戰

在邊緣裝置上執行 AI 模型可能比在雲端快，因為網絡傳輸距離較短。另一方面，速度也可能較慢，因為執行模型的硬件可能不及雲端強大。

進行計時，並比較呼叫邊緣裝置與呼叫雲端，哪一種較快或較慢。想一想造成差異或沒有差異的原因。研究使用專用硬件在邊緣更快執行 AI 模型的方法。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## 檢閱及自學

* 在以下頁面閱讀更多有關容器的內容： [Wikipedia 上的作業系統層級虛擬化頁面](https://wikipedia.org/wiki/OS-level_virtualization)
* 在以下文章中深入了解邊緣運算，特別是 5G 如何協助拓展邊緣運算： [NetworkWorld 上的「甚麼是邊緣運算，以及它為何重要？」文章](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* 觀看以下影片，進一步了解在 IoT Edge 中執行 AI 服務： [Microsoft Channel9 的 Learn Live 節目：了解如何在 Edge 上使用預先建置的 AI 服務進行語言偵測](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## 作業

[在邊緣執行其他服務](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->