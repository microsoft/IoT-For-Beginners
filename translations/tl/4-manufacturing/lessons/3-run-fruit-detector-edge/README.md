# Patakbuhin ang iyong fruit detector sa edge

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Nagbibigay ang video na ito ng pangkalahatang-ideya tungkol sa pagpapatakbo ng mga image classifier sa mga IoT device, ang paksang tinatalakay sa araling ito.

[![Custom Vision AI sa Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Panimula

Sa nakaraang aralin, ginamit mo ang iyong image classifier para uriin ang hinog at hilaw na prutas sa pamamagitan ng pagpapadala sa internet ng larawang kinunan ng camera sa iyong IoT device papunta sa isang cloud service. Matagal ang mga tawag na ito, may bayad, at depende sa uri ng data ng larawan na ginagamit mo, maaari rin itong magkaroon ng mga implikasyon sa privacy.

Sa araling ito, matututuhan mo kung paano patakbuhin ang mga (ML) model sa edge—sa mga IoT device na tumatakbo sa sarili mong network sa halip na sa cloud. Matututuhan mo ang mga pakinabang at disbentaha ng edge computing kumpara sa cloud computing, kung paano i-deploy ang iyong AI model sa edge, at kung paano ito i-access mula sa iyong IoT device.

Tatalakayin natin sa araling ito ang:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Magrehistro ng IoT Edge device](#register-an-iot-edge-device)
* [Mag-set up ng IoT Edge device](#set-up-an-iot-edge-device)
* [I-export ang iyong model](#export-your-model)
* [Ihanda ang iyong container para sa deployment](#prepare-your-container-for-deployment)
* [I-deploy ang iyong container](#deploy-your-container)
* [Gamitin ang iyong IoT Edge device](#use-your-iot-edge-device)

## Edge computing

Sa edge computing, pinoproseso ng mga computer ang data ng IoT hangga't maaari malapit sa pinagmumulan ng data. Sa halip na isagawa ang pagpoprosesong ito sa cloud, inililipat ito sa gilid ng cloud—sa iyong panloob na network.

![Diagram ng arkitektura na nagpapakita ng mga serbisyo sa internet sa cloud at mga IoT device sa isang lokal na network](../../../../../translated_images/tl/cloud-without-edge.b4da641f6022c95e.webp)

Sa mga aralin sa ngayon, mayroon kang mga device na nangangalap ng data at nagpapadala nito sa cloud para suriin, at nagpapatakbo ng mga serverless function o AI model sa cloud.

![Diagram ng arkitektura na nagpapakita ng mga IoT device sa isang lokal na network na kumokonekta sa mga edge device, at ng mga edge device na kumokonekta sa cloud](../../../../../translated_images/tl/cloud-with-edge.1e26462c62c126fe.webp)

Sa edge computing, inililipat ang ilan sa mga cloud service palabas ng cloud at papunta sa mga computer na tumatakbo sa parehong network ng mga IoT device, at sa cloud lamang nakikipag-ugnayan kung kinakailangan. Halimbawa, maaari kang magpatakbo ng mga AI model sa mga edge device para suriin kung hinog na ang prutas, at magpadala lamang ng analytics pabalik sa cloud, gaya ng bilang ng hinog kumpara sa hilaw na piraso ng prutas.

✅ Pag-isipan ang mga IoT application na nagawa mo na. Aling mga bahagi ng mga ito ang maaaring ilipat sa edge?

### Mga pakinabang

Ang mga pakinabang ng edge computing ay:

1. **Bilis** - mainam ang edge computing para sa data na sensitibo sa oras dahil isinasagawa ang mga pagkilos sa parehong network ng device, sa halip na tumawag sa internet. Nagbibigay ito ng mas mataas na bilis dahil maaaring tumakbo nang mas mabilis ang mga panloob na network kaysa sa mga koneksyon sa internet, at mas maikli ang distansyang tinatahak ng data.

    > 💁 Bagama't ginagamit ang mga optical cable para sa mga koneksyon sa internet at nagbibigay-daan ang mga ito sa data na maglakbay sa bilis ng liwanag, maaari pa ring magtagal ang data sa paglalakbay sa buong mundo papunta sa mga cloud provider. Halimbawa, kung nagpapadala ka ng data mula Europa papunta sa mga cloud service sa US, aabutin nang hindi bababa sa 28ms ang data para matawid ang Atlantiko sa isang optical cable. Hindi pa kasama rito ang oras para makarating ang data sa transatlantic cable, ma-convert mula sa mga electrical signal tungo sa mga light signal at pabalik sa kabilang panig, at pagkatapos ay mula sa optical cable papunta sa cloud provider.

    Mas kaunti rin ang trapiko sa network kapag gumagamit ng edge computing, kaya nababawasan ang panganib na bumagal ang data mo dahil sa pagsisikip ng trapiko sa limitadong bandwidth ng koneksyon sa internet.

1. **Malayuang paggamit** - gumagana ang edge computing kapag limitado o walang koneksyon, o kapag napakamahal para gamitin nang tuluy-tuloy ang koneksyon. Halimbawa, kapag nagtatrabaho sa mga lugar na sinalanta ng sakuna at limitado ang imprastraktura, o sa mga umuunlad na bansa.

1. **Mas mababang gastos** - kapag isinasagawa ang pangongolekta, pag-iimbak at pagsusuri ng data, at pagpapasimula ng mga pagkilos sa edge device, nababawasan ang paggamit ng mga cloud service at maaaring bumaba ang kabuuang gastos ng iyong IoT application. Kamakailan ay dumami ang mga device na idinisenyo para sa edge computing, gaya ng mga AI accelerator board tulad ng [Jetson Nano mula sa NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), na kayang magpatakbo ng mga AI workload gamit ang hardware na nakabatay sa GPU sa mga device na nagkakahalaga nang mas mababa sa US$100.

1. **Privacy at seguridad** - sa edge computing, nananatili sa iyong network ang data at hindi ito ina-upload sa cloud. Madalas itong piliin para sa sensitibo at personal na makikilalang impormasyon, lalo na dahil hindi kailangang iimbak ang data pagkatapos itong suriin, kaya malaki ang nababawas sa panganib ng pagtagas ng data. Kabilang sa mga halimbawa ang medikal na data at kuha ng security camera.

1. **Pangangasiwa sa mga hindi ligtas na device** - kung mayroon kang mga device na may kilalang kahinaan sa seguridad at ayaw mong direktang ikonekta ang mga ito sa iyong network o sa internet, maaari mong ikonekta ang mga ito sa hiwalay na network kasama ng IoT Edge gateway device. Maaari ding ikonekta ang edge device na ito sa mas malawak mong network o sa internet, at pamahalaan ang daloy ng data papunta at pabalik.

1. **Suporta para sa mga hindi tugmang device** - kung mayroon kang mga device na hindi makakonekta sa IoT Hub, halimbawa, mga device na HTTP connection lang ang magagamit o mga device na Bluetooth lang ang koneksyon, maaari kang gumamit ng IoT edge device bilang gateway device na nagpapasa ng mga mensahe sa IoT Hub.

✅ Magsaliksik: Ano pa ang maaaring maging pakinabang ng edge computing?

### Mga disbentaha

May mga disbentaha ang edge computing, kaya maaaring mas mainam ang cloud:

1. **Pagpapalawak at kakayahang umangkop** - kayang iakma ng cloud computing ang mga pangangailangan sa network at data nang real-time sa pamamagitan ng pagdaragdag o pagbabawas ng mga server at iba pang resource. Para magdagdag ng mas maraming edge computer, kailangang magdagdag ng mga device nang mano-mano.

1. **Pagiging maaasahan at katatagan** - nagbibigay ang cloud computing ng maraming server, na kadalasang nasa iba't ibang lokasyon, para sa redundancy at pagbangon mula sa sakuna. Para magkaroon ng kapantay na redundancy sa edge, kailangan ng malaking puhunan at maraming gawaing pangkonpigurasyon.

1. **Pagpapanatili** - ang mga cloud service provider ang nagsasagawa ng pagpapanatili at pag-update ng system.

✅ Magsaliksik: Ano pa ang maaaring maging disbentaha ng edge computing?

Kabaligtaran talaga ng mga pakinabang ng paggamit ng cloud ang mga disbentaha nito—kailangan mong ikaw mismo ang gumawa at mamahala sa mga device na ito sa halip na umasa sa kadalubhasaan at lawak ng mga cloud provider.

Nababawasan ang ilan sa mga panganib dahil sa mismong katangian ng edge computing. Halimbawa, kung may edge device kang nangangalap ng data mula sa mga makina sa isang pabrika, hindi mo kailangang alalahanin ang ilang sitwasyon ng pagbangon mula sa sakuna. Kung mawalan ng kuryente ang pabrika, hindi mo kailangan ng backup na edge device dahil mawawalan din ng kuryente ang mga makinang lumilikha ng data na pinoproseso ng edge device.

Para sa mga IoT system, kadalasan ay gugustuhin mong pagsamahin ang cloud at edge computing, at gamitin ang bawat serbisyo ayon sa mga pangangailangan ng system, mga customer nito, at mga namamahala rito.

## Azure IoT Edge

![Logo ng Azure IoT Edge](../../../../../translated_images/tl/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Serbisyo ang Azure IoT Edge na makatutulong sa iyong ilipat ang mga workload mula sa cloud papunta sa edge. Magse-set up ka ng device bilang edge device, at mula sa cloud ay makakapag-deploy ka ng code papunta rito. Nagbibigay-daan ito sa iyong pagsamahin ang mga kakayahan ng cloud at edge.

> 🎓 *Ang mga workload* ay tumutukoy sa anumang serbisyong gumagawa ng isang uri ng gawain, gaya ng mga AI model, application, o serverless function.

Halimbawa, maaari kang magsanay ng image classifier sa cloud, at pagkatapos ay i-deploy ito mula sa cloud papunta sa edge device. Magpapadala ang iyong IoT device ng mga larawan sa edge device para uriin ang mga ito, sa halip na ipadala ang mga larawan sa internet. Kung kailangan mong mag-deploy ng bagong bersyon ng model, maaari mo itong sanayin sa cloud at gamitin ang IoT Edge para i-update ang model sa edge device gamit ang bagong bersyon.

> 🎓 Ang software na dine-deploy sa IoT Edge ay tinatawag na *mga module*. Bilang default, nagpapatakbo ang IoT Edge ng mga module na nakikipag-ugnayan sa IoT Hub, gaya ng `edgeAgent` at `edgeHub` mga module. Kapag nag-deploy ka ng image classifier, idinedeploy ito bilang karagdagang module.

Bahagi na ng IoT Hub ang IoT Edge, kaya maaari mong pamahalaan ang mga edge device gamit ang parehong serbisyong ginagamit mo sa pamamahala ng mga IoT device, at may kaparehong antas ng seguridad.

Nagpapatakbo ang IoT Edge ng code mula sa mga *container* - mga nakapag-iisang application na tumatakbo nang hiwalay sa iba pang application sa iyong computer. Kapag nagpatakbo ka ng container, kumikilos ito na parang hiwalay na computer sa loob ng iyong computer, na may sarili nitong software, serbisyo at application. Kadalasan, hindi maa-access ng mga container ang anumang nasa computer mo maliban kung pipiliin mong magbahagi ng mga bagay gaya ng folder sa container. Pagkatapos ay inilalantad ng container ang mga serbisyo sa pamamagitan ng bukas na port na maaari mong konektahan o ilantad sa iyong network.

![Kahilingan sa web na nire-redirect sa isang container](../../../../../translated_images/tl/container-web-browser.4ee81dd4f0d8838c.webp)

Halimbawa, maaari kang magkaroon ng container na nagpapatakbo ng website sa port 80, ang default na HTTP port, at pagkatapos ay maaari mo rin itong ilantad mula sa iyong computer sa port 80.

✅ Magsaliksik: Magbasa tungkol sa mga container at serbisyo gaya ng Docker o Moby.

Magagamit mo ang Custom Vision para mag-download ng mga image classifier at i-deploy ang mga ito bilang mga container, na maaaring direktang patakbuhin sa isang device o i-deploy sa pamamagitan ng IoT Edge. Kapag tumatakbo na ang mga ito sa isang container, maa-access ang mga ito gamit ang parehong REST API gaya ng bersyon sa cloud, ngunit nakaturo ang endpoint sa Edge device na nagpapatakbo ng container.

## Magrehistro ng IoT Edge device

Para gumamit ng IoT Edge device, kailangan itong irehistro sa IoT Hub.

### Gawain - magrehistro ng IoT Edge device

1. Gumawa ng IoT Hub sa `fruit-quality-detector` resource group. Bigyan ito ng natatanging pangalan batay sa `fruit-quality-detector`.

1. Magrehistro ng IoT Edge device na tinatawag na `fruit-quality-detector-edge` sa iyong IoT Hub. Katulad ng ginagamit sa pagpaparehistro ng device na hindi edge ang command para gawin ito, maliban sa kailangan mong ipasa ang `--edge-enabled` flag.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalan ng iyong IoT Hub.

1. Kunin ang connection string ng iyong device gamit ang sumusunod na command:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalan ng iyong IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Mag-set up ng IoT Edge device

Pagkatapos mong gumawa ng pagpaparehistro ng edge device sa iyong IoT Hub, maaari mo nang i-set up ang edge device.

### Gawain - I-install at patakbuhin ang IoT Edge Runtime

**Mga Linux container lang ang pinapatakbo ng IoT Edge runtime.** Maaari itong patakbuhin sa Linux o sa Windows gamit ang mga Linux Virtual Machine.

* Kung Raspberry Pi ang ginagamit mo bilang IoT device, nagpapatakbo ito ng sinusuportahang bersyon ng Linux at maaari nitong patakbuhin ang IoT Edge runtime. Sundin ang gabay na [mag-install ng Azure IoT Edge para sa Linux sa Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para i-install ang IoT Edge at itakda ang connection string.

    > 💁 Tandaan, baryante ng Debian Linux ang Raspberry Pi OS.

* Kung hindi Raspberry Pi ang ginagamit mo pero mayroon kang Linux computer, maaari mong patakbuhin ang IoT Edge runtime. Sundin ang gabay na [mag-install ng Azure IoT Edge para sa Linux sa Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para i-install ang IoT Edge at itakda ang connection string.

* Kung Windows ang ginagamit mo, maaari mong i-install ang IoT Edge runtime sa isang Linux Virtual Machine sa pamamagitan ng pagsunod sa seksyong [i-install at patakbuhin ang IoT Edge runtime ng gabay na quickstart na i-deploy ang iyong unang IoT Edge module sa Windows device sa Microsoft docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Maaari kang huminto kapag narating mo na ang seksyong *Mag-deploy ng module* .

* Kung macOS ang ginagamit mo, maaari kang gumawa ng virtual machine (VM) sa cloud na gagamitin bilang IoT Edge device mo. Mga computer ang mga ito na maaari mong gawin sa cloud at i-access sa internet. Maaari kang gumawa ng Linux VM na may naka-install na IoT Edge. Sundin ang gabay na [gumawa ng virtual machine na nagpapatakbo ng IoT Edge](vm-iotedge.md) para sa mga tagubilin kung paano ito gawin.

## I-export ang iyong model

Para patakbuhin ang classifier sa edge, kailangan itong i-export mula sa Custom Vision. Kayang bumuo ng Custom Vision ng dalawang uri ng model—mga standard model at mga compact model. Gumagamit ang mga compact model ng iba't ibang pamamaraan para paliitin ang laki ng model, nang sa gayon ay sapat itong liit para ma-download at ma-deploy sa mga IoT device.

Noong ginawa mo ang image classifier, ginamit mo ang *Food* domain, isang bersyon ng model na na-optimize para sanayin gamit ang mga larawan ng pagkain. Sa Custom Vision, maaari mong baguhin ang domain ng iyong proyekto at gamitin ang iyong training data para magsanay ng bagong model gamit ang bagong domain. Available ang lahat ng domain na sinusuportahan ng Custom Vision bilang standard at compact.

### Gawain - sanayin ang iyong model gamit ang Food (compact) domain

1. Buksan ang Custom Vision portal sa [CustomVision.ai](https://customvision.ai) at mag-sign in kung hindi mo pa ito nabubuksan. Pagkatapos, buksan ang iyong `fruit-quality-detector` proyekto.

1. Piliin ang **Settings** button (icon na ⚙)

1. Sa listahan ng *Domains* piliin ang *Food (compact)*

1. Sa ilalim ng *Mga Kakayahan sa Pag-export*, tiyaking *Mga pangunahing platform (Tensorflow, CoreML, ONNX, ...)* ang napili.

1. Sa ibaba ng pahina ng Mga Setting, piliin ang **I-save ang mga Pagbabago**.

1. Sanayin muli ang modelo gamit ang button na **Sanayin** at piliin ang *Mabilisang pagsasanay*.

### Gawain - i-export ang iyong modelo

Kapag nasanay na ang modelo, kailangan itong i-export bilang container.

1. Piliin ang tab na **Pagganap** at hanapin ang pinakabagong pag-ulit ng modelo mo na sinanay gamit ang compact na domain.

1. Piliin ang button na **I-export** sa itaas.

1. Piliin ang **DockerFile**, pagkatapos ay pumili ng bersiyong tugma sa iyong edge device:

    * Kung pinapatakbo mo ang IoT Edge sa Linux na computer, Windows na computer, o Virtual Machine, piliin ang bersiyong *Linux* .
    * Kung pinapatakbo mo ang IoT Edge sa Raspberry Pi, piliin ang bersiyong *ARM (Raspberry Pi 3)* .

    > 🎓 Isa ang Docker sa mga pinakasikat na tool para sa pamamahala ng mga container, at ang DockerFile ay isang hanay ng mga tagubilin kung paano i-set up ang container.

1. Piliin ang **I-export** para magawa ng Custom Vision ang mga kinakailangang file, pagkatapos ay piliin ang **I-download** para i-download ang mga ito bilang ZIP file.

1. I-save ang mga file sa iyong computer, pagkatapos ay i-unzip ang folder.

## Ihanda ang iyong container para sa deployment

![Binubuo ang mga container at ipinapadala sa container registry, pagkatapos ay dine-deploy mula sa container registry papunta sa edge device gamit ang IoT Edge](../../../../../translated_images/tl/container-edge-flow.c246050dd60ceefd.webp)

Pagkatapos mong i-download ang modelo mo, kailangan itong buuin bilang container at ipadala sa container registry — isang online na lokasyon kung saan maiimbak ang mga container. Pagkatapos, mada-download ng IoT Edge ang container mula sa registry at maipapadala ito sa iyong device.

![Ang logo ng Azure Container Registry](../../../../../translated_images/tl/azure-container-registry-logo.09494206991d4b29.webp)

Ang container registry na gagamitin mo sa araling ito ay Azure Container Registry. Hindi ito libreng serbisyo, kaya para makatipid, tiyaking [linisin ang iyong proyekto](../../../clean-up.md) kapag tapos ka na.

> 💁 Makikita mo ang mga gastos sa paggamit ng Azure Container Registry sa [pahina ng pagpepresyo ng Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Gawain - i-install ang Docker

Para buuin at i-deploy ang classifier, maaaring kailanganin mong i-install ang [Docker](https://www.docker.com/).

Kailangan mo lang itong gawin kung balak mong buuin ang iyong container mula sa ibang device kaysa sa pinag-installan mo ng IoT Edge — kapag nag-install ka ng IoT Edge, mai-install na rin ang Docker.

1. Kung bubuuin mo ang Docker container sa ibang device bukod sa IoT Edge device mo, sundin ang mga tagubilin sa pag-install ng Docker sa [pahina ng pag-install ng Docker](https://www.docker.com/products/docker-desktop) para i-install ang Docker Desktop o ang Docker engine. Tiyaking gumagana ito pagkatapos ng pag-install.

### Gawain - gumawa ng container registry resource

1. Patakbuhin ang sumusunod na command mula sa iyong Terminal o command prompt para gumawa ng Azure Container Registry resource:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Palitan ang `<Container registry name>` ng natatanging pangalan para sa iyong container registry, na mga letra at numero lang ang gagamitin. Ibatay ang pangalan sa `fruitqualitydetector`. Magiging bahagi ng URL para ma-access ang container registry ang pangalang ito, kaya dapat natatangi ito sa buong mundo.

1. Mag-sign in sa Azure Container Registry gamit ang sumusunod na command:

    ```sh
    az acr login --name <Container registry name>
    ```

    Palitan ang `<Container registry name>` ng pangalang ginamit mo para sa iyong container registry.

1. Itakda ang container registry sa admin mode para makagawa ka ng password gamit ang sumusunod na command:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Palitan ang `<Container registry name>` ng pangalang ginamit mo para sa iyong container registry.

1. Gumawa ng mga password para sa iyong container registry gamit ang sumusunod na command:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Palitan ang `<Container registry name>` ng pangalang ginamit mo para sa iyong container registry.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Gawain - buuin ang iyong container

Ang na-download mo mula sa Custom Vision ay isang DockerFile na naglalaman ng mga tagubilin kung paano buuin ang container, kasama ang application code na tatakbo sa loob ng container para patakbuhin ang iyong custom vision model at ang REST API para matawag ito. Maaari mong gamitin ang Docker para bumuo ng container na may tag mula sa DockerFile, pagkatapos ay ipadala ito sa iyong container registry.

> 🎓 Binibigyan ng tag ang mga container na tumutukoy sa pangalan at bersiyon ng mga ito. Kapag kailangan mong i-update ang isang container, maaari mo itong buuin gamit ang parehong tag pero mas bagong bersiyon.

1. Buksan ang iyong terminal o command prompt at pumunta sa na-unzip na modelo na na-download mo mula sa Custom Vision.

1. Patakbuhin ang sumusunod na command para buuin at lagyan ng tag ang image:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Palitan ang `<platform>` ng platform kung saan tatakbo ang container na ito. Kung pinapatakbo mo ang IoT Edge sa Raspberry Pi, itakda ito sa `linux/armhf`, kung hindi naman, itakda ito sa `linux/amd64`.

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

### Gawain - ipadala ang iyong container sa container registry

1. Gamitin ang sumusunod na command para ipadala ang iyong container sa container registry:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Palitan ang `<Container registry name>` ng pangalang ginamit mo para sa iyong container registry.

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

1. Para tiyaking naipadala ito, maaari mong ilista ang mga container sa registry mo gamit ang sumusunod na command:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Palitan ang `<Container registry name>` ng pangalang ginamit mo para sa iyong container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Makikita sa output ang iyong classifier.

## I-deploy ang iyong container

Maaari nang i-deploy ang container mo sa IoT Edge device mo. Para mag-deploy, kailangan mong tumukoy ng deployment manifest — isang JSON na dokumentong naglilista ng mga module na ide-deploy sa edge device.

### Gawain - gumawa ng deployment manifest

1. Gumawa ng bagong file na pinangalanang `deployment.json` sa isang lugar sa iyong computer.

1. Idagdag ang sumusunod sa file na ito:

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

    > 💁 Makikita mo ang file na ito sa folder na [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Mula sa folder na naglalaman ng deployment manifest mo, patakbuhin ang sumusunod na command:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalan ng iyong IoT Hub.

    The image classifier module will be deployed to your edge device.

### Gawain - tiyaking tumatakbo ang classifier

1. Kumonekta sa IoT Edge device:

    * Kung Raspberry Pi ang ginagamit mo para patakbuhin ang IoT Edge, kumonekta gamit ang SSH mula sa iyong terminal o sa pamamagitan ng remote na SSH session sa VS Code
    * Kung pinapatakbo mo ang IoT Edge sa Linux container sa Windows, sundin ang mga hakbang sa [gabay para tiyaking matagumpay ang configuration](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) upang kumonekta sa IoT Edge device.
    * Kung pinapatakbo mo ang IoT Edge sa virtual machine, maaari kang mag-SSH sa machine gamit ang `adminUsername` at `password` na itinakda mo noong ginawa ang VM, at gamitin ang IP address o pangalan ng DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        O:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Ilagay ang iyong password kapag hiniling

1. Kapag nakakonekta ka na, patakbuhin ang sumusunod na command para makuha ang listahan ng mga IoT Edge module:

    ```sh
    iotedge list
    ```

    > 💁 Maaaring kailanganin mong patakbuhin ang command na ito gamit ang `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Suriin ang mga log para sa Image classifier module gamit ang sumusunod na command:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Maaaring kailanganin mong patakbuhin ang command na ito gamit ang `sudo`.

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

### Gawain - subukan ang image classifier

1. Maaari mong gamitin ang CURL para subukan ang image classifier gamit ang IP address o host name ng computer na nagpapatakbo sa IoT Edge agent. Hanapin ang IP address:

    * Kung nasa parehong machine ka kung saan tumatakbo ang IoT Edge, maaari mong gamitin ang `localhost` bilang host name.
    * Kung VM ang ginagamit mo, maaari mong gamitin ang IP address o pangalan ng DNS ng VM
    * Kung hindi, maaari mong kunin ang IP address ng machine na nagpapatakbo sa IoT Edge:
      * Sa Windows 10, sundin ang [gabay sa paghahanap ng iyong IP address](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Sa macOS, sundin ang [gabay kung paano hanapin ang iyong IP address sa Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Sa Linux, sundin ang seksiyon tungkol sa paghahanap ng pribadong IP address mo sa [gabay kung paano hanapin ang iyong IP address sa Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Maaari mong subukan ang container gamit ang lokal na file sa pamamagitan ng pagpapatakbo ng sumusunod na curl command:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Palitan ang `<IP address or name>` ng IP address o host name ng computer na nagpapatakbo sa IoT Edge. Palitan ang `<file_Name>` ng pangalan ng file na susubukan.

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

    > 💁 Hindi kailangang magbigay ng prediction key dito dahil hindi ito gumagamit ng Azure resource. Sa halip, iko-configure ang seguridad sa internal na network batay sa mga pangangailangan nito sa seguridad, sa halip na umasa sa pampublikong endpoint at API key.

## Gamitin ang iyong IoT Edge device

Ngayong na-deploy na ang Image Classifier mo sa isang IoT Edge device, maaari mo itong gamitin mula sa iyong IoT device.

### Gawain - gamitin ang iyong IoT Edge device

Sundin ang naaangkop na gabay para mag-classify ng mga larawan gamit ang IoT Edge classifier:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Single-board computer - Raspberry Pi/Virtual na IoT device](single-board-computer.md)

### Muling pagsasanay sa modelo

Isa sa mga kahinaan ng pagpapatakbo ng mga image classifier sa IoT Edge ay hindi nakakonekta ang mga ito sa proyekto mo sa Custom Vision. Kung titingnan mo ang tab na **Mga Prediction** sa Custom Vision, hindi mo makikita ang mga larawang na-classify gamit ang classifier na nakabatay sa Edge.

Inaasahan ang ganitong gawi — hindi ipinapadala sa cloud ang mga larawan para i-classify, kaya hindi magiging available ang mga ito doon. Isa sa mga pakinabang ng paggamit ng IoT Edge ay ang privacy, dahil hindi lumalabas sa iyong network ang mga larawan. Isa pa, maaari itong gumana offline, kaya hindi kailangang mag-upload ng mga larawan kapag walang koneksyon sa internet ang device. Ang kahinaan naman ay ang pagpapahusay sa iyong modelo — kakailanganin mong magpatupad ng ibang paraan ng pag-iimbak ng mga larawang maaaring i-classify muli nang mano-mano para mapahusay at masanay muli ang image classifier.

✅ Pag-isipan kung paano mag-upload ng mga larawan para sanayin muli ang classifier.

---

## 🚀 Hamon

Maaaring mas mabilis ang pagpapatakbo ng mga AI model sa edge device kaysa sa cloud dahil mas maikli ang lundag sa network. Maaari rin itong maging mas mabagal dahil maaaring hindi kasinglakas ng cloud ang hardware na nagpapatakbo sa modelo.

Magtala ng mga oras at ihambing kung mas mabilis o mas mabagal ang pagtawag sa iyong edge device kaysa sa pagtawag sa cloud. Pag-isipan ang mga dahilan ng pagkakaiba o kawalan nito. Magsaliksik ng mga paraan para mas mabilis na magpatakbo ng mga AI model sa edge gamit ang espesyal na hardware.

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa pa tungkol sa mga container sa [pahina tungkol sa virtualization sa antas ng OS sa Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Magbasa pa tungkol sa edge computing, lalo na kung paano makatutulong ang 5G sa pagpapalawak nito, sa [artikulong “Ano ang edge computing at bakit ito mahalaga?” sa NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Matuto pa tungkol sa pagpapatakbo ng mga AI service sa IoT Edge sa pamamagitan ng panonood sa [episode ng Learn Live sa Microsoft Channel9 tungkol sa paggamit ng Azure IoT Edge sa isang paunang binuong AI service sa Edge para matukoy ang wika](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Takdang-aralin

[Magpatakbo ng iba pang serbisyo sa edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->