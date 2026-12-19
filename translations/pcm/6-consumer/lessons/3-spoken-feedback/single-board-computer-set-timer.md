# Set taima - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go call your serverless code to sabi wetin di speech mean, then set taima for your virtual IoT device or Raspberry Pi based on wetin you get.

## Set taima

You need send di text wey come back from di speech-to-text call go your serverless code make LUIS process am and return di number of seconds for di taima. You fit use dis number of seconds set taima.

You fit set taima wit di Python `threading.Timer` class. Dis class dey take delay time and one function, and di function go run after di delay time don pass.

### Task - send di text go di serverless function

1. Open di `smart-timer` project for VS Code, and make sure say di virtual environment don load for di terminal if you dey use virtual IoT device.

1. Above di `process_text` function, declare one function wey dem call `get_timer_time` to call di REST endpoint wey you create:

    ```python
    def get_timer_time(text):
    ```

1. Add dis code to dis function to define di URL wey you wan call:

    ```python
    url = '<URL>'
    ```

    Replace `<URL>` wit di URL of your REST endpoint wey you build for di last lesson, either for your computer or for di cloud.

1. Add dis code to set di text as property wey you pass as JSON to di call:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Under dis one, collect di `seconds` from di response payload, and return 0 if di call fail:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Successful HTTP calls dey return status code for di 200 range, and your serverless code dey return 200 if e don process di text and recognize am as di set-timer intent.

### Task - set taima for background thread

1. Add dis import statement for di top of di file to import di Python threading library:

    ```python
    import threading
    ```

1. Above di `process_text` function, add one function to talk response. For now, e go only write to di console, but later for dis lesson e go talk di text.

    ```python
    def say(text):
        print(text)
    ```

1. Under dis one, add one function wey taima go call to announce say di taima don finish:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Dis function dey take di number of minutes and seconds for di taima, then build one sentence to talk say di taima don finish. E go check di number of minutes and seconds, and only include each time unit if e get number. For example, if di number of minutes na 0, na only seconds dem go include for di message. Dem go then send dis sentence go di `say` function.

1. Under dis one, add dis `create_timer` function to create taima:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Dis function dey take di total number of seconds for di taima wey dem go send for di command, then e dey change am to minutes and seconds. E go then create and start taima object wit di total number of seconds, and pass di `announce_timer` function and one list wey get di minutes and seconds. When di taima time reach, e go call di `announce_timer` function, then pass wetin dey inside dis list as di parameters - so di first item for di list go pass as di `minutes` parameter, and di second item as di `seconds` parameter.

1. For di end of di `create_timer` function, add small code to build message wey dem go talk to di user to announce say di taima dey start:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Again, dis one go only include di time unit wey get value. Dem go then send dis sentence go di `say` function.

1. Add dis one for di end of di `process_text` function to get di time for di taima from di text, then create di taima:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Dem go only create di taima if di number of seconds pass 0.

1. Run di app, and make sure say di function app dey run too. Set some taimas, and di output go show say dem don set di taima, then e go show when di time reach:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 You fit find dis code for di [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) or [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folder.

😀 Your taima program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->