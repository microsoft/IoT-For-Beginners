# Add manual control for relay

## Instructions

Dem fit trigger serverless code with plenty different things, including HTTP requests. You fit use HTTP triggers add manual override to your relay control, so person fit turn the relay on or off through web request.

For dis assignment, you need add two HTTP triggers to your Functions App to turn the relay on and off, using wetin you don learn for dis lesson to send commands to the device.

Some hints:

* You fit add HTTP trigger to your existing Functions App with dis command:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Change `<trigger name>` to the name for your HTTP trigger. Use something like `relay_on` and `relay_off`

* HTTP triggers fit get access control. By default, dem need function-specific API key make you pass am with the URL to run. For dis assignment, you fit remove dis restriction so anybody fit run the function. To do dis, update the `authLevel` setting for the `function.json` file for the HTTP triggers to dis:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 You fit read more about dis access control for the [Function access keys documentation](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP triggers dey support GET and POST requests by default. Dis mean say you fit call dem with your web browser - web browsers dey make GET requests.

    When you run your Functions App locally, you go see the URL for the trigger:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Paste the URL for your browser and press `return`, or `Ctrl+click` (`Cmd+click` for macOS) the link for the terminal window inside VS Code to open am for your default browser. Dis go run the trigger.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* When you deploy the Functions App, the HTTP trigger URL go be:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Where `<functions app name>` na the name of your Functions App, and `<trigger name>` na the name of your trigger.

## Marking guide

| Criteria | Excellent | Satisfactory | Needs improvement |
| -------- | --------- | -------- | ----------------- |
| Create HTTP triggers | Created 2 triggers to turn the relay on and off, with correct names | Created one trigger with a correct name | No trigger was created |
| Control the relay from the HTTP triggers | Connected both triggers to IoT Hub and controlled the relay well | Connected one trigger to IoT Hub and controlled the relay well | Could not connect the triggers to IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->