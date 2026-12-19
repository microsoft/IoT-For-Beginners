# Move your application logic go cloud

![Sketchnote wey give overview of this lesson](../../../../../translated_images/pcm/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.


Dem teach this lesson as part of [IoT for Beginners Project 2 - Digital Agriculture series](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Control your IoT device with serverless code](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introduction

For di last lesson, you learn how to connect your plant soil moisture monitoring and relay control to IoT service wey dey based for cloud. Di next step na to move di server code wey dey control di relay timing go cloud. For this lesson, you go learn how to do am with serverless functions.

For this lesson we go cover:

* [Wetin be serverless?](#what-is-serverless)
* [Create serverless application](#create-a-serverless-application)
* [Create IoT Hub event trigger](#create-an-iot-hub-event-trigger)
* [Send direct method requests from serverless code](#send-direct-method-requests-from-serverless-code)
* [Deploy your serverless code go cloud](#deploy-your-serverless-code-to-the-cloud)

## Wetin be serverless?

Serverless, or serverless computing, na to create small pieces of code wey dey run for cloud when different kinds of events happen. When di event happen, dem go run your code and give am information about di event. Plenty different things fit cause these events, including web requests, messages wey dem put for queue, changes to data for database, or messages wey IoT devices send go IoT service.

![Events wey dey go from IoT service to serverless service, as many functions dey process all of dem at di same time](../../../../../translated_images/pcm/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 If you don use database triggers before, you fit think of am as di same thing: event dey trigger code, for example when dem insert row.

![When plenty events dey come at di same time, di serverless service dey scale up to run all of dem at di same time](../../../../../translated_images/pcm/serverless-scaling.f8c769adf0413fd1.webp)

Dem go run your code only when di event happen; nothing dey keep am running for other times. Di event happen, dem load and run your code. Dis one make serverless fit scale well well — if plenty events happen at di same time, di cloud provider fit run your function as many times as you need at di same time across any servers wey dem get available. Di bad side be say, if you need to share information between events, you go need save am somewhere like database instead of keeping am for memory.

You go write your code as function wey dey take details about di event as parameter. You fit use plenty different programming languages to write these serverless functions.

> 🎓 Dem dey also call serverless Functions as a service (FaaS) because dem dey implement each event trigger as function for code.

Even though di name talk say serverless, e still dey use servers. Dem call am that one because as developer, you no need worry about di servers wey your code need to run. Wetin matter to you na say dem run your code when event happen. Di cloud provider get serverless *runtime* wey dey arrange servers, networking, storage, CPU, memory and everything else wey your code need to run. Dis model mean say you no fit pay per server for di service, because no server dey assigned to you. Instead, you dey pay for di time wey your code dey run and di amount of memory wey e use.

> 💰 Serverless na one of di cheapest ways to run code for cloud. For example, as at di time dem write this, one cloud provider allow all your serverless functions to run 1,000,000 times altogether every month before dem start to charge you. After dat, dem charge US$0.20 for every 1,000,000 times wey dem run am. When your code no dey run, you no dey pay.

As IoT developer, serverless model suit you well. You fit write function wey go run when messages come from any IoT device wey connect to your IoT service for cloud. Your code go handle all di messages wey dem send, but e go run only when e need to.

✅ Look back at di code wey you write as server code wey dey listen to messages over MQTT. How you think say e fit run for cloud with serverless? Wetin you think say you go change for di code to support serverless computing?

> 💁 Serverless model dey move go other cloud services too, no be only to run code. For example, serverless databases dey available for cloud with serverless pricing model, where you dey pay for each request wey you make to di database, like query or insert. Dem usually base di price on di amount of work wey dem do to handle di request. For example, one select wey return one row using primary key go cost less than complicated operation wey join plenty tables and return thousands of rows.

## Create serverless application

Dem dey call Microsoft serverless computing service Azure Functions.

![Azure Functions logo](../../../../../translated_images/pcm/azure-functions-logo.1cfc8e3204c9c44a.webp)

Di short video below give overview of Azure Functions

[![Video wey give overview of Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Click di image above make you watch video

✅ Take small time do research and read di overview of Azure Functions for di [Microsoft Azure Functions documentation](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

To write Azure Functions, first create Azure Functions app with di language wey you choose. From di start, Azure Functions dey support Python, JavaScript, TypeScript, C#, F#, Java, and Powershell. For this lesson, you go learn how to write Azure Functions app with Python.

> 💁 Azure Functions dey support custom handlers too, so you fit write your functions with any language wey dey support HTTP requests, including old languages like COBOL.

Functions apps get one or more *triggers* — functions wey dey respond to events. You fit get plenty triggers inside one function app, and dem all go share common configuration. For example, for di configuration file for your Functions app, you fit put di connection details for your IoT Hub, and all di functions for di app fit use am to connect and listen for events.

### Task - install Azure Functions tooling

> As at di time dem write this, Azure Functions code tools no dey work fully with Python projects on Apple Silicon. You go need use Intel-based Mac, Windows PC, or Linux PC instead.

One fine thing about Azure Functions na say you fit run dem for your own computer. You fit run di same runtime wey dem dey use for cloud for your computer, so you fit write code wey dey respond to IoT messages and run am locally. You fit even debug your code as e dey handle events. Once you don satisfied with your code, you fit deploy am go cloud.

Azure Functions tooling dey available as CLI, wey dem dey call Azure Functions Core Tools.

1. Install Azure Functions core tools by following di instructions for di [Azure Functions Core Tools documentation](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Install Azure Functions extension for VS Code. This extension dey support creating, debugging and deploying Azure functions. Check di [Azure Functions extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) for instructions on how to install this extension for VS Code.

When you deploy your Azure Functions app go cloud, e need small amount of cloud storage to keep things like application files and log files. When you run your Functions app locally, you still need connect to cloud storage, but instead of using real cloud storage, you fit use storage emulator wey dem dey call [Azurite](https://github.com/Azure/Azurite). E dey run locally but e dey behave like cloud storage.

> 🎓 For Azure, di storage wey Azure Functions dey use na Azure Storage Account. These accounts fit store files, blobs, data for tables, or data for queues. You fit share one storage account between plenty apps, like Functions app and web app.

1. Azurite na Node.js app, so you go need install Node.js. You fit find download and installation instructions for di [Node.js website](https://nodejs.org/). If you dey use Mac, you fit install am from [Homebrew](https://formulae.brew.sh/formula/node).

1. Install Azurite with dis command (`npm` na tool wey dey install when you install Node.js):

    ```sh
    npm install -g azurite
    ```

1. Create folder wey dem call `azurite` make Azurite use am to store data:

    ```sh
    mkdir azurite
    ```

1. Run Azurite, and give am this new folder:

    ```sh
    azurite --location azurite
    ```

    Di Azurite storage emulator go start up and ready for local Functions runtime to connect.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Task - create Azure Functions project

You fit use Azure Functions CLI to create new Functions app.

1. Create folder for your Functions app and go inside am. Call am `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Create Python virtual environment inside this folder:

    ```sh
    python3 -m venv .venv
    ```

1. Activate di virtual environment:

    * For Windows:
        * If you dey use Command Prompt, or Command Prompt through Windows Terminal, run:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * If you dey use PowerShell, run:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * For macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 You suppose run these commands from di same place wey you run di command to create di virtual environment. You no go ever need enter di `.venv` folder. You suppose always run di activate command and any commands to install packages or run code from di folder wey you dey when you create di virtual environment.

1. Run dis command to create Functions app inside this folder:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Dis one go create three files inside di current folder:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Di `local.settings.json` file get setting for di storage account wey di Functions app go use. E dey default to empty setting, so you need set am. To connect to Azurite local storage emulator, set dis value to this:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Install di Pip packages wey you need with di requirements file:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Di Pip packages wey you need suppose dey inside this file, so when dem deploy di Functions app go cloud, di runtime fit make sure say e install di correct packages.

1. To test whether everything dey work well, you fit start di Functions runtime. Run dis command to do am:

    ```sh
    func start
    ```

    You go see di runtime start up and report say e no find any job function (triggers).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ If firewall notification show, allow access because di `func` application need to read and write to your network.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > You fit ignore these warnings as long as di Functions app start well and list di functions wey dey run. As dem mention for [this question on the Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) you fit ignore am.

1. Stop di Functions app by pressing `ctrl+c`.

1. Open di current folder for VS Code, either by opening VS Code and then opening this folder, or by running dis:

    ```sh
    code .
    ```

    VS Code go detect your Functions project and show notification wey talk say:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Di notification](../../../../../translated_images/pcm/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Make sure Python virtual environment dey run for VS Code terminal. Stop am and start am again if e necessary.

## Create IoT Hub event trigger

Functions app na shell for your serverless code. To respond to IoT Hub events, you fit add IoT Hub trigger to this app. This trigger need connect to the stream of messages wey dem dey send to IoT Hub and respond to dem. To get this stream of messages, your trigger need connect to the IoT Hubs *endpoint wey Event Hub fit use*.

IoT Hub dey based on another Azure service wey dem dey call Azure Event Hubs. Event Hubs na service wey allow you send and receive messages; IoT Hub extend am to add features for IoT devices. The way you go connect to read messages from IoT Hub na the same way you go do am if you dey use Event Hubs.

✅ Do small research: Read overview of Event Hubs for the [Azure Event Hubs documentation](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). How the basic features compare with IoT Hub?

For IoT device to connect to IoT Hub, e must use secret key wey make sure say na devices wey get permission fit connect. Na the same thing apply when you connect to read messages; your code go need connection string wey get secret key, plus details about the IoT Hub.

> 💁 The default connection string wey you get get **iothubowner** permissions, wey give any code wey use am full permissions for the IoT Hub. E better make you connect with the lowest level of permissions wey you need. Dem go cover this for the next lesson.

Once your trigger don connect, dem go call the code inside the function for every message wey dem send to IoT Hub, no matter which device send am. Dem go pass the message to the trigger as parameter.

### Task - get connection string for the Event Hub compatible endpoint

1. Run this command from VS Code terminal to get connection string for the IoT Hubs Event Hub compatible endpoint:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Replace `<hub_name>` with the name wey you use for your IoT Hub.

1. For VS Code, open the `local.settings.json` file. Add this extra value inside the `Values` section:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Replace `<connection string>` with the value from the step before this one. You go need add comma after the line above to make this valid JSON.

### Task - create event trigger

You don ready now to create the event trigger.

1. Run this command from inside the `soil-moisture-trigger` folder from VS Code terminal:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    This go create new Function wey dem call `iot-hub-trigger`. The trigger go connect to the Event Hub compatible endpoint for IoT Hub, so you fit use event hub trigger. No special IoT Hub trigger dey.

This go create folder inside the `soil-moisture-trigger` folder wey dem call `iot-hub-trigger` wey get this function. This folder go get these files inside am:

* `__init__.py` - this na the Python code file wey get the trigger, e dey use the standard Python file name way to turn this folder into Python module.

    This file go get this code inside am:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    The main part of the trigger na the `main` function. Na this function dem dey call with the events from IoT Hub. This function get parameter wey dem call `event` wey get an `EventHubEvent`. Every time dem send message to IoT Hub, dem dey call this function and pass the message as the `event`, together with properties wey be the same as the annotations wey you see for the last lesson.

    The core of this function logs the event.

* `function.json` - this get configuration for the trigger. The main configuration dey inside section wey dem call `bindings`. Binding na the name for connection between Azure Functions and other Azure services. This function get input binding to event hub - e connect to event hub and receive data.

    > 💁 You fit also get output bindings so say output from function go another service. For example, you fit add output binding to database and return IoT Hub event from the function, and dem go put am inside the database automatically.

    ✅ Do small research: Read about bindings for the [Azure Functions triggers and bindings concepts documentation](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    The `bindings` section get configuration for the binding. The values wey matter na:

  * `"type": "eventHubTrigger"` - this dey tell the function say e need listen to events from Event Hub
  * `"name": "events"` - this na the parameter name wey you go use for Event Hub events. E match the parameter name for the `main` function for the Python code.
  * `"direction": "in"` - this na input binding; data from event hub dey enter the function
  * `"connection": ""` - this dey set the name of the setting wey e go read connection string from. When you dey run am locally, e go read this setting from the `local.settings.json` file.

    > 💁 You no fit store connection string inside the `function.json` file; you must read am from the settings. This one dey prevent you from exposing your connection string by mistake.

1. Because of [one bug for Azure Functions template](https://github.com/Azure/azure-functions-templates/issues/1250), the `function.json` get wrong value for the `cardinality` field. Change this field from `many` to `one`:

    ```json
    "cardinality": "one",
    ```

1. Change the value of `"connection"` inside the `function.json` file make e point to the new value wey you add to the `local.settings.json` file:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Remember - e need point to the setting, e no suppose contain the actual connection string.

1. The connection string get the `eventHubName` value, so you need clear the value for this inside the `function.json` file. Change this value to empty string:

    ```json
    "eventHubName": "",
    ```

### Task - run the event trigger

1. Make sure say you no dey run IoT Hub event monitor. If e dey run at the same time as Functions app, Functions app no go fit connect and receive events.

    > 💁 Different apps fit connect to IoT Hub endpoints with different *consumer groups*. Dem go cover these for later lesson.

1. To run Functions app, run this command from VS Code terminal

    ```sh
    func start
    ```

    Functions app go start, and e go find the `iot-hub-trigger` function. E go then process any events wey dem don send to IoT Hub during the past day.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Dem go put each call to the function inside one `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` block for the output, so you fit see how many messages dem process for each function call.

1. Make sure say your IoT device dey run. You go see new soil moisture messages dey appear for Functions app.

1. Stop and start Functions app again. You go see say e no go process old messages again; e go only process new messages.

> 💁 VS Code fit help you debug your Functions too. You fit set break points by clicking the border beside the start of each line of code, or put cursor on one line of code and choose *Run -> Toggle breakpoint*, or press `F9`. You fit start debugger by choosing *Run -> Start debugging*, pressing `F5`, or choosing the *Run and debug* pane and choosing the **Start debugging** button. If you do this, you fit see details of the events wey dem dey process.

#### Troubleshooting

* If you get this error:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Check say Azurite dey run and say you don set the `AzureWebJobsStorage` inside the `local.settings.json` file to `UseDevelopmentStorage=true`.

* If you get this error:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Check say you don set the `cardinality` inside the `function.json` file to `one`.

* If you get this error:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Check say you don set the `eventHubName` inside the `function.json` file to empty string.

## Send direct method requests from serverless code

Up till now, your Functions app dey listen to messages from IoT Hub through the Event Hub compatible end point. Now you need send commands to the IoT device. You go do this by using another connection to IoT Hub through the *Registry Manager*. Registry Manager na tool wey allow you see which devices don register with IoT Hub, and communicate with those devices by sending cloud to device messages, direct method requests or updating device twin. You fit also use am to register, update or delete IoT devices from IoT Hub.

To connect to Registry Manager, you need connection string.

### Task - get Registry Manager connection string

1. To get the connection string, run this command:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Replace `<hub_name>` with the name wey you use for your IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. For VS Code, open the `local.settings.json` file. Add this extra value inside the `Values` section:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Replace `<connection string>` with the value from the step before this one. You go need add comma after the line above to make this valid JSON.

### Task - send direct method request to device

1. SDK for Registry Manager dey available through Pip package. Add this line to the `requirements.txt` file to add dependency on this package:

    ```sh
    azure-iot-hub
    ```

1. Make sure say virtual environment dey active for VS Code terminal, then run this command to install the Pip packages:

    ```sh
    pip install -r requirements.txt
    ```

1. Add these imports to the `__init__.py` file:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    This dey import some system libraries, and the libraries wey you go use to interact with Registry Manager and send direct method requests.

1. Remove the code wey dey inside the `main` method, but leave the method itself.

1. Inside the `main` method, add this code:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    This code dey extract the body of the event wey get the JSON message wey the IoT device send.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Add this code underneath:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    This code dey get soil moisture from the message. E then check the soil moisture, and based on the value, e create helper class for direct method request for the `relay_on` or `relay_off` direct method. The method request no need payload, so dem dey send empty JSON document.

1. Add this code underneath:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    This code dey load the `REGISTRY_MANAGER_CONNECTION_STRING` from the `local.settings.json` file. Dem dey make the values for this file available as environment variables, and you fit read dem with the `os.environ` function, wey dey return dictionary of all the environment variables.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Add this code below:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    This code dey tell the registry manager make e send the direct method request go the device wey send the telemetry.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Run the Functions app, and make sure say your IoT device dey send data. You go see the messages dey process and the direct method requests dey send. Move the soil moisture sensor enter and comot from the soil to see the values change and the relay switch on and off

> 💁 You fit find this code for the [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) folder.

## Deploy your serverless code go cloud

Your code don dey work for your computer now, so the next step na to deploy the Functions App go cloud.

### Task - create the cloud resources

You need to deploy your Functions app to a Functions App resource for Azure, inside the Resource Group wey you create for your IoT Hub. You go also need to create a Storage Account for Azure to replace the one wey you dey emulate locally.

1. Run this command to create a storage account:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Replace `<storage_name>` with a name for your storage account. The name gats dey unique for everywhere because e form part of the URL wey people use to access the storage account. You fit use only small letters and numbers for this name, no other characters, and e no fit pass 24 characters. Use something like `sms` then add one unique identifier for the end, like some random words or your name.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Run this command to create a Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Replace `<location>` with the location wey you use when you create the Resource Group for the previous lesson.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Task - upload your application settings

When you develop your Functions App, you store some settings inside the `local.settings.json` file for the connection strings for your IoT Hub. You need to write these settings to Application Settings inside your Function App for Azure, so your code fit use dem.

> 🎓 The `local.settings.json` file na only for local development settings, and you no suppose check am into source code control, like GitHub. When you deploy go cloud, you go use Application Settings. Application Settings na key/value pairs wey dey hosted for cloud, and your code or the runtime go read dem from environment variables when e dey connect your code to IoT Hub.

1. Run this command to set the `IOT_HUB_CONNECTION_STRING` setting inside the Functions App Application Settings:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Replace `<functions_app_name>` with the name wey you use for your Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Do the step wey dey above again, but set the value of `REGISTRY_MANAGER_CONNECTION_STRING` to the matching value from your `local.settings.json` file.

When you run these commands, dem go also show one list of all the Application Settings for the function app. You fit use am check say you set your values correct.

> 💁 You go see say dem don already set one value for `AzureWebJobsStorage`. For your `local.settings.json` file, dem set this to a value wey use the local storage emulator. When you create the Functions App, you pass the storage account as one parameter, and e set this setting automatically.

### Task - deploy your Functions App go cloud

Now wey the Functions App don ready, you fit deploy your code.

1. Run this command from the VS Code terminal to publish your Functions App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Replace `<functions_app_name>` with the name wey you use for your Functions App.

Dem go package the code and send am go the Functions App, where dem go deploy am and start am. You go see plenty console output, and e go end with confirmation say dem don deploy am and one list of the functions wey dem deploy. For this case, na only the trigger go dey for the list.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Make sure say your IoT device dey run. Change the moisture level by adjusting the soil moisture, or move the sensor enter and comot from the soil. You go see the relay switch on and off as the soil moisture change.

---

## 🚀 Challenge

For the previous lesson, you manage timing for the relay by unsubscribing from MQTT messages while the relay dey on, and for small time after dem switch am off. You no fit use this method here - you no fit unsubscribe your IoT Hub trigger.

Think about different ways wey you fit handle this inside your Functions App.

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Review & Self Study

* Read about serverless computing for the [Serverless Computing page for Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Read about how to use serverless for Azure, plus some more examples for the [Go serverless for your IoT needs Azure blog post](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Learn more about Azure Functions for the [Azure Functions YouTube channel](https://www.youtube.com/c/AzureFunctions)

## Assignment

[Add manual relay control](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->