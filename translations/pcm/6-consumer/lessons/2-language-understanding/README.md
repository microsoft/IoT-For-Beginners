# Understand language

![Overview of dis lesson wey dem draw as sketchnote](../../../../../translated_images/pcm/lesson-22.6148ea28500d9e00.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

## Quiz before di lesson

[Quiz before di lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introduction

For di last lesson, you don change speech to text. Make you fit use am program smart timer, your code gats understand wetin person talk. You fit assume say di user go talk one fixed phrase, like "Set a 3 minute timer", then parse am to know how long di timer suppose last. But dis one no too easy for user. If person talk say "Set a timer for 3 minutes", you or me go understand wetin dem mean, but your code no go understand am; e go dey expect one fixed phrase.

Na here language understanding dey come in. E dey use AI models to interpret text and return di details wey e need. For example, e fit take both "Set a 3 minute timer" and "Set a timer for 3 minutes" and understand say person want timer wey go last 3 minutes.

For dis lesson, you go learn about language understanding models, how to create dem, train dem, and use dem from your code.

For dis lesson, we go cover:

* [Language understanding](#language-understanding)
* [Create language understanding model](#create-a-language-understanding-model)
* [Intents and entities](#intents-and-entities)
* [Use di language understanding model](#use-the-language-understanding-model)

## Language understanding

Humans don dey use language communicate for hundreds of thousands of years. We dey communicate with words, sounds, or actions, and we dey understand wetin person talk—the meaning of di words, sounds, or actions, plus di context. We fit understand when person dey sincere or use sarcasm, so di same words fit mean different things depending on di tone of our voice.

✅ Think about some conversations wey you don get recently. How much of di conversation go hard for computer to understand because e need context?

Language understanding, wey dem also dey call natural-language understanding, na part of one artificial intelligence field wey dem call natural-language processing (or NLP), and e dey deal with reading comprehension, as e dey try understand di details of words or sentences. If you don use voice assistant like Alexa or Siri, you don use language understanding services. Na AI services wey dey work behind di scenes to change "Alexa, play the latest album by Taylor Swift" to my daughter dey dance for sitting room to her favourite songs.

> 💁 Computers don make plenty progress, but dem still get long way to go before dem fit truly understand text. When we talk about language understanding with computers, we no mean anything wey near as advanced as human communication. Instead, we mean to take some words and pull out important details.

As humans, we dey understand language without really thinking about am. If I ask another person to "play the latest album by Taylor Swift", dem go know by instinct wetin I mean. For computer, e harder. E go need take di words wey don change from speech to text, then work out dis information:

* Dem need play music
* Di music na from artist Taylor Swift
* Di particular music na one complete album wey get many tracks in order
* Taylor Swift get plenty albums, so dem need arrange dem by date, and di one wey dem publish most recently na di one wey person want

✅ Think about some other sentences wey you don talk when you dey make request, like ordering coffee or asking family member to pass something give you. Try break dem down into di information wey computer need pull out to understand di sentence.

Language understanding models na AI models wey dem train to pull out certain details from language. Dem dey train am again for particular tasks using transfer learning, the same way you train Custom Vision model with small set of images. You fit take one model, then train am with di text wey you want am to understand.

## Create language understanding model

![Di LUIS logo](../../../../../translated_images/pcm/luis-logo.5cb4f3e88c020ee6.webp)

You fit create language understanding models with LUIS, wey na language understanding service from Microsoft and part of Cognitive Services.

### Task - create authoring resource

To use LUIS, you need create authoring resource.

1. Use dis command to create authoring resource inside your `smart-timer` resource group:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Replace `<location>` with di location wey you use when you create di Resource Group.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > choose another region.

    This will create a free-tier LUIS authoring resource.

### Task - create language understanding app

1. Open di LUIS portal for [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) for your browser, then sign in with di same account wey you don dey use for Azure.

1. Follow di instructions for di dialog to choose your Azure subscription, then choose di `smart-timer-luis-authoring` resource wey you just create.

1. From di *Conversation apps* list, choose di **New app** button to create new application. Give di new app di name `smart-timer`, and set di *Culture* to your language.

    > 💁 E get one field for prediction resource. You fit create another resource just for prediction, but di free authoring resource allow 1,000 predictions every month, wey suppose dey enough for development, so you fit leave am blank.

1. Read di guide wey go show after you create di app to understand di steps wey you need follow to train di language understanding model. Close di guide when you don finish.

## Intents and entities

Language understanding dey based on *intents* and *entities*. Intents na wetin di words dey try do, like playing music, setting timer, or ordering food. Entities na wetin di intent dey refer to, like di album, how long di timer go last, or di kind of food. Each sentence wey di model interpret suppose get at least one intent, and e fit get one or more entities too.

Some examples:

| Sentence                                            | Intent           | Entities                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Play the latest album by Taylor Swift"             | *play music*     | *di latest album by Taylor Swift*         |
| "Set a 3 minute timer"                              | *set timer*    | *3 minutes*                                |
| "Cancel my timer"                                   | *cancel timer* | None                                       |
| "Order 3 large pineapple pizzas and a caesar salad" | *order food*     | *3 large pineapple pizzas*, *caesar salad* |

✅ For di sentences wey you think about earlier, wetin be di intent and any entities inside di sentence?

To train LUIS, first set di entities. Dem fit be fixed list of terms, or dem fit learn am from text. For example, you fit provide fixed list of food wey dey your menu, with different versions (or synonyms) for each word, like *egg plant* and *aubergine* as different versions of *aubergine*. LUIS get pre-built entities wey you fit use too, like numbers and locations.

To set timer, you fit get one entity wey use pre-built number entities for di time, and another one for di units, like minutes and seconds. Each unit fit get different versions to cover singular and plural forms—like minute and minutes.

After you define di entities, create intents. Di model dey learn dem from example sentences wey you provide (wey dem dey call utterances). For example, for one *set timer* intent, you fit provide dis sentences:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

After dat, tell LUIS which parts of di sentences match di entities:

![Di sentence set a timer for 1 minute and 12 seconds, wey dem divide into entities](../../../../../translated_images/pcm/sentence-as-intent-entities.301401696f992259.webp)

Di sentence `set a timer for 1 minute and 12 seconds` get di intent `set timer`. E get 2 entities too, with 2 values each:

|            | time | unit   |
| ---------- | ---: | ------ |
| 1 minute   | 1    | minute |
| 12 seconds | 12   | second |

To train good model, you need different example sentences wey go cover di plenty different ways wey person fit use to ask for di same thing.

> 💁 Just like any AI model, di more data you use to train am, and di more accurate di data be, di better di model go be.

✅ Think about di different ways wey you fit ask for di same thing and expect another person to understand.

### Task - add entities to di language understanding models

For di timer, you need add 2 entities—one for di time unit (minutes or seconds), and one for di number of minutes or seconds.

You fit find instructions for using di LUIS portal inside di [Quickstart: Build your app in LUIS portal documentation for Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. From di LUIS portal, choose di *Entities* tab and add di *number* prebuilt entity by choosing di **Add prebuilt entity** button, then choosing *number* from di list.

1. Create new entity for di time unit with di **Create** button. Name di entity `time unit` and set di type to *List*. Add values for `minute` and `second` to di *Normalized values* list, then add singular and plural forms to di *synonyms* list. Press `return` after you add each synonym to put am inside di list.

    | Normalized value | Synonyms        |
    | ---------------- | --------------- |
    | minute           | minute, minutes |
    | second           | second, seconds |

### Task - add intents to di language understanding models

1. From di *Intents* tab, choose di **Create** button to create new intent. Name dis intent `set timer`.

1. For di examples, enter different ways to set timer using minutes, seconds, and minutes and seconds together. Examples fit be:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Mix number words and numbers so di model go learn how to handle both.

1. As you enter each example, LUIS go start to detect entities, then underline and label any wey e find.

    ![Di examples with numbers and time units wey LUIS underline](../../../../../translated_images/pcm/luis-intent-examples.25716580b2d2723c.webp)

### Task - train and test di model

1. After you configure di entities and intents, you fit train di model with di **Train** button for di top menu. Choose dis button, and di model suppose train within few seconds. Di button go turn grey while e dey train, then e go become active again after e finish.

1. Choose di **Test** button for di top menu to test di language understanding model. Enter text like `set a timer for 5 minutes and 4 seconds` then press return. Di sentence go show for one box under di text box wey you type am inside, and under dat one go be di *top intent*, or di intent wey di model detect with di highest probability. Dis suppose be `set timer`. Di intent name go get di probability wey show how likely e be say di detected intent na di correct one.

1. Choose di **Inspect** option to see how di results break down. You go see di intent with di highest score and its probability percentage, plus lists of di entities wey di model detect.

1. Close di *Test* panel when you don finish testing.

### Task - publish di model

To use dis model from code, you need publish am. When you publish from LUIS, you fit publish am to either staging environment for testing, or production environment for full release. For dis lesson, staging environment dey okay.

1. From di LUIS portal, choose di **Publish** button for di top menu.

1. Make sure say *Staging slot* dey selected, then choose **Done**. You go see notification when dem publish di app.

1. You fit test dis with curl. To build di curl command, you need three values—the endpoint, di application ID (App ID) and API key. You fit access dem from di **MANAGE** tab wey you fit choose from di top menu.

    1. From di *Settings* section, copy di App ID

    1. From di *Azure Resources* section, choose *Authoring Resource*, and copy di *Primary Key* and di *Endpoint URL*

1. Run dis curl command for your command prompt or terminal:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Replace `<endpoint url>` with di Endpoint URL from di *Azure Resources* section.

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Wetin dis call go return na JSON document wey dey give details about the query, the top intent, and list of entities wey dem arrange by type.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    Dis JSON wey dey up come from query wey use `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Use the language understanding model

After dem don publish am, you fit call the LUIS model from code. For earlier lessons, you don use IoT Hub to handle communication with cloud services, send telemetry and listen for commands. Dis one dey happen asynchronously well well - after you send telemetry, your code no dey wait for response, and if cloud service no dey work, you no go know.

For smart timer, we want make e respond sharp-sharp, so we fit tell the user say timer don set, or alert am say cloud services no dey available. To do dis, our IoT device go call web endpoint directly, instead of depending on IoT Hub.

Instead of calling LUIS from the IoT device, you fit use serverless code with another kind of trigger - HTTP trigger. Dis one go let your function app listen for REST requests, and respond to dem. Dis function go be REST endpoint wey your device fit call.

> 💁 Even though you fit call LUIS directly from your IoT device, e better make you use something like serverless code. This way, when you wan change the LUIS app wey you dey call, for example when you train better model or train model for another language, na only your cloud code you go update, no be to redeploy code to maybe thousands or millions of IoT devices.

### Task - create serverless functions app

1. Create Azure Functions app wey dem call `smart-timer-trigger`, and open am for VS Code

1. Add HTTP trigger to dis app wey dem call `speech-trigger` using dis command from inside VS Code terminal:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Dis one go create HTTP trigger wey dem call `text-to-timer`.

1. Test the HTTP trigger by running the functions app. When e run, you go see the endpoint for the output:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Test am by opening the [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL for your browser.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Task - use the language understanding model

1. The SDK for LUIS dey available through Pip package. Add dis line to the `requirements.txt` file to add dependency on dis package:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Make sure say virtual environment dey active for VS Code terminal, then run dis command to install the Pip packages:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 If you get errors, you fit need to upgrade pip with dis command:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Add new entries to the `local.settings.json` file for your LUIS API Key, Endpoint URL, and App ID from the **MANAGE** tab for the LUIS portal:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Replace `<endpoint url>` with the Endpoint URL from the *Azure Resources* section for the **MANAGE** tab. Dis one go be `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Add these imports to the `__init__.py` file:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Dis one dey import some system libraries, plus the libraries wey you go use interact with LUIS.

1. Delete everything wey dey inside the `main` method, then add dis code:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Dis one dey load the values wey you add to the `local.settings.json` file for your LUIS app, create credentials object with your API key, then create LUIS client object to interact with your LUIS app.

1. Dem go call dis HTTP trigger and pass the text wey dem wan understand as JSON, with the text inside property wey dem call `text`. Dis code dey extract the value from the body of the HTTP request, then log am for console. Add dis code to the `main` function:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. To request predictions from LUIS, send prediction request - JSON document wey get the text to predict. Create am with dis code:

    ```python
    prediction_request = { 'query' : text }
    ```

1. After dat, you fit send dis request to LUIS, using the staging slot wey you publish your app to:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. The prediction response get the top intent - the intent wey get the highest prediction score, together with the entities. If the top intent na `set timer`, you fit read the entities to get the time wey timer need:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    The `number` entities go be array of numbers. For example, if you talk say *"Set timer for four minutes and 17 seconds."*, then the `number` array go get 2 integers - 4 and 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Dis code still dey define count for the total time of the timer in seconds. The values from the entities go fill am.

1. The entities no connect to each other, but we fit make some assumptions about dem. Dem go dey in the order wey person talk dem, so you fit use their position for the array know which number match which time unit. For example:

    * *"Set timer for 30 seconds"* - dis one go get one number, `30`, and one time unit, `second` so the one number go match the one time unit.
    * *"Set timer for 2 minutes and 30 seconds"* - dis one go get two numbers, `2` and `30`, and two time units, `minute` and `second` so the first number go match the first time unit (2 minutes), and the second number go match the second time unit (30 seconds).

    The code wey follow dey get the number of items inside the number entities, then use am take extract the first item from each array, then the second one, and so on. Add dis inside the `if` block.

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    For *"Set timer for four minutes and 17 seconds."*, dis one go loop two times, and give these values:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Inside dis loop, use the number and time unit calculate the timer total time, add 60 seconds for each minute, plus the number of seconds for any seconds.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Outside dis loop wey dey go through the entities, log the total time for the timer:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. The function need to return the number of seconds as HTTP response. For the end of the `if` block, add dis:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Dis code dey create payload wey get the timer total number of seconds, convert am to JSON string and return am as HTTP result with status code 200, wey mean say the call succeed.

1. Last, outside the `if` block, handle the case wey dem no recognize the intent by returning error code:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 na the status code for *no find*.

1. Run the function app and test am with curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Replace `<text>` with the text of your request, for example `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    The call to curl go return dis:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    The number of seconds for the timer dey inside the `"seconds"` value.

> 💁 You fit find dis code inside the [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) folder.

### Task - make your function available to your IoT device

1. For your IoT device to call your REST endpoint, e go need know the URL. When you access am earlier, you use `localhost`, wey be shortcut to access REST endpoints for your local machine. To let your IoT device access am, you need either publish am to cloud, or get your IP address make you access am locally.

    > ⚠️ If you dey use Wio Terminal, e easier to run the function app locally, because e get dependency on libraries wey mean say you no fit deploy the function app the same way wey you don do before. Run the function app locally and access am through your computer IP address. If you really wan deploy am to cloud, dem go give information for later lesson about how to do am.

    * Publish the Functions app - follow the instructions for earlier lessons to publish your functions app to cloud. After dem don publish am, the URL go be `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, where `<APP_NAME>` go be the name of your functions app. Make sure say you publish your local settings too.

      When you dey work with HTTP triggers, dem dey secure dem by default with function app key. To get dis key, run dis command:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Copy the value of the `default` entry from the `functionKeys` section.

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      You go need add dis key as query parameter to the URL, so the final URL go be `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, where `<APP_NAME>` go be the name of your functions app, and  `<FUNCTION_KEY>` go be your default function key.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Test the endpoint by using curl take access am.

---

## 🚀 Challenge

Plenty ways dey to request the same thing, like to set timer. Think of different ways to do am, and use dem as examples for your LUIS app. Test dem to see how well your model fit handle different ways wey people fit use request timer.

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Review and study by yourself

* Read more about LUIS and wetin e fit do for the [Language Understanding (LUIS) documentation page for Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Read more about how language understanding dey work for the [natural-language understanding page for Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Read more about HTTP triggers for the [Azure Functions HTTP trigger documentation for Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Assignment

[Cancel the timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->