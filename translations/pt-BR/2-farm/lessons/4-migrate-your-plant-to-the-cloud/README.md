# Migre sua planta para a nuvem

![Visão geral desta lição em sketchnote](../../../../../translated_images/pt-BR/lesson-8.3f21f3c11159e6a0.webp)

> Ilustração em sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para vê-la em tamanho maior.

Esta lição foi ensinada como parte da série [IoT para Iniciantes, Projeto 2 - Agricultura Digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Conecte seu dispositivo à nuvem com o Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introdução

Na última lição, você aprendeu a conectar sua planta a um broker MQTT e a controlar um relé usando código de servidor executado localmente. Isso constitui o núcleo de um sistema automatizado de irrigação conectado à Internet, usado tanto em plantas individuais em casa quanto em fazendas comerciais.

O dispositivo IoT se comunicava com um broker MQTT público para demonstrar os princípios, mas essa não é a maneira mais confiável nem segura. Nesta lição, você aprenderá sobre a nuvem e os recursos de IoT oferecidos pelos serviços de nuvem pública. Você também aprenderá a migrar sua planta do broker MQTT público para um desses serviços de nuvem.

Nesta lição, abordaremos:

* [O que é a nuvem?](#what-is-the-cloud)
* [Criar uma assinatura de nuvem](#create-a-cloud-subscription)
* [Serviços de IoT na nuvem](#cloud-iot-services)
* [Criar um serviço de IoT na nuvem](#create-an-iot-service-in-the-cloud)
* [Comunicar-se com o IoT Hub](#communicate-with-iot-hub)
* [Conectar seu dispositivo ao serviço de IoT](#connect-your-device-to-the-iot-service)

## O que é a nuvem?

Antes da nuvem, quando uma empresa queria oferecer serviços a seus funcionários (como bancos de dados ou armazenamento de arquivos), ou ao público (como sites), ela construía e operava um data center. Isso podia variar de uma sala com poucos computadores a um prédio com muitos computadores. A empresa gerenciava tudo, incluindo:

* Compra de computadores
* Manutenção de hardware
* Energia e refrigeração
* Rede
* Segurança, incluindo a proteção do prédio e dos softwares nos computadores
* Instalação e atualização de softwares

Isso podia ser muito caro, exigir uma grande variedade de profissionais qualificados e tornar muito lentas as mudanças necessárias. Por exemplo, se uma loja online precisasse se preparar para uma temporada de festas movimentada, teria que planejar com meses de antecedência a compra de mais hardware, configurá-lo, instalá-lo e instalar o software para executar o processo de vendas. Depois que a temporada de festas terminasse e as vendas caíssem novamente, ficaria com computadores pelos quais pagou, parados até a próxima temporada movimentada.

✅ Você acha que isso permitiria que as empresas agissem rapidamente? Se uma loja online de roupas de repente se tornasse popular porque uma celebridade fosse vista usando suas roupas, ela conseguiria aumentar sua capacidade computacional com rapidez suficiente para dar conta do aumento repentino de pedidos?

### O computador de outra pessoa

A nuvem costuma ser chamada, em tom de brincadeira, de “computador de outra pessoa”. A ideia inicial era simples: em vez de comprar computadores, você aluga o computador de outra pessoa. Essa outra pessoa, um provedor de computação em nuvem, administraria enormes data centers. Ela seria responsável por comprar e instalar o hardware, gerenciar energia e refrigeração, redes, segurança do prédio, atualizações de hardware e software — tudo. Como cliente, você alugaria os computadores de que precisa, alugando mais quando a demanda aumentasse e reduzindo a quantidade alugada quando ela caísse. Esses data centers na nuvem estão espalhados pelo mundo.

![Um data center da nuvem da Microsoft](../../../../../translated_images/pt-BR/azure-region-existing.73f704604f2aa6cb.webp)
![Expansão planejada de um data center da nuvem da Microsoft](../../../../../translated_images/pt-BR/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Esses data centers podem ter vários quilômetros quadrados. As imagens acima foram tiradas há alguns anos em um data center da nuvem da Microsoft e mostram o tamanho inicial, além de uma expansão planejada. A área desmatada para a expansão tem mais de 5 quilômetros quadrados.

> 💁 Esses data centers exigem tanta energia que alguns têm suas próprias usinas. Por causa do tamanho e do nível de investimento dos provedores de nuvem, eles geralmente são muito eficientes em termos ambientais. São mais eficientes do que um grande número de data centers pequenos, funcionam principalmente com energia renovável e os provedores de nuvem trabalham para reduzir o desperdício, diminuir o consumo de água e replantar florestas para compensar as áreas desmatadas para construir data centers. Você pode ler mais sobre como um provedor de nuvem está trabalhando pela sustentabilidade no [site de sustentabilidade do Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Pesquise um pouco: informe-se sobre as principais nuvens, como o [Azure da Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) ou o [GCP do Google](https://cloud.google.com). Quantos data centers eles têm e onde estão no mundo?

Usar a nuvem reduz os custos das empresas e permite que elas se concentrem no que fazem de melhor, deixando a especialização em computação em nuvem nas mãos do provedor. As empresas não precisam mais alugar ou comprar espaço em data centers, pagar a diferentes provedores por conectividade e energia nem contratar especialistas. Em vez disso, podem pagar uma única conta mensal ao provedor de nuvem para cuidar de tudo.

O provedor de nuvem pode então aproveitar as economias de escala para reduzir custos, comprando computadores em grandes quantidades a preços menores e investindo em ferramentas para reduzir o trabalho de manutenção; pode até projetar e construir seu próprio hardware para aprimorar sua oferta de nuvem.

### Microsoft Azure

O Azure é a nuvem para desenvolvedores da Microsoft, e é a nuvem que você usará nestas lições. O vídeo abaixo apresenta uma breve visão geral do Azure:

[![Vídeo com visão geral do Azure](../../../../../translated_images/pt-BR/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Criar uma assinatura de nuvem

Para usar serviços na nuvem, você precisará se inscrever em uma assinatura de um provedor de nuvem. Nesta lição, você se inscreverá em uma assinatura do Microsoft Azure. Se já tiver uma assinatura do Azure, pode pular esta tarefa. Os detalhes da assinatura descritos aqui estavam corretos no momento da redação, mas podem mudar.

> 💁 Se você estiver acessando estas lições pela sua escola, talvez já tenha uma assinatura do Azure disponível. Consulte seu professor.

Há dois tipos diferentes de assinatura gratuita do Azure em que você pode se inscrever:

* **Azure para Estudantes** - Esta é uma assinatura destinada a estudantes com 18 anos ou mais. Você não precisa de cartão de crédito para se inscrever e usa o endereço de e-mail da sua escola para comprovar que é estudante. Ao se inscrever, você recebe US$100 para gastar em recursos de nuvem, além de serviços gratuitos, incluindo uma versão gratuita de um serviço de IoT. A assinatura dura 12 meses e pode ser renovada a cada ano em que você continuar sendo estudante.

* **Assinatura gratuita do Azure** - Esta é uma assinatura para quem não é estudante. Você precisará de um cartão de crédito para se inscrever, mas ele não será cobrado; ele serve apenas para confirmar que você é uma pessoa de verdade, não um bot. Você recebe $200 de crédito para usar em qualquer serviço nos primeiros 30 dias, além de níveis gratuitos dos serviços do Azure. Depois que seu crédito acabar, seu cartão não será cobrado, a menos que você mude para uma assinatura paga conforme o uso.

> 💁 A Microsoft oferece uma assinatura Azure for Students Starter para estudantes menores de 18 anos, mas, no momento da redação, ela não oferece suporte a serviços de IoT.

### Tarefa - inscreva-se em uma assinatura gratuita de nuvem

Se você é estudante e tem 18 anos ou mais, pode se inscrever em uma assinatura Azure for Students. Será necessário validar sua inscrição com um endereço de e-mail escolar. Você pode fazer isso de uma destas duas maneiras:

* Inscreva-se no pacote GitHub Student Developer Pack em [education.github.com/pack](https://education.github.com/pack). Isso dá acesso a diversas ferramentas e ofertas, incluindo GitHub e Microsoft Azure. Depois de se inscrever no Developer Pack, você poderá ativar a oferta Azure for Students.

* Inscreva-se diretamente para obter uma conta Azure for Students em [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Se seu endereço de e-mail escolar não for reconhecido, abra uma [solicitação neste repositório](https://github.com/Microsoft/IoT-For-Beginners/issues) e veremos se ele pode ser adicionado à lista de permissões do Azure for Students.

Se você não é estudante ou não tem um endereço de e-mail escolar válido, pode se inscrever em uma assinatura gratuita do Azure.

* Inscreva-se para obter uma assinatura gratuita do Azure em [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Serviços de IoT na nuvem

O broker MQTT público de teste que você vem usando é uma ótima ferramenta para aprender, mas tem várias desvantagens para uso em um ambiente comercial:

* Confiabilidade - é um serviço gratuito sem garantias e pode ser desativado a qualquer momento
* Segurança - é público, então qualquer pessoa pode ouvir sua telemetria ou enviar comandos para controlar seu hardware
* Desempenho - foi projetado para poucas mensagens de teste e não daria conta de um grande volume de mensagens
* Descoberta - não há como saber quais dispositivos estão conectados

Os serviços de IoT na nuvem resolvem esses problemas. Eles são mantidos por grandes provedores de nuvem, que investem bastante em confiabilidade e estão disponíveis para corrigir qualquer problema que possa surgir. A segurança já vem integrada para impedir que hackers leiam seus dados ou enviem comandos maliciosos. Eles também têm alto desempenho, podendo lidar com muitos milhões de mensagens todos os dias e aproveitando a nuvem para aumentar a capacidade conforme necessário.

> 💁 Embora essas vantagens tenham um custo mensal, a maioria dos provedores de nuvem oferece uma versão gratuita de seu serviço de IoT, com um limite de mensagens por dia ou de dispositivos que podem se conectar. Essa versão gratuita geralmente é mais do que suficiente para um desenvolvedor aprender sobre o serviço. Nesta lição, você usará uma versão gratuita.

Os dispositivos IoT se conectam a um serviço de nuvem usando um SDK de dispositivo (uma biblioteca que fornece código para trabalhar com os recursos do serviço), ou diretamente por meio de um protocolo de comunicação, como MQTT ou HTTP. O SDK de dispositivo costuma ser a opção mais fácil, pois cuida de tudo para você, como saber em quais tópicos publicar ou assinar e como lidar com a segurança.

![Os dispositivos se conectam a um serviço usando um SDK de dispositivo. O código do servidor também se conecta ao serviço por meio de um SDK](../../../../../translated_images/pt-BR/iot-service-connectivity.7e873847921a5d6f.webp)

Seu dispositivo então se comunica com outras partes do seu aplicativo por meio desse serviço — de forma semelhante a como você enviou telemetria e recebeu comandos via MQTT. Isso geralmente é feito usando um SDK de serviço ou uma biblioteca semelhante. As mensagens vão do seu dispositivo para o serviço, onde outros componentes do aplicativo podem lê-las; em seguida, mensagens podem ser enviadas de volta ao dispositivo.

![Dispositivos sem uma chave secreta válida não conseguem se conectar ao serviço de IoT](../../../../../translated_images/pt-BR/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Esses serviços implementam a segurança mantendo informações sobre todos os dispositivos que podem se conectar e enviar dados. Para isso, os dispositivos podem ser pré-registrados no serviço ou receber chaves secretas ou certificados que podem usar para se registrar no serviço na primeira vez que se conectarem. Dispositivos desconhecidos não conseguem se conectar; se tentarem, o serviço rejeita a conexão e ignora as mensagens enviadas por eles.

✅ Pesquise um pouco: qual é a desvantagem de ter um serviço de IoT aberto ao qual qualquer dispositivo ou código pode se conectar? Você consegue encontrar exemplos específicos de hackers que se aproveitaram disso?

Outros componentes do seu aplicativo podem se conectar ao serviço de IoT, descobrir todos os dispositivos conectados ou registrados e se comunicar diretamente com eles, em grupo ou individualmente.

> 💁 Os serviços de IoT também oferecem recursos adicionais, e os provedores de nuvem têm outros serviços e aplicativos que podem ser conectados ao serviço. Por exemplo, se você quiser armazenar em um banco de dados todas as mensagens de telemetria enviadas por todos os dispositivos, geralmente bastam alguns cliques na ferramenta de configuração do provedor de nuvem para conectar o serviço a um banco de dados e transmitir os dados.

## Criar um serviço de IoT na nuvem

Agora que você tem uma assinatura do Azure, pode se inscrever em um serviço de IoT. O serviço de IoT da Microsoft se chama Azure IoT Hub.

![O logotipo do Azure IoT Hub](../../../../../translated_images/pt-BR/azure-iot-hub-logo.28a19de76d0a1932.webp)

O vídeo abaixo apresenta uma breve visão geral do Azure IoT Hub:

[![Vídeo com visão geral do Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Clique na imagem acima para assistir a um vídeo

✅ Reserve um momento para pesquisar e ler a visão geral do IoT Hub na [documentação do Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Os serviços de nuvem disponíveis no Azure podem ser configurados por meio de um portal baseado na Web ou de uma interface de linha de comando (CLI). Nesta tarefa, você usará a CLI.

### Tarefa - instalar a CLI do Azure

Para usar a CLI do Azure, primeiro ela precisa ser instalada no seu PC ou Mac.

1. Siga as instruções na [documentação da CLI do Azure](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) para instalar a CLI.

1. A CLI do Azure oferece suporte a várias extensões que adicionam recursos para gerenciar uma grande variedade de serviços do Azure. Instale a extensão de IoT executando o seguinte comando na linha de comando ou no terminal:

    ```sh
    az extension add --name azure-iot
    ```

1. Na linha de comando ou no terminal, execute o seguinte comando para entrar na sua assinatura do Azure pela CLI do Azure.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Se você tiver várias assinaturas do Azure, como uma fornecida pela escola e sua própria assinatura do Azure para Estudantes, será necessário selecionar aquela que deseja usar. Execute o comando a seguir para listar todas as assinaturas às quais você tem acesso:

    ```sh
    az account list --output table
    ```

    Na saída, você verá o nome de cada assinatura junto com seu `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Para selecionar a assinatura que deseja usar, utilize o comando a seguir:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Substitua `<SubscriptionId>` pelo ID da assinatura que deseja usar. Depois de executar esse comando, execute novamente o comando para listar suas contas. Você verá que a `IsDefault` coluna estará marcada como `True` para a assinatura que você acabou de definir.

### Tarefa - criar um grupo de recursos

Os serviços do Azure, como instâncias do IoT Hub, máquinas virtuais, bancos de dados ou serviços de IA, são chamados de **recursos**. Todo recurso precisa estar dentro de um **Grupo de Recursos**, um agrupamento lógico de um ou mais recursos.

> 💁 Usar grupos de recursos permite gerenciar vários serviços de uma só vez. Por exemplo, depois de concluir todas as lições deste projeto, você pode excluir o grupo de recursos, e todos os recursos nele serão excluídos automaticamente.

1. Há vários datacenters do Azure ao redor do mundo, divididos em regiões. Ao criar um recurso ou grupo de recursos do Azure, você precisa especificar onde deseja criá-lo. Execute o comando a seguir para obter a lista de locais:

    ```sh
    az account list-locations --output table
    ```

    Você verá uma lista de locais. Essa lista será longa.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Anote o valor da `Name` coluna da região mais próxima de você. Você pode encontrar as regiões em um mapa na [página de regiões geográficas do Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Execute o comando a seguir para criar um grupo de recursos chamado `soil-moisture-sensor`. Os nomes dos grupos de recursos precisam ser exclusivos na sua assinatura.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Substitua `<location>` pelo local que você selecionou na etapa anterior.

### Tarefa - criar um IoT Hub

Agora você pode criar um recurso do IoT Hub no seu grupo de recursos.

1. Use o comando a seguir para criar seu recurso do IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Substitua `<hub_name>` por um nome para seu hub. Esse nome precisa ser globalmente exclusivo — ou seja, nenhum outro IoT Hub criado por qualquer pessoa pode ter o mesmo nome. Esse nome é usado em uma URL que aponta para o hub, por isso precisa ser exclusivo. Use algo como `soil-moisture-sensor-` e adicione um identificador exclusivo no final, como algumas palavras aleatórias ou seu nome.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

O IoT Hub será criado. A conclusão pode levar cerca de um minuto.

## Comunicar-se com o IoT Hub

Na lição anterior, você usou MQTT e enviou mensagens de um lado para o outro em tópicos diferentes, cada um com uma finalidade. Em vez de enviar mensagens por tópicos diferentes, o IoT Hub oferece várias formas definidas para o dispositivo se comunicar com o Hub ou para o Hub se comunicar com o dispositivo.

> 💁 Nos bastidores, essa comunicação entre o IoT Hub e seu dispositivo pode usar MQTT, HTTPS ou AMQP.

* Do dispositivo para a nuvem (D2C) — mensagens enviadas de um dispositivo para o IoT Hub, como dados de telemetria. Em seguida, elas podem ser lidas do IoT Hub pelo código do seu aplicativo.

    > 🎓 Nos bastidores, o IoT Hub usa um serviço do Azure chamado [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Quando você escreve código para ler as mensagens enviadas ao hub, elas costumam ser chamadas de eventos.

* Da nuvem para o dispositivo (C2D) — mensagens enviadas pelo código do aplicativo, por meio de um IoT Hub, para um dispositivo IoT

* Solicitações de método direto — mensagens enviadas pelo código do aplicativo, por meio de um IoT Hub, para um dispositivo IoT, solicitando que o dispositivo execute uma ação, como controlar um atuador. Essas mensagens exigem uma resposta para que o código do aplicativo possa verificar se foram processadas com sucesso.

* Gêmeos de dispositivo — documentos JSON mantidos sincronizados entre o dispositivo e o IoT Hub, usados para armazenar configurações ou outras propriedades informadas pelo dispositivo ou que devem ser definidas no dispositivo (conhecidas como desejadas) pelo IoT Hub.

O IoT Hub pode armazenar mensagens e solicitações de método direto por um período configurável (com o padrão de um dia), então, se um dispositivo ou o código do aplicativo perder a conexão, ainda será possível recuperar as mensagens enviadas enquanto estava desconectado após reconectar. Os gêmeos de dispositivo são mantidos permanentemente no IoT Hub, para que um dispositivo possa se reconectar a qualquer momento e obter o gêmeo de dispositivo mais recente.

✅ Pesquise: leia mais sobre esses tipos de mensagem nas orientações de [comunicação do dispositivo para a nuvem](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)e nas orientações de [comunicação da nuvem para o dispositivo](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) na documentação do IoT Hub.

## Conectar seu dispositivo ao serviço IoT

Depois que o hub for criado, seu dispositivo IoT poderá se conectar a ele. Somente dispositivos registrados podem se conectar a um serviço, então você precisará registrar seu dispositivo primeiro. Ao registrá-lo, você poderá obter uma cadeia de conexão que o dispositivo pode usar para se conectar. Essa cadeia de conexão é específica do dispositivo e contém informações sobre o IoT Hub, o dispositivo e uma chave secreta que permitirá que esse dispositivo se conecte.

> 🎓 Cadeia de conexão é um termo genérico para um trecho de texto que contém detalhes de conexão. Elas são usadas para se conectar a IoT Hubs, bancos de dados e muitos outros serviços. Geralmente consistem em um identificador do serviço, como uma URL, e informações de segurança, como uma chave secreta. Esses dados são passados aos SDKs para estabelecer a conexão com o serviço.

> ⚠️ As cadeias de conexão devem ser mantidas em segurança! A segurança será abordada com mais detalhes em uma lição futura.

### Tarefa - registrar seu dispositivo IoT

O dispositivo IoT pode ser registrado no seu IoT Hub usando a CLI do Azure.

1. Execute o comando a seguir para registrar um dispositivo:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para seu IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Quando seu dispositivo IoT se conecta ao IoT Hub usando o SDK, ele precisa usar uma cadeia de conexão que forneça a URL do hub e uma chave secreta. Execute o comando a seguir para obter a cadeia de conexão:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para seu IoT Hub.

1. Armazene a cadeia de conexão exibida na saída, pois você precisará dela mais tarde.

### Tarefa - conectar seu dispositivo IoT à nuvem

Siga o guia correspondente para conectar seu dispositivo IoT à nuvem:

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-connect-hub.md)

### Tarefa - monitorar eventos

Por enquanto, você não atualizará o código do servidor. Em vez disso, pode usar a CLI do Azure para monitorar eventos do seu dispositivo IoT.

1. Verifique se seu dispositivo IoT está em execução e enviando valores de telemetria de umidade do solo

1. Execute o comando a seguir no prompt de comando ou terminal para monitorar as mensagens enviadas ao seu IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para seu IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    O conteúdo de `payload` corresponderá à mensagem enviada pelo seu dispositivo IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Essas mensagens têm várias propriedades anexadas automaticamente, como o registro de data e hora em que foram enviadas. Elas são conhecidas como *anotações*. Para ver todas as anotações da mensagem, use o comando a seguir:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para seu IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Os valores de horário nas anotações estão no formato de [horário UNIX](https://wikipedia.org/wiki/Unix_time), que representa o número de segundos desde a meia-noite de 1º de<sup>º</sup> janeiro de 1970.

    Exit the event monitor when you are done.

### Tarefa - controlar seu dispositivo IoT

Você também pode usar a CLI do Azure para chamar métodos diretos no seu dispositivo IoT.

1. Execute o comando a seguir no prompt de comando ou terminal para invocar o método `relay_on` no dispositivo IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para seu IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Repita a etapa anterior, mas defina `--method-name` como `relay_off`. Você verá o relé desligar e a saída correspondente do dispositivo IoT.

---

## 🚀 Desafio

O nível gratuito do IoT Hub permite 8.000 mensagens por dia. O código que você escreveu envia mensagens de telemetria a cada 10 segundos. Quantas mensagens por dia são enviadas quando se envia uma mensagem a cada 10 segundos?

Pense na frequência com que as medições de umidade do solo devem ser enviadas. Como você pode alterar seu código para permanecer dentro do nível gratuito e verificar com a frequência necessária, mas não excessivamente? E se você quisesse adicionar um segundo dispositivo?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Revisão e estudo autônomo

O SDK do IoT Hub é de código aberto tanto para Arduino quanto para Python. Nos repositórios de código no GitHub, há vários exemplos que mostram como trabalhar com diferentes recursos do IoT Hub.

* Se você estiver usando um Wio Terminal, confira os [exemplos de Arduino no GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Se você estiver usando um Raspberry Pi ou um dispositivo virtual, confira os [exemplos de Python no GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Tarefa

[Aprenda sobre serviços de nuvem](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->