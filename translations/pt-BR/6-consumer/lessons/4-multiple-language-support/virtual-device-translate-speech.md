# Traduzir fala - Dispositivo IoT virtual

Nesta parte da lição, você escreverá código para traduzir a fala ao convertê-la em texto usando o serviço de fala e, em seguida, traduzirá o texto usando o serviço Translator antes de gerar uma resposta falada.

## Usar o serviço de fala para traduzir a fala

O serviço de fala pode receber fala e não apenas convertê-la em texto no mesmo idioma, mas também traduzir o resultado para outros idiomas.

### Tarefa - usar o serviço de fala para traduzir a fala

1. Abra o `smart-timer` projeto no VS Code e verifique se o ambiente virtual está carregado no terminal.

1. Adicione as seguintes instruções de importação abaixo das importações existentes:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Isso importa as classes usadas para traduzir fala e uma `requests` biblioteca que será usada para fazer uma chamada ao serviço Translator mais adiante nesta lição.

1. Seu temporizador inteligente terá 2 idiomas definidos: o idioma do servidor usado para treinar o LUIS (o mesmo idioma também é usado para criar as mensagens faladas ao usuário), e o idioma falado pelo usuário. Atualize a `language` variável para que seja o idioma falado pelo usuário e adicione uma nova variável chamada `server_language` para o idioma usado para treinar o LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Substitua `<user language>` pelo nome de localidade do idioma em que você falará, por exemplo `fr-FR` para francês ou `zn-HK` para cantonês.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pt-BR/bing-translate.348aa796d6efe2a9.webp)

1. Substitua as declarações de `recognizer_config` e `recognizer` pelo seguinte:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Isso cria uma configuração de tradução para reconhecer a fala no idioma do usuário e criar traduções nos idiomas do usuário e do servidor. Em seguida, usa essa configuração para criar um reconhecedor de tradução — um reconhecedor de fala que pode traduzir o resultado do reconhecimento de fala para vários idiomas.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Atualize a `recognized` função, substituindo todo o conteúdo dela pelo seguinte:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Este código verifica se o evento de reconhecimento foi acionado porque a fala foi traduzida (esse evento pode ser acionado em outros momentos, como quando a fala é reconhecida, mas não traduzida). Se a fala tiver sido traduzida, ele encontrará a tradução no dicionário de `args.result.translations` que corresponde ao idioma do servidor.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Execute este código para testar as traduções. Verifique se o aplicativo de funções está em execução e solicite um temporizador no idioma do usuário, falando você mesmo nesse idioma ou usando um aplicativo de tradução.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Traduzir texto usando o serviço Translator

O serviço de fala não oferece suporte à tradução de texto de volta para fala. Em vez disso, você pode usar o serviço Translator para traduzir o texto. Esse serviço tem uma API REST que você pode usar para traduzir o texto.

### Tarefa - usar o recurso Translator para traduzir texto

1. Adicione a chave da API do Translator abaixo de `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Substitua `<key>` pela chave da API do recurso do serviço Translator.

1. Acima da `say` função, defina uma `translate_text` função que traduzirá o texto do idioma do servidor para o idioma do usuário:

    ```python
    def translate_text(text):
    ```

1. Dentro desta função, defina a URL e os cabeçalhos da chamada à API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    A URL desta API não é específica de uma região; em vez disso, a região é passada em um cabeçalho. A chave da API é usada diretamente, portanto, ao contrário do serviço de fala, não é necessário obter um token de acesso da API emissora de tokens.

1. Abaixo disso, defina os parâmetros e o corpo da chamada:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    O `params` define os parâmetros a serem passados para a chamada à API, especificando os idiomas de origem e destino. Essa chamada traduzirá o texto no idioma `from` para o idioma `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Faça a chamada à API REST e obtenha a resposta:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    A resposta recebida é um array JSON com um item que contém as traduções. Esse item tem um array com as traduções de todos os itens passados no corpo da solicitação.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Retorne a propriedade `test` da primeira tradução do primeiro item no array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Atualize a `say` função para traduzir o texto a ser falado antes que o SSML seja gerado:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Este código também imprime no console as versões original e traduzida do texto.

1. Execute seu código. Verifique se o aplicativo de funções está em execução e solicite um temporizador no idioma do usuário, falando você mesmo nesse idioma ou usando um aplicativo de tradução.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Devido às diferentes maneiras de dizer algo em diferentes idiomas, talvez você obtenha traduções um pouco diferentes dos exemplos fornecidos ao LUIS. Se isso acontecer, adicione mais exemplos ao LUIS, treine novamente e publique o modelo outra vez.

> 💁 Você pode encontrar este código em [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) pasta.

😀 Seu programa de temporizador multilíngue foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->