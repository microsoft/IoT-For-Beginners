# Traduzir fala - Wio Terminal

Nesta parte da lição, você escreverá código para traduzir texto usando o serviço de tradução.

## Converter texto em fala usando o serviço de tradução

A API REST do serviço de fala não oferece suporte a traduções diretas. Em vez disso, você pode usar o serviço Translator para traduzir o texto gerado pelo serviço de conversão de fala em texto e o texto da resposta falada. Esse serviço tem uma API REST que você pode usar para traduzir o texto, mas, para facilitar o uso, ela será encapsulada em outro gatilho HTTP no seu aplicativo de funções.

### Tarefa - criar uma função sem servidor para traduzir texto

1. Abra seu `smart-timer-trigger` projeto no VS Code e abra o terminal, certificando-se de que o ambiente virtual esteja ativado. Caso contrário, encerre e recrie o terminal.

1. Abra o arquivo `local.settings.json` e adicione as configurações da chave e da região da API do Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Substitua `<key>` pela chave da API do recurso do serviço Translator. Substitua `<location>` pela região que você usou ao criar o recurso do serviço Translator.

1. Adicione a este aplicativo um novo gatilho HTTP chamado `translate-text` usando o seguinte comando no terminal do VS Code, dentro da pasta raiz do projeto do aplicativo de funções:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Isso criará um gatilho HTTP chamado `translate-text`.

1. Substitua o conteúdo do arquivo `__init__.py` na pasta `translate-text` pelo seguinte:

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

    Este código extrai o texto e os idiomas da solicitação HTTP. Em seguida, faz uma solicitação à API REST do Translator, passando os idiomas como parâmetros da URL e o texto a ser traduzido no corpo. Por fim, a tradução é retornada.

1. Execute seu aplicativo de funções localmente. Você poderá chamá-lo usando uma ferramenta como curl, da mesma forma que testou seu gatilho HTTP `text-to-timer` . Certifique-se de passar o texto a ser traduzido e os idiomas em um corpo JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Este exemplo traduz *Definir uma minuterie de 30 segundos* do francês para o inglês dos EUA. Ele retornará *Definir um temporizador de 30 segundos*.

> 💁 Você encontra este código na pasta [de código/de funções](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Tarefa - usar a função Translator para traduzir texto

1. Abra o `smart-timer` projeto no VS Code, caso ainda não esteja aberto.

1. Seu temporizador inteligente terá 2 idiomas definidos: o idioma do servidor usado para treinar o LUIS ((o mesmo idioma também é usado para criar as mensagens faladas para o usuário), e o idioma falado pelo usuário. Atualize a constante `LANGUAGE` no arquivo de cabeçalho `config.h` para que seja o idioma falado pelo usuário e adicione uma nova constante chamada `SERVER_LANGUAGE` para o idioma usado para treinar o LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Substitua `<user language>` pelo nome da região do idioma em que você falará, por exemplo, `fr-FR` para francês ou `zn-HK` para cantonês.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pt-BR/bing-translate.348aa796d6efe2a9.webp)

1. Adicione a chave e a região da API do Translator abaixo de `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Substitua `<KEY>` pela chave da API do recurso do serviço Translator. Substitua `<LOCATION>` pela região que você usou ao criar o recurso do serviço Translator.

1. Adicione a URL do gatilho Translator abaixo de `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pela URL do gatilho HTTP `translate-text` no seu aplicativo de funções. Ela será igual ao valor de `TEXT_TO_TIMER_FUNCTION_URL`, exceto pelo nome da função, que será `translate-text` em vez de `text-to-timer`.

1. Adicione um novo arquivo à pasta `src` chamado `text_translator.h`.

1. Este novo arquivo de cabeçalho `text_translator.h` conterá uma classe para traduzir texto. Adicione o seguinte a este arquivo para declarar essa classe:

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

    Isso declara a classe `TextTranslator` junto com uma instância dela. A classe tem um único campo para o cliente Wi-Fi.

1. Na seção `public` desta classe, adicione um método para traduzir texto:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Este método recebe o idioma de origem e o idioma de destino da tradução. Ao processar a fala, ela será traduzida do idioma do usuário para o idioma do servidor do LUIS; ao fornecer respostas, será traduzida do idioma do servidor do LUIS para o idioma do usuário.

1. Neste método, adicione código para criar um corpo JSON contendo o texto a ser traduzido e os idiomas:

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

1. Abaixo disso, adicione o seguinte código para enviar o corpo ao aplicativo de funções sem servidor:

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

1. Por fim, adicione código para fechar a conexão e retornar o texto traduzido:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tarefa - traduzir a fala reconhecida e as respostas

1. Abra o arquivo `main.cpp` .

1. Adicione no início do arquivo uma diretiva include para o arquivo de cabeçalho da classe `TextTranslator` :

    ```cpp
    #include "text_translator.h"
    ```

1. O texto falado quando um temporizador é definido ou expira precisa ser traduzido. Para isso, adicione o seguinte como a primeira linha da função `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Isso traduzirá o texto para o idioma do usuário.

1. Na função `processAudio` , o texto é obtido do áudio capturado com a chamada `String text = speechToText.convertSpeechToText();` . Depois dessa chamada, traduza o texto:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Isso traduzirá o texto do idioma do usuário para o idioma usado no servidor.

1. Compile este código, carregue-o no Wio Terminal e teste-o pelo monitor serial. Quando vir `Ready` no monitor serial, pressione o botão C ((o da esquerda, mais próximo do botão liga/desliga))e fale. Certifique-se de que o aplicativo de funções esteja em execução e solicite um temporizador no idioma do usuário, falando esse idioma ou usando um aplicativo de tradução.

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

> 💁 Você encontra este código na pasta [de código/do Wio Terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Seu programa de temporizador multilíngue foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->