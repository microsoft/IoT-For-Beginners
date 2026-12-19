# Migrate your plant go cloud

![Sketchnote wey give overview of dis lesson](../../../../../translated_images/pcm/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dem teach dis lesson as part of di [IoT for Beginners Project 2 - Digital Agriculture series](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Connect your device to cloud with Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introduction

For di last lesson, you learn how to connect your plant to MQTT broker and control relay from some server code wey dey run for your local system. Dis na di main part of di kind internet-connected automatic watering system wey dem dey use for individual plants for house and for commercial farms.

Di IoT device communicate with public MQTT broker to show how di main ideas work, but dis no be di most reliable or secure way. For dis lesson, you go learn about cloud and di IoT features wey public cloud services dey provide. You go also learn how to move your plant from public MQTT broker go one of dese cloud services.

For dis lesson, we go cover:

* [Wetin be cloud?](#what-is-the-cloud)
* [Create cloud subscription](#create-a-cloud-subscription)
* [Cloud IoT services](#cloud-iot-services)
* [Create IoT service for cloud](#create-an-iot-service-in-the-cloud)
* [Communicate with IoT Hub](#communicate-with-iot-hub)
* [Connect your device to IoT service](#connect-your-device-to-the-iot-service)

## Wetin be cloud?

Before cloud, when company wan provide services to their workers (like databases or file storage), or to di public (like websites), dem go build and run data center. E fit be one room with small number of computers, or one building with plenty computers. Di company go manage everything, including:

* Buy computers
* Maintain hardware
* Power and cooling
* Networking
* Security, including securing di building and di software wey dey inside di computers
* Install and update software

Dis fit cost plenty money, need plenty skilled workers, and e fit take long to change when dem need am. For example, if online shop need prepare for busy holiday season, dem go need plan months before to buy more hardware, configure am, install am, and install di software wey go run their sales process. After di holiday season finish and sales drop again, dem go get computers wey dem don pay for but dey idle until di next busy season.

✅ You tink say dis go allow companies move fast? If online clothes shop suddenly become popular because celebrity wear their clothes, dem go fit increase their computing power quick enough to handle di sudden plenty orders?

### Another person computer

People dey joke say cloud na 'another person computer'. Di first idea simple - instead of buying computers, you rent another person computer. Another person, wey be cloud computing provider, go manage huge data centers. Dem go responsible for buying and installing di hardware, managing power and cooling, networking, building security, hardware and software updates, everything. As customer, you go rent di computers wey you need, rent more when demand suddenly increase, then reduce di number wey you rent if demand drop. Cloud data centers dey all over di world.

![One Microsoft cloud data center](../../../../../translated_images/pcm/azure-region-existing.73f704604f2aa6cb.webp)
![Planned expansion for one Microsoft cloud data center](../../../../../translated_images/pcm/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Dese data centers fit cover several square kilometers. Dem take di images above some years ago for one Microsoft cloud data center, and dem show di first size plus one planned expansion. Di area wey dem clear for di expansion pass 5 square kilometers.

> 💁 Dese data centers need so much power say some of dem get their own power stations. Because dem big and cloud providers invest plenty money for dem, dem usually dey good for environment. Dem dey more efficient than plenty small data centers, dem dey run mostly on renewable energy, and cloud providers dey work hard to reduce waste, use less water, and plant forests again to make up for di ones wey dem cut down to make space for data centers. You fit read more about how one cloud provider dey work on sustainability for di [Azure sustainability site](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Do small research: Read about di major clouds like [Azure from Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) or [GCP from Google](https://cloud.google.com). How many data centers dem get, and where dem dey for di world?

Using cloud dey help companies spend less, and e allow dem focus on wetin dem sabi do best, while di provider handle cloud computing expertise. Companies no need rent or buy space for data centers again, pay different providers for connectivity and power, or employ experts. Instead, dem fit pay one monthly bill to di cloud provider make dem handle everything.

Di cloud provider fit use economies of scale to reduce costs, buy computers in bulk for cheaper prices, invest for tools wey go reduce their maintenance work, and even design and build their own hardware to improve their cloud service.

### Microsoft Azure

Azure na Microsoft developer cloud, and na dis cloud you go use for dese lessons. Di video below give short overview of Azure:

[![Azure overview video](../../../../../translated_images/pcm/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Create cloud subscription

To use cloud services, you go need sign up for subscription with cloud provider. For dis lesson, you go sign up for Microsoft Azure subscription. If you already get Azure subscription, you fit skip dis task. Di subscription details wey dey here correct as at di time dem write am, but dem fit change.

> 💁 If you dey access dese lessons through your school, you fit already get Azure subscription wey you fit use. Check with your teacher.

Two different kinds of free Azure subscription dey wey you fit sign up for:

* **Azure for Students** - Na subscription wey dem design for students wey don reach 18 years and above. You no need credit card to sign up, and you go use your school email address to confirm say you be student. When you sign up, dem go give you US$100 to spend on cloud resources, plus free services, including free version of IoT service. E go last 12 months, and you fit renew am every year wey you still be student.

* **Azure free subscription** - Na subscription for anybody wey no be student. You go need credit card to sign up for di subscription, but dem no go charge your card; dem go only use am to confirm say you be real person, no be bot. Dem go give you $200 credit wey you fit use on any service for di first 30 days, plus free levels of Azure services. Once you don use all your credit, dem no go charge your card unless you change am to pay-as-you-go subscription.

> 💁 Microsoft dey offer Azure for Students Starter subscription for students wey never reach 18, but as at di time dem write dis, e no support any IoT services.

### Task - sign up for free cloud subscription

If you be student wey don reach 18 years and above, you fit sign up for Azure for Students subscription. You go need confirm am with school email address. You fit do dis one of two ways:

* Sign up for GitHub student developer pack for [education.github.com/pack](https://education.github.com/pack). Dis one give you access to different tools and offers, including GitHub and Microsoft Azure. Once you don sign up for developer pack, you fit activate Azure for Students offer.

* Sign up direct for Azure for Students account for [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ If dem no recognize your school email address, report an [issue in dis repo](https://github.com/Microsoft/IoT-For-Beginners/issues) and we go see whether dem fit add am to Azure for Students allow list.

If you no be student, or you no get valid school email address, you fit sign up for Azure Free subscription.

* Sign up for Azure Free Subscription for [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Cloud IoT services

Di public MQTT broker wey you don dey use for testing na useful tool when you dey learn, but e get some disadvantages if you wan use am for business:

* Reliability - na free service wey no get any guarantee, and dem fit shut am down anytime
* Security - anybody fit access am, so anybody fit listen to your telemetry or send commands to control your hardware
* Performance - dem design am for only small number of test messages, so e no go manage plenty messages wey dey send
* Discovery - no way to know which devices dey connected

IoT services for cloud dey solve dese problems. Big cloud providers dey maintain dem and invest plenty for reliability, and dem dey ready to fix any problem wey fit happen. Security dey built inside dem to stop hackers from reading your data or sending wrong commands. Dem get high performance too, and dem fit handle millions of messages every day, using cloud to increase capacity as dem need am.

> 💁 Even though you dey pay monthly fee for dese benefits, most cloud providers dey offer free version of their IoT service, with limited number of messages per day or devices wey fit connect. Dis free version usually pass enough for developer to learn about di service. For dis lesson, you go use free version.

IoT devices dey connect to cloud service either by using device SDK (na library wey get code to work with di service features), or direct through communication protocol like MQTT or HTTP. Device SDK usually na di easiest way because e handle everything for you, like knowing which topics to publish or subscribe to, and how to handle security.

![Devices dey connect to service with device SDK. Server code dey connect to di service through SDK too](../../../../../translated_images/pcm/iot-service-connectivity.7e873847921a5d6f.webp)

Your device go then communicate with other parts of your application through dis service - similar to how you send telemetry and receive commands through MQTT. Usually dem dey use service SDK or similar library for dis. Messages dey come from your device go di service, where other parts of your application fit read dem, and dem fit send messages back to your device too.

![Devices wey no get valid secret key no fit connect to IoT service](../../../../../translated_images/pcm/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Dese services dey provide security by knowing all di devices wey fit connect and send data. Dem fit register di devices with di service before, or give dem secret keys or certificates wey dem fit use register themselves with di service di first time dem connect. Unknown devices no fit connect; if dem try, di service go reject di connection and ignore any messages wey dem send.

✅ Do small research: Wetin be di disadvantage of open IoT service wey any device or code fit connect to? You fit find specific examples of hackers wey take advantage of dis?

Other parts of your application fit connect to IoT service, know all di devices wey connect or register, and communicate with dem direct, in bulk or one by one.

> 💁 IoT services dey provide other features too, and cloud providers get other services and applications wey you fit connect to di service. For example, if you wan store all di telemetry messages wey every device send for database, usually na just small number of clicks for di cloud provider configuration tool to connect di service to database and send di data there.

## Create IoT service for cloud

Now wey you get Azure subscription, you fit sign up for IoT service. Microsoft IoT service name na Azure IoT Hub.

![Azure IoT Hub logo](../../../../../translated_images/pcm/azure-iot-hub-logo.28a19de76d0a1932.webp)

Di video below give short overview of Azure IoT Hub:

[![Azure IoT Hub overview video](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Click di image above make you watch video

✅ Take small time do research and read di overview of IoT hub for di [Microsoft IoT Hub documentation](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

You fit configure cloud services wey Azure provide through web-based portal, or with command-line interface (CLI). For dis task, you go use CLI.

### Task - install Azure CLI

To use Azure CLI, you first need install am for your PC or Mac.

1. Follow di instructions for di [Azure CLI documentation](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) to install CLI.

1. Azure CLI get plenty extensions wey add features to manage different Azure services. Install IoT extension by running dis command from your command line or terminal:

    ```sh
    az extension add --name azure-iot
    ```

1. From your command line or terminal, run dis command to log in to your Azure subscription from Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Sef you get plenty Azure subscriptions, like one wey your school provide and your own Azure for Students subscription, you go need choose the one wey you wan use. Run dis command to list all the subscriptions wey you fit access:

    ```sh
    az account list --output table
    ```

    For the output, you go see the name of each subscription together with im `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    To choose the subscription wey you wan use, use dis command:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Change `<SubscriptionId>` to the Id of the subscription wey you wan use. After you run dis command, run the command to list your accounts again. You go see say the `IsDefault` column go show as `True` for the subscription wey you just set.

### Task - create resource group

Azure services, like IoT Hub instances, virtual machines, databases, or AI services, dey called **resources**. Every resource gats dey inside one **Resource Group**, wey be logical group of one or more resources.

> 💁 When you use resource groups, you fit manage plenty services at once. For example, after you don finish all the lessons for dis project, you fit delete the resource group, and e go automatically delete all the resources inside am.

1. Plenty Azure data centers dey around the world, and dem divide am into regions. When you create Azure resource or resource group, you gats specify where you wan make dem create am. Run dis command to get the list of locations:

    ```sh
    az account list-locations --output table
    ```

    You go see list of locations. The list go long.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Write down the value from the `Name` column for the region wey dey closest to you. You fit find the regions for map on the [Azure geographies page](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Run dis command to create resource group wey dem call `soil-moisture-sensor`. Resource group names gats dey unique inside your subscription.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Change `<location>` to the location wey you choose for the previous step.

### Task - create IoT Hub

Now you fit create IoT Hub resource inside your resource group.

1. Use dis command to create your IoT Hub resource:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Change `<hub_name>` to name for your hub. Dis name gats dey unique for the whole world - meaning say nobody else fit create IoT Hub with the same name. Dem dey use dis name for URL wey point to the hub, so e gats dey unique. Use something like `soil-moisture-sensor-` then add unique identifier for the end, like some random words or your name.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Dem go create the IoT Hub. E fit take around one minute to finish.

## Communicate with IoT Hub

For the previous lesson, you use MQTT and send messages go and come for different topics, and each topic get different purpose. Instead of sending messages through different topics, IoT Hub get some defined ways for the device to communicate with the Hub, or for the Hub to communicate with the device.

> 💁 Under the hood, dis communication between IoT Hub and your device fit use MQTT, HTTPS or AMQP.

* Device to cloud (D2C) messages - na messages wey device send go IoT Hub, like telemetry. Your application code fit then read dem from the IoT Hub.

    > 🎓 Under the hood, IoT Hub dey use Azure service wey dem call [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). When you write code to read messages wey dem send to the hub, dem often dey call dem events.

* Cloud to device (C2D) messages - na messages wey application code send through IoT Hub go IoT device

* Direct method requests - na messages wey application code send through IoT Hub go IoT device to request make the device do something, like control actuator. These messages need response so your application code go fit know whether e process dem successfully.

* Device twins - na JSON documents wey dey synchronized between the device and IoT Hub, and dem dey use am to store settings or other properties wey the device report, or wey IoT Hub suppose set for the device (wey dem know as desired) by the IoT Hub.

IoT Hub fit store messages and direct method requests for some period wey you fit configure (and e dey one day by default), so if device or application code lose connection, e still fit collect messages wey dem send while e dey offline after e connect again. Device twins dey stay permanently for the IoT Hub, so device fit connect again any time and get the latest device twin.

✅ Do small research: Read more about these message types for the [Device-to-cloud communications guidance](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), and the [Cloud-to-device communications guidance](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) for the IoT Hub documentation.

## Connect your device to the IoT service

Once dem create the hub, your IoT device fit connect to am. Na registered devices only fit connect to service, so you go need register your device first. When you register am, you fit get connection string wey the device go use to connect. Dis connection string dey specific to the device, and e contain information about IoT Hub, the device, and secret key wey go allow dis device connect.

> 🎓 Connection string na general name for piece of text wey contain connection details. Dem dey use am to connect to IoT Hubs, databases and plenty other services. Dem usually get identifier for the service, like URL, and security information like secret key. Dem dey pass these to SDKs to connect to the service.

> ⚠️ Make sure say connection strings dey secure! Dem go explain security more for one future lesson.

### Task - register your IoT device

You fit register the IoT device with your IoT Hub using Azure CLI.

1. Run dis command to register device:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Change `<hub_name>` to the name wey you use for your IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. When your IoT device connect to your IoT Hub using the SDK, e need connection string wey get the hub URL, together with secret key. Run dis command to get the connection string:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Change `<hub_name>` to the name wey you use for your IoT Hub.

1. Save the connection string wey show for the output, because you go need am later.

### Task - connect your IoT device to the cloud

Follow the guide wey apply to connect your IoT device to the cloud:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-connect-hub.md)

### Task - monitor events

For now, you no go update your server code. Instead, you fit use Azure CLI to monitor events from your IoT device.

1. Make sure say your IoT device dey run and dey send soil moisture telemetry values

1. Run dis command for your command prompt or terminal to monitor messages wey dem send to your IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Change `<hub_name>` to the name wey you use for your IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    The contents of the `payload` go match the message wey your IoT device send.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Dem automatically attach plenty properties to these messages, like the time wey dem send dem. Dem dey call these *annotations*. To see all the message annotations, use dis command:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Change `<hub_name>` to the name wey you use for your IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    The time values for the annotations dey in [UNIX time](https://wikipedia.org/wiki/Unix_time), wey show the number of seconds wey don pass since midnight for 1<sup>st</sup> January 1970.

    Exit the event monitor when you are done.

### Task - control your IoT device

You fit also use Azure CLI to call direct methods on your IoT device.

1. Run dis command for your command prompt or terminal to call the `relay_on` method for the IoT device:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Change `<hub_name>` to the name wey you use for your IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Do the step above again, but set the `--method-name` to `relay_off`. You go see the relay switch off and the matching output from the IoT device.

---

## 🚀 Challenge

The free tier of IoT Hub allow 8,000 messages every day. The code wey you write dey send telemetry messages every 10 seconds. How many messages e go send every day if e send one message every 10 seconds?

Think about how often dem suppose send soil moisture measurements. How you fit change your code so e no go pass the free tier, and check as often as you need but no too often? Wetin if you wan add second device?

## Post-lecture quiz

[Post-lecture quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Review & Self Study

The IoT Hub SDK na open source for both Arduino and Python. For the code repos on GitHub, plenty samples dey show how to work with different IoT Hub features.

* If you dey use Wio Terminal, check out the [Arduino samples on GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* If you dey use Raspberry Pi or Virtual device, check out the [Python samples on GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Assignment

[Learn about cloud services](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->