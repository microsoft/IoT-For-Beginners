# Controla a tua luz noturna através da Internet - Wio Terminal

O dispositivo IoT tem de ser programado para comunicar com *test.mosquitto.org* utilizando MQTT para enviar valores de telemetria com a leitura do sensor de luz e receber comandos para controlar o LED.

Nesta parte da lição, irá ligar o seu Wio Terminal a um broker MQTT.

## Instalar as bibliotecas Arduino de WiFi e MQTT

Para comunicar com o broker MQTT, tem de instalar algumas bibliotecas Arduino para utilizar o chip WiFi do Wio Terminal e comunicar com MQTT. Ao desenvolver para dispositivos Arduino, pode utilizar uma vasta gama de bibliotecas que contêm código de código aberto e implementam uma enorme variedade de funcionalidades. A Seeed publica bibliotecas para o Wio Terminal que lhe permitem comunicar por WiFi. Outros programadores publicaram bibliotecas para comunicar com brokers MQTT, e irá utilizá-las com o seu dispositivo.

Estas bibliotecas são fornecidas como código-fonte que pode ser importado automaticamente para o PlatformIO e compilado para o seu dispositivo. Desta forma, as bibliotecas Arduino funcionam em qualquer dispositivo que suporte a framework Arduino, desde que o dispositivo tenha o hardware específico necessário para a biblioteca. Algumas bibliotecas, como as bibliotecas WiFi da Seeed, são específicas de determinado hardware.

As bibliotecas podem ser instaladas globalmente e compiladas quando necessário, ou instaladas num projeto específico. Para esta tarefa, as bibliotecas serão instaladas no projeto.

✅ Pode saber mais sobre a gestão de bibliotecas e sobre como encontrar e instalar bibliotecas na [documentação das bibliotecas do PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Tarefa - instalar as bibliotecas Arduino de WiFi e MQTT

Instale as bibliotecas Arduino.

1. Abra o projeto nightlight no VS Code.

1. Adicione o seguinte ao final do `platformio.ini` ficheiro:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Isto importa as bibliotecas WiFi da Seeed. A `@ <number>` sintaxe refere-se a um número de versão específico da biblioteca.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Adicione o seguinte ao `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Isto importa [PubSubClient](https://github.com/knolleary/pubsubclient), um cliente MQTT para Arduino

## Ligar ao WiFi

O Wio Terminal pode agora ser ligado ao WiFi.

### Tarefa - ligar ao WiFi

Ligue o Wio Terminal ao WiFi.

1. Crie um novo ficheiro na `src` pasta com o nome `config.h`. Pode fazê-lo selecionando a `src` pasta ou o `main.cpp` ficheiro que se encontra dentro dela e selecionando o botão **Novo ficheiro** no explorador. Este botão só aparece quando o cursor está sobre o explorador.

    ![O botão para criar um ficheiro](../../../../../translated_images/pt-PT/vscode-new-file-button.182702340fe6723c.webp)

1. Adicione o seguinte código a este ficheiro para definir constantes para as suas credenciais WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Substitua `<SSID>` pelo SSID da sua rede WiFi. Substitua `<PASSWORD>` pela palavra-passe da sua rede WiFi.

1. Abra o ficheiro `main.cpp` ficheiro

1. Adicione as seguintes `#include` diretivas no início do ficheiro:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Isto inclui os ficheiros de cabeçalho das bibliotecas que adicionou anteriormente, bem como o ficheiro de cabeçalho de configuração. Estes ficheiros de cabeçalho são necessários para indicar ao PlatformIO que inclua o código das bibliotecas. Sem incluir explicitamente estes ficheiros de cabeçalho, algum código não será compilado e ocorrerão erros do compilador.

1. Adicione o seguinte código antes da `setup` função:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Este código executa um ciclo enquanto o dispositivo não estiver ligado ao WiFi e tenta estabelecer a ligação utilizando o SSID e a palavra-passe do ficheiro de cabeçalho de configuração.

1. Adicione uma chamada a esta função no final da `setup` função, depois de os pinos terem sido configurados.

    ```cpp
    connectWiFi();
    ```

1. Carregue este código no seu dispositivo para verificar se a ligação WiFi está a funcionar. Deverá ver o seguinte no monitor série.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Ligar ao MQTT

Assim que o Wio Terminal estiver ligado ao WiFi, poderá ligar-se ao broker MQTT.

### Tarefa - ligar ao MQTT

Ligue-se ao broker MQTT.

1. Adicione o seguinte código ao final do `config.h` ficheiro para definir os detalhes da ligação ao broker MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Substitua `<ID>` por um ID único que será utilizado como nome deste cliente do dispositivo e, mais tarde, para os tópicos nos quais este dispositivo publica e aos quais subscreve. O *test.mosquitto.org* broker é público e utilizado por muitas pessoas, incluindo outros alunos que estão a realizar esta tarefa. A utilização de um nome de cliente MQTT e de nomes de tópicos únicos garante que o seu código não entra em conflito com o de outras pessoas. Também precisará deste ID ao criar o código do servidor, mais adiante nesta tarefa.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Abra o ficheiro `main.cpp` ficheiro e adicione o seguinte código abaixo da `connectWiFi` função e acima da `setup` função:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Este código cria um cliente WiFi utilizando as bibliotecas WiFi do Wio Terminal e utiliza-o para criar um cliente MQTT.

1. Abaixo deste código, adicione o seguinte:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Esta função testa a ligação ao broker MQTT e volta a ligar-se se não estiver ligada. Enquanto não houver ligação, executa um ciclo continuamente e tenta ligar-se utilizando o nome de cliente único definido no ficheiro de cabeçalho de configuração.

    If the connection fails, it retries after 5 seconds.

1. Adicione o seguinte código abaixo da `reconnectMQTTClient` função:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Este código define o broker MQTT do cliente e configura a função de retorno de chamada a executar quando uma mensagem é recebida. Em seguida, tenta ligar-se ao broker.

1. Chame a `createMQTTClient` função na `setup` função depois de o WiFi estar ligado.

1. Substitua toda a `loop` função pelo seguinte:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Este código começa por voltar a ligar-se ao broker MQTT. Estas ligações podem ser interrompidas facilmente, pelo que convém verificar regularmente e voltar a ligar-se, se necessário. Em seguida, chama o `loop` método no cliente MQTT para processar as mensagens recebidas no tópico subscrito. Esta aplicação é de thread única, pelo que não é possível receber mensagens numa thread em segundo plano; por conseguinte, é necessário reservar tempo na thread principal para processar as mensagens que estejam à espera na ligação de rede.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Carregue o código no Wio Terminal e utilize o Monitor Série para ver o dispositivo a ligar-se ao WiFi e ao MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Pode encontrar este código na pasta [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Ligou com sucesso o seu dispositivo a um broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->