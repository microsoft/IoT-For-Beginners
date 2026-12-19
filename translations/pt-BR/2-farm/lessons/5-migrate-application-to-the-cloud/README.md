# Migre a lógica do seu aplicativo para a nuvem

![Visão geral desta aula em sketchnote](../../../../../translated_images/pt-BR/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.


Esta aula foi ministrada como parte da [série Projeto 2 - Agricultura Digital do IoT para Iniciantes](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Controle seu dispositivo IoT com código sem servidor](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introdução

Na última aula, você aprendeu a conectar o monitoramento da umidade do solo das suas plantas e o controle do relé a um serviço de IoT baseado na nuvem. A próxima etapa é mover para a nuvem o código do servidor que controla o temporizador do relé. Nesta aula, você aprenderá como fazer isso usando funções sem servidor.

Nesta aula, abordaremos:

* [O que é computação sem servidor?](#what-is-serverless)
* [Criar um aplicativo sem servidor](#create-a-serverless-application)
* [Criar um gatilho de evento do IoT Hub](#create-an-iot-hub-event-trigger)
* [Enviar solicitações de método direto a partir de código sem servidor](#send-direct-method-requests-from-serverless-code)
* [Implantar seu código sem servidor na nuvem](#deploy-your-serverless-code-to-the-cloud)

## O que é computação sem servidor?

A computação sem servidor envolve criar pequenos blocos de código executados na nuvem em resposta a diferentes tipos de eventos. Quando o evento ocorre, seu código é executado e recebe dados sobre o evento. Esses eventos podem ter várias origens, incluindo solicitações da Web, mensagens colocadas em uma fila, alterações nos dados de um banco de dados ou mensagens enviadas a um serviço de IoT por dispositivos IoT.

![Eventos enviados de um serviço de IoT para um serviço sem servidor, todos processados ao mesmo tempo por várias funções em execução](../../../../../translated_images/pt-BR/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Se você já usou gatilhos de banco de dados, pode pensar nisso como a mesma coisa: código acionado por um evento, como a inserção de uma linha.

![Quando muitos eventos são enviados ao mesmo tempo, o serviço sem servidor aumenta a escala para executá-los todos simultaneamente](../../../../../translated_images/pt-BR/serverless-scaling.f8c769adf0413fd1.webp)

Seu código só é executado quando o evento ocorre; nos demais momentos, nada mantém seu código em execução. O evento ocorre, seu código é carregado e executado. Isso torna a computação sem servidor muito escalável: se muitos eventos ocorrerem ao mesmo tempo, o provedor de nuvem poderá executar sua função quantas vezes forem necessárias, simultaneamente, em quaisquer servidores disponíveis. A desvantagem é que, se você precisar compartilhar informações entre eventos, terá de salvá-las em algum lugar, como um banco de dados, em vez de armazená-las na memória.

Seu código é escrito como uma função que recebe detalhes sobre o evento como parâmetro. Você pode usar várias linguagens de programação para escrever essas funções sem servidor.

> 🎓 A computação sem servidor também é chamada de Functions as a Service (FaaS) pois cada gatilho de evento é implementado como uma função no código.

Apesar do nome, a computação sem servidor realmente usa servidores. O nome se deve ao fato de que, como desenvolvedor, você não precisa se preocupar com os servidores necessários para executar seu código; só importa que seu código seja executado em resposta a um evento. O provedor de nuvem oferece um ambiente de execução *runtime* que gerencia a alocação de servidores, rede, armazenamento, CPU, memória e tudo mais de que seu código precisa para ser executado. Com esse modelo, você não paga por servidor, pois não há um servidor dedicado. Em vez disso, paga pelo tempo de execução do seu código e pela quantidade de memória utilizada.

> 💰 A computação sem servidor é uma das formas mais baratas de executar código na nuvem. Por exemplo, no momento em que este texto foi escrito, um provedor de nuvem permite que todas as suas funções sem servidor sejam executadas, somadas, 1.000.000 de vezes por mês antes de começar a cobrar; depois disso, cobra US$$0,20 por cada 1.000.000 de execuções. Quando seu código não está em execução, você não paga.

Como desenvolvedor de IoT, o modelo sem servidor é ideal. Você pode escrever uma função chamada em resposta a mensagens enviadas por qualquer dispositivo IoT conectado ao seu serviço de IoT hospedado na nuvem. Seu código processará todas as mensagens enviadas, mas só será executado quando necessário.

✅ Reveja o código que você escreveu para o servidor que escuta mensagens por MQTT. Como ele poderia ser executado na nuvem usando computação sem servidor? Como você acha que o código poderia ser alterado para oferecer suporte à computação sem servidor?

> 💁 O modelo sem servidor está se expandindo para outros serviços de nuvem, além da execução de código. Por exemplo, há bancos de dados sem servidor na nuvem que usam um modelo de preços sem servidor, no qual você paga por solicitação feita ao banco de dados, como uma consulta ou inserção. Em geral, o preço é baseado no trabalho realizado para atender à solicitação. Por exemplo, um único SELECT de uma linha usando uma chave primária custa menos do que uma operação complexa que une várias tabelas e retorna milhares de linhas.

## Criar um aplicativo sem servidor

O serviço de computação sem servidor da Microsoft se chama Azure Functions.

![O logotipo do Azure Functions](../../../../../translated_images/pt-BR/azure-functions-logo.1cfc8e3204c9c44a.webp)

O breve vídeo abaixo apresenta uma visão geral do Azure Functions

[![Vídeo de visão geral do Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Clique na imagem acima para assistir a um vídeo

✅ Reserve um momento para pesquisar e ler a visão geral do Azure Functions na [documentação do Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Para escrever Azure Functions, comece com um aplicativo do Azure Functions na linguagem de sua preferência. Por padrão, o Azure Functions oferece suporte a Python, JavaScript, TypeScript, C#, F#, Java e Powershell. Nesta aula, você aprenderá a escrever um aplicativo do Azure Functions em Python.

> 💁 O Azure Functions também oferece suporte a manipuladores personalizados, para que você possa escrever suas funções em qualquer linguagem compatível com solicitações HTTP, incluindo linguagens mais antigas, como COBOL.

Os aplicativos do Functions são compostos por um ou mais *gatilhos* - funções que respondem a eventos. Você pode ter vários gatilhos em um aplicativo do Functions, todos compartilhando uma configuração comum. Por exemplo, no arquivo de configuração do seu aplicativo do Functions, você pode incluir os detalhes de conexão do IoT Hub, e todas as funções do aplicativo poderão usá-los para se conectar e escutar eventos.

### Tarefa - instalar as ferramentas do Azure Functions

> No momento em que este texto foi escrito, as ferramentas de código do Azure Functions não funcionavam totalmente em projetos Python no Apple Silicon. Você precisará usar um Mac com processador Intel, um PC com Windows ou um PC com Linux.

Um excelente recurso do Azure Functions é que você pode executá-lo localmente. O mesmo ambiente de execução usado na nuvem pode ser executado no seu computador, permitindo que você escreva código que responda a mensagens IoT e o execute localmente. Você pode até depurar seu código enquanto os eventos são processados. Quando estiver satisfeito com o código, poderá implantá-lo na nuvem.

As ferramentas do Azure Functions estão disponíveis como uma CLI, conhecida como Azure Functions Core Tools.

1. Instale as ferramentas principais do Azure Functions seguindo as instruções na [documentação do Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Instale a extensão do Azure Functions para VS Code. Essa extensão oferece suporte à criação, depuração e implantação de funções do Azure. Consulte a [documentação da extensão do Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) para obter instruções sobre como instalar essa extensão no VS Code.

Quando você implanta seu aplicativo do Azure Functions na nuvem, ele precisa usar uma pequena quantidade de armazenamento em nuvem para guardar itens como os arquivos do aplicativo e os arquivos de log. Ao executar seu aplicativo do Functions localmente, você ainda precisa se conectar ao armazenamento em nuvem, mas, em vez de usar o armazenamento real na nuvem, pode usar um emulador de armazenamento chamado [Azurite](https://github.com/Azure/Azurite). Ele é executado localmente, mas funciona como um armazenamento em nuvem.

> 🎓 No Azure, o armazenamento usado pelo Azure Functions é uma Conta de Armazenamento do Azure. Essas contas podem armazenar arquivos, blobs, dados em tabelas ou dados em filas. Você pode compartilhar uma conta de armazenamento entre vários aplicativos, como um aplicativo do Functions e um aplicativo Web.

1. O Azurite é um aplicativo Node.js, então você precisará instalar o Node.js. Você encontra as instruções de download e instalação no [site do Node.js](https://nodejs.org/). Se estiver usando um Mac, você também pode instalá-lo pelo [Homebrew](https://formulae.brew.sh/formula/node).

1. Instale o Azurite usando o seguinte comando (`npm` é uma ferramenta instalada quando você instala o Node.js):

    ```sh
    npm install -g azurite
    ```

1. Crie uma pasta chamada `azurite` para o Azurite usar para armazenar dados:

    ```sh
    mkdir azurite
    ```

1. Execute o Azurite, passando a ele essa nova pasta:

    ```sh
    azurite --location azurite
    ```

    O emulador de armazenamento Azurite será iniciado e estará pronto para se conectar ao ambiente de execução local do Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Tarefa - criar um projeto do Azure Functions

A CLI do Azure Functions pode ser usada para criar um novo aplicativo do Functions.

1. Crie uma pasta para seu aplicativo do Functions e navegue até ela. Dê a ela o nome `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Crie um ambiente virtual Python dentro desta pasta:

    ```sh
    python3 -m venv .venv
    ```

1. Ative o ambiente virtual:

    * No Windows:
        * Se estiver usando o Prompt de Comando ou o Prompt de Comando no Windows Terminal, execute:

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

    > 💁 Esses comandos devem ser executados no mesmo local em que você executou o comando para criar o ambiente virtual. Você nunca precisará navegar para dentro da pasta `.venv` ; sempre execute o comando de ativação e quaisquer comandos para instalar pacotes ou executar código na pasta em que estava quando criou o ambiente virtual.

1. Execute o seguinte comando para criar um aplicativo do Functions nesta pasta:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Isso criará três arquivos dentro da pasta atual:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. O arquivo `local.settings.json` contém uma configuração para a conta de armazenamento que o aplicativo do Functions usará. Por padrão, essa configuração está vazia, então é preciso defini-la. Para se conectar ao emulador de armazenamento local Azurite, defina esse valor como:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Instale os pacotes Pip necessários usando o arquivo de requisitos:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Os pacotes Pip necessários precisam estar neste arquivo para que, quando o aplicativo do Functions for implantado na nuvem, o ambiente de execução possa garantir a instalação dos pacotes corretos.

1. Para testar se tudo está funcionando corretamente, você pode iniciar o ambiente de execução do Functions. Execute o seguinte comando para fazer isso:

    ```sh
    func start
    ```

    Você verá o ambiente de execução iniciar e informar que não encontrou funções de trabalho (gatilhos).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Se aparecer uma notificação do firewall, conceda acesso, pois o `func` aplicativo precisa poder ler e gravar na sua rede.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Você pode ignorar isso, desde que o aplicativo do Functions seja iniciado corretamente e liste as funções em execução. Como mencionado em [esta pergunta e resposta no Microsoft Docs](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) isso pode ser ignorado.

1. Pare o aplicativo do Functions pressionando `ctrl+c`.

1. Abra a pasta atual no VS Code, seja abrindo o VS Code e depois essa pasta, seja executando o seguinte:

    ```sh
    code .
    ```

    O VS Code detectará seu projeto do Functions e exibirá uma notificação dizendo:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![A notificação](../../../../../translated_images/pt-BR/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Certifique-se de que o ambiente virtual do Python esteja ativo no terminal do VS Code. Encerre-o e reinicie-o, se necessário.

## Criar um gatilho de evento do IoT Hub

O app do Functions é a estrutura básica do seu código sem servidor. Para responder aos eventos do IoT Hub, você pode adicionar um gatilho do IoT Hub a esse app. Esse gatilho precisa se conectar ao fluxo de mensagens enviadas ao IoT Hub e responder a elas. Para obter esse fluxo de mensagens, o gatilho precisa se conectar aos *ponto de extremidade compatível com Event Hubs*.

O IoT Hub é baseado em outro serviço do Azure chamado Azure Event Hubs. O Event Hubs é um serviço que permite enviar e receber mensagens; o IoT Hub amplia esse serviço adicionando recursos para dispositivos IoT. A maneira de se conectar para ler mensagens do IoT Hub é a mesma que você usaria com o Event Hubs.

✅ Pesquise um pouco: leia a visão geral do Event Hubs na [documentação do Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Como os recursos básicos se comparam aos do IoT Hub?

Para que um dispositivo IoT se conecte ao IoT Hub, ele precisa usar uma chave secreta que garante que somente dispositivos autorizados possam se conectar. O mesmo se aplica à conexão para ler mensagens: seu código precisará de uma cadeia de conexão que contenha uma chave secreta, além dos detalhes do IoT Hub.

> 💁 A cadeia de conexão padrão que você obtém tem permissões de **iothubowner** , que concedem permissões totais no IoT Hub a qualquer código que a utilize. O ideal é se conectar com o menor nível de permissões necessário. Isso será abordado na próxima lição.

Depois que o gatilho se conectar, o código dentro da função será chamado para cada mensagem enviada ao IoT Hub, independentemente do dispositivo que a enviou. A mensagem será passada ao gatilho como um parâmetro.

### Tarefa - obter a cadeia de conexão do ponto de extremidade compatível com Event Hubs

1. No terminal do VS Code, execute o comando a seguir para obter a cadeia de conexão do ponto de extremidade compatível com Event Hubs do IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome usado para o seu IoT Hub.

1. No VS Code, abra o arquivo `local.settings.json` . Adicione o seguinte valor adicional dentro da seção `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Substitua `<connection string>` pelo valor da etapa anterior. Você precisará adicionar uma vírgula depois da linha acima para que isso seja um JSON válido.

### Tarefa - criar um gatilho de evento

Agora você está pronto para criar o gatilho de evento.

1. No terminal do VS Code, execute o seguinte comando de dentro da pasta `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Isso cria uma nova Function chamada `iot-hub-trigger`. O gatilho se conectará ao ponto de extremidade compatível com Event Hubs no IoT Hub, portanto, você pode usar um gatilho do Event Hubs. Não há um gatilho específico do IoT Hub.

Isso criará uma pasta dentro da pasta `soil-moisture-trigger` chamada `iot-hub-trigger` que contém essa função. Essa pasta terá os seguintes arquivos:

* `__init__.py` - este é o arquivo de código Python que contém o gatilho, usando a convenção padrão de nomes de arquivos do Python para transformar essa pasta em um módulo Python.

    Este arquivo conterá o seguinte código:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    O núcleo do gatilho é a função `main` . É essa função que é chamada com os eventos do IoT Hub. Essa função tem um parâmetro chamado `event` que contém um `EventHubEvent`. Sempre que uma mensagem é enviada ao IoT Hub, essa função é chamada e recebe essa mensagem como `event`, juntamente com propriedades iguais às anotações que você viu na lição anterior.

    The core of this function logs the event.

* `function.json` - contém a configuração do gatilho. A configuração principal fica em uma seção chamada `bindings`. Uma associação é o termo usado para uma conexão entre o Azure Functions e outros serviços do Azure. Essa função tem uma associação de entrada com um Event Hubs: ela se conecta a um Event Hubs e recebe dados.

    > 💁 Você também pode ter associações de saída, para que a saída de uma função seja enviada a outro serviço. Por exemplo, você poderia adicionar uma associação de saída com um banco de dados e retornar o evento do IoT Hub pela função; ele seria inserido automaticamente no banco de dados.

    ✅ Pesquise um pouco: leia sobre associações na documentação de conceitos de [gatilhos e associações do Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    A seção `bindings` inclui a configuração da associação. Os valores de interesse são:

  * `"type": "eventHubTrigger"` - isso informa à função que ela precisa escutar eventos de um Event Hubs
  * `"name": "events"` - este é o nome do parâmetro a ser usado para os eventos do Event Hubs. Ele corresponde ao nome do parâmetro na função `main` no código Python.
  * `"direction": "in"` - esta é uma associação de entrada; os dados do Event Hubs chegam à função
  * `"connection": ""` - isso define o nome da configuração da qual a cadeia de conexão será lida. Ao executar localmente, ela será lida dessa configuração no arquivo `local.settings.json` .

    > 💁 A cadeia de conexão não pode ser armazenada no arquivo `function.json` ; ela precisa ser lida das configurações. Isso evita que você exponha acidentalmente a cadeia de conexão.

1. Devido a [um bug no modelo do Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), o valor de `function.json` está incorreto para o campo `cardinality` . Atualize esse campo de `many` para `one`:

    ```json
    "cardinality": "one",
    ```

1. Atualize o valor de `"connection"` no arquivo `function.json` para apontar para o novo valor adicionado ao arquivo `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Lembre-se: ele precisa apontar para a configuração, não conter a cadeia de conexão propriamente dita.

1. A cadeia de conexão contém o valor `eventHubName` , portanto, o valor correspondente no arquivo `function.json` precisa ser apagado. Atualize esse valor para uma string vazia:

    ```json
    "eventHubName": "",
    ```

### Tarefa - executar o gatilho de evento

1. Certifique-se de que o monitor de eventos do IoT Hub não esteja em execução. Se ele estiver em execução ao mesmo tempo que o app do Functions, o app do Functions não conseguirá se conectar nem consumir eventos.

    > 💁 Vários apps podem se conectar aos pontos de extremidade do IoT Hub usando diferentes grupos de *consumidores*. . Isso será abordado em uma lição posterior.

1. Para executar o app do Functions, execute o seguinte comando no terminal do VS Code

    ```sh
    func start
    ```

    O app do Functions será iniciado e descobrirá a função `iot-hub-trigger` . Em seguida, ele processará os eventos que já tiverem sido enviados ao IoT Hub no último dia.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Cada chamada da função será delimitada por um bloco `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` na saída, para que você possa ver quantas mensagens foram processadas em cada chamada da função.

1. Verifique se o dispositivo IoT está em execução. Você verá novas mensagens de umidade do solo aparecerem no app do Functions.

1. Pare e reinicie o app do Functions. Você verá que ele não processará novamente mensagens anteriores; processará apenas mensagens novas.

> 💁 O VS Code também oferece suporte à depuração do Functions. Você pode definir pontos de interrupção clicando na margem ao lado do início de cada linha de código ou posicionando o cursor em uma linha de código e selecionando *Executar -> Alternar ponto de interrupção*, ou pressionando `F9`. Você pode iniciar o depurador selecionando *Executar -> Iniciar depuração*, pressionando `F5`ou selecionando o painel *Executar e depurar* e selecionando o botão **Iniciar depuração** . Assim, você poderá ver os detalhes dos eventos que estão sendo processados.

#### Solução de problemas

* Se você receber o seguinte erro:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Verifique se o Azurite está em execução e se você definiu `AzureWebJobsStorage` no arquivo `local.settings.json` como `UseDevelopmentStorage=true`.

* Se você receber o seguinte erro:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Verifique se você definiu `cardinality` no arquivo `function.json` como `one`.

* Se você receber o seguinte erro:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Verifique se você definiu `eventHubName` no arquivo `function.json` como uma string vazia.

## Enviar solicitações de método direto do código sem servidor

Até agora, seu app do Functions está escutando as mensagens do IoT Hub usando o ponto de extremidade compatível com Event Hubs. Agora você precisa enviar comandos ao dispositivo IoT. Isso é feito usando uma conexão diferente com o IoT Hub por meio do *Gerenciador de Registro*. O Gerenciador de Registro é uma ferramenta que permite ver quais dispositivos estão registrados no IoT Hub e se comunicar com eles enviando mensagens da nuvem para o dispositivo, solicitações de método direto ou atualizações do dispositivo gêmeo. Você também pode usá-lo para registrar, atualizar ou excluir dispositivos IoT do IoT Hub.

Para se conectar ao Gerenciador de Registro, você precisa de uma cadeia de conexão.

### Tarefa - obter a cadeia de conexão do Gerenciador de Registro

1. Para obter a cadeia de conexão, execute o seguinte comando:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome usado para o seu IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. No VS Code, abra o arquivo `local.settings.json` . Adicione o seguinte valor adicional dentro da seção `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Substitua `<connection string>` pelo valor da etapa anterior. Você precisará adicionar uma vírgula depois da linha acima para que isso seja um JSON válido.

### Tarefa - enviar uma solicitação de método direto a um dispositivo

1. O SDK do Gerenciador de Registro está disponível por meio de um pacote Pip. Adicione a seguinte linha ao arquivo `requirements.txt` para adicionar uma dependência desse pacote:

    ```sh
    azure-iot-hub
    ```

1. Certifique-se de que o ambiente virtual esteja ativado no terminal do VS Code e execute o seguinte comando para instalar os pacotes Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Adicione as seguintes importações ao arquivo `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Isso importa algumas bibliotecas do sistema, além das bibliotecas para interagir com o Gerenciador de Registro e enviar solicitações de método direto.

1. Remova o código de dentro do método `main` , mas mantenha o próprio método.

1. No método `main` , adicione o seguinte código:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Esse código extrai o corpo do evento, que contém a mensagem JSON enviada pelo dispositivo IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Abaixo disso, adicione o seguinte código:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Esse código obtém a umidade do solo da mensagem. Em seguida, verifica a umidade do solo e, dependendo do valor, cria uma classe auxiliar para a solicitação de método direto para o `relay_on` ou `relay_off` método direto. A solicitação de método não precisa de um conteúdo, então é enviado um documento JSON vazio.

1. Abaixo disso, adicione o seguinte código:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Esse código carrega o `REGISTRY_MANAGER_CONNECTION_STRING` do arquivo `local.settings.json` . Os valores desse arquivo são disponibilizados como variáveis de ambiente e podem ser lidos usando a função `os.environ` , que retorna um dicionário com todas as variáveis de ambiente.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Abaixo disso, adicione o seguinte código:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Esse código instrui o gerenciador do registro a enviar a solicitação de método direto ao dispositivo que enviou a telemetria.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Execute o aplicativo Functions e verifique se o dispositivo IoT está enviando dados. Você verá as mensagens sendo processadas e as solicitações de método direto sendo enviadas. Mova o sensor de umidade do solo para dentro e para fora da terra para ver os valores mudarem e o relé ligar e desligar.

> 💁 Você encontra esse código na pasta [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Implante seu código sem servidor na nuvem

Seu código já está funcionando localmente, então a próxima etapa é implantar o aplicativo Functions na nuvem.

### Tarefa - criar os recursos na nuvem

Seu aplicativo Functions precisa ser implantado em um recurso Functions App no Azure, dentro do Grupo de Recursos que você criou para o IoT Hub. Você também precisará criar uma Conta de Armazenamento no Azure para substituir a conta emulada que está sendo executada localmente.

1. Execute o seguinte comando para criar uma conta de armazenamento:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Substitua `<storage_name>` por um nome para sua conta de armazenamento. Ele precisa ser exclusivo globalmente, pois faz parte da URL usada para acessar a conta de armazenamento. Você só pode usar letras minúsculas e números nesse nome, sem outros caracteres, e ele pode ter no máximo 24 caracteres. Use algo como `sms` e adicione um identificador exclusivo ao final, como algumas palavras aleatórias ou seu nome.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Execute o seguinte comando para criar um Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Substitua `<location>` pelo local usado ao criar o Grupo de Recursos na lição anterior.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tarefa - carregar as configurações do aplicativo

Ao desenvolver seu aplicativo Functions, você armazenou algumas configurações no arquivo `local.settings.json` para as cadeias de conexão do IoT Hub. Elas precisam ser gravadas nas Configurações do Aplicativo do seu Function App no Azure para que possam ser usadas pelo seu código.

> 🎓 O arquivo `local.settings.json` serve apenas para as configurações de desenvolvimento local e não deve ser enviado para o controle de código-fonte, como o GitHub. Quando implantado na nuvem, são usadas as Configurações do Aplicativo. As Configurações do Aplicativo são pares de chave/e valor hospedados na nuvem e são lidos de variáveis de ambiente, seja pelo seu código, seja pelo ambiente de execução ao conectar seu código ao IoT Hub.

1. Execute o seguinte comando para definir a configuração `IOT_HUB_CONNECTION_STRING` nas Configurações do Aplicativo do Function App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Substitua `<functions_app_name>` pelo nome usado para seu Function App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Repita a etapa acima, mas defina o valor de `REGISTRY_MANAGER_CONNECTION_STRING` com o valor correspondente do seu `local.settings.json` arquivo.

Ao executar esses comandos, eles também exibirão uma lista de todas as Configurações do Aplicativo do Function App. Você pode usá-la para verificar se seus valores foram definidos corretamente.

> 💁 Você verá que já há um valor definido para `AzureWebJobsStorage`. No seu arquivo `local.settings.json` , esse valor foi definido para usar o emulador de armazenamento local. Ao criar o Function App, você passou a conta de armazenamento como parâmetro, e ela é configurada automaticamente nessa definição.

### Tarefa - implantar seu Function App na nuvem

Agora que o Function App está pronto, seu código pode ser implantado.

1. Execute o seguinte comando no terminal do VS Code para publicar seu Function App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Substitua `<functions_app_name>` pelo nome usado para seu Function App.

O código será empacotado e enviado ao Function App, onde será implantado e iniciado. Haverá muitas mensagens no console, que terminarão com a confirmação da implantação e uma lista das funções implantadas. Neste caso, a lista conterá apenas o gatilho.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Verifique se o dispositivo IoT está em execução. Altere os níveis de umidade ajustando a umidade do solo ou movendo o sensor para dentro e para fora da terra. Você verá o relé ligar e desligar conforme a umidade do solo muda.

---

## 🚀 Desafio

Na lição anterior, você controlou o tempo do relé cancelando a inscrição em mensagens MQTT enquanto o relé estava ligado e por um breve período depois que ele era desligado. Não é possível usar esse método aqui: você não pode cancelar a inscrição do gatilho do IoT Hub.

Pense em diferentes maneiras de lidar com isso no seu aplicativo Functions.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Revisão e estudo individual

* Leia sobre computação sem servidor na página [Serverless Computing da Wikipédia](https://wikipedia.org/wiki/Serverless_computing)
* Leia sobre o uso de computação sem servidor no Azure, incluindo mais alguns exemplos, na publicação do blog [Go serverless for your IoT needs do Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Saiba mais sobre o Azure Functions no [canal do YouTube do Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Tarefa

[Adicionar controle manual do relé](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->