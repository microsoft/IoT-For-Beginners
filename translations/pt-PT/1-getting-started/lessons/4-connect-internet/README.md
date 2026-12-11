# Ligue o seu dispositivo à Internet

![Uma visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-4.7344e074ea68fa54.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta lição foi lecionada no âmbito da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) da [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A lição foi lecionada em 2 vídeos: uma aula de 1 hora e uma sessão de esclarecimento de 1 hora, que aprofundou partes da lição e respondeu a perguntas.

[![Lição 4: Ligue o seu dispositivo à Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lição 4: Ligue o seu dispositivo à Internet - Sessão de esclarecimento](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Clique nas imagens acima para ver os vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introdução

O **I** em IoT significa **Internet** - a conectividade e os serviços na nuvem que permitem muitas das funcionalidades dos dispositivos IoT, desde a recolha de medições dos sensores ligados ao dispositivo até ao envio de mensagens para controlar os atuadores. Os dispositivos IoT ligam-se normalmente a um único serviço IoT na nuvem através de um protocolo de comunicação padrão, e esse serviço está ligado ao resto da sua aplicação IoT, desde serviços de IA para tomar decisões inteligentes com base nos seus dados até aplicações Web para controlo ou criação de relatórios.

> 🎓 Os dados recolhidos pelos sensores e enviados para a nuvem chamam-se telemetria.

Os dispositivos IoT podem receber mensagens da nuvem. Muitas vezes, as mensagens contêm comandos, ou seja, instruções para executar uma ação, quer internamente (como reiniciar ou atualizar o firmware), quer através de um atuador (como acender uma luz).

Nesta lição, são apresentados alguns dos protocolos de comunicação que os dispositivos IoT podem utilizar para se ligarem à nuvem, bem como os tipos de dados que podem enviar ou receber. Também irá experimentar ambos na prática, adicionando controlo pela Internet à sua luz de presença e transferindo a lógica de controlo do LED para código de «servidor» executado localmente.

Nesta lição, iremos abordar:

* [Protocolos de comunicação](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Comandos](#commands)

## Protocolos de comunicação

Existem vários protocolos de comunicação populares que os dispositivos IoT utilizam para comunicar com a Internet. Os mais populares baseiam-se em mensagens de publicação/subscrição através de algum tipo de broker. Os dispositivos IoT ligam-se ao broker, publicam telemetria e subscrevem comandos. Os serviços na nuvem também se ligam ao broker, subscrevem todas as mensagens de telemetria e publicam comandos destinados a dispositivos específicos ou a grupos de dispositivos.

![Os dispositivos IoT ligam-se a um broker, publicam telemetria e subscrevem comandos. Os serviços na nuvem ligam-se ao broker, subscrevem toda a telemetria e enviam comandos para dispositivos específicos.](../../../../../translated_images/pt-PT/pub-sub.7c7ed43fe9fd15d4.webp)

O MQTT é o protocolo de comunicação mais popular para dispositivos IoT e é abordado nesta lição. Outros protocolos incluem AMQP e HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[O MQTT](http://mqtt.org) é um protocolo de mensagens leve e de padrão aberto que permite enviar mensagens entre dispositivos. Foi concebido em 1999 para monitorizar oleodutos, tendo sido lançado como padrão aberto 15 anos mais tarde pela IBM.

O MQTT tem um único broker e vários clientes. Todos os clientes se ligam ao broker, que encaminha as mensagens para os clientes relevantes. As mensagens são encaminhadas através de tópicos com nome, em vez de serem enviadas diretamente a um cliente individual. Um cliente pode publicar num tópico, e todos os clientes que subscreverem esse tópico receberão a mensagem.

![Dispositivo IoT a publicar telemetria no /tópico de telemetria, e serviço na nuvem a subscrever esse tópico](../../../../../translated_images/pt-PT/mqtt.cbf7f21d9adc3e17.webp)

✅ Faça alguma pesquisa. Se tiver muitos dispositivos IoT, como pode garantir que o seu broker MQTT consegue processar todas as mensagens?

### Ligue o seu dispositivo IoT ao MQTT

O primeiro passo para adicionar controlo pela Internet à sua luz de presença é ligá-la a um broker MQTT.

#### Tarefa

Ligue o seu dispositivo a um broker MQTT.

Nesta parte da lição, irá ligar a sua luz de presença IoT à Internet para permitir o seu controlo remoto. Mais adiante nesta lição, o seu dispositivo IoT enviará uma mensagem de telemetria através de MQTT para um broker MQTT público, com o nível de luminosidade, onde será recebida por algum código de servidor que irá escrever. Este código irá verificar o nível de luminosidade e enviar uma mensagem de comando de volta ao dispositivo, indicando-lhe que ligue ou desligue o LED.

Uma aplicação deste tipo de configuração no mundo real poderia ser a recolha de dados de vários sensores de luminosidade antes de decidir acender as luzes num local com muitas luzes, como um estádio. Isto poderia impedir que as luzes se acendessem caso apenas um sensor estivesse tapado por nuvens ou por uma ave, enquanto os restantes sensores detetassem luz suficiente.

✅ Que outras situações exigiriam que os dados de vários sensores fossem avaliados antes do envio de comandos?

Em vez de lidar com a complexidade de configurar um broker MQTT no âmbito desta tarefa, pode utilizar um servidor de teste público que executa o [Eclipse Mosquitto](https://www.mosquitto.org), um broker MQTT de código aberto. Este broker de teste está disponível publicamente em [test.mosquitto.org](https://test.mosquitto.org)e não exige a criação de uma conta, o que o torna uma excelente ferramenta para testar clientes e servidores MQTT.

> 💁 Este broker de teste é público e não é seguro. Qualquer pessoa pode estar a ouvir o que publica, pelo que não o deve utilizar com dados que precisem de ser mantidos privados

![Fluxograma da tarefa, mostrando a leitura e a verificação dos níveis de luminosidade e o controlo do LED](../../../../../translated_images/pt-PT/assignment-1-internet-flow.3256feab5f052fd2.webp)

Siga o passo relevante abaixo para ligar o seu dispositivo ao broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-mqtt.md)

### Análise mais aprofundada do MQTT

Os tópicos podem ter uma hierarquia, e os clientes podem subscrever diferentes níveis dessa hierarquia através de carateres universais. Por exemplo, pode enviar mensagens de telemetria da temperatura para o `/telemetry/temperature` tópico e mensagens de humidade para o `/telemetry/humidity` tópico e, em seguida, subscrever, na sua aplicação na nuvem, o `/telemetry/*` tópico para receber mensagens de telemetria tanto da temperatura como da humidade.

As mensagens podem ser enviadas com um nível de qualidade de serviço (QoS), que determina a garantia de receção da mensagem.

* No máximo uma vez - a mensagem é enviada apenas uma vez e o cliente e o broker não tomam medidas adicionais para confirmar a entrega (envio sem confirmação).
* Pelo menos uma vez - o remetente reenvia a mensagem várias vezes até receber uma confirmação (entrega confirmada).
* Exatamente uma vez - o remetente e o destinatário realizam uma troca de mensagens em duas fases para garantir que é recebida apenas uma cópia da mensagem (entrega garantida).

✅ Em que situações poderá ser necessária uma mensagem com entrega garantida, em vez de uma mensagem enviada sem confirmação?

Apesar de o nome ser Message Queueing (iniciais de MQTT), o MQTT não suporta realmente filas de mensagens. Isto significa que, se um cliente se desligar e voltar a ligar, não receberá as mensagens enviadas durante o período em que esteve desligado, exceto as mensagens cujo processamento já tinha iniciado através do processo QoS. As mensagens podem ter definida uma flag de retenção. Se estiver definida, o broker MQTT armazenará a última mensagem enviada para um tópico com esta flag e enviá-la-á a todos os clientes que subscrevam posteriormente esse tópico. Assim, os clientes recebem sempre a mensagem mais recente.

O MQTT também suporta uma função de manutenção da ligação ativa, que verifica se a ligação continua ativa durante longos intervalos entre mensagens.

> 🦟 [Mosquitto da Eclipse Foundation](https://mosquitto.org) tem um broker MQTT gratuito que pode executar por conta própria para experimentar o MQTT, bem como um broker MQTT público que pode utilizar para testar o seu código, alojado em [test.mosquitto.org](https://test.mosquitto.org).

As ligações MQTT podem ser públicas e abertas ou encriptadas e protegidas através de nomes de utilizador e palavras-passe ou de certificados.

> 💁 O MQTT comunica através de TCP/IP, o mesmo protocolo de rede subjacente utilizado pelo HTTP, mas numa porta diferente. Também pode utilizar MQTT através de WebSockets para comunicar com aplicações Web executadas num browser ou em situações em que as firewalls ou outras regras de rede bloqueiem as ligações MQTT padrão.

## Telemetria

A palavra telemetria deriva de raízes gregas que significam medir à distância. Telemetria é a recolha de dados de sensores e o seu envio para a nuvem.

> 💁 Um dos primeiros dispositivos de telemetria foi inventado em França, em 1874, e enviava dados meteorológicos em tempo real e a profundidade da neve do Mont Blanc para Paris. Utilizava fios físicos, uma vez que as tecnologias sem fios ainda não estavam disponíveis na altura.

Voltemos ao exemplo do termóstato inteligente da Lição 1.

![Um termóstato ligado à Internet que utiliza vários sensores de divisão](../../../../../translated_images/pt-PT/telemetry.21e5d8b97649d2eb.webp)

O termóstato tem sensores de temperatura para recolher telemetria. Provavelmente, teria um sensor de temperatura integrado e poderia ligar-se a vários sensores de temperatura externos através de um protocolo sem fios, como [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Um exemplo dos dados de telemetria que enviaria seria:

| Nome | Valor | Descrição |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | A temperatura medida pelo sensor de temperatura integrado no termóstato |
| `livingroom_temperature` | 19 °C | A temperatura medida por um sensor de temperatura remoto ao qual foi atribuído um nome `livingroom` para identificar a divisão onde se encontra |
| `bedroom_temperature` | 21 °C | A temperatura medida por um sensor de temperatura remoto ao qual foi atribuído um nome `bedroom` para identificar a divisão onde se encontra |

O serviço na nuvem pode então utilizar estes dados de telemetria para decidir que comandos enviar para controlar o aquecimento.

### Enviar telemetria do seu dispositivo IoT

O passo seguinte para adicionar controlo pela Internet à sua luz de presença é enviar a telemetria do nível de luminosidade para o broker MQTT, através de um tópico de telemetria.

#### Tarefa - enviar telemetria do seu dispositivo IoT

Envie telemetria do nível de luminosidade para o broker MQTT.

Os dados são enviados codificados em JSON - abreviatura de JavaScript Object Notation, um padrão para codificar dados em texto através de pares/chave-valor.

✅ Se ainda não conhece o JSON, pode obter mais informações na [documentação de JSON.org](https://www.json.org/).

Siga o passo relevante abaixo para enviar telemetria do seu dispositivo para o broker MQTT:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-telemetry.md)

### Receber telemetria do broker MQTT

Não vale a pena enviar telemetria se não houver ninguém do outro lado para a receber. É necessário que haja algo a escutar a telemetria do nível de luminosidade para processar os dados. Este código de «servidor» é o tipo de código que implementaria num serviço na nuvem no âmbito de uma aplicação IoT maior, mas aqui irá executá-lo localmente no seu computador (ou no seu Pi, se estiver a programar diretamente nesse dispositivo). O código do servidor consiste numa aplicação Python que escuta mensagens de telemetria de níveis de luminosidade através de MQTT. Mais adiante nesta lição, irá fazê-la responder com uma mensagem de comando que dá instruções para ligar ou desligar o LED.

✅ Pesquise: o que acontece às mensagens MQTT se não houver nenhum recetor?

#### Instalar Python e VS Code

Se não tiver o Python e o VS Code instalados localmente, terá de instalar ambos para programar o servidor. Se estiver a utilizar um dispositivo IoT virtual ou a trabalhar no seu Raspberry Pi, pode ignorar este passo, uma vez que já deverá ter estas ferramentas instaladas e configuradas.

##### Tarefa - instalar Python e VS Code

Instale o Python e o VS Code.

1. Instale o Python. Consulte a [página de transferências do Python](https://www.python.org/downloads/) para obter instruções sobre como instalar a versão mais recente do Python.

1. Instale o Visual Studio Code (VS Code). Este é o editor que irá utilizar para escrever o código Python do seu dispositivo virtual. Consulte a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para obter instruções sobre como instalar o VS Code.

    > 💁 Pode utilizar qualquer IDE ou editor de Python que prefira para estas lições, mas as instruções das lições baseiam-se na utilização do VS Code.

1. Instale a extensão Pylance para VS Code. Esta extensão do VS Code disponibiliza suporte para a linguagem Python. Consulte a [documentação da extensão Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para obter instruções sobre como instalar esta extensão no VS Code.

#### Configurar um ambiente virtual Python

Uma das funcionalidades mais poderosas do Python é a possibilidade de instalar [pacotes pip](https://pypi.org) - estes são pacotes de código escritos por outras pessoas e publicados na Internet. Pode instalar um pacote pip no seu computador com um único comando e, em seguida, utilizá-lo no seu código. Irá utilizar pip para instalar um pacote que permite comunicar através de MQTT.

Por predefinição, quando instala um pacote, este fica disponível em todo o computador, o que pode causar problemas com as versões dos pacotes — por exemplo, uma aplicação pode depender de uma versão de um pacote que deixa de funcionar quando instala uma versão nova para outra aplicação. Para contornar este problema, pode usar um [ambiente virtual Python](https://docs.python.org/3/library/venv.html), essencialmente uma cópia do Python numa pasta dedicada. Quando instala pacotes pip, estes são instalados apenas nessa pasta.

##### Tarefa — configurar um ambiente virtual Python

Configure um ambiente virtual Python e instale os pacotes pip do MQTT.

1. No terminal ou na linha de comandos, execute o seguinte numa localização à sua escolha para criar e aceder a um novo diretório:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Agora, execute o seguinte para criar um ambiente virtual na `.venv` pasta

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Tem de chamar explicitamente `python3` para criar o ambiente virtual, para o caso de ter o Python 2 instalado além do Python 3 (a versão mais recente). Se tiver o Python 2 instalado, chamar `python` irá usar o Python 2 em vez do Python 3

1. Ative o ambiente virtual:

    * No Windows:
        * Se estiver a usar a Linha de Comandos, ou a Linha de Comandos através do Windows Terminal, execute:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Se estiver a usar o PowerShell, execute:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * No macOS ou Linux, execute:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Estes comandos devem ser executados na mesma localização em que executou o comando para criar o ambiente virtual. Nunca terá de aceder à `.venv` pasta; deve sempre executar o comando de ativação e quaisquer comandos para instalar pacotes ou executar código a partir da pasta onde criou o ambiente virtual.

1. Depois de ativar o ambiente virtual, o comando `python` predefinido irá executar a versão do Python que foi usada para criar o ambiente virtual. Execute o seguinte para obter a versão:

    ```sh
    python --version
    ```

    O resultado será semelhante ao seguinte:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Use uma versão do Python atualmente suportada. O Paho-MQTT 2 requer o Python 3.7 ou posterior. Se a sua versão do Python for demasiado antiga, instale uma versão suportada e recrie este ambiente virtual.

1. Execute os seguintes comandos para instalar o pacote pip [Paho-MQTT](https://pypi.org/project/paho-mqtt/), uma biblioteca MQTT popular.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Este pacote pip será instalado apenas no ambiente virtual e não estará disponível fora dele.

#### Escrever o código do servidor

Agora já pode escrever o código do servidor em Python.

##### Tarefa — escrever o código do servidor

Escreva o código do servidor.

1. No terminal ou na linha de comandos, execute o seguinte dentro do ambiente virtual para criar um ficheiro Python chamado `app.py`:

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

1. Quando o VS Code for iniciado, ativará o ambiente virtual Python. Isto será indicado na barra de estado inferior:

    ![O VS Code a mostrar o ambiente virtual selecionado](../../../../../translated_images/pt-PT/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Se o Terminal do VS Code já estiver em execução quando o VS Code for iniciado, não terá o ambiente virtual ativado. A forma mais simples de resolver esta situação é terminar o terminal através do botão **Terminar a instância ativa do terminal** :

    ![Botão Terminar a instância ativa do terminal do VS Code](../../../../../translated_images/pt-PT/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Inicie um novo Terminal do VS Code selecionando *Terminal -> Novo Terminal, ou premindo `` CTRL+` ``. O novo terminal carregará o ambiente virtual e a chamada para o ativar será apresentada no terminal. O nome do ambiente virtual (`.venv`) também aparecerá na linha de comandos:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Abra o ficheiro `app.py` no explorador do VS Code e adicione o seguinte código:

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

    Substitua `<ID>` na linha 6 pelo ID único que usou ao criar o código do seu dispositivo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. No terminal do VS Code, execute o seguinte para executar a aplicação Python:

    ```sh
    python app.py
    ```

    A aplicação começará a escutar as mensagens do dispositivo IoT.

1. Certifique-se de que o dispositivo está em execução e a enviar mensagens de telemetria. Ajuste os níveis de luz detetados pelo dispositivo físico ou virtual. As mensagens recebidas serão apresentadas no terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    O ficheiro app.py no ambiente virtual nightlight tem de estar em execução para que o ficheiro app.py no ambiente virtual nightlight-server receba as mensagens enviadas.

> 💁 Pode encontrar este código na pasta [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Com que frequência deve ser enviada a telemetria?

Uma consideração importante relativamente à telemetria é a frequência com que se devem medir e enviar os dados. A resposta é: depende. Se medir frequentemente, poderá reagir mais depressa às alterações nas medições, mas consumirá mais energia, utilizará mais largura de banda, gerará mais dados e precisará de mais recursos na nuvem para os processar. Tem de medir com frequência suficiente, mas não em excesso.

No caso de um termóstato, medir de poucos em poucos minutos é provavelmente mais do que suficiente, uma vez que a temperatura não muda assim tão frequentemente. Se medir apenas uma vez por dia, poderá acabar por aquecer a casa devido às temperaturas noturnas a meio de um dia soalheiro. Por outro lado, se medir todos os segundos, terá milhares de medições de temperatura duplicadas e desnecessárias, que irão consumir a velocidade e a largura de banda da Internet dos utilizadores (o que é um problema para quem tem planos com largura de banda limitada), consumir mais energia — o que pode ser um problema para dispositivos alimentados por bateria, como sensores remotos — e aumentar o custo dos recursos de computação na nuvem do fornecedor usados para processar e armazenar os dados.

Se estiver a monitorizar dados de uma máquina numa fábrica cuja avaria possa causar danos catastróficos e milhões de dólares em receitas perdidas, poderá ser necessário medir várias vezes por segundo. É preferível desperdiçar largura de banda a perder telemetria que indique que uma máquina tem de ser parada e reparada antes de avariar.

> 💁 Nesta situação, poderá considerar usar um dispositivo de edge para processar primeiro a telemetria e reduzir a dependência da Internet.

### Perda de conectividade

As ligações à Internet podem não ser fiáveis e as interrupções são comuns. O que deve fazer um dispositivo IoT nestas circunstâncias? Deve perder os dados ou armazená-los até a conectividade ser restabelecida? Mais uma vez, a resposta é: depende.

No caso de um termóstato, os dados podem provavelmente ser descartados assim que for feita uma nova medição da temperatura. O sistema de aquecimento não se importa que, há 20 minutos, a temperatura fosse de 20,5 °C se agora for de 19 °C; é a temperatura atual que determina se o aquecimento deve estar ligado ou desligado.

No caso de máquinas, poderá querer conservar os dados, especialmente se forem usados para procurar tendências. Existem modelos de aprendizagem automática que conseguem detetar anomalias em fluxos de dados analisando dados de um período definido (como a última hora) e identificando dados anómalos. Isto é frequentemente usado para a manutenção preditiva, procurando indícios de que algo poderá avariar em breve, para que possa reparar ou substituir o equipamento antes de isso acontecer. Poderá querer enviar todos os dados de telemetria de uma máquina para que possam ser processados para detetar anomalias. Assim, quando o dispositivo IoT voltar a ligar-se, enviará todos os dados de telemetria gerados durante a interrupção da Internet.

Os responsáveis pela conceção de dispositivos IoT também devem considerar se o dispositivo pode ser usado durante uma interrupção da Internet ou uma perda de sinal causada pela localização. Um termóstato inteligente deve conseguir tomar algumas decisões limitadas para controlar o aquecimento se não puder enviar telemetria para a nuvem devido a uma interrupção.

[![Este Ferrari ficou inutilizado porque alguém tentou atualizá-lo no subsolo, onde não há cobertura de rede móvel](../../../../../translated_images/pt-PT/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Para que o MQTT suporte uma perda de conectividade, o código do dispositivo e do servidor terá de assegurar a entrega das mensagens, se necessário. Por exemplo, pode exigir que todas as mensagens enviadas recebam uma resposta através de mensagens adicionais num tópico de resposta e, caso contrário, colocá-las manualmente numa fila para serem reenviadas mais tarde.

## Comandos

Os comandos são mensagens enviadas da nuvem para um dispositivo, instruindo-o a fazer algo. Na maioria das vezes, isto implica fornecer algum tipo de saída através de um atuador, mas também pode ser uma instrução para o próprio dispositivo, como reiniciar ou recolher telemetria adicional e devolvê-la como resposta ao comando.

![Um termóstato ligado à Internet que recebe um comando para ligar o aquecimento](../../../../../translated_images/pt-PT/commands.d6c06bbbb3a02cce.webp)

Um termóstato pode receber da nuvem um comando para ligar o aquecimento. Com base nos dados de telemetria de todos os sensores, se o serviço na nuvem decidir que o aquecimento deve estar ligado, envia o comando correspondente.

### Enviar comandos para o broker MQTT

O próximo passo para a nossa luz de presença controlada pela Internet é fazer com que o código do servidor envie um comando ao dispositivo IoT para controlar a luz com base nos níveis de luminosidade que deteta.

1. Abra o código do servidor no VS Code

1. Adicione a seguinte linha depois da declaração de `client_telemetry_topic` para definir o tópico para onde enviar os comandos:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Adicione o seguinte código no final da função `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Isto envia uma mensagem JSON para o tópico de comandos, com o valor de `led_on` definido como true ou false, consoante a luminosidade seja inferior a 300 ou não. Se a luminosidade for inferior a 300, é enviado true para instruir o dispositivo a ligar o LED.

1. Execute o código como anteriormente

1. Ajuste os níveis de luz detetados pelo dispositivo físico ou virtual. As mensagens recebidas e os comandos enviados serão apresentados no terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 A telemetria e os comandos são enviados, cada um, para um único tópico. Isto significa que a telemetria de vários dispositivos aparecerá no mesmo tópico de telemetria e que os comandos destinados a vários dispositivos aparecerão no mesmo tópico de comandos. Se quisesse enviar um comando para um dispositivo específico, poderia usar vários tópicos, com nomes que incluíssem um ID de dispositivo único, como `/commands/device1`, `/commands/device2`. Assim, um dispositivo pode escutar apenas as mensagens destinadas a si.

> 💁 Pode encontrar este código na pasta [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Processar comandos no dispositivo IoT

Agora que os comandos estão a ser enviados pelo servidor, pode adicionar código ao dispositivo IoT para os processar e controlar o LED.

Siga o passo relevante abaixo para escutar os comandos do broker MQTT:

* [Arduino — Wio Terminal](wio-terminal-commands.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-commands.md)

Depois de escrever e executar este código, experimente alterar os níveis de luminosidade. Observe a saída do servidor e do dispositivo, e acompanhe o LED enquanto altera os níveis de luminosidade.

### Perda de conectividade

O que deve fazer um serviço na nuvem se precisar de enviar um comando para um dispositivo IoT que está offline? Mais uma vez, a resposta é: depende.

Se o comando mais recente substituir um comando anterior, provavelmente poderá ignorar os anteriores. Se um serviço na nuvem enviar um comando para ligar o aquecimento e, em seguida, enviar um comando para o desligar, o comando para ligar pode ser ignorado e não voltar a ser enviado.

Se os comandos tiverem de ser processados por ordem, como mover o braço de um robô para cima e depois fechar uma garra, terão de ser enviados por ordem quando a conectividade for restabelecida.

✅ Como poderiam o dispositivo ou o código do servidor garantir que os comandos são sempre enviados e processados por ordem através do MQTT, se necessário?

---

## 🚀 Desafio

O desafio das últimas três aulas consistia em listar o maior número possível de dispositivos IoT existentes em casa, na escola ou no local de trabalho e decidir se são construídos com base em microcontroladores, computadores de placa única ou mesmo numa combinação de ambos, bem como pensar nos sensores e atuadores que utilizam.

Pense nas mensagens que estes dispositivos poderão enviar ou receber. Que dados de telemetria enviam? Que mensagens ou comandos poderão receber? Acha que são seguros?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Revisão e estudo autónomo

Leia mais sobre MQTT na [página da Wikipédia sobre MQTT](https://wikipedia.org/wiki/MQTT).

Experimente executar um broker MQTT [Mosquitto](https://www.mosquitto.org) e ligue-se a ele a partir do código do seu dispositivo IoT e do servidor.

> 💁 Sugestão — por predefinição, o Mosquitto não permite ligações anónimas (ou seja, ligações sem nome de utilizador e palavra-passe), e não permite ligações a partir de fora do computador onde está a ser executado.
> Pode corrigir isto com um [`mosquitto.conf` ficheiro de configuração](https://www.mosquitto.org/man/mosquitto-conf-5.html) com o seguinte:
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
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->