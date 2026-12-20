# 在邊緣裝置上執行水果偵測器

![本課程概覽的速寫筆記](../../../../../translated_images/zh-TW/lesson-17.bc333c3c35ba8e42.webp)

> 速寫筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可查看較大版本。

這部影片概述如何在 IoT 裝置上執行影像分類器，這也是本課程的主題。

[![Azure IoT Edge 上的 Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## 簡介

在上一課中，您使用影像分類器辨識成熟與未成熟的水果，並透過網際網路將 IoT 裝置上的相機拍攝的影像傳送至雲端服務。這些呼叫需要時間，也會產生費用；此外，視您使用的影像資料類型而定，還可能涉及隱私問題。

在本課程中，您將了解如何在邊緣執行機器學習 (ML) 模型，也就是在您自己的網路中執行的 IoT 裝置上執行，而不是在雲端執行。您將了解邊緣運算相較於雲端運算的優缺點、如何將 AI 模型部署至邊緣，以及如何從 IoT 裝置存取模型。

本課程將涵蓋：

* [邊緣運算](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [註冊 IoT Edge 裝置](#register-an-iot-edge-device)
* [設定 IoT Edge 裝置](#set-up-an-iot-edge-device)
* [匯出模型](#export-your-model)
* [準備容器以進行部署](#prepare-your-container-for-deployment)
* [部署容器](#deploy-your-container)
* [使用 IoT Edge 裝置](#use-your-iot-edge-device)

## 邊緣運算

邊緣運算是指讓電腦盡可能靠近 IoT 資料的產生位置來處理資料。這項處理不在雲端進行，而是移至雲端邊緣，也就是您的內部網路。

![顯示雲端中的網際網路服務，以及區域網路上 IoT 裝置的架構圖](../../../../../translated_images/zh-TW/cloud-without-edge.b4da641f6022c95e.webp)

在目前為止的課程中，您讓裝置收集資料並傳送至雲端進行分析，並在雲端執行無伺服器函式或 AI 模型。

![顯示區域網路上的 IoT 裝置連線至邊緣裝置，而這些邊緣裝置再連線至雲端的架構圖](../../../../../translated_images/zh-TW/cloud-with-edge.1e26462c62c126fe.webp)

邊緣運算是將部分雲端服務從雲端移至與 IoT 裝置位於同一網路的電腦上，只有在需要時才與雲端通訊。例如，您可以在邊緣裝置上執行 AI 模型，分析水果是否成熟，並只將分析結果傳回雲端，例如成熟與未成熟水果的數量。

✅ 想想目前為止您建置的 IoT 應用程式。當中哪些部分可以移至邊緣？

### 優點

邊緣運算的優點如下：

1. <strong>速度</strong> - 邊緣運算非常適合處理有時效性的資料，因為動作是在與裝置相同的網路上執行，而不必透過網際網路呼叫服務。這能提升速度，因為內部網路的速度遠高於網際網路連線，且資料傳輸距離也短得多。

    > 💁 雖然網際網路連線使用光纖纜線，讓資料能以光速傳輸，但資料傳送至世界各地的雲端服務供應商仍可能需要時間。例如，若您從歐洲將資料傳送至美國的雲端服務，資料至少需要 28 毫秒才能透過光纖纜線跨越大西洋；這還未計入資料傳送至跨大西洋纜線、轉換成光訊號再轉回電訊號，以及從光纖纜線傳送至雲端服務供應商所需的時間。

    邊緣運算也能減少網路流量，降低有限的網際網路連線頻寬因壅塞而拖慢資料傳輸速度的風險。

1. <strong>遠端存取</strong> - 當連線有限、沒有連線，或持續連線的成本過高時，邊緣運算仍可運作。例如，在基礎設施有限的人道救災地區工作，或在發展中國家工作時。

1. <strong>降低成本</strong> - 在邊緣裝置上執行資料收集、儲存、分析及觸發動作，可減少雲端服務的使用量，進而降低 IoT 應用程式的整體成本。近來有愈來愈多專為邊緣運算設計的裝置，例如 AI 加速器板卡 [NVIDIA 的 Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)，可使用 GPU 硬體在價格低於 US$100.

1. <strong>隱私與安全性</strong> - 使用邊緣運算時，資料會留在您的網路中，不會上傳至雲端。對於敏感資料及可識別個人身分的資訊，通常會偏好採用這種方式；尤其是資料分析後不必儲存，可大幅降低資料外洩的風險。醫療資料和安全攝影機影像就是這類資料的例子。

1. <strong>處理安全性不足的裝置</strong> - 如果裝置存在已知的安全性漏洞，而您不希望它們直接連線至您的網路或網際網路，就可以將它們連線至另一個網路，並透過 IoT Edge 閘道裝置連接。這個邊緣裝置也可以連線至您的更大範圍網路或網際網路，並管理資料的雙向傳輸。

1. <strong>支援不相容的裝置</strong> - 如果有些裝置無法連線至 IoT Hub，例如只能透過 HTTP 連線，或只能使用 Bluetooth 連線的裝置，您可以將 IoT Edge 裝置作為閘道裝置，將訊息轉送至 IoT Hub。

✅ 請自行研究：邊緣運算還有哪些其他優點？

### 缺點

邊緣運算也有一些缺點；在這些情況下，雲端可能是較好的選擇：

1. <strong>擴充性與彈性</strong> - 雲端運算可透過即時增加或減少伺服器及其他資源，因應網路和資料需求。若要增加邊緣電腦，則需要手動新增更多裝置。

1. <strong>可靠性與復原能力</strong> - 雲端運算通常會在多個位置提供多台伺服器，以便進行備援和災難復原。若要讓邊緣運算具備相同程度的備援能力，則需要大量投資和許多設定工作。

1. <strong>維護</strong> - 雲端服務供應商會負責系統維護和更新。

✅ 請自行研究：邊緣運算還有哪些其他缺點？

邊緣運算的缺點，基本上正好與使用雲端的優點相反：您必須自行建置和管理這些裝置，而不是仰賴雲端服務供應商的專業知識和規模優勢。

邊緣運算的特性本身就能降低某些風險。例如，如果您在工廠中使用邊緣裝置收集機器資料，就不必考慮某些災難復原情境。如果工廠停電，您就不需要備用的邊緣裝置，因為產生資料的機器也會停電，而邊緣裝置正是用來處理這些資料。

對於 IoT 系統，通常會希望結合雲端與邊緣運算，並依據系統、客戶及維護人員的需求，善用各種服務。

## Azure IoT Edge

![Azure IoT Edge 標誌](../../../../../translated_images/zh-TW/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge 是一項服務，可協助您將工作負載從雲端移至邊緣。您可以將裝置設定為邊緣裝置，然後從雲端將程式碼部署至該裝置。如此一來，您就能結合雲端和邊緣的功能。

> 🎓 <em>工作負載</em> 是指執行某種工作的任何服務，例如 AI 模型、應用程式或無伺服器函式。

例如，您可以在雲端訓練影像分類器，然後從雲端將它部署至邊緣裝置。接著，IoT 裝置會將影像傳送至邊緣裝置進行分類，而不是透過網際網路傳送影像。如果您需要部署模型的新版本，可以在雲端訓練模型，並使用 IoT Edge 將邊緣裝置上的模型更新為新版本。

> 部署至 IoT Edge 的軟體稱為 <em>模組</em>. 根據預設，IoT Edge 會執行與 IoT Hub 通訊的模組，例如 `edgeAgent` 和 `edgeHub` 模組。部署影像分類器時，它會以額外模組的形式部署。

IoT Edge 已整合至 IoT Hub，因此您可以使用管理 IoT 裝置的相同服務來管理邊緣裝置，並享有相同等級的安全性。

IoT Edge 會執行以 <em>容器</em> 形式提供的程式碼。容器是與電腦上的其他應用程式隔離執行的獨立應用程式。容器執行時，就像是在您的電腦中執行的另一台獨立電腦，擁有自己的軟體、服務和應用程式。除非您選擇與容器共用資料夾等項目，否則容器通常無法存取電腦上的任何內容。接著，容器會透過開啟的連接埠公開服務，讓您可以連線至該服務，或將服務公開至您的網路。

![重新導向至容器的 Web 要求](../../../../../translated_images/zh-TW/container-web-browser.4ee81dd4f0d8838c.webp)

例如，您可以在容器中執行網站，並使用連接埠 80（預設的 HTTP 連接埠）；接著，您也可以在電腦上透過連接埠 80 公開網站。

✅ 請自行研究：深入了解容器，以及 Docker 或 Moby 等服務。

您可以使用 Custom Vision 下載影像分類器，並將它們部署為容器；容器可以直接在裝置上執行，也可以透過 IoT Edge 部署。容器執行後，您可以使用與雲端版本相同的 REST API 存取它們，只要將端點指向執行容器的邊緣裝置即可。

## 註冊 IoT Edge 裝置

若要使用 IoT Edge 裝置，必須先在 IoT Hub 中註冊。

### 工作 - 註冊 IoT Edge 裝置

1. 在 `fruit-quality-detector` 資源群組中建立 IoT Hub，並以 `fruit-quality-detector`.

1. 為基礎，為它取一個唯一名稱。在 IoT Hub 中註冊名為 `fruit-quality-detector-edge` 的 IoT Edge 裝置。執行此操作的命令與註冊非邊緣裝置時所用的命令類似，但要加入 `--edge-enabled` 旗標。

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為 IoT Hub 的名稱。

1. 使用以下命令取得裝置的連接字串：

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為 IoT Hub 的名稱。

    Take a copy of the connection string that is shown in the output.

## 設定 IoT Edge 裝置

在 IoT Hub 中建立邊緣裝置註冊項目後，就可以設定邊緣裝置。

### 工作 - 安裝並啟動 IoT Edge 執行階段

**IoT Edge 執行階段只會執行 Linux 容器.** 它可以在 Linux 上執行，也可以在 Windows 上透過 Linux 虛擬機器執行。

* 如果您使用 Raspberry Pi 作為 IoT 裝置，它會執行受支援的 Linux 版本，並可承載 IoT Edge 執行階段。請依照 [Microsoft 文件中的「安裝適用於 Linux 的 Azure IoT Edge」指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 安裝 IoT Edge 並設定連接字串。

    > 💁 請記住，Raspberry Pi OS 是 Debian Linux 的一種版本。

* 如果您沒有使用 Raspberry Pi，但有一台 Linux 電腦，您可以在上面執行 IoT Edge 執行階段。請依照 [Microsoft 文件中的「安裝適用於 Linux 的 Azure IoT Edge」指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 安裝 IoT Edge 並設定連接字串。

<em> 如果您使用 Windows，可以依照 [Microsoft 文件中「將第一個 IoT Edge 模組部署至 Windows 裝置」快速入門的「安裝並啟動 IoT Edge 執行階段」一節](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)進行操作，在到達 </em>部署模組* 一節時即可停止。

* 如果您使用 macOS，可以在雲端建立一部虛擬機器 (VM) 作為 IoT Edge 裝置使用。您可以在雲端建立這類電腦，並透過網際網路存取。您可以建立一部已安裝 IoT Edge 的 Linux VM。請依照 [建立執行 IoT Edge 的虛擬機器指南](vm-iotedge.md) 中的指示操作。

## 匯出模型

若要在邊緣執行分類器，必須先從 Custom Vision 匯出。Custom Vision 可以產生兩種類型的模型：標準模型和精簡模型。精簡模型會運用各種技術縮小模型大小，使其小到足以下載並部署至 IoT 裝置。

建立影像分類器時，您使用了 *Food* 網域，這個模型版本經過最佳化，適合使用食物影像進行訓練。在 Custom Vision 中，您可以變更專案的網域，並使用訓練資料，以新的網域訓練新模型。Custom Vision 支援的所有網域都有標準和精簡版本。

### 工作 - 使用 Food (精簡) 網域訓練模型

1. 前往 [CustomVision.ai](https://customvision.ai) 登入（如果您尚未登入），然後開啟您的 `fruit-quality-detector` 專案。

1. 選取 **Settings** 按鈕 (⚙ 圖示)

1. 在 *Domains* 清單中，選取 *Food (精簡)*

1. 在 <em>匯出功能</em>, 確認 *基本平台 (Tensorflow、CoreML、ONNX 等)* 已選取。

1. 在「設定」頁面底部，選取 <strong>儲存變更</strong>.

1. 使用 <strong>訓練</strong> 按鈕重新訓練模型，並選取 <em>快速訓練</em>.

### 工作 - 匯出模型

模型訓練完成後，必須將它匯出為容器。

1. 選取 <strong>效能</strong> 索引標籤，並找到使用精簡網域訓練的最新反覆項目。

1. 選取 <strong>匯出</strong> 按鈕。

1. 選取 **DockerFile**, 然後選擇符合邊緣裝置的版本：

    * 如果您在 Linux 電腦、Windows 電腦或虛擬機器上執行 IoT Edge，請選取 *Linux* 版本。
    * 如果您在 Raspberry Pi 上執行 IoT Edge，請選取 *ARM (Raspberry Pi 3)* 版本。

    > 🎓 Docker 是最受歡迎的容器管理工具之一，而 DockerFile 是一組設定容器的指示。

1. 選取 <strong>匯出</strong> 讓 Custom Vision 建立相關檔案，然後 <strong>下載</strong> 以 zip 檔案下載。

1. 將檔案儲存到電腦，然後解壓縮資料夾。

## 準備要部署的容器

![容器會先建置並推送至容器登錄，接著透過 IoT Edge 從容器登錄部署到邊緣裝置](../../../../../translated_images/zh-TW/container-edge-flow.c246050dd60ceefd.webp)

下載模型後，必須將它建置成容器，然後推送至容器登錄，也就是用來儲存容器的線上位置。接著 IoT Edge 可以從登錄下載容器，並推送到您的裝置。

![Azure Container Registry 標誌](../../../../../translated_images/zh-TW/azure-container-registry-logo.09494206991d4b29.webp)

本課程將使用 Azure Container Registry 作為容器登錄。這不是免費服務，因此為了節省費用，請務必在完成後 [清除您的專案](../../../clean-up.md) 。

> 💁 您可以在此查看使用 Azure Container Registry 的費用： [Azure Container Registry 定價頁面](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### 工作 - 安裝 Docker

若要建置及部署分類器，您可能需要安裝 [Docker](https://www.docker.com/).

只有在您打算使用與安裝 IoT Edge 的裝置不同的裝置來建置容器時，才需要執行此步驟；安裝 IoT Edge 時會一併為您安裝 Docker。

1. 如果您是在不同於 IoT Edge 裝置的另一台裝置上建置 Docker 容器，請依照 [Docker 安裝頁面](https://www.docker.com/products/docker-desktop) 上的 Docker 安裝指示安裝 Docker Desktop 或 Docker 引擎。安裝後請確認它正在執行。

### 工作 - 建立容器登錄資源

1. 在終端機或命令提示字元中執行下列命令，以建立 Azure Container Registry 資源：

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為容器登錄的唯一名稱，只能使用字母和數字。名稱可根據 `fruitqualitydetector`來命名。此名稱會成為存取容器登錄之 URL 的一部分，因此必須是全域唯一的。

1. 使用下列命令登入 Azure Container Registry：

    ```sh
    az acr login --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為您為容器登錄使用的名稱。

1. 使用下列命令將容器登錄設為管理員模式，以便產生密碼：

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為您為容器登錄使用的名稱。

1. 使用下列命令為容器登錄產生密碼：

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    將 `<Container registry name>` 替換為您為容器登錄使用的名稱。

    Take a copy of the value of `PASSWORD`, as you will need this later.

### 工作 - 建置容器

您從 Custom Vision 下載的內容包含 DockerFile，其中提供容器的建置指示，以及會在容器內執行的應用程式程式碼，用來裝載自訂視覺模型，並提供呼叫模型的 REST API。您可以使用 Docker，從 DockerFile 建置已加上標籤的容器，然後將它推送至容器登錄。

> 🎓 容器會有一個標籤，用來定義其名稱和版本。需要更新容器時，您可以使用相同標籤建置較新版本。

1. 開啟終端機或命令提示字元，並前往從 Custom Vision 下載後解壓縮的模型資料夾。

1. 執行下列命令以建置映像並加上標籤：

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    將 `<platform>` 替換為此容器將執行的平台。如果您在 Raspberry Pi 上執行 IoT Edge，請設為 `linux/armhf`；否則請設為 `linux/amd64`.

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

### 工作 - 將容器推送至容器登錄

1. 使用下列命令將容器推送至容器登錄：

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    將 `<Container registry name>` 替換為您為容器登錄使用的名稱。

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

1. 若要確認推送成功，可以使用下列命令列出登錄中的容器：

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    將 `<Container registry name>` 替換為您為容器登錄使用的名稱。

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    輸出中會列出您的分類器。

## 部署容器

現在可以將容器部署至 IoT Edge 裝置。若要部署，您必須定義部署資訊清單，也就是列出將部署至邊緣裝置之模組的 JSON 文件。

### 工作 - 建立部署資訊清單

1. 在電腦上的某個位置建立名為 `deployment.json` 的新檔案。

1. 將以下內容新增至此檔案：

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

    > 💁 您可以在 [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) 資料夾中找到此檔案。

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. 在包含部署資訊清單的資料夾中，執行下列命令：

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您的 IoT Hub 名稱。

    The image classifier module will be deployed to your edge device.

### 工作 - 確認分類器正在執行

1. 連線至 IoT Edge 裝置：

    * 如果您使用 Raspberry Pi 執行 IoT Edge，請從終端機使用 SSH 連線，或在 VS Code 中透過遠端 SSH 工作階段連線
    * 如果您是在 Windows 上的 Linux 容器中執行 IoT Edge，請依照 [確認設定成功指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) 中的步驟連線至 IoT Edge 裝置。
    * 如果您是在虛擬機器上執行 IoT Edge，可以使用 `adminUsername` 和 `password` 在建立 VM 時設定的資訊透過 SSH 登入該機器，並使用 IP 位址或 DNS 名稱：

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        或者：

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        出現提示時輸入密碼

1. 連線後，執行下列命令以取得 IoT Edge 模組清單：

    ```sh
    iotedge list
    ```

    > 💁 您可能需要使用 `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. 搭配下列命令查看影像分類器模組的記錄：

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 您可能需要使用 `sudo`.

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

1. 您可以使用 CURL，以執行 IoT Edge 代理程式之電腦的 IP 位址或主機名稱測試影像分類器。找出 IP 位址：

    * 如果您使用的就是執行 IoT Edge 的同一台電腦，可以使用 `localhost` 作為主機名稱。
    * 如果您使用 VM，可以使用 VM 的 IP 位址或 DNS 名稱
    * 否則，您可以取得執行 IoT Edge 之電腦的 IP 位址：
      * 在 Windows 10 上，請依照 [尋找 IP 位址指南](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * 在 macOS 上，請參閱 [如何在 Mac 上尋找 IP 位址指南](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * 在 Linux 上，請參閱 [如何在 Linux 中尋找 IP 位址指南](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. 您可以執行下列 curl 命令，使用本機檔案測試容器：

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    將 `<IP address or name>` 替換為執行 IoT Edge 之電腦的 IP 位址或主機名稱。將 `<file_Name>` 替換為要測試的檔案名稱。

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

    > 💁 此處不需要提供預測金鑰，因為這裡沒有使用 Azure 資源。相反地，安全性會根據內部安全需求在內部網路上進行設定，而不是依賴公用端點和 API 金鑰。

## 使用 IoT Edge 裝置

現在，影像分類器已部署至 IoT Edge 裝置，您可以從 IoT 裝置使用它。

### 工作 - 使用 IoT Edge 裝置

依照相關指南，使用 IoT Edge 分類器分類影像：

* [Arduino - Wio Terminal](wio-terminal.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer.md)

### 重新訓練模型

在 IoT Edge 上執行影像分類器的缺點之一，是它們不會連線至您的 Custom Vision 專案。如果您查看 Custom Vision 中的 <strong>預測</strong> 索引標籤，就不會看到使用以 Edge 為基礎的分類器分類的影像。

這是預期的行為：影像不會傳送到雲端進行分類，因此不會出現在雲端中。使用 IoT Edge 的優點之一是保障隱私，確保影像不會離開您的網路；另一個優點是能夠離線運作，因此在裝置沒有網際網路連線時，不必依賴上傳影像。缺點是改進模型較為困難：您需要採用其他方式儲存影像，才能手動重新分類，進而改進並重新訓練影像分類器。

✅ 思考如何上傳影像以重新訓練分類器。

---

## 🚀 挑戰

在邊緣裝置上執行 AI 模型可能比在雲端更快，因為網路傳輸距離較短。但速度也可能較慢，因為執行模型的硬體可能不如雲端強大。

進行一些計時，比較呼叫邊緣裝置和呼叫雲端哪一個較快。思考造成差異或沒有差異的原因。研究如何使用專用硬體加快在邊緣執行 AI 模型的速度。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## 複習與自學

* 深入了解容器，請參閱 [維基百科上的作業系統層級虛擬化頁面](https://wikipedia.org/wiki/OS-level_virtualization)
* 深入了解邊緣運算，特別是 5G 如何協助擴展邊緣運算，請參閱 [NetworkWorld 上「什麼是邊緣運算，以及為何重要？」一文](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* 觀看以下影片，進一步了解在 IoT Edge 中執行 AI 服務： [Microsoft Channel9 Learn Live 節目「了解如何在 Edge 上使用 Azure IoT Edge 預先建置的 AI 服務進行語言偵測」](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## 作業

[在邊緣執行其他服務](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->