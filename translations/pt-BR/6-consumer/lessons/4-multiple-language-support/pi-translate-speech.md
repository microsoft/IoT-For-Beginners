# Traduzir fala - Raspberry Pi

Nesta parte da lição, você escreverá código para traduzir texto usando o serviço Translator.

## Converter texto em fala usando o serviço Translator

A API REST do serviço de fala não oferece suporte a traduções diretas. Em vez disso, você pode usar o serviço Translator para traduzir o texto gerado pelo serviço de fala para texto e o texto da resposta falada. Esse serviço tem uma API REST que você pode usar para traduzir o texto.

### Tarefa - usar o recurso Translator para traduzir texto

1. Seu temporizador inteligente terá dois idiomas definidos: o idioma do servidor usado para treinar o LUIS (o mesmo idioma também é usado para criar as mensagens faladas ao usuário), e o idioma falado pelo usuário. Atualize a `language` variável para que seja o idioma falado pelo usuário e adicione uma nova variável chamada `server_language` para o idioma usado para treinar o LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Substitua `<user language>` pelo nome da localidade do idioma que você falará, por exemplo, `fr-FR` para francês ou `zn-HK` para cantonês.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pt-BR/bing-translate.348aa796d6efe2a9.webp)

1. Adicione a chave da API do Translator abaixo de `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Substitua `<key>` pela chave de API do recurso do serviço Translator.

1. Acima da `say` função, defina uma `translate_text` função que traduzirá texto do idioma do servidor para o idioma do usuário:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Os idiomas de origem e destino são passados para esta função — seu aplicativo precisa converter do idioma do usuário para o idioma do servidor ao reconhecer a fala e do idioma do servidor para o idioma do usuário ao fornecer feedback falado.

1. Dentro dessa função, defina a URL e os cabeçalhos para a chamada da API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    A URL desta API não depende da localização; em vez disso, a localização é passada em um cabeçalho. A chave de API é usada diretamente, portanto, ao contrário do serviço de fala, não é necessário obter um token de acesso da API emissora de tokens.

1. Abaixo disso, defina os parâmetros e o corpo da chamada:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    O `params` define os parâmetros a serem passados para a chamada da API, incluindo os idiomas de origem e destino. Essa chamada traduzirá o texto no idioma `from` para o idioma `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Faça a chamada à API REST e obtenha a resposta:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    A resposta recebida é um array JSON com um item que contém as traduções. Esse item tem um array com as traduções de todos os itens passados no corpo.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Retorne a propriedade `test` do primeiro item de tradução do primeiro elemento do array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Atualize o loop `while True` para traduzir o texto da chamada para `convert_speech_to_text` do idioma do usuário para o idioma do servidor:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Esse código também imprime no console as versões original e traduzida do texto.

1. Atualize a função `say` para traduzir o texto a ser falado do idioma do servidor para o idioma do usuário:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Esse código também imprime no console as versões original e traduzida do texto.

1. Execute seu código. Verifique se o aplicativo de funções está em execução e solicite um temporizador no idioma do usuário, falando nesse idioma ou usando um aplicativo de tradução.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Devido às diferentes maneiras de dizer algo em cada idioma, talvez você obtenha traduções ligeiramente diferentes dos exemplos fornecidos ao LUIS. Se isso acontecer, adicione mais exemplos ao LUIS, treine novamente e publique o modelo outra vez.

> 💁 Você encontra esse código na pasta [de código/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Seu programa de temporizador multilíngue foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->