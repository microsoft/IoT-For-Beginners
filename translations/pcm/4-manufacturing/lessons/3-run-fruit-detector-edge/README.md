# Run your fruit detector for edge computing

![Sketch-note wey show wetin dis lesson cover](../../../../../translated_images/pcm/lesson-17.bc333c3c35ba8e42.webp)

> Sketch-note na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dis video dey give overview of how to run image classifiers for IoT devices, na dis topic dis lesson dey cover.

[![Custom Vision AI for Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introduction

For di last lesson, you use your image classifier classify ripe and unripe fruit, by sending image wey camera for your IoT device capture go cloud service through internet. Dis calls dey take time, dem dey cost money, and depending on di kind image data wey you dey use, e fit affect privacy.

For dis lesson you go learn about how to run machine learning (ML) models for edge devices - IoT devices wey dey run for your own network instead of for cloud. You go learn di benefits and drawbacks of edge computing compared with cloud computing, how to deploy your AI model for edge, and how to access am from your IoT device.

For dis lesson we go cover:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Register IoT Edge device](#register-an-iot-edge-device)
* [Set up IoT Edge device](#set-up-an-iot-edge-device)
* [Export your model](#export-your-model)
* [Prepare your container for deployment](#prepare-your-container-for-deployment)
* [Deploy your container](#deploy-your-container)
* [Use your IoT Edge device](#use-your-iot-edge-device)

## Edge computing

Edge computing mean say computers dey process IoT data as near as possible to where dem generate di data. Instead of doing dis processing for cloud, dem move am go di edge of di cloud - your internal network.

![Architecture diagram wey show internet services for cloud and IoT devices for local network](../../../../../translated_images/pcm/cloud-without-edge.b4da641f6022c95e.webp)

For di lessons so far, your devices dey gather data and send am go cloud make dem analyze am, run serverless functions or AI models for cloud.

![Architecture diagram wey show IoT devices for local network connecting to edge devices, and di edge devices dey connect to cloud](../../../../../translated_images/pcm/cloud-with-edge.1e26462c62c126fe.webp)

Edge computing mean say dem dey move some cloud services comot from cloud go computers wey dey run for di same network as IoT devices, and dem go only communicate with cloud if e dey necessary. For example, you fit run AI models for edge devices to check whether fruit don ripe, and only send analytics go cloud, like di number of ripe fruit compared with unripe ones.

✅ Think about di IoT applications wey you don build so far. Which parts of dem fit move go edge?

### Benefits

Di benefits of edge computing na:

1. **Speed** - edge computing dey good for data wey need quick action because dem dey do di actions for di same network as di device, instead of making calls through internet. Dis dey make things faster because internal networks fit run much faster pass internet connections, and di data no need travel far.

    > 💁 Even though dem dey use optical cables for internet connections wey allow data travel at di speed of light, e fit still take time for data to travel around di world reach cloud providers. For example, if you dey send data from Europe go cloud services for US, e go take at least 28ms make di data cross di Atlantic through optical cable, and dis one no even count di time wey e take to reach di transatlantic cable, change from electrical signals to light signals and back again for di other side, then move from di optical cable go cloud provider.

    Edge computing still need less network traffic, so e dey reduce di chance say your data go slow down because of congestion for di small bandwidth wey internet connection get.

1. **Remote access** - edge computing dey work when your connection no strong or no dey at all, or when e cost too much to use connection all di time. For example, when dem dey work for humanitarian disaster areas wey infrastructure no plenty, or for developing countries.

1. **Lower cost** - when you collect, store, analyze data, and trigger actions for edge device, e reduce how much you use cloud services, and dis fit reduce di total cost of your IoT application. Recently, more devices wey dem design for edge computing don dey available, like AI accelerator boards such as di [Jetson Nano from NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), wey fit run AI workloads with GPU-based hardware for devices wey cost less than US$100.

1. **Privacy and security** - with edge computing, data dey stay for your network and dem no upload am go cloud. People dey often prefer dis for sensitive information wey fit identify person, especially because dem no need store data after dem don analyze am, and dis dey greatly reduce di risk of data leaks. Medical data and security camera footage na examples.

1. **Managing devices wey no secure** - if you get devices wey dem don know say get security problems wey you no want connect straight to your network or internet, you fit connect dem to separate network wey get an IoT Edge gateway device. Dis edge device fit also connect to your wider network or internet, and manage how data dey move go and come.

1. **Support for devices wey no compatible** - if you get devices wey no fit connect to IoT Hub, for example devices wey fit only connect with HTTP connections or devices wey get only Bluetooth connection, you fit use IoT edge device as gateway device to forward messages go IoT Hub.

✅ Do small research: Wetin else fit be benefit of edge computing?

### Drawbacks

Edge computing get drawbacks too, and cloud fit be better choice:

1. **Scale and flexibility** - cloud computing fit adjust to network and data needs in real time by adding or reducing servers and other resources. To add more edge computers, you go need add more devices by hand.

1. **Reliability and resilience** - cloud computing dey provide plenty servers, often for different locations, to give redundancy and disaster recovery. To get di same level of redundancy for edge, e go need big investment and plenty configuration work.

1. **Maintenance** - cloud service providers dey maintain and update di system.

✅ Do small research: Wetin else fit be drawback of edge computing?

Di drawbacks na really di opposite of di benefits of using cloud - you go need build and manage dis devices by yourself, instead of depending on di expertise and scale of cloud providers.

Di nature of edge computing itself dey reduce some of di risks. For example, if you get edge device for factory wey dey gather data from machines, you no need think about some disaster recovery situations. If power for di factory go off, you no need backup edge device because di machines wey dey generate di data wey di edge device dey process no go get power too.

For IoT systems, most times you go want mix cloud and edge computing, and use each service based on wetin di system, customers, and people wey dey maintain am need.

## Azure IoT Edge

![Azure IoT Edge logo](../../../../../translated_images/pcm/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge na service wey fit help you move workloads comot from cloud go edge. You go set up one device as edge device, then from cloud you fit deploy code go dat edge device. Dis go allow you mix wetin cloud and edge fit do.

> 🎓 *Workloads* na name for any service wey dey do some kind work, like AI models, applications, or serverless functions.

For example, you fit train image classifier for cloud, then deploy am from cloud go edge device. Your IoT device go then send images go edge device make e classify dem, instead of sending di images through internet. If you need deploy new version of di model, you fit train am for cloud and use IoT Edge update di model for edge device to di new version.

> 🎓 Dem dey call software wey dem deploy to IoT Edge *modules*. By default, IoT Edge dey run modules wey dey communicate with IoT Hub, like di `edgeAgent` and `edgeHub` modules. When you deploy image classifier, dem dey deploy am as extra module.

IoT Edge dey inside IoT Hub, so you fit manage edge devices with di same service wey you go use manage IoT devices, and with di same level of security.

IoT Edge dey run code from *containers* - applications wey dey run by demself, separate from di rest of di applications for your computer. When you run container, e dey behave like separate computer wey dey run inside your computer, with im own software, services and applications. Most times containers no fit access anything for your computer unless you choose to share things like folder with di container. Di container go then provide services through open port wey you fit connect to or expose to your network.

![Web request wey dem redirect go container](../../../../../translated_images/pcm/container-web-browser.4ee81dd4f0d8838c.webp)

For example, you fit get container wey get website wey dey run for port 80, di default HTTP port, and you fit expose am from your computer too for port 80.

✅ Do small research: Read about containers and services like Docker or Moby.

You fit use Custom Vision download image classifiers and deploy dem as containers, either by running dem straight for device or deploying dem through IoT Edge. Once dem dey run inside container, you fit access dem with di same REST API as di cloud version, but di endpoint go point to Edge device wey dey run di container.

## Register IoT Edge device

To use IoT Edge device, you need register am for IoT Hub.

### Task - register IoT Edge device

1. Create IoT Hub for di `fruit-quality-detector` resource group. Give am unique name wey base on `fruit-quality-detector`.

1. Register IoT Edge device wey dem call `fruit-quality-detector-edge` for your IoT Hub. Di command to do dis dey similar to di one wey dem use register device wey no be edge device, but you go pass di `--edge-enabled` flag.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Replace `<hub_name>` with di name of your IoT Hub.

1. Get connection string for your device with dis command:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Replace `<hub_name>` with di name of your IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Set up IoT Edge device

Once you don create edge device registration for your IoT Hub, you fit set up di edge device.

### Task - Install and start IoT Edge Runtime

**IoT Edge runtime dey run Linux containers only.** You fit run am for Linux, or for Windows using Linux Virtual Machines.

* If you dey use Raspberry Pi as your IoT device, e dey run supported version of Linux and e fit host IoT Edge runtime. Follow di [guide to install Azure IoT Edge for Linux on Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) to install IoT Edge and set di connection string.

    > 💁 Remember, Raspberry Pi OS na one version of Debian Linux.

* If you no dey use Raspberry Pi, but you get Linux computer, you fit run IoT Edge runtime. Follow di [guide to install Azure IoT Edge for Linux on Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) to install IoT Edge and set di connection string.

* If you dey use Windows, you fit install IoT Edge runtime inside Linux Virtual Machine by following di [section for installing and starting IoT Edge runtime in di quickstart on Microsoft docs for deploying your first IoT Edge module to Windows device](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). You fit stop when you reach di *Deploy a module* section.

* If you dey use macOS, you fit create virtual machine (VM) for cloud to use as your IoT Edge device. Dem na computers wey you fit create for cloud and access through internet. You fit create Linux VM wey get IoT Edge installed. Follow di [guide to create virtual machine wey dey run IoT Edge](vm-iotedge.md) for instructions on how to do dis.

## Export your model

To run classifier for edge, you need export am from Custom Vision. Custom Vision fit make two kinds of models - standard models and compact models. Compact models dey use different ways to reduce di model size, so e go small enough to download and deploy for IoT devices.

When you create di image classifier, you use di *Food* domain, wey na version of di model wey dem optimize to train with food images. For Custom Vision, you fit change your project domain and use your training data train new model with di new domain. Custom Vision dey support all di domains as standard and compact versions.

### Task - train your model with di Food (compact) domain

1. Open Custom Vision portal for [CustomVision.ai](https://customvision.ai) and sign in if you never open am. Then open your `fruit-quality-detector` project.

1. Select di **Settings** button (di ⚙ icon)

1. For di *Domains* list, select *Food (compact)*

1. Under *Export Capabilities*, make sure say *Basic platforms (Tensorflow, CoreML, ONNX, ...)* dey selected.

1. For bottom of Settings page, select **Save Changes**.

1. Train the model again with the **Train** button, then select *Quick training*.

### Task - export your model

After dem don train the model, dem need export am as container.

1. Select the **Performance** tab, then find the latest iteration wey dem train with the compact domain.

1. Select the **Export** button for top.

1. Select **DockerFile**, then choose version wey match your edge device:

    * If you dey run IoT Edge for Linux computer, Windows computer, or Virtual Machine, select the *Linux* version.
    * If you dey run IoT Edge for Raspberry Pi, select the *ARM (Raspberry Pi 3)* version.

    > 🎓 Docker na one of the most popular tools for managing containers, and DockerFile na set of instructions wey explain how to set up the container.

1. Select **Export** make Custom Vision create the correct files, then **Download** to download dem inside zip file.

1. Save the files for your computer, then unzip the folder.

## Prepare your container for deployment

![Dem dey build containers, then push dem to container registry, then deploy dem from the container registry go edge device with IoT Edge](../../../../../translated_images/pcm/container-edge-flow.c246050dd60ceefd.webp)

After you don download your model, dem need build am into container, then push am to container registry - online place wey you fit store containers. IoT Edge fit then download the container from the registry and push am go your device.

![The Azure Container Registry logo](../../../../../translated_images/pcm/azure-container-registry-logo.09494206991d4b29.webp)

The container registry wey you go use for this lesson na Azure Container Registry. This no be free service, so to save money make sure say you [clean up your project](../../../clean-up.md) after you don finish.

> 💁 You fit see the cost of using Azure Container Registry for the [Azure Container Registry pricing page](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Task - install Docker

To build and deploy the classifier, you fit need install [Docker](https://www.docker.com/).

You only need do this if you plan to build your container from another device wey no be the one wey you install IoT Edge on - when dem install IoT Edge, dem install Docker for you.

1. If you dey build the Docker container for another device, no be your IoT Edge device, follow the Docker installation instructions for the [Docker install page](https://www.docker.com/products/docker-desktop) to install Docker Desktop or the Docker engine. Make sure say e dey run after installation.

### Task - create a container registry resource

1. Run this command from your Terminal or command prompt to create Azure Container Registry resource:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Replace `<Container registry name>` with unique name for your container registry, using letters and numbers only. Base am on `fruitqualitydetector`. This name go become part of the URL wey dem go use to access the container registry, so e need unique for everywhere.

1. Log in to Azure Container Registry with this command:

    ```sh
    az acr login --name <Container registry name>
    ```

    Replace `<Container registry name>` with the name wey you use for your container registry.

1. Set the container registry to admin mode so you fit generate password with this command:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Replace `<Container registry name>` with the name wey you use for your container registry.

1. Generate passwords for your container registry with this command:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Replace `<Container registry name>` with the name wey you use for your container registry.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Task - build your container

The thing wey you download from Custom Vision na DockerFile wey get instructions on how to build the container, together with application code wey go run inside the container to host your custom vision model, and REST API to call am. You fit use Docker to build tagged container from the DockerFile, then push am to your container registry.

> 🎓 Dem dey give containers tag wey define their name and version. When you need update container, you fit build am with the same tag but newer version.

1. Open your terminal or command prompt, then go to the unzipped model wey you download from Custom Vision.

1. Run this command to build and tag the image:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Replace `<platform>` with the platform wey this container go run on. If you dey run IoT Edge for Raspberry Pi, set am to `linux/armhf`, if not, set am to `linux/amd64`.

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

### Task - push your container go your container registry

1. Use this command to push your container go your container registry:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Replace `<Container registry name>` with the name wey you use for your container registry.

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

1. To check say the push work, you fit list the containers for your registry with this command:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Replace `<Container registry name>` with the name wey you use for your container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    You go see your classifier for the output.

## Deploy your container

You fit now deploy your container to your IoT Edge device. To deploy am, you need define deployment manifest - JSON document wey list the modules wey dem go deploy to the edge device.

### Task - create the deployment manifest

1. Create new file wey dem call `deployment.json` for somewhere for your computer.

1. Add this to the file:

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

    > 💁 You fit find this file for the [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) folder.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. From the folder wey contain your deployment manifest, run this command:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Replace `<hub_name>` with the name of your IoT Hub.

    The image classifier module will be deployed to your edge device.

### Task - check say the classifier dey run

1. Connect to the IoT edge device:

    * If you dey use Raspberry Pi to run IoT Edge, connect with ssh from your terminal, or through remote SSH session for VS Code
    * If you dey run IoT Edge inside Linux container for Windows, follow the steps for the [guide to confirm say configuration work](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) to connect to the IoT Edge device.
    * If you dey run IoT Edge for virtual machine, you fit SSH enter the machine using the `adminUsername` and `password` wey you set when you create the VM, and use either the IP address or DNS name:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Or:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Enter your password when e ask you

1. After you don connect, run this command to get list of IoT Edge modules:

    ```sh
    iotedge list
    ```

    > 💁 You fit need run this command with `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Check the logs for the Image classifier module with this command:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 You fit need run this command with `sudo`.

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

### Task - test the image classifier

1. You fit use CURL test the image classifier with the IP address or host name of the computer wey dey run the IoT Edge agent. Find the IP address:

    * If you dey on the same machine wey IoT Edge dey run on, you fit use `localhost` as the host name.
    * If you dey use VM, you fit use either the IP address or DNS name of the VM
    * If not, you fit find the IP address of the machine wey dey run IoT Edge:
      * For Windows 10, follow the [guide to find your IP address](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * For macOS, follow the [guide on how to find your IP address on a Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * For Linux, follow the part about finding your private IP address for the [guide on how to find your IP address for Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. You fit test the container with local file by running this curl command:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Replace `<IP address or name>` with the IP address or host name of the computer wey dey run IoT Edge. Replace `<file_Name>` with the name of the file wey you wan test.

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

    > 💁 You no need provide prediction key here, because this no dey use Azure resource. Instead, dem go configure security for the internal network based on internal security needs, instead of relying on public endpoint and API key.

## Use your IoT Edge device

Now wey dem don deploy your Image Classifier to IoT Edge device, you fit use am from your IoT device.

### Task - use your IoT Edge device

Follow the correct guide to classify images with the IoT Edge classifier:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer.md)

### Model retraining

One disadvantage of running image classifiers on IoT Edge be say dem no connect to your Custom Vision project. If you check the **Predictions** tab for Custom Vision, you no go see the images wey the Edge-based classifier classify.

Na so e suppose work - dem no dey send images to the cloud for classification, so dem no go dey available for the cloud. One advantage of using IoT Edge na privacy, because e make sure say images no comot from your network; another one na say you fit work offline, so you no need upload images when the device no get internet connection. The disadvantage na how to improve your model - you go need set up another way to store images wey you fit manually classify again to improve and train the image classifier again.

✅ Think about ways to upload images so you fit train the classifier again.

---

## 🚀 Challenge

Running AI models on edge devices fit faster pass for the cloud because the network hop shorter. E fit also slower because the hardware wey dey run the model fit no get as much power as the cloud.

Check the timing and compare whether the call to your edge device fast or slow pass the call to the cloud. Think about reasons wey fit explain the difference, or why no difference dey. Research ways to make AI models run faster on the edge with specialized hardware.

## Post-lecture quiz

[Post-lecture quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Review & Self Study

* Read more about containers for the [OS-level virtualization page on Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Read more about edge computing, especially how 5G fit help expand edge computing, for the [what is edge computing and why does it matter? article on NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Learn more about running AI services for IoT Edge by watching the [learn how to use Azure IoT Edge on a pre-built AI service on the Edge to do language detection episode of Learn Live on Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Assignment

[Run other services for the edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->