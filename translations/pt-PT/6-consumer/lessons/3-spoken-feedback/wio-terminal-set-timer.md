# Definir um temporizador - Wio Terminal

Nesta parte da lição, irá chamar o seu código sem servidor para interpretar a fala e definir um temporizador no Wio Terminal com base nos resultados.

## Definir um temporizador

O texto devolvido pela chamada de conversão de fala em texto tem de ser enviado para o seu código sem servidor, para ser processado pelo LUIS, que devolverá o número de segundos do temporizador. Este número de segundos pode ser utilizado para definir um temporizador.

Os microcontroladores não têm suporte nativo para múltiplas threads em Arduino, pelo que não existem classes de temporizador padrão, como as que poderá encontrar ao programar em Python ou noutras linguagens de nível superior. Em vez disso, pode utilizar bibliotecas de temporizador que funcionam medindo o tempo decorrido na `loop` função e chamando funções quando o tempo termina.

### Tarefa - enviar o texto para a função sem servidor

1. Abra o `smart-timer` projeto no VS Code, se ainda não estiver aberto.

1. Abra o `config.h` ficheiro de cabeçalho e adicione o URL da sua aplicação de funções:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pelo URL da sua aplicação de funções que obteve no último passo da lição anterior, apontando para o endereço IP da máquina local que está a executar a aplicação de funções.

1. Crie um novo ficheiro na `src` pasta com o nome `language_understanding.h`. Este será utilizado para definir uma classe que envia a fala reconhecida para a sua aplicação de funções, para ser convertida em segundos utilizando o LUIS.

1. Adicione o seguinte ao início deste ficheiro:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Isto inclui alguns ficheiros de cabeçalho necessários.

1. Defina uma classe chamada `LanguageUnderstanding`e declare uma instância desta classe:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Para chamar a sua aplicação de funções, tem de declarar um cliente WiFi. Adicione o seguinte à `private` secção da classe:

    ```cpp
    WiFiClient _client;
    ```

1. Na `public` secção, declare um método chamado `GetTimerDuration` para chamar a aplicação de funções:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. No `GetTimerDuration` método, adicione o seguinte código para criar o JSON a enviar para a aplicação de funções:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Isto converte o texto passado para o `GetTimerDuration` método no seguinte JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    em que `<text>` é o texto passado à função.

1. Abaixo disto, adicione o seguinte código para efetuar a chamada à aplicação de funções:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Isto efetua um pedido POST à aplicação de funções, passando o corpo JSON e obtendo o código de resposta.

1. Adicione o seguinte código abaixo disto:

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

    Este código verifica o código de resposta. Se for 200 ((sucesso)), o número de segundos do temporizador é obtido a partir do corpo da resposta. Caso contrário, é enviado um erro para o monitor série e o número de segundos é definido como 0.

1. Adicione o seguinte código no final deste método para fechar a ligação HTTP e devolver o número de segundos:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. No ficheiro `main.cpp` , inclua este novo cabeçalho:

    ```cpp
    #include "speech_to_text.h"
    ```

1. No final da `processAudio` função, chame o método `GetTimerDuration` para obter a duração do temporizador:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Isto converte o texto da chamada à classe `SpeechToText` no número de segundos do temporizador.

### Tarefa - definir um temporizador

O número de segundos pode ser utilizado para definir um temporizador.

1. Adicione a seguinte dependência de biblioteca ao ficheiro `platformio.ini` para adicionar uma biblioteca para definir um temporizador:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Adicione uma diretiva include para esta biblioteca ao ficheiro `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Acima da função `processAudio` , adicione o seguinte código:

    ```cpp
    auto timer = timer_create_default();
    ```

    Este código declara um temporizador chamado `timer`.

1. Abaixo disto, adicione o seguinte código:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Esta `say` função irá eventualmente converter texto em fala, mas, por agora, apenas escreverá o texto recebido no monitor série.

1. Abaixo da função `say` , adicione o seguinte código:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Esta é uma função de retorno de chamada que será chamada quando um temporizador expirar. Recebe uma mensagem para indicar quando o temporizador expira. Os temporizadores podem repetir-se, e isso pode ser controlado pelo valor devolvido por esta função de retorno de chamada — esta devolve `false`, para indicar ao temporizador que não deve voltar a ser executado.

1. Adicione o seguinte código no final da função `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Este código verifica o número total de segundos e, se for 0, sai da chamada à função para que não sejam definidos temporizadores. Em seguida, converte o número total de segundos em minutos e segundos.

1. Abaixo deste código, adicione o seguinte para criar uma mensagem a anunciar o início do temporizador:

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

1. Abaixo disto, adicione código semelhante para criar uma mensagem a anunciar que o temporizador expirou:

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

1. Depois disto, apresente a mensagem de início do temporizador:

    ```cpp
    say(begin_message);
    ```

1. No final desta função, inicie o temporizador:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Isto aciona o temporizador. O temporizador é definido em milissegundos, pelo que o número total de segundos é multiplicado por 1 000 para o converter em milissegundos. A função `timerExpired` é passada como função de retorno de chamada, e `end_message` é passado como argumento a transmitir à função de retorno de chamada. Esta função de retorno de chamada aceita apenas `void *` como argumentos, pelo que a string é convertida adequadamente.

1. Por fim, o temporizador tem de *avançar*, e isto é feito na função `loop` . Adicione o seguinte código no final da função `loop` :

    ```cpp
    timer.tick();
    ```

1. Compile este código, carregue-o no Wio Terminal e teste-o através do monitor série. Quando vir `Ready` no monitor série, prima o botão C ((o que fica do lado esquerdo, mais próximo do interruptor de alimentação)), e fale. Serão capturados 4 segundos de áudio, que serão convertidos em texto e enviados para a sua aplicação de funções, e será definido um temporizador. Certifique-se de que a sua aplicação de funções está a ser executada localmente.

    Verá quando o temporizador começa e quando termina.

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

> 💁 Pode encontrar este código na pasta [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 O seu programa de temporizador foi bem-sucedido!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->