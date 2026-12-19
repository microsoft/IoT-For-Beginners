# Definir um timer - Wio Terminal

Nesta parte da lição, você chamará seu código sem servidor para entender a fala e definirá um timer no seu Wio Terminal com base nos resultados.

## Definir um timer

O texto retornado pela chamada de conversão de fala em texto precisa ser enviado ao seu código sem servidor para ser processado pelo LUIS, que retornará o número de segundos do timer. Esse número de segundos pode ser usado para definir um timer.

Os microcontroladores não têm suporte nativo a várias threads no Arduino, então não há classes de timer padrão como as que você pode encontrar ao programar em Python ou em outras linguagens de nível mais alto. Em vez disso, você pode usar bibliotecas de timer que funcionam medindo o tempo decorrido na `loop` função e chamando funções quando o tempo acabar.

### Tarefa - enviar o texto para a função sem servidor

1. Abra o `smart-timer` projeto no VS Code, caso ele ainda não esteja aberto.

1. Abra o `config.h` arquivo de cabeçalho e adicione a URL do seu aplicativo de funções:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pela URL do seu aplicativo de funções obtida na última etapa da lição anterior, apontando para o endereço IP da máquina local que está executando o aplicativo de funções.

1. Crie um novo arquivo na pasta `src` chamado `language_understanding.h`. Ele será usado para definir uma classe que enviará a fala reconhecida ao seu aplicativo de funções para convertê-la em segundos usando o LUIS.

1. Adicione o seguinte ao início deste arquivo:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Isso inclui alguns arquivos de cabeçalho necessários.

1. Defina uma classe chamada `LanguageUnderstanding`, e declare uma instância dessa classe:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Para chamar seu aplicativo de funções, você precisa declarar um cliente Wi-Fi. Adicione o seguinte à `private` seção da classe:

    ```cpp
    WiFiClient _client;
    ```

1. Na `public` seção, declare um método chamado `GetTimerDuration` para chamar o aplicativo de funções:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. No `GetTimerDuration` método, adicione o seguinte código para criar o JSON a ser enviado ao aplicativo de funções:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Isso converte o texto passado para o `GetTimerDuration` método no seguinte JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    em que `<text>` é o texto passado para a função.

1. Abaixo disso, adicione o seguinte código para fazer a chamada ao aplicativo de funções:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Isso faz uma solicitação POST ao aplicativo de funções, enviando o corpo JSON e obtendo o código de resposta.

1. Adicione o seguinte código abaixo disso:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Este código verifica o código de resposta. Se ele for (sucesso), o número de segundos do timer será obtido do corpo da resposta. Caso contrário, um erro será enviado ao monitor serial e o número de segundos será definido como 0.

1. Adicione o seguinte código ao final deste método para fechar a conexão HTTP e retornar o número de segundos:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. No arquivo `main.cpp` , inclua este novo cabeçalho:

    ```cpp
    #include "speech_to_text.h"
    ```

1. No final da função `processAudio` , chame o método `GetTimerDuration` para obter a duração do timer:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Isso converte o texto da chamada à `SpeechToText` classe no número de segundos do timer.

### Tarefa - definir um timer

O número de segundos pode ser usado para definir um timer.

1. Adicione a seguinte dependência de biblioteca ao arquivo `platformio.ini` para adicionar uma biblioteca que define um timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Adicione uma diretiva include para esta biblioteca ao arquivo `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Acima da função `processAudio` , adicione o seguinte código:

    ```cpp
    auto timer = timer_create_default();
    ```

    Este código declara um timer chamado `timer`.

1. Abaixo disso, adicione o seguinte código:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Esta `say` função acabará convertendo texto em fala, mas, por enquanto, apenas escreverá o texto recebido no monitor serial.

1. Abaixo da função `say` , adicione o seguinte código:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Esta é uma função de retorno de chamada que será chamada quando um timer expirar. Ela recebe uma mensagem para dizer quando o timer expirar. Os timers podem se repetir, e isso pode ser controlado pelo valor retornado por esta função de retorno de chamada — ela retorna `false`, para indicar ao timer que não deve ser executado novamente.

1. Adicione o seguinte código ao final da função `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Este código verifica o número total de segundos e, se for 0, sai da chamada da função para que nenhum timer seja definido. Em seguida, converte o número total de segundos em minutos e segundos.

1. Abaixo deste código, adicione o seguinte para criar uma mensagem que será dita quando o timer começar:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Abaixo disso, adicione um código semelhante para criar uma mensagem que será dita quando o timer expirar:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Depois disso, diga a mensagem de início do timer:

    ```cpp
    say(begin_message);
    ```

1. No final desta função, inicie o timer:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Isso aciona o timer. O timer é definido em milissegundos, então o número total de segundos é multiplicado por 1.000 para convertê-lo em milissegundos. A função `timerExpired` é passada como função de retorno de chamada, e `end_message` é passado como argumento para a função de retorno de chamada. Esta função de retorno de chamada aceita apenas `void *` argumentos, então a string é convertida adequadamente.

1. Por fim, o timer precisa *avançar*, e isso é feito na função `loop` . Adicione o seguinte código ao final da função `loop` :

    ```cpp
    timer.tick();
    ```

1. Compile este código, carregue-o no seu Wio Terminal e teste-o pelo monitor serial. Quando você vir `Ready` no monitor serial, pressione o botão C (o botão do lado esquerdo, mais próximo do interruptor de alimentação), e fale. Serão capturados 4 segundos de áudio, que serão convertidos em texto e enviados ao seu aplicativo de funções; em seguida, um timer será definido. Verifique se o aplicativo de funções está sendo executado localmente.

    Você verá quando o timer começar e quando terminar.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Você encontra este código na pasta [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Seu programa de timer funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->