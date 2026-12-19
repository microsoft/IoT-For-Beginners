# Traduzir fala - Raspberry Pi

Nesta parte da lição, vai escrever código para traduzir texto utilizando o serviço de tradução.

## Converter texto em voz utilizando o serviço de tradução

A API REST do serviço de voz não suporta traduções diretas. Em vez disso, pode utilizar o serviço Translator para traduzir o texto gerado pelo serviço de conversão de voz em texto e o texto da resposta falada. Este serviço tem uma API REST que pode utilizar para traduzir o texto.

### Tarefa - utilizar o recurso Translator para traduzir texto

1. O seu temporizador inteligente terá 2 idiomas definidos: o idioma do servidor que foi utilizado para treinar o LUIS (o mesmo idioma também é utilizado para criar as mensagens a dizer ao utilizador), e o idioma falado pelo utilizador. Atualize a `language` variável para corresponder ao idioma que será falado pelo utilizador e adicione uma nova variável chamada `server_language` para o idioma utilizado para treinar o LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Substitua `<user language>` pelo nome da localidade do idioma em que vai falar, por exemplo `fr-FR` para francês ou `zn-HK` para cantonês.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pt-PT/bing-translate.348aa796d6efe2a9.webp)

1. Adicione a chave da API do Translator abaixo de `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Substitua `<key>` pela chave da API do recurso do serviço Translator.

1. Acima da `say` função, defina uma `translate_text` função que traduza texto do idioma do servidor para o idioma do utilizador:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Os idiomas de origem e de destino são passados a esta função. A sua aplicação tem de converter do idioma do utilizador para o idioma do servidor ao reconhecer a fala e do idioma do servidor para o idioma do utilizador ao fornecer feedback falado.

1. Dentro desta função, defina o URL e os cabeçalhos da chamada à API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    O URL desta API não é específico de uma localização; em vez disso, a localização é passada num cabeçalho. A chave da API é utilizada diretamente, pelo que, ao contrário do serviço de voz, não é necessário obter um token de acesso da API emissora de tokens.

1. Abaixo, defina os parâmetros e o corpo da chamada:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    O `params` define os parâmetros a passar à chamada da API, incluindo os idiomas de origem e de destino. Esta chamada traduz texto no idioma `from` para o idioma `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Faça a chamada à API REST e obtenha a resposta:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    A resposta recebida é uma matriz JSON com um item que contém as traduções. Este item tem uma matriz com as traduções de todos os elementos passados no corpo.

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

1. Devolva a `test` propriedade da primeira tradução do primeiro item da matriz:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Atualize o `while True` ciclo para traduzir o texto da chamada para `convert_speech_to_text` do idioma do utilizador para o idioma do servidor:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Este código também apresenta na consola as versões original e traduzida do texto.

1. Atualize a `say` função para traduzir o texto a dizer do idioma do servidor para o idioma do utilizador:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Este código também apresenta na consola as versões original e traduzida do texto.

1. Execute o seu código. Certifique-se de que a sua aplicação de funções está em execução e peça um temporizador no idioma do utilizador, falando nesse idioma ou utilizando uma aplicação de tradução.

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

    > 💁 Devido às diferentes formas de dizer algo em idiomas diferentes, pode obter traduções ligeiramente diferentes dos exemplos que forneceu ao LUIS. Se for esse o caso, adicione mais exemplos ao LUIS, volte a treinar e, em seguida, publique novamente o modelo.

> 💁 Pode encontrar este código na pasta [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 O seu programa de temporizador multilingue foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->