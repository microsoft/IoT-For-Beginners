# Migrar a lógica da sua aplicação para a cloud

![Visão geral desta aula em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.


Esta aula foi lecionada como parte da série [Projeto 2 - Agricultura Digital do IoT para Principiantes](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Controlar o seu dispositivo IoT com código sem servidor](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Questionário antes da aula

[Questionário antes da aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introdução

Na última aula, aprendeu a ligar a monitorização da humidade do solo das suas plantas e o controlo do relé a um serviço IoT baseado na cloud. O passo seguinte consiste em mover para a cloud o código do servidor que controla a temporização do relé. Nesta aula, vai aprender a fazê-lo com funções sem servidor.

Nesta aula, vamos abordar:

* [O que é sem servidor?](#what-is-serverless)
* [Criar uma aplicação sem servidor](#create-a-serverless-application)
* [Criar um acionador de eventos do IoT Hub](#create-an-iot-hub-event-trigger)
* [Enviar pedidos de método direto a partir de código sem servidor](#send-direct-method-requests-from-serverless-code)
* [Implementar o seu código sem servidor na cloud](#deploy-your-serverless-code-to-the-cloud)

## O que é sem servidor?

A computação sem servidor consiste em criar pequenos blocos de código que são executados na cloud em resposta a diferentes tipos de eventos. Quando o evento ocorre, o seu código é executado e recebe dados sobre o evento. Estes eventos podem ter muitas origens, incluindo pedidos Web, mensagens colocadas numa fila, alterações a dados numa base de dados ou mensagens enviadas para um serviço IoT por dispositivos IoT.

![Eventos enviados de um serviço IoT para um serviço sem servidor, processados simultaneamente por várias funções em execução](../../../../../translated_images/pt-PT/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Se já usou acionadores de bases de dados, pode pensar nisto como algo semelhante: código acionado por um evento, como a inserção de uma linha.

![Quando são enviados muitos eventos ao mesmo tempo, o serviço sem servidor aumenta a capacidade para os executar todos em simultâneo](../../../../../translated_images/pt-PT/serverless-scaling.f8c769adf0413fd1.webp)

O seu código só é executado quando o evento ocorre; nos restantes momentos, nada mantém o código em execução. O evento ocorre, o código é carregado e executado. Isto torna a computação sem servidor muito escalável: se ocorrerem muitos eventos ao mesmo tempo, o fornecedor da cloud pode executar a sua função tantas vezes quantas forem necessárias em simultâneo, em quaisquer servidores disponíveis. A desvantagem é que, se precisar de partilhar informações entre eventos, terá de as guardar num local como uma base de dados, em vez de as armazenar na memória.

O seu código é escrito como uma função que recebe os detalhes do evento como parâmetro. Pode usar uma grande variedade de linguagens de programação para escrever estas funções sem servidor.

> 🎓 A computação sem servidor também é designada por Functions as a Service (FaaS) porque cada acionador de eventos é implementado como uma função no código.

Apesar do nome, a computação sem servidor utiliza servidores. O nome deve-se ao facto de, enquanto programador, não ter de se preocupar com os servidores necessários para executar o seu código; só lhe interessa que o código seja executado em resposta a um evento. O fornecedor da cloud disponibiliza um ambiente de execução sem servidor *runtime* que gere a atribuição de servidores, a rede, o armazenamento, a CPU, a memória e tudo o mais necessário para executar o seu código. Com este modelo, não paga por servidor, uma vez que não existe um servidor dedicado. Em vez disso, paga pelo tempo de execução do seu código e pela quantidade de memória utilizada.

> 💰 A computação sem servidor é uma das formas mais baratas de executar código na cloud. Por exemplo, à data da redação deste texto, um fornecedor de cloud permite executar todas as suas funções sem servidor um total combinado de 1 000 000 de vezes por mês antes de começar a cobrar; depois disso, cobra$0,20 por cada 1 000 000 de execuções. Quando o seu código não está em execução, não paga.

Enquanto programador de IoT, o modelo sem servidor é ideal. Pode escrever uma função que é chamada em resposta a mensagens enviadas por qualquer dispositivo IoT ligado ao seu serviço IoT alojado na cloud. O seu código processará todas as mensagens enviadas, mas só estará em execução quando necessário.

✅ Reveja o código que escreveu para o servidor, que recebe mensagens através de MQTT. Como poderia ser executado na cloud com computação sem servidor? Como pensa que o código poderia ser alterado para suportar a computação sem servidor?

> 💁 O modelo sem servidor está a estender-se a outros serviços na cloud, para além da execução de código. Por exemplo, existem bases de dados sem servidor na cloud, com um modelo de preços em que paga por cada pedido feito à base de dados, como uma consulta ou inserção. Normalmente, os preços baseiam-se no trabalho necessário para processar o pedido. Por exemplo, uma única seleção de uma linha com base numa chave primária custa menos do que uma operação complexa que associa várias tabelas e devolve milhares de linhas.

## Criar uma aplicação sem servidor

O serviço de computação sem servidor da Microsoft chama-se Azure Functions.

![O logótipo do Azure Functions](../../../../../translated_images/pt-PT/azure-functions-logo.1cfc8e3204c9c44a.webp)

O breve vídeo abaixo apresenta uma visão geral do Azure Functions

[![Vídeo de apresentação do Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Clique na imagem acima para ver um vídeo

✅ Reserve um momento para pesquisar e ler a visão geral do Azure Functions na [documentação do Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Para escrever Azure Functions, comece por criar uma aplicação Azure Functions na linguagem que preferir. Por predefinição, o Azure Functions suporta Python, JavaScript, TypeScript, C#, F#, Java e Powershell. Nesta aula, vai aprender a escrever uma aplicação Azure Functions em Python.

> 💁 O Azure Functions também suporta processadores personalizados, pelo que pode escrever as suas funções em qualquer linguagem que suporte pedidos HTTP, incluindo linguagens mais antigas, como COBOL.

As aplicações Functions são compostas por um ou mais *acionadores* — funções que respondem a eventos. Pode ter vários acionadores numa aplicação Functions, todos a partilhar uma configuração comum. Por exemplo, no ficheiro de configuração da sua aplicação Functions, pode incluir os detalhes de ligação do IoT Hub, para que todas as funções da aplicação os possam usar para estabelecer ligação e receber eventos.

### Tarefa - instalar as ferramentas do Azure Functions

> À data da redação deste texto, as ferramentas de código do Azure Functions não funcionam totalmente em computadores Apple Silicon com projetos Python. Terá de usar um Mac com processador Intel, um PC Windows ou um PC Linux.

Uma das grandes vantagens do Azure Functions é poder executá-las localmente. O mesmo ambiente de execução usado na cloud pode ser executado no seu computador, permitindo-lhe escrever código que responde a mensagens IoT e executá-lo localmente. Pode até depurar o código enquanto os eventos são processados. Quando estiver satisfeito com o código, pode implementá-lo na cloud.

As ferramentas do Azure Functions estão disponíveis como uma CLI, conhecida como Azure Functions Core Tools.

1. Instale as ferramentas principais do Azure Functions seguindo as instruções da [documentação do Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Instale a extensão do Azure Functions para VS Code. Esta extensão permite criar, depurar e implementar Azure Functions. Consulte a [documentação da extensão do Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) para obter instruções sobre como instalar esta extensão no VS Code.

Quando implementa a sua aplicação Azure Functions na cloud, esta precisa de uma pequena quantidade de armazenamento na cloud para guardar elementos como os ficheiros da aplicação e os ficheiros de registo. Quando executa a aplicação Functions localmente, continua a precisar de se ligar ao armazenamento na cloud, mas, em vez de usar armazenamento na cloud real, pode usar um emulador de armazenamento chamado [Azurite](https://github.com/Azure/Azurite). Este é executado localmente, mas comporta-se como armazenamento na cloud.

> 🎓 No Azure, o armazenamento usado pelo Azure Functions é uma conta do Azure Storage. Estas contas podem armazenar ficheiros, blobs, dados em tabelas ou dados em filas. Pode partilhar uma conta de armazenamento entre várias aplicações, como uma aplicação Functions e uma aplicação Web.

1. O Azurite é uma aplicação Node.js, por isso terá de instalar o Node.js. Pode encontrar as instruções de transferência e instalação no [site do Node.js](https://nodejs.org/). Se estiver a usar um Mac, também pode instalá-lo com o [Homebrew](https://formulae.brew.sh/formula/node).

1. Instale o Azurite com o seguinte comando (`npm` é uma ferramenta instalada juntamente com o Node.js):

    ```sh
    npm install -g azurite
    ```

1. Crie uma pasta chamada `azurite` para o Azurite usar para armazenar dados:

    ```sh
    mkdir azurite
    ```

1. Execute o Azurite, indicando-lhe esta nova pasta:

    ```sh
    azurite --location azurite
    ```

    O emulador de armazenamento Azurite será iniciado e ficará pronto para que o ambiente de execução local do Functions se ligue a ele.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Tarefa - criar um projeto Azure Functions

A CLI do Azure Functions pode ser usada para criar uma nova aplicação Functions.

1. Crie uma pasta para a sua aplicação Functions e navegue até ela. Dê-lhe o nome `soil-moisture-trigger`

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

    > 💁 Estes comandos devem ser executados a partir da mesma localização onde executou o comando para criar o ambiente virtual. Nunca terá de navegar para a pasta `.venv` ; execute sempre o comando de ativação e quaisquer comandos para instalar pacotes ou executar código a partir da pasta onde criou o ambiente virtual.

1. Execute o seguinte comando para criar uma aplicação Functions nesta pasta:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Este comando irá criar três ficheiros dentro da pasta atual:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. O ficheiro `local.settings.json` contém uma definição para a conta de armazenamento que a aplicação Functions vai usar. Por predefinição, esta definição está vazia, pelo que tem de ser configurada. Para se ligar ao emulador de armazenamento local Azurite, defina este valor da seguinte forma:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Instale os pacotes Pip necessários usando o ficheiro de requisitos:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Os pacotes Pip necessários têm de estar neste ficheiro para que, quando a aplicação Functions for implementada na cloud, o ambiente de execução possa garantir que instala os pacotes corretos.

1. Para testar se tudo está a funcionar corretamente, pode iniciar o ambiente de execução do Functions. Execute o seguinte comando:

    ```sh
    func start
    ```

    Verá o ambiente de execução a iniciar e a indicar que não encontrou acionadores de funções (de eventos).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Se receber uma notificação da firewall, conceda acesso, pois a `func` aplicação precisa de conseguir ler e escrever na sua rede.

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
    > Pode ignorar estes avisos, desde que a aplicação Functions seja iniciada corretamente e apresente as funções em execução. Conforme mencionado em [esta pergunta e resposta do Microsoft Docs](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) pode ignorá-los.

1. Pare a aplicação Functions premindo `ctrl+c`.

1. Abra a pasta atual no VS Code, abrindo o VS Code e depois esta pasta, ou executando o seguinte:

    ```sh
    code .
    ```

    O VS Code irá detetar o seu projeto Functions e apresentar uma notificação com a mensagem:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![A notificação](../../../../../translated_images/pt-PT/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Certifique-se de que o ambiente virtual do Python está em execução no terminal do VS Code. Termine-o e reinicie-o, se necessário.

## Criar um acionador de eventos do IoT Hub

A aplicação Functions é a estrutura base do seu código sem servidor. Para responder a eventos do IoT Hub, pode adicionar um acionador do IoT Hub a esta aplicação. Este acionador tem de se ligar ao fluxo de mensagens enviadas para o IoT Hub e responder-lhes. Para obter este fluxo de mensagens, o acionador tem de se ligar aos *ponto final compatível com Event Hubs*.

O IoT Hub baseia-se noutro serviço do Azure chamado Azure Event Hubs. O Event Hubs é um serviço que permite enviar e receber mensagens; o IoT Hub expande-o para adicionar funcionalidades para dispositivos IoT. A forma de se ligar ao IoT Hub para ler mensagens é a mesma que utilizaria se estivesse a usar o Event Hubs.

✅ Faça alguma pesquisa: leia a descrição geral do Event Hubs na [documentação do Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Como se comparam as funcionalidades básicas com as do IoT Hub?

Para um dispositivo IoT se ligar ao IoT Hub, tem de utilizar uma chave secreta que garante que só os dispositivos autorizados se podem ligar. O mesmo se aplica à ligação para ler mensagens: o seu código precisa de uma cadeia de ligação que contenha uma chave secreta, juntamente com os detalhes do IoT Hub.

> 💁 A cadeia de ligação predefinida que obtém tem permissões **iothubowner** , que concedem a qualquer código que a utilize permissões totais no IoT Hub. Idealmente, deve ligar-se com o nível mínimo de permissões necessário. Este tema será abordado na próxima lição.

Depois de o acionador se ligar, o código dentro da função será chamado para cada mensagem enviada para o IoT Hub, independentemente do dispositivo que a enviou. A mensagem será transmitida ao acionador como parâmetro.

### Tarefa - obter a cadeia de ligação do ponto final compatível com Event Hub

1. No terminal do VS Code, execute o seguinte comando para obter a cadeia de ligação do ponto final compatível com Event Hub do IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o IoT Hub.

1. No VS Code, abra o `local.settings.json` ficheiro. Adicione o seguinte valor adicional dentro da `Values` secção:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Substitua `<connection string>` pelo valor do passo anterior. Terá de adicionar uma vírgula após a linha acima para que seja JSON válido.

### Tarefa - criar um acionador de eventos

Agora está pronto para criar o acionador de eventos.

1. No terminal do VS Code, execute o seguinte comando a partir da pasta `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Este comando cria uma nova função chamada `iot-hub-trigger`. O acionador irá ligar-se ao ponto final compatível com Event Hub do IoT Hub, pelo que pode utilizar um acionador de Event Hub. Não existe um acionador específico do IoT Hub.

Isto criará uma pasta dentro da pasta `soil-moisture-trigger` chamada `iot-hub-trigger` que contém esta função. Esta pasta terá os seguintes ficheiros:

* `__init__.py` - este é o ficheiro de código Python que contém o acionador, utilizando a convenção padrão de nomes de ficheiros Python para transformar esta pasta num módulo Python.

    Este ficheiro conterá o seguinte código:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    O núcleo do acionador é a função `main` . É esta função que é chamada com os eventos do IoT Hub. Esta função tem um parâmetro chamado `event` que contém um `EventHubEvent`. Sempre que é enviada uma mensagem para o IoT Hub, esta função é chamada e recebe essa mensagem como `event`, juntamente com propriedades iguais às anotações que viu na lição anterior.

    The core of this function logs the event.

* `function.json` - contém a configuração do acionador. A configuração principal encontra-se numa secção chamada `bindings`. Uma associação é o termo utilizado para uma ligação entre o Azure Functions e outros serviços do Azure. Esta função tem uma associação de entrada a um Event Hub: liga-se a um Event Hub e recebe dados.

    > 💁 Também pode ter associações de saída, para que o resultado de uma função seja enviado para outro serviço. Por exemplo, pode adicionar uma associação de saída a uma base de dados e devolver o evento do IoT Hub a partir da função, que será automaticamente inserido na base de dados.

    ✅ Faça alguma pesquisa: leia sobre as associações na documentação dos conceitos de [acionadores e associações do Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    A secção `bindings` inclui a configuração da associação. Os valores relevantes são:

  * `"type": "eventHubTrigger"` - indica à função que deve escutar eventos provenientes de um Event Hub
  * `"name": "events"` - é o nome do parâmetro a utilizar para os eventos do Event Hub. Corresponde ao nome do parâmetro da `main` função no código Python.
  * `"direction": "in"` - é uma associação de entrada; os dados do Event Hub são recebidos pela função
  * `"connection": ""` - define o nome da definição a partir da qual a cadeia de ligação deve ser lida. Quando a aplicação é executada localmente, esta definição será lida a partir do ficheiro `local.settings.json` .

    > 💁 A cadeia de ligação não pode ser armazenada no ficheiro `function.json` ; tem de ser lida a partir das definições. Isto serve para impedir que exponha acidentalmente a sua cadeia de ligação.

1. Devido a [um erro no modelo do Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), o campo `function.json` tem um valor incorreto para o campo `cardinality` . Altere este campo de `many` para `one`:

    ```json
    "cardinality": "one",
    ```

1. Altere o valor de `"connection"` no ficheiro `function.json` para apontar para o novo valor que adicionou ao ficheiro `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Lembre-se: tem de apontar para a definição, não conter a cadeia de ligação real.

1. A cadeia de ligação contém o valor `eventHubName` , pelo que o valor correspondente no ficheiro `function.json` tem de ser apagado. Altere este valor para uma cadeia vazia:

    ```json
    "eventHubName": "",
    ```

### Tarefa - executar o acionador de eventos

1. Certifique-se de que o monitor de eventos do IoT Hub não está em execução. Se estiver em execução ao mesmo tempo que a aplicação Functions, esta não conseguirá ligar-se nem consumir eventos.

    > 💁 Várias aplicações podem ligar-se aos pontos finais do IoT Hub utilizando diferentes *grupos de consumidores*. . Estes serão abordados numa lição posterior.

1. Para executar a aplicação Functions, execute o seguinte comando no terminal do VS Code

    ```sh
    func start
    ```

    A aplicação Functions será iniciada e irá detetar a função `iot-hub-trigger` . Em seguida, processará todos os eventos enviados para o IoT Hub durante o último dia.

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

    Cada chamada à função será delimitada por um bloco `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` na saída, para que possa ver quantas mensagens foram processadas em cada chamada da função.

1. Certifique-se de que o seu dispositivo IoT está em execução. Verá novas mensagens de humidade do solo a aparecer na aplicação Functions.

1. Pare e reinicie a aplicação Functions. Verá que não processará novamente mensagens anteriores; processará apenas mensagens novas.

> 💁 O VS Code também permite depurar as suas funções. Pode definir pontos de interrupção clicando na margem junto ao início de cada linha de código, ou colocando o cursor numa linha de código e selecionando *Executar -> Alternar ponto de interrupção*, ou premindo `F9`. Pode iniciar o depurador selecionando *Executar -> Iniciar depuração*, premindo `F5`, ou selecionando o painel *Executar e depurar* e selecionando o botão **Iniciar depuração** . Assim, pode ver os detalhes dos eventos que estão a ser processados.

#### Resolução de problemas

* Se obtiver o seguinte erro:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Verifique se o Azurite está em execução e se definiu `AzureWebJobsStorage` no ficheiro `local.settings.json` como `UseDevelopmentStorage=true`.

* Se obtiver o seguinte erro:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Verifique se definiu `cardinality` no ficheiro `function.json` como `one`.

* Se obtiver o seguinte erro:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Verifique se definiu `eventHubName` no ficheiro `function.json` como uma cadeia vazia.

## Enviar pedidos de métodos diretos a partir de código sem servidor

Até agora, a sua aplicação Functions está a escutar mensagens do IoT Hub através do ponto final compatível com Event Hub. Agora precisa de enviar comandos para o dispositivo IoT. Isto é feito através de uma ligação diferente ao IoT Hub, por meio do *Gestor de Registos*. O Gestor de Registos é uma ferramenta que permite ver que dispositivos estão registados no IoT Hub e comunicar com esses dispositivos através do envio de mensagens da cloud para o dispositivo, de pedidos de métodos diretos ou da atualização do dispositivo gémeo. Também pode utilizá-la para registar, atualizar ou eliminar dispositivos IoT do IoT Hub.

Para se ligar ao Gestor de Registos, precisa de uma cadeia de ligação.

### Tarefa - obter a cadeia de ligação do Gestor de Registos

1. Para obter a cadeia de ligação, execute o seguinte comando:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. No VS Code, abra o `local.settings.json` ficheiro. Adicione o seguinte valor adicional dentro da `Values` secção:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Substitua `<connection string>` pelo valor do passo anterior. Terá de adicionar uma vírgula após a linha acima para que seja JSON válido.

### Tarefa - enviar um pedido de método direto para um dispositivo

1. O SDK do Gestor de Registos está disponível através de um pacote Pip. Adicione a seguinte linha ao `requirements.txt` ficheiro para adicionar uma dependência deste pacote:

    ```sh
    azure-iot-hub
    ```

1. Certifique-se de que o ambiente virtual está ativado no terminal do VS Code e execute o seguinte comando para instalar os pacotes Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Adicione as seguintes importações ao `__init__.py` ficheiro:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Isto importa algumas bibliotecas do sistema, bem como as bibliotecas para interagir com o Gestor de Registos e enviar pedidos de métodos diretos.

1. Remova o código de dentro do método `main` , mas mantenha o próprio método.

1. No método `main` , adicione o seguinte código:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Este código extrai o corpo do evento, que contém a mensagem JSON enviada pelo dispositivo IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Abaixo deste código, adicione o seguinte:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Este código obtém a humidade do solo da mensagem. Em seguida, verifica a humidade do solo e, dependendo do valor, cria uma classe auxiliar para o pedido de método direto para o `relay_on` ou para o `relay_off` método direto. O pedido do método não precisa de um payload, pelo que é enviado um documento JSON vazio.

1. Abaixo deste código, adicione o seguinte:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Este código carrega o `REGISTRY_MANAGER_CONNECTION_STRING` a partir do ficheiro `local.settings.json` . Os valores deste ficheiro ficam disponíveis como variáveis de ambiente e podem ser lidos através da função `os.environ` , uma função que devolve um dicionário com todas as variáveis de ambiente.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Abaixo disto, adicione o seguinte código:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Este código indica ao gestor do registo que envie o pedido de método direto para o dispositivo que enviou a telemetria.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Execute a aplicação Functions e certifique-se de que o seu dispositivo IoT está a enviar dados. Verá as mensagens a serem processadas e os pedidos de método direto a serem enviados. Mova o sensor de humidade do solo para dentro e para fora do solo para ver os valores mudar e o relé ligar-se e desligar-se.

> 💁 Pode encontrar este código na [pasta/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Implemente o seu código sem servidor na cloud

O seu código já está a funcionar localmente, por isso, o passo seguinte é implementar a Functions App na cloud.

### Tarefa - criar os recursos na cloud

A sua aplicação Functions tem de ser implementada num recurso Functions App no Azure, dentro do Grupo de Recursos que criou para o IoT Hub. Também terá de criar uma conta de armazenamento no Azure para substituir a que está a emular localmente.

1. Execute o seguinte comando para criar uma conta de armazenamento:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Substitua `<storage_name>` por um nome para a sua conta de armazenamento. Este terá de ser único globalmente, uma vez que faz parte do URL utilizado para aceder à conta de armazenamento. Só pode utilizar letras minúsculas e números neste nome, sem outros caracteres, e está limitado a 24 caracteres. Utilize algo como `sms` e acrescente um identificador único no fim, como algumas palavras aleatórias ou o seu nome.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Execute o seguinte comando para criar uma Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Substitua `<location>` pela localização que utilizou ao criar o Grupo de Recursos na lição anterior.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tarefa - carregar as definições da aplicação

Quando desenvolveu a sua Functions App, guardou algumas definições no `local.settings.json` ficheiro para as cadeias de ligação do seu IoT Hub. Estas têm de ser escritas nas Definições da Aplicação da sua Function App no Azure para que o seu código as possa utilizar.

> 🎓 O `local.settings.json` ficheiro destina-se apenas às definições de desenvolvimento local, e estas não devem ser incluídas no controlo de versões do código-fonte, como o GitHub. Quando a aplicação é implementada na cloud, são utilizadas as Definições da Aplicação. As Definições da Aplicação são pares de chave/valor alojados na cloud e são lidos a partir de variáveis de ambiente, no seu código ou pelo runtime, ao ligar o seu código ao IoT Hub.

1. Execute o seguinte comando para definir a `IOT_HUB_CONNECTION_STRING` definição nas Definições da Aplicação da Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Substitua `<functions_app_name>` pelo nome que utilizou para a sua Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Repita o passo acima, mas defina o valor de `REGISTRY_MANAGER_CONNECTION_STRING` com o valor correspondente do seu `local.settings.json` ficheiro.

Quando executar estes comandos, também será apresentada uma lista de todas as Definições da Aplicação da aplicação Functions. Pode utilizá-la para verificar se os seus valores estão definidos corretamente.

> 💁 Verá que já está definido um valor para `AzureWebJobsStorage`. No seu `local.settings.json` ficheiro, este foi definido com um valor para utilizar o emulador de armazenamento local. Quando criou a Functions App, passou a conta de armazenamento como parâmetro, e esta definição é configurada automaticamente.

### Tarefa - implementar a sua Functions App na cloud

Agora que a Functions App está pronta, o seu código pode ser implementado.

1. Execute o seguinte comando no terminal do VS Code para publicar a sua Functions App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Substitua `<functions_app_name>` pelo nome que utilizou para a sua Functions App.

O código será empacotado e enviado para a Functions App, onde será implementado e iniciado. Serão apresentadas muitas informações na consola, terminando com a confirmação da implementação e uma lista das funções implementadas. Neste caso, a lista conterá apenas o acionador.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Certifique-se de que o seu dispositivo IoT está a funcionar. Altere os níveis de humidade ajustando a humidade do solo ou movendo o sensor para dentro e para fora do solo. Verá o relé ligar-se e desligar-se à medida que a humidade do solo muda.

---

## 🚀 Desafio

Na lição anterior, geriu a temporização do relé ao anular a subscrição das mensagens MQTT enquanto o relé estava ligado e durante algum tempo depois de ser desligado. Não pode utilizar este método aqui: não pode anular a subscrição do acionador do IoT Hub.

Pense em diferentes formas de gerir esta situação na sua Functions App.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Revisão e estudo autónomo

* Informe-se sobre a computação sem servidor na [página da Wikipédia sobre computação sem servidor](https://wikipedia.org/wiki/Serverless_computing)
* Leia sobre a utilização de soluções sem servidor no Azure, incluindo mais alguns exemplos, na [publicação do blogue Go serverless for your IoT needs do Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Saiba mais sobre o Azure Functions no [canal do YouTube do Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Trabalho

[Adicionar controlo manual do relé](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->