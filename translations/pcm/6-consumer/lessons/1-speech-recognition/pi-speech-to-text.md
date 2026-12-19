# Speech go text - Raspberry Pi

For dis part of di lesson, you go write code wey go change speech for di audio wey you record to text, using di speech service.

## Send di audio go di speech service

You fit send di audio go di speech service using REST API. To use di speech service, first you need request access token, then use dat token to access di REST API. Dis access tokens dey expire after 10 minutes, so your code suppose dey request dem regularly to make sure say dem always dey up to date.

### Task - get access token

1. Open di `smart-timer` project for your Pi.

1. Remove di `play_audio` function. You no need am again because you no want smart timer to repeat wetin you talk back to you.

1. Add dis import for di top of di `app.py` file:

    ```python
    import requests
    ```

1. Add dis code above di `while True` loop to declare some settings for di speech service:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Replace `<key>` with di API key for your speech service resource. Replace `<location>` with di location wey you use wen you create di speech service resource.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. For underneath dis, add dis function to get access token:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Dis one dey call token issuing endpoint, and e dey pass di API key as header. Dis call dey return access token wey you fit use to call di speech services.

1. For underneath dis, declare function to change speech for di audio wey you record to text using REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Inside dis function, set up di REST API URL and headers:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Dis one dey build URL using di location of di speech services resource. E then dey put di access token from di `get_access_token` function inside di headers, together with di sample rate wey dem use to record di audio. Last, e dey define some parameters to pass wit di URL, wey get di language wey dem speak for di audio.

1. For underneath dis, add dis code to call di REST API and get di text back:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Dis one dey call di URL and decode di JSON value wey dey come inside di response. Di `RecognitionStatus` value for di response dey show whether di call fit successfully change speech to text, and if e `Success` be, di function go return di text; if no be, e go return empty string.

1. Above di `while True:` loop, define function to process di text wey di speech-to-text service return. For now, dis function go just print di text for console.

    ```python
    def process_text(text):
        print(text)
    ```

1. Last, replace di call to `play_audio` inside di `while True` loop wit call to di `convert_speech_to_text` function, and pass di text to di `process_text` function:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Run di code. Press di button and talk into di microphone. Release di button wen you don finish, and dem go change di audio to text and print am for di console.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Try different kinds of sentences, including sentences wey get words wey sound di same but get different meanings. For example, if you dey talk English, talk 'I want to buy two bananas and an apple too', and notice how e go use di correct to, two and too based on di context of di word, no be only how e sound.

> 💁 You fit find dis code inside di [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) folder.

😀 Your speech-to-text program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->