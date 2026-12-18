# Conecte seu dispositivo à Internet

![Uma visão geral desta aula em sketchnote](../../../../../translated_images/pt-BR/lesson-4.7344e074ea68fa54.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta aula foi ministrada como parte da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A aula foi ministrada em 2 vídeos: uma aula de 1 hora e uma sessão de perguntas e respostas de 1 hora, que aprofunda partes da aula e responde a perguntas.

[![Aula 4: Conecte seu dispositivo à Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Aula 4: Conecte seu dispositivo à Internet — horário de atendimento](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Clique nas imagens acima para assistir aos vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introdução

O **I** em IoT significa **Internet** — a conectividade e os serviços na nuvem que possibilitam muitos dos recursos dos dispositivos IoT, desde coletar medições dos sensores conectados ao dispositivo até enviar mensagens para controlar os atuadores. Normalmente, os dispositivos IoT se conectam a um único serviço de IoT na nuvem usando um protocolo de comunicação padrão, e esse serviço se conecta ao restante do seu aplicativo de IoT, desde serviços de IA para tomar decisões inteligentes com base nos seus dados até aplicativos Web para controle ou geração de relatórios.

> 🎓 Os dados coletados por sensores e enviados para a nuvem são chamados de telemetria.

Os dispositivos IoT podem receber mensagens da nuvem. Muitas vezes, as mensagens contêm comandos — ou seja, instruções para executar uma ação, internamente (como reiniciar ou atualizar o firmware), ou usando um atuador (como acender uma luz).

Esta aula apresenta alguns dos protocolos de comunicação que os dispositivos IoT podem usar para se conectar à nuvem e os tipos de dados que podem enviar ou receber. Você também vai praticar com ambos, adicionando controle pela Internet à sua luz noturna e transferindo a lógica de controle do LED para um código de “servidor” executado localmente.

Nesta aula, vamos abordar:

* [Protocolos de comunicação](#communication-protocols)
* [Transporte de Telemetria por Enfileiramento de Mensagens (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Comandos](#commands)

## Protocolos de comunicação

Há vários protocolos de comunicação populares usados por dispositivos IoT para se comunicar com a Internet. Os mais populares se baseiam em mensagens de publicação//assinatura por meio de algum tipo de broker. Os dispositivos IoT se conectam ao broker, publicam telemetria e assinam tópicos para receber comandos. Os serviços de nuvem também se conectam ao broker, assinam todos os tópicos de telemetria e publicam comandos para dispositivos específicos ou grupos de dispositivos.

![Os dispositivos IoT se conectam a um broker, publicam telemetria e assinam tópicos para receber comandos. Os serviços de nuvem se conectam ao broker, assinam todos os tópicos de telemetria e enviam comandos para dispositivos específicos.](../../../../../translated_images/pt-BR/pub-sub.7c7ed43fe9fd15d4.webp)

O MQTT é o protocolo de comunicação mais popular para dispositivos IoT e será abordado nesta aula. Outros protocolos incluem AMQP e HTTP/HTTPS.

## Transporte de Telemetria por Enfileiramento de Mensagens (MQTT)

[MQTT](http://mqtt.org) é um protocolo de mensagens leve e de padrão aberto que pode enviar mensagens entre dispositivos. Foi projetado em 1999 para monitorar oleodutos e, 15 anos depois, foi lançado como padrão aberto pela IBM.

O MQTT tem um único broker e vários clientes. Todos os clientes se conectam ao broker, que encaminha as mensagens aos clientes relevantes. As mensagens são encaminhadas usando tópicos identificados por nomes, em vez de serem enviadas diretamente a um cliente específico. Um cliente pode publicar em um tópico, e todos os clientes que assinarem esse tópico receberão a mensagem.

![Dispositivo IoT publicando telemetria no /tópico de telemetria, e o serviço de nuvem assinando esse tópico](../../../../../translated_images/pt-BR/mqtt.cbf7f21d9adc3e17.webp)

✅ Pesquise sobre o assunto. Se você tiver muitos dispositivos IoT, como pode garantir que seu broker MQTT consiga lidar com todas as mensagens?

### Conecte seu dispositivo IoT ao MQTT

A primeira etapa para adicionar controle pela Internet à sua luz noturna é conectá-la a um broker MQTT.

#### Tarefa

Conecte seu dispositivo a um broker MQTT.

Nesta parte da aula, você conectará sua luz noturna IoT à Internet para permitir o controle remoto. Mais adiante nesta aula, seu dispositivo IoT enviará uma mensagem de telemetria pelo MQTT a um broker MQTT público, informando o nível de luminosidade. Essa mensagem será recebida por um código de servidor que você escreverá. O código verificará o nível de luminosidade e enviará uma mensagem de comando de volta ao dispositivo, instruindo-o a ligar ou desligar o LED.

Um possível caso de uso real para essa configuração seria coletar dados de vários sensores de luminosidade antes de decidir acender as luzes em um local com muitas luzes, como um estádio. Isso poderia impedir que as luzes fossem acesas caso apenas um sensor estivesse coberto por nuvens ou por um pássaro, enquanto os outros sensores detectassem luz suficiente.

✅ Que outras situações exigiriam avaliar dados de vários sensores antes de enviar comandos?

Em vez de lidar com a complexidade de configurar um broker MQTT como parte desta tarefa, você pode usar um servidor de teste público que executa o [Eclipse Mosquitto](https://www.mosquitto.org), um broker MQTT de código aberto. Esse broker de teste está disponível publicamente em [test.mosquitto.org](https://test.mosquitto.org)e não exige a criação de uma conta, o que o torna uma ótima ferramenta para testar clientes e servidores MQTT.

> 💁 Este broker de teste é público e não é seguro. Qualquer pessoa pode estar ouvindo o que você publica, portanto, ele não deve ser usado com dados que precisam ser mantidos em sigilo

![Fluxograma da tarefa mostrando os níveis de luminosidade sendo lidos e verificados e o LED sendo controlado](../../../../../translated_images/pt-BR/assignment-1-internet-flow.3256feab5f052fd2.webp)

Siga a etapa correspondente abaixo para conectar seu dispositivo ao broker MQTT:

* [Arduino — Wio Terminal](wio-terminal-mqtt.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-mqtt.md)

### Uma análise mais aprofundada do MQTT

Os tópicos podem ter uma hierarquia, e os clientes podem assinar diferentes níveis dessa hierarquia usando curingas. Por exemplo, você pode enviar mensagens de telemetria de temperatura para o tópico `/telemetry/temperature` e mensagens de umidade para o tópico `/telemetry/humidity` e, então, assinar o tópico `/telemetry/*` no seu aplicativo de nuvem para receber as mensagens de telemetria de temperatura e umidade.

As mensagens podem ser enviadas com um nível de qualidade de serviço (QoS), que determina a garantia de recebimento da mensagem.

* No máximo uma vez — a mensagem é enviada apenas uma vez, e o cliente e o broker não tomam nenhuma medida adicional para confirmar a entrega (envio sem confirmação).
* Pelo menos uma vez — o remetente tenta enviar a mensagem várias vezes até receber uma confirmação (entrega confirmada).
* Exatamente uma vez — o remetente e o destinatário realizam uma negociação em duas etapas para garantir que apenas uma cópia da mensagem seja recebida (entrega garantida).

✅ Em que situações uma mensagem com entrega garantida seria necessária em vez de uma mensagem enviada sem confirmação?

Embora o nome seja Message Queueing (— iniciais de MQTT —), na verdade, o protocolo não oferece suporte a filas de mensagens. Isso significa que, se um cliente se desconectar e depois se reconectar, não receberá as mensagens enviadas durante a desconexão, exceto aquelas que já havia começado a processar usando o processo de QoS. As mensagens podem ser configuradas com uma sinalização de retenção. Se ela estiver ativada, o broker MQTT armazenará a última mensagem enviada em um tópico com essa sinalização e a enviará a quaisquer clientes que assinarem o tópico posteriormente. Assim, os clientes sempre receberão a mensagem mais recente.

O MQTT também oferece suporte a uma função keep alive que verifica se a conexão continua ativa durante longos intervalos entre mensagens.

> 🦟 [O Mosquitto, da Eclipse Foundation,](https://mosquitto.org) oferece um broker MQTT gratuito que você pode executar por conta própria para fazer experiências com MQTT, além de um broker MQTT público para testar seu código, hospedado em [test.mosquitto.org](https://test.mosquitto.org).

As conexões MQTT podem ser públicas e abertas ou criptografadas e protegidas com nomes de usuário e senhas ou certificados.

> 💁 O MQTT se comunica por TCP//IP, o mesmo protocolo de rede subjacente usado pelo HTTP, mas em uma porta diferente. Você também pode usar MQTT por WebSockets para se comunicar com aplicativos Web executados em um navegador ou em situações em que firewalls ou outras regras de rede bloqueiam conexões MQTT padrão.

## Telemetria

A palavra telemetria deriva de raízes gregas que significam medir à distância. Telemetria é o ato de coletar dados de sensores e enviá-los para a nuvem.

> 💁 Um dos primeiros dispositivos de telemetria foi inventado na França em 1874 e enviava dados meteorológicos em tempo real e informações sobre a profundidade da neve do Mont Blanc a Paris. Ele usava fios físicos, pois as tecnologias sem fio ainda não estavam disponíveis.

Vamos voltar ao exemplo do termostato inteligente da Aula 1.

![Um termostato conectado à Internet usando vários sensores nos cômodos](../../../../../translated_images/pt-BR/telemetry.21e5d8b97649d2eb.webp)

O termostato tem sensores de temperatura para coletar telemetria. Provavelmente, ele teria um sensor de temperatura integrado e poderia se conectar a vários sensores de temperatura externos por meio de um protocolo sem fio, como [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Um exemplo dos dados de telemetria que ele enviaria seria:

| Nome | Valor | Descrição |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | A temperatura medida pelo sensor de temperatura integrado ao termostato |
| `livingroom_temperature` | 19 °C | A temperatura medida por um sensor de temperatura remoto que recebeu o nome `livingroom` para identificar o cômodo onde está |
| `bedroom_temperature` | 21 °C | A temperatura medida por um sensor de temperatura remoto que recebeu o nome `bedroom` para identificar o cômodo onde está |

O serviço de nuvem pode então usar esses dados de telemetria para decidir quais comandos enviar para controlar o aquecimento.

### Envie telemetria do seu dispositivo IoT

A próxima etapa para adicionar controle pela Internet à sua luz noturna é enviar a telemetria do nível de luminosidade ao broker MQTT, em um tópico de telemetria.

#### Tarefa — enviar telemetria do seu dispositivo IoT

Envie a telemetria do nível de luminosidade ao broker MQTT.

Os dados são enviados codificados como JSON — abreviação de JavaScript Object Notation —, um padrão para codificar dados em texto usando pares de/chave/valor.

✅ Se você ainda não conhece JSON, saiba mais na [documentação de JSON.org](https://www.json.org/).

Siga a etapa correspondente abaixo para enviar telemetria do seu dispositivo ao broker MQTT:

* [Arduino — Wio Terminal](wio-terminal-telemetry.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-telemetry.md)

### Receba telemetria do broker MQTT

Não adianta enviar telemetria se não houver ninguém do outro lado para recebê-la. É preciso haver algo ouvindo a telemetria do nível de luminosidade para processar os dados. Esse código de “servidor” é o tipo de código que você implantaria em um serviço de nuvem como parte de um aplicativo IoT maior, mas aqui você vai executá-lo localmente no computador (ou no seu Pi, se estiver programando diretamente nele). O código do servidor consiste em um aplicativo Python que ouve mensagens MQTT com níveis de luminosidade. Mais adiante nesta aula, você fará com que ele responda com uma mensagem de comando instruindo o LED a ligar ou desligar.

✅ Pesquise sobre o assunto: o que acontece com as mensagens MQTT quando não há nenhum cliente ouvindo?

#### Instale Python e VS Code

Se você não tiver Python e VS Code instalados localmente, precisará instalar ambos para programar o servidor. Se estiver usando um dispositivo IoT virtual ou trabalhando no Raspberry Pi, você pode pular esta etapa, pois eles já devem estar instalados e configurados.

##### Tarefa — instalar Python e VS Code

Instale Python e VS Code.

1. Instale Python. Consulte a [página de downloads do Python](https://www.python.org/downloads/) para ver as instruções de instalação da versão mais recente do Python.

1. Instale o Visual Studio Code (VS Code). Este é o editor que você usará para escrever em Python o código do seu dispositivo virtual. Consulte a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para ver as instruções de instalação do VS Code.

    > 💁 Se você tiver uma IDE ou um editor de Python de sua preferência, pode usá-lo nestas aulas. No entanto, as instruções serão baseadas no uso do VS Code.

1. Instale a extensão Pylance do VS Code. Essa extensão oferece suporte à linguagem Python no VS Code. Consulte a [documentação da extensão Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para ver as instruções de instalação dessa extensão no VS Code.

#### Configure um ambiente virtual Python

Um dos recursos poderosos do Python é a capacidade de instalar [pacotes pip](https://pypi.org) — pacotes de código escritos por outras pessoas e publicados na Internet. Você pode instalar um pacote pip no computador com um único comando e, em seguida, usá-lo no seu código. Você usará o pip para instalar um pacote que permite a comunicação por MQTT.

Por padrão, quando você instala um pacote, ele fica disponível em todo o computador, o que pode causar problemas com versões de pacotes — por exemplo, quando um aplicativo depende de uma versão de um pacote que deixa de funcionar após a instalação de uma versão mais recente para outro aplicativo. Para contornar esse problema, você pode usar um [ambiente virtual Python](https://docs.python.org/3/library/venv.html), que é basicamente uma cópia do Python em uma pasta dedicada. Quando você instala pacotes com pip, eles são instalados apenas nessa pasta.

##### Tarefa — configurar um ambiente virtual Python

Configure um ambiente virtual Python e instale os pacotes MQTT do pip.

1. No terminal ou na linha de comando, execute o seguinte em um local de sua escolha para criar e acessar um novo diretório:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Agora execute o seguinte para criar um ambiente virtual na `.venv` pasta

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Você precisa chamar explicitamente `python3` para criar o ambiente virtual, caso tenha o Python 2 instalado além do Python 3 (a versão mais recente). Se você tiver o Python 2 instalado, chamar `python` usará o Python 2 em vez do Python 3

1. Ative o ambiente virtual:

    * No Windows:
        * Se estiver usando o Prompt de Comando ou o Prompt de Comando pelo Windows Terminal, execute:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Se estiver usando o PowerShell, execute:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * No macOS ou Linux, execute:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Esses comandos devem ser executados no mesmo local em que você executou o comando para criar o ambiente virtual. Você nunca precisará acessar a `.venv` pasta; sempre execute o comando de ativação e quaisquer comandos para instalar pacotes ou executar código a partir da pasta em que criou o ambiente virtual.

1. Depois que o ambiente virtual for ativado, o comando `python` padrão executará a versão do Python usada para criar o ambiente virtual. Execute o seguinte para obter a versão:

    ```sh
    python --version
    ```

    A saída será semelhante à seguinte:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Use uma versão do Python que ainda tenha suporte. O Paho-MQTT 2 requer o Python 3.7 ou mais recente. Se sua versão do Python for muito antiga, instale uma versão compatível e recrie este ambiente virtual.

1. Execute os seguintes comandos para instalar o pacote pip do [Paho-MQTT](https://pypi.org/project/paho-mqtt/), uma biblioteca MQTT bastante usada.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Este pacote pip será instalado somente no ambiente virtual e não ficará disponível fora dele.

#### Escrever o código do servidor

Agora, o código do servidor pode ser escrito em Python.

##### Tarefa — escrever o código do servidor

Escreva o código do servidor.

1. No terminal ou na linha de comando, execute o seguinte dentro do ambiente virtual para criar um arquivo Python chamado `app.py`:

    * No Windows, execute:

        ```cmd
        type nul > app.py
        ```

    * No macOS ou Linux, execute:

        ```cmd
        touch app.py
        ```

1. Abra a pasta atual no VS Code:

    ```sh
    code .
    ```

1. Quando o VS Code for iniciado, ele ativará o ambiente virtual Python. Isso será indicado na barra de status inferior:

    ![VS Code exibindo o ambiente virtual selecionado](../../../../../translated_images/pt-BR/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Se o Terminal do VS Code já estiver em execução quando o VS Code for iniciado, o ambiente virtual não estará ativado nele. O mais fácil é encerrar o terminal usando o botão **Encerrar a instância ativa do terminal** :

    ![Botão Encerrar a instância ativa do terminal do VS Code](../../../../../translated_images/pt-BR/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Abra um novo Terminal do VS Code selecionando *Terminal -> Novo Terminal ou pressionando `` CTRL+` ``. O novo terminal carregará o ambiente virtual, e a chamada para ativá-lo aparecerá no terminal. O nome do ambiente virtual (`.venv`) também aparecerá no prompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Abra o arquivo `app.py` no explorador do VS Code e adicione o seguinte código:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Substitua `<ID>` na linha 6 pelo ID exclusivo que você usou ao criar o código do dispositivo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. No terminal do VS Code, execute o seguinte para iniciar seu aplicativo Python:

    ```sh
    python app.py
    ```

    O aplicativo começará a escutar as mensagens do dispositivo IoT.

1. Verifique se o dispositivo está em execução e enviando mensagens de telemetria. Ajuste os níveis de luz detectados pelo dispositivo físico ou virtual. As mensagens recebidas serão exibidas no terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    O arquivo app.py no ambiente virtual nightlight precisa estar em execução para que o arquivo app.py no ambiente virtual nightlight-server receba as mensagens enviadas.

> 💁 Você pode encontrar este código na pasta [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Com que frequência a telemetria deve ser enviada?

Uma consideração importante sobre a telemetria é a frequência com que os dados devem ser medidos e enviados. A resposta é: depende. Se você medir com frequência, poderá responder mais rapidamente às mudanças nas medições, mas consumirá mais energia e largura de banda, gerará mais dados e precisará de mais recursos de nuvem para processá-los. É preciso medir com frequência suficiente, mas sem exagerar.

Para um termostato, medir a cada poucos minutos provavelmente é mais do que suficiente, pois a temperatura não muda com tanta frequência. Se você medir apenas uma vez por dia, poderá acabar aquecendo a casa com base nas temperaturas da noite no meio de um dia ensolarado. Por outro lado, se medir a cada segundo, terá milhares de medições de temperatura repetidas e desnecessárias, que consumirão a velocidade e a largura de banda da Internet dos usuários (— um problema para pessoas com planos de dados limitados), consumirão mais energia, o que pode ser um problema para dispositivos alimentados por bateria, como sensores remotos, e aumentar o custo dos recursos de computação em nuvem do provedor para processar e armazenar os dados.

Se você estiver monitorando dados de uma máquina em uma fábrica cuja falha poderia causar danos catastróficos e milhões de dólares em perda de receita, talvez seja necessário medir várias vezes por segundo. É melhor desperdiçar largura de banda do que perder uma telemetria que indique que uma máquina precisa ser parada e consertada antes de quebrar.

> 💁 Nesse caso, você pode considerar o uso de um dispositivo de borda para processar a telemetria primeiro e reduzir a dependência da Internet.

### Perda de conectividade

As conexões com a Internet podem ser instáveis, e as interrupções são comuns. O que um dispositivo IoT deve fazer nessas circunstâncias: perder os dados ou armazená-los até que a conectividade seja restabelecida? Novamente, a resposta é: depende.

No caso de um termostato, provavelmente os dados podem ser descartados assim que uma nova medição de temperatura for feita. O sistema de aquecimento não se importa se, há 20 minutos, a temperatura era 20,5 °C, se agora ela está em 19 °C. É a temperatura atual que determina se o aquecimento deve estar ligado ou desligado.

No caso de máquinas, talvez você queira manter os dados, especialmente se eles forem usados para identificar tendências. Existem modelos de aprendizado de máquina que detectam anomalias em fluxos de dados analisando os dados de um período definido (como a última hora) e identificando dados anômalos. Isso costuma ser usado na manutenção preditiva, buscando sinais de que algo pode quebrar em breve para que você possa consertar ou substituir antes que isso aconteça. Talvez você queira que cada dado de telemetria de uma máquina seja enviado para que possa ser processado para detecção de anomalias. Assim, quando o dispositivo IoT conseguir se reconectar, ele enviará toda a telemetria gerada durante a interrupção da Internet.

Os projetistas de dispositivos IoT também devem considerar se o dispositivo pode ser usado durante uma interrupção da Internet ou uma perda de sinal causada pela localização. Um termostato inteligente deve conseguir tomar algumas decisões limitadas para controlar o aquecimento se não puder enviar telemetria para a nuvem devido a uma interrupção.

[![Esta Ferrari ficou inutilizada porque alguém tentou atualizá-la em um local subterrâneo sem sinal de celular](../../../../../translated_images/pt-BR/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Para que o MQTT lide com a perda de conectividade, o código do dispositivo e do servidor precisará garantir a entrega das mensagens, se necessário. Por exemplo, pode exigir que todas as mensagens enviadas recebam respostas por meio de mensagens adicionais em um tópico de resposta e, caso contrário, que sejam colocadas manualmente em fila para serem enviadas novamente mais tarde.

## Comandos

Comandos são mensagens enviadas da nuvem para um dispositivo, instruindo-o a fazer algo. Na maioria das vezes, isso envolve fornecer algum tipo de saída por meio de um atuador, mas também pode ser uma instrução para o próprio dispositivo, como reiniciar ou coletar telemetria adicional e retorná-la como resposta ao comando.

![Um termostato conectado à Internet recebe um comando para ligar o aquecimento](../../../../../translated_images/pt-BR/commands.d6c06bbbb3a02cce.webp)

Um termostato pode receber um comando da nuvem para ligar o aquecimento. Com base nos dados de telemetria de todos os sensores, se o serviço de nuvem decidir que o aquecimento deve estar ligado, enviará o comando correspondente.

### Enviar comandos ao broker MQTT

A próxima etapa para nossa luz noturna controlada pela Internet é fazer com que o código do servidor envie um comando de volta ao dispositivo IoT para controlar a luz com base nos níveis de luminosidade detectados.

1. Abra o código do servidor no VS Code

1. Adicione a linha a seguir após a declaração de `client_telemetry_topic` para definir o tópico ao qual enviar os comandos:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Adicione o código a seguir ao final da `handle_telemetry` função:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Isso envia uma mensagem JSON ao tópico de comandos com o valor de `led_on` definido como true ou false, dependendo se o nível de luz é inferior a 300. Se for inferior a 300, será enviado true para instruir o dispositivo a acender o LED.

1. Execute o código como antes

1. Ajuste os níveis de luz detectados pelo dispositivo físico ou virtual. As mensagens recebidas e os comandos enviados serão exibidos no terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 A telemetria e os comandos são enviados em um único tópico cada. Isso significa que a telemetria de vários dispositivos aparecerá no mesmo tópico de telemetria, e os comandos para vários dispositivos aparecerão no mesmo tópico de comandos. Se você quiser enviar um comando para um dispositivo específico, poderá usar vários tópicos, nomeados com um ID exclusivo do dispositivo, como `/commands/device1`, `/commands/device2`. Dessa forma, um dispositivo pode escutar apenas as mensagens destinadas a ele.

> 💁 Você pode encontrar este código na pasta [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Processar comandos no dispositivo IoT

Agora que os comandos estão sendo enviados pelo servidor, você pode adicionar código ao dispositivo IoT para processá-los e controlar o LED.

Siga a etapa correspondente abaixo para escutar os comandos do broker MQTT:

* [Arduino — Wio Terminal](wio-terminal-commands.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-commands.md)

Depois que esse código estiver escrito e em execução, experimente alterar os níveis de luz. Observe a saída do servidor e do dispositivo, e veja o LED enquanto altera os níveis de luz.

### Perda de conectividade

O que um serviço de nuvem deve fazer se precisar enviar um comando a um dispositivo IoT que está offline? Novamente, a resposta é: depende.

Se o comando mais recente substituir um anterior, provavelmente os comandos anteriores poderão ser ignorados. Se um serviço de nuvem enviar um comando para ligar o aquecimento e, em seguida, enviar um comando para desligá-lo, o comando para ligá-lo poderá ser ignorado e não precisará ser enviado novamente.

Se os comandos precisarem ser processados em sequência, como mover o braço de um robô para cima e depois fechar uma garra, eles deverão ser enviados na ordem correta quando a conectividade for restabelecida.

✅ Se necessário, como o dispositivo ou o código do servidor poderia garantir que os comandos sejam sempre enviados e processados na ordem correta pelo MQTT?

---

## 🚀 Desafio

O desafio das três últimas lições foi listar o máximo possível de dispositivos IoT que você tem em casa, na escola ou no trabalho e decidir se eles são baseados em microcontroladores, computadores de placa única ou até mesmo em uma combinação dos dois. Pense também nos sensores e atuadores que eles usam.

Para esses dispositivos, pense nas mensagens que eles podem enviar ou receber. Que telemetria eles enviam? Que mensagens ou comandos podem receber? Você acha que são seguros?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Revisão e estudo individual

Leia mais sobre MQTT na [página da Wikipédia sobre MQTT](https://wikipedia.org/wiki/MQTT).

Tente executar um broker MQTT por conta própria usando [Mosquitto](https://www.mosquitto.org) e conecte-se a ele a partir do código do seu dispositivo IoT e do servidor.

> 💁 Dica — por padrão, o Mosquitto não permite conexões anônimas (ou seja, conexões sem nome de usuário e senha), e não permite conexões de fora do computador em que está sendo executado.
> Você pode corrigir isso com um [`mosquitto.conf` arquivo de configuração](https://www.mosquitto.org/man/mosquitto-conf-5.html) com o seguinte:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Tarefa

[Compare e contraste o MQTT com outros protocolos de comunicação](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->