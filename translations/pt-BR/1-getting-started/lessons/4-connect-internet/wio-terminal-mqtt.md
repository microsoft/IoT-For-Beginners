# Controle sua luz noturna pela Internet - Wio Terminal

O dispositivo IoT precisa ser programado para se comunicar com *test.mosquitto.org* usando MQTT para enviar valores de telemetria com a leitura do sensor de luz e receber comandos para controlar o LED.

Nesta parte da lição, você conectará o Wio Terminal a um broker MQTT.

## Instale as bibliotecas Arduino de Wi-Fi e MQTT

Para se comunicar com o broker MQTT, você precisa instalar algumas bibliotecas Arduino para usar o chip Wi-Fi do Wio Terminal e se comunicar com MQTT. Ao desenvolver para dispositivos Arduino, você pode usar uma ampla variedade de bibliotecas que contêm código aberto e implementam diversos recursos. A Seeed publica bibliotecas para o Wio Terminal que permitem a comunicação por Wi-Fi. Outros desenvolvedores publicaram bibliotecas para se comunicar com brokers MQTT, e você as usará com seu dispositivo.

Essas bibliotecas são fornecidas como código-fonte que pode ser importado automaticamente para o PlatformIO e compilado para seu dispositivo. Assim, as bibliotecas Arduino funcionarão em qualquer dispositivo compatível com a estrutura Arduino, desde que o dispositivo tenha o hardware específico necessário para a biblioteca. Algumas bibliotecas, como as bibliotecas Wi-Fi da Seeed, são específicas para determinados hardwares.

As bibliotecas podem ser instaladas globalmente e compiladas quando necessário, ou em um projeto específico. Para esta tarefa, as bibliotecas serão instaladas no projeto.

✅ Saiba mais sobre o gerenciamento de bibliotecas e como encontrar e instalar bibliotecas na [documentação de bibliotecas do PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Tarefa - instalar as bibliotecas Arduino de Wi-Fi e MQTT

Instale as bibliotecas Arduino.

1. Abra o projeto nightlight no VS Code.

1. Adicione o seguinte ao final do `platformio.ini` arquivo:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Isso importa as bibliotecas Wi-Fi da Seeed. A `@ <number>` sintaxe se refere a um número de versão específico da biblioteca.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Adicione o seguinte ao `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Isso importa [PubSubClient](https://github.com/knolleary/pubsubclient), um cliente MQTT para Arduino

## Conectar-se ao Wi-Fi

Agora, o Wio Terminal pode ser conectado ao Wi-Fi.

### Tarefa - conectar-se ao Wi-Fi

Conecte o Wio Terminal ao Wi-Fi.

1. Crie um novo arquivo na `src` pasta chamado `config.h`. Você pode fazer isso selecionando a `src` pasta ou o `main.cpp` arquivo dentro dela e selecionando o botão **Novo arquivo** no explorador. Esse botão só aparece quando o cursor está sobre o explorador.

    ![O botão de novo arquivo](../../../../../translated_images/pt-BR/vscode-new-file-button.182702340fe6723c.webp)

1. Adicione o seguinte código a este arquivo para definir constantes para suas credenciais de Wi-Fi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Substitua `<SSID>` pelo SSID da sua rede Wi-Fi. Substitua `<PASSWORD>` pela senha da sua rede Wi-Fi.

1. Abra o `main.cpp` arquivo

1. Adicione as seguintes `#include` diretivas ao início do arquivo:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Isso inclui os arquivos de cabeçalho das bibliotecas adicionadas anteriormente, além do arquivo de cabeçalho de configuração. Esses arquivos de cabeçalho são necessários para informar ao PlatformIO que deve incluir o código das bibliotecas. Sem incluir explicitamente esses arquivos de cabeçalho, parte do código não será compilada e ocorrerão erros de compilação.

1. Adicione o seguinte código acima da `setup` função:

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

    Este código entra em um loop enquanto o dispositivo não está conectado ao Wi-Fi e tenta estabelecer a conexão usando o SSID e a senha do arquivo de cabeçalho de configuração.

1. Adicione uma chamada a esta função no final da `setup` função, depois que os pinos tiverem sido configurados.

    ```cpp
    connectWiFi();
    ```

1. Envie este código ao dispositivo para verificar se a conexão Wi-Fi está funcionando. Você deverá ver o seguinte no monitor serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Conectar-se ao MQTT

Quando o Wio Terminal estiver conectado ao Wi-Fi, ele poderá se conectar ao broker MQTT.

### Tarefa - conectar-se ao MQTT

Conecte-se ao broker MQTT.

1. Adicione o seguinte código ao final do `config.h` arquivo para definir os detalhes de conexão do broker MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Substitua `<ID>` por um ID exclusivo que será usado como nome do cliente deste dispositivo e, posteriormente, nos tópicos em que ele publica e dos quais recebe mensagens. O broker *test.mosquitto.org* é público e usado por muitas pessoas, incluindo outros estudantes que estão realizando esta tarefa. Usar nomes exclusivos para o cliente MQTT e para os tópicos garante que seu código não entre em conflito com o de outras pessoas. Você também precisará desse ID ao criar o código do servidor mais adiante nesta tarefa.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Abra o `main.cpp` arquivo e adicione o seguinte código abaixo da `connectWiFi` função e acima da `setup` função:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Este código cria um cliente Wi-Fi usando as bibliotecas Wi-Fi do Wio Terminal e o utiliza para criar um cliente MQTT.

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

    Esta função testa a conexão com o broker MQTT e se reconecta caso não esteja conectado. Ela fica em um loop enquanto não há conexão e tenta se conectar usando o nome exclusivo do cliente definido no arquivo de cabeçalho de configuração.

    If the connection fails, it retries after 5 seconds.

1. Adicione o seguinte código abaixo da `reconnectMQTTClient` função:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Este código define o broker MQTT do cliente e também configura a função de retorno de chamada para quando uma mensagem for recebida. Em seguida, ele tenta se conectar ao broker.

1. Chame a função `createMQTTClient` na função `setup` depois que o Wi-Fi estiver conectado.

1. Substitua toda a função `loop` pelo seguinte:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Este código começa se reconectando ao broker MQTT. Essas conexões podem ser interrompidas facilmente, por isso vale a pena verificá-las regularmente e reconectar se necessário. Em seguida, ele chama o método `loop` no cliente MQTT para processar as mensagens recebidas no tópico assinado. Este aplicativo é de thread único, então as mensagens não podem ser recebidas em uma thread em segundo plano. Portanto, é preciso reservar tempo na thread principal para processar as mensagens que aguardam na conexão de rede.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Envie o código ao Wio Terminal e use o Monitor Serial para ver o dispositivo se conectando ao Wi-Fi e ao MQTT.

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

> 💁 Você encontra este código na pasta [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Você conectou seu dispositivo com sucesso a um broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->