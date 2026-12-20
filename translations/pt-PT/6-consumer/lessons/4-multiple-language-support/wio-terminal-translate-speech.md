# Traduzir voz - Wio Terminal

Nesta parte da lição, vai escrever código para traduzir texto utilizando o serviço de tradução.

## Converter texto em voz utilizando o serviço de tradução

A API REST do serviço de voz não suporta traduções diretas. Em vez disso, pode utilizar o serviço Translator para traduzir o texto gerado pelo serviço de conversão de voz em texto e o texto da resposta falada. Este serviço tem uma API REST que pode utilizar para traduzir o texto, mas, para facilitar a utilização, esta será encapsulada noutro acionador HTTP na aplicação de funções.

### Tarefa - criar uma função sem servidor para traduzir texto

1. Abra o seu `smart-timer-trigger` projeto no VS Code e abra o terminal, certificando-se de que o ambiente virtual está ativado. Caso contrário, feche e volte a criar o terminal.

1. Abra o ficheiro `local.settings.json` e adicione as definições da chave e da localização da API do Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Substitua `<key>` pela chave da API do recurso do serviço Translator. Substitua `<location>` pela localização que utilizou quando criou o recurso do serviço Translator.

1. Adicione a esta aplicação um novo acionador HTTP chamado `translate-text` utilizando o seguinte comando no terminal do VS Code, dentro da pasta raiz do projeto da aplicação de funções:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Isto irá criar um acionador HTTP chamado `translate-text`.

1. Substitua o conteúdo do ficheiro `__init__.py` na pasta `translate-text` pelo seguinte:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Este código extrai o texto e os idiomas do pedido HTTP. Em seguida, faz um pedido à API REST do Translator, passando os idiomas como parâmetros do URL e o texto a traduzir no corpo do pedido. Por fim, a tradução é devolvida.

1. Execute a aplicação de funções localmente. Pode então chamar esta aplicação utilizando uma ferramenta como o curl, da mesma forma que testou o acionador HTTP `text-to-timer` . Certifique-se de que passa o texto a traduzir e os idiomas num corpo JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Este exemplo traduz *Définir une minuterie de 30 secondes* do francês para inglês dos EUA. O resultado será *Set a 30-second timer*.

> 💁 Pode encontrar este código na pasta [de código/de funções](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Tarefa - utilizar a função Translator para traduzir texto

1. Abra o `smart-timer` projeto no VS Code, caso ainda não esteja aberto.

1. O seu temporizador inteligente terá 2 idiomas definidos: o idioma do servidor que foi utilizado para treinar o LUIS (o mesmo idioma também é utilizado para criar as mensagens a dizer ao utilizador), e o idioma falado pelo utilizador. Atualize a `LANGUAGE` constante no ficheiro de cabeçalho `config.h` para corresponder ao idioma que será falado pelo utilizador e adicione uma nova constante chamada `SERVER_LANGUAGE` para o idioma utilizado para treinar o LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Substitua `<user language>` pelo nome da região do idioma em que vai falar, por exemplo `fr-FR` para francês ou `zn-HK` para cantonês.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pt-PT/bing-translate.348aa796d6efe2a9.webp)

1. Adicione a chave e a localização da API do Translator abaixo de `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Substitua `<KEY>` pela chave da API do recurso do serviço Translator. Substitua `<LOCATION>` pela localização que utilizou quando criou o recurso do serviço Translator.

1. Adicione o URL do acionador do Translator abaixo de `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pelo URL do acionador `translate-text` HTTP na sua aplicação de funções. Será igual ao valor de `TEXT_TO_TIMER_FUNCTION_URL`, mas com o nome da função `translate-text` em vez de `text-to-timer`.

1. Adicione um novo ficheiro à pasta `src` chamado `text_translator.h`.

1. Este novo ficheiro `text_translator.h` de cabeçalho conterá uma classe para traduzir texto. Adicione o seguinte a este ficheiro para declarar esta classe:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Isto declara a classe `TextTranslator` , juntamente com uma instância desta classe. A classe tem um único campo para o cliente Wi-Fi.

1. À secção `public` desta classe, adicione um método para traduzir texto:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Este método recebe o idioma de origem e o idioma de destino. Ao processar voz, a voz será traduzida do idioma do utilizador para o idioma do servidor LUIS e, ao dar respostas, será traduzida do idioma do servidor LUIS para o idioma do utilizador.

1. Neste método, adicione código para construir um corpo JSON que contenha o texto a traduzir e os idiomas:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Abaixo deste código, adicione o seguinte para enviar o corpo à aplicação de funções sem servidor:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Em seguida, adicione código para obter a resposta:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Por fim, adicione código para fechar a ligação e devolver o texto traduzido:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tarefa - traduzir a voz reconhecida e as respostas

1. Abra o ficheiro `main.cpp` .

1. Adicione uma diretiva include no início do ficheiro para o ficheiro de cabeçalho da classe `TextTranslator` :

    ```cpp
    #include "text_translator.h"
    ```

1. O texto dito quando um temporizador é definido ou expira tem de ser traduzido. Para isso, adicione o seguinte como primeira linha da função `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Isto irá traduzir o texto para o idioma do utilizador.

1. Na função `processAudio` , o texto é obtido a partir do áudio capturado com a chamada `String text = speechToText.convertSpeechToText();` . Após esta chamada, traduza o texto:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Isto irá traduzir o texto do idioma do utilizador para o idioma utilizado no servidor.

1. Compile este código, carregue-o para o seu Wio Terminal e teste-o através do monitor de série. Quando vir `Ready` no monitor de série, prima o botão C (o que está do lado esquerdo, mais próximo do interruptor de alimentação), e fale. Certifique-se de que a aplicação de funções está em execução e peça um temporizador no idioma do utilizador, falando nesse idioma ou utilizando uma aplicação de tradução.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Pode encontrar este código na pasta [de código/do Wio Terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 O seu programa de temporizador multilingue foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->