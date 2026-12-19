# Traduzir fala - Dispositivo IoT virtual

Nesta parte da lição, vai escrever código para traduzir a fala ao convertê-la em texto através do serviço de fala e, em seguida, traduzir o texto através do serviço Translator antes de gerar uma resposta falada.

## Utilizar o serviço de fala para traduzir fala

O serviço de fala pode receber fala e não só convertê-la em texto no mesmo idioma, como também traduzir o resultado para outros idiomas.

### Tarefa - utilizar o serviço de fala para traduzir fala

1. Abra o `smart-timer` projeto no VS Code e certifique-se de que o ambiente virtual está carregado no terminal.

1. Adicione as seguintes instruções de importação abaixo das importações existentes:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Isto importa as classes utilizadas para traduzir fala e uma biblioteca `requests` que será utilizada para efetuar uma chamada ao serviço Translator mais adiante nesta lição.

1. O seu temporizador inteligente terá 2 idiomas definidos: o idioma do servidor utilizado para treinar o LUIS (o mesmo idioma também é utilizado para criar as mensagens a dizer ao utilizador), e o idioma falado pelo utilizador. Atualize a `language` variável para corresponder ao idioma que será falado pelo utilizador e adicione uma nova variável chamada `server_language` para o idioma utilizado para treinar o LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Substitua `<user language>` pelo nome da localidade do idioma em que vai falar, por exemplo `fr-FR` para francês ou `zn-HK` para cantonês.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pt-PT/bing-translate.348aa796d6efe2a9.webp)

1. Substitua as declarações `recognizer_config` e `recognizer` pelas seguintes:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Isto cria uma configuração de tradução para reconhecer fala no idioma do utilizador e criar traduções nos idiomas do utilizador e do servidor. Em seguida, utiliza esta configuração para criar um reconhecedor de tradução — um reconhecedor de fala que pode traduzir o resultado do reconhecimento de fala para vários idiomas.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Atualize a função `recognized` , substituindo todo o conteúdo da função pelo seguinte:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Este código verifica se o evento de reconhecimento foi acionado porque a fala foi traduzida (este evento pode ser acionado noutras situações, como quando a fala é reconhecida, mas não traduzida). Se a fala tiver sido traduzida, procura a tradução no dicionário `args.result.translations` que corresponde ao idioma do servidor.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Execute este código para testar as traduções. Certifique-se de que a sua aplicação de funções está em execução e peça um temporizador no idioma do utilizador, falando esse idioma ou utilizando uma aplicação de tradução.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Traduzir texto utilizando o serviço Translator

O serviço de fala não suporta a tradução de texto para fala. Em vez disso, pode utilizar o serviço Translator para traduzir o texto. Este serviço tem uma API REST que pode utilizar para traduzir o texto.

### Tarefa - utilizar o recurso Translator para traduzir texto

1. Adicione a chave da API do Translator abaixo de `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Substitua `<key>` pela chave da API do recurso do serviço Translator.

1. Acima da função `say` , defina uma função `translate_text` que traduza texto do idioma do servidor para o idioma do utilizador:

    ```python
    def translate_text(text):
    ```

1. Dentro desta função, defina o URL e os cabeçalhos para a chamada à API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    O URL desta API não é específico de uma localização; em vez disso, a localização é transmitida num cabeçalho. A chave da API é utilizada diretamente, pelo que, ao contrário do serviço de fala, não é necessário obter um token de acesso da API emissora de tokens.

1. Abaixo disto, defina os parâmetros e o corpo da chamada:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    O `params` define os parâmetros a transmitir à chamada da API, especificando os idiomas de origem e de destino. Esta chamada traduz texto no idioma `from` para o idioma `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Efetue a chamada à API REST e obtenha a resposta:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    A resposta recebida é uma matriz JSON com um item que contém as traduções. Este item tem uma matriz com as traduções de todos os itens transmitidos no corpo.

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

1. Devolva a propriedade `test` da primeira tradução do primeiro item da matriz:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Atualize a função `say` para traduzir o texto a dizer antes de o SSML ser gerado:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Este código também apresenta na consola as versões original e traduzida do texto.

1. Execute o código. Certifique-se de que a sua aplicação de funções está em execução e peça um temporizador no idioma do utilizador, falando esse idioma ou utilizando uma aplicação de tradução.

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

    > 💁 Devido às diferentes formas de dizer algo em idiomas diferentes, poderá obter traduções ligeiramente diferentes dos exemplos que forneceu ao LUIS. Se for esse o caso, adicione mais exemplos ao LUIS, volte a treinar e, em seguida, volte a publicar o modelo.

> 💁 Pode encontrar este código na pasta [de código/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 O seu programa de temporizador multilingue foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->