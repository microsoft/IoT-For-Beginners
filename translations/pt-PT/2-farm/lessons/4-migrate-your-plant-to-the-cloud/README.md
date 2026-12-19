# Migre a sua planta para a cloud

![Visão geral desta aula em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta aula foi lecionada como parte da [série Projeto 2 - Agricultura Digital do IoT for Beginners](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Ligue o seu dispositivo à cloud com o Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Introdução

Na última aula, aprendeu a ligar a sua planta a um broker MQTT e a controlar um relé a partir de código de servidor executado localmente. Isto constitui a base do tipo de sistema automatizado de rega ligado à Internet que é utilizado tanto em plantas individuais em casa como em explorações agrícolas comerciais.

O dispositivo IoT comunicou com um broker MQTT público para demonstrar os princípios, mas esta não é a forma mais fiável nem mais segura de o fazer. Nesta aula, vai aprender sobre a cloud e as capacidades de IoT disponibilizadas pelos serviços de cloud públicos. Também vai aprender a migrar a sua planta do broker MQTT público para um destes serviços cloud.

Nesta aula, vamos abordar:

* [O que é a cloud?](#what-is-the-cloud)
* [Criar uma subscrição cloud](#create-a-cloud-subscription)
* [Serviços de IoT na cloud](#cloud-iot-services)
* [Criar um serviço IoT na cloud](#create-an-iot-service-in-the-cloud)
* [Comunicar com o IoT Hub](#communicate-with-iot-hub)
* [Ligar o seu dispositivo ao serviço IoT](#connect-your-device-to-the-iot-service)

## O que é a cloud?

Antes da cloud, quando uma empresa queria fornecer serviços aos seus funcionários (como bases de dados ou armazenamento de ficheiros), ou ao público (como sites), tinha de construir e gerir um centro de dados. Este podia ser desde uma sala com poucos computadores até um edifício com muitos computadores. A empresa geria tudo, incluindo:

* Comprar computadores
* Manutenção do hardware
* Energia e refrigeração
* Redes
* Segurança, incluindo a segurança do edifício e do software nos computadores
* Instalação e atualização de software

Isto podia ser muito dispendioso, exigir uma grande variedade de funcionários qualificados e tornar muito lentas as alterações necessárias. Por exemplo, se uma loja online precisasse de se preparar para uma época festiva movimentada, teria de planear com meses de antecedência a compra de mais hardware, a sua configuração, a instalação e a instalação do software necessário para gerir o processo de vendas. Quando a época festiva terminasse e as vendas voltassem a diminuir, ficaria com computadores pelos quais pagou, mas que permaneceriam inativos até à época movimentada seguinte.

✅ Acha que isto permitiria às empresas agir rapidamente? Se uma loja online de roupa se tornasse subitamente popular porque uma celebridade foi vista a usar as suas peças, conseguiria aumentar a capacidade de computação com rapidez suficiente para dar resposta ao aumento repentino de encomendas?

### O computador de outra pessoa

A cloud é muitas vezes descrita, em tom de brincadeira, como «o computador de outra pessoa». A ideia inicial era simples: em vez de comprar computadores, aluga-se o computador de outra pessoa. Essa outra pessoa, um fornecedor de computação cloud, geriria centros de dados enormes. Seria responsável por comprar e instalar o hardware, gerir a energia e a refrigeração, as redes, a segurança dos edifícios, as atualizações de hardware e software, tudo. Enquanto cliente, alugaria os computadores de que precisa, alugando mais quando a procura aumenta e reduzindo a quantidade alugada quando a procura diminui. Estes centros de dados cloud estão espalhados por todo o mundo.

![Um centro de dados cloud da Microsoft](../../../../../translated_images/pt-PT/azure-region-existing.73f704604f2aa6cb.webp)
![Expansão planeada de um centro de dados cloud da Microsoft](../../../../../translated_images/pt-PT/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Estes centros de dados podem ocupar vários quilómetros quadrados. As imagens acima foram tiradas há alguns anos num centro de dados cloud da Microsoft e mostram a dimensão inicial, bem como uma expansão planeada. A área desbravada para a expansão tem mais de 5 quilómetros quadrados.

> 💁 Estes centros de dados precisam de tanta energia que alguns têm as suas próprias centrais elétricas. Devido à sua dimensão e ao nível de investimento dos fornecedores de cloud, são normalmente muito ecológicos. São mais eficientes do que um grande número de pequenos centros de dados, funcionam sobretudo com energia renovável e os fornecedores de cloud esforçam-se por reduzir o desperdício, diminuir o consumo de água e replantar florestas para compensar as que foram abatidas para disponibilizar espaço para a construção de centros de dados. Pode ler mais sobre o trabalho de sustentabilidade de um fornecedor de cloud no [site de sustentabilidade do Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Pesquise: informe-se sobre as principais clouds, como o [Azure da Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) ou o [GCP da Google](https://cloud.google.com). Quantos centros de dados têm e onde se encontram no mundo?

A utilização da cloud ajuda as empresas a reduzir os custos e permite-lhes concentrar-se naquilo que fazem melhor, deixando a especialização em computação cloud nas mãos do fornecedor. As empresas já não precisam de alugar ou comprar espaço num centro de dados, pagar a diferentes fornecedores pela conectividade e pela energia, ou contratar especialistas. Em vez disso, podem pagar uma única fatura mensal ao fornecedor de cloud para tratar de tudo.

O fornecedor de cloud pode então aproveitar as economias de escala para reduzir os custos: comprar computadores em grandes quantidades a preços mais baixos, investir em ferramentas para reduzir o trabalho de manutenção e até conceber e construir o seu próprio hardware para melhorar a oferta cloud.

### Microsoft Azure

O Azure é a cloud para programadores da Microsoft e é a cloud que vai utilizar nestas aulas. O vídeo abaixo apresenta uma breve visão geral do Azure:

[![Vídeo de apresentação do Azure](../../../../../translated_images/pt-PT/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Criar uma subscrição cloud

Para utilizar serviços na cloud, terá de se inscrever numa subscrição junto de um fornecedor de cloud. Nesta aula, vai inscrever-se numa subscrição do Microsoft Azure. Se já tiver uma subscrição do Azure, pode ignorar esta tarefa. Os detalhes da subscrição aqui descritos estavam corretos à data da redação, mas podem mudar.

> 💁 Se estiver a aceder a estas aulas através da sua escola, poderá já ter uma subscrição do Azure disponível. Confirme com o seu professor.

Pode inscrever-se em dois tipos diferentes de subscrição gratuita do Azure:

* **Azure for Students** - Esta subscrição destina-se a estudantes com 18 anos ou mais. Não precisa de um cartão de crédito para se inscrever e utiliza o endereço de e-mail da escola para validar que é estudante. Ao inscrever-se, recebe US$100 para gastar em recursos cloud, bem como serviços gratuitos, incluindo uma versão gratuita de um serviço IoT. A subscrição é válida por 12 meses e pode renová-la todos os anos enquanto continuar a ser estudante.

* **Subscrição gratuita do Azure** - Esta subscrição destina-se a quem não é estudante. Vai precisar de um cartão de crédito para se inscrever, mas o cartão não será cobrado; serve apenas para confirmar que é uma pessoa real e não um bot. Recebe $200 de crédito para utilizar em qualquer serviço durante os primeiros 30 dias, bem como escalões gratuitos dos serviços do Azure. Depois de utilizar o crédito, o cartão não será cobrado, a menos que mude para uma subscrição com pagamento consoante a utilização.

> 💁 A Microsoft oferece uma subscrição Azure for Students Starter para estudantes com menos de 18 anos, mas, à data da redação, esta não suporta serviços IoT.

### Tarefa - inscrever-se numa subscrição cloud gratuita

Se for estudante e tiver 18 anos ou mais, pode inscrever-se numa subscrição Azure for Students. Terá de validar a inscrição com um endereço de e-mail da escola. Pode fazê-lo de uma de duas formas:

* Inscreva-se no pacote GitHub Student Developer Pack em [education.github.com/pack](https://education.github.com/pack). Este pacote dá-lhe acesso a várias ferramentas e ofertas, incluindo o GitHub e o Microsoft Azure. Depois de se inscrever no pacote de programador, pode ativar a oferta Azure for Students.

* Inscreva-se diretamente numa conta Azure for Students em [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Se o endereço de e-mail da sua escola não for reconhecido, abra uma [issue neste repositório](https://github.com/Microsoft/IoT-For-Beginners/issues) e veremos se é possível adicioná-lo à lista de permissões do Azure for Students.

Se não for estudante ou não tiver um endereço de e-mail escolar válido, pode inscrever-se numa subscrição gratuita do Azure.

* Inscreva-se numa subscrição gratuita do Azure em [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Serviços de IoT na cloud

O broker MQTT público de teste que tem utilizado é uma excelente ferramenta para aprender, mas tem várias desvantagens quando utilizado num contexto comercial:

* Fiabilidade - é um serviço gratuito sem garantias e pode ser desativado a qualquer momento
* Segurança - é público, pelo que qualquer pessoa pode escutar a telemetria ou enviar comandos para controlar o seu hardware
* Desempenho - foi concebido para apenas algumas mensagens de teste, pelo que não conseguiria processar um grande volume de mensagens
* Descoberta - não há forma de saber que dispositivos estão ligados

Os serviços IoT na cloud resolvem estes problemas. São mantidos por grandes fornecedores de cloud, que investem fortemente na fiabilidade e estão disponíveis para resolver quaisquer problemas que possam surgir. Têm segurança integrada para impedir que piratas informáticos leiam os seus dados ou enviem comandos maliciosos. Também oferecem elevado desempenho, sendo capazes de processar muitos milhões de mensagens por dia e tirar partido da cloud para aumentar ou reduzir a capacidade conforme necessário.

> 💁 Embora estas vantagens tenham um custo mensal, a maioria dos fornecedores de cloud oferece uma versão gratuita do seu serviço IoT, com um número limitado de mensagens por dia ou de dispositivos que podem ligar-se. Esta versão gratuita costuma ser mais do que suficiente para um programador aprender a utilizar o serviço. Nesta aula, vai utilizar uma versão gratuita.

Os dispositivos IoT ligam-se a um serviço cloud utilizando um SDK do dispositivo (uma biblioteca que disponibiliza código para trabalhar com as funcionalidades do serviço), ou diretamente através de um protocolo de comunicação como MQTT ou HTTP. O SDK do dispositivo costuma ser a opção mais simples, pois trata de tudo por si, como saber que tópicos publicar ou subscrever e como gerir a segurança.

![Os dispositivos ligam-se a um serviço através de um SDK do dispositivo. O código do servidor também se liga ao serviço através de um SDK](../../../../../translated_images/pt-PT/iot-service-connectivity.7e873847921a5d6f.webp)

Em seguida, o seu dispositivo comunica com outras partes da aplicação através deste serviço - de forma semelhante àquela em que enviou telemetria e recebeu comandos através do MQTT. Normalmente, isto é feito através de um SDK do serviço ou de uma biblioteca semelhante. As mensagens são enviadas do dispositivo para o serviço, onde outros componentes da aplicação podem lê-las, e depois podem ser enviadas mensagens de volta para o dispositivo.

![Os dispositivos sem uma chave secreta válida não conseguem ligar-se ao serviço IoT](../../../../../translated_images/pt-PT/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Estes serviços implementam a segurança mantendo registos de todos os dispositivos que podem ligar-se e enviar dados. Para isso, podem pré-registar os dispositivos no serviço ou fornecer-lhes chaves secretas ou certificados que possam utilizar para se registarem no serviço quando se ligam pela primeira vez. Os dispositivos desconhecidos não conseguem ligar-se; se tentarem, o serviço rejeita a ligação e ignora as mensagens que enviarem.

✅ Pesquise: qual é a desvantagem de ter um serviço IoT aberto, ao qual qualquer dispositivo ou código se pode ligar? Consegue encontrar exemplos concretos de piratas informáticos que tenham tirado partido disso?

Outros componentes da sua aplicação podem ligar-se ao serviço IoT, consultar todos os dispositivos ligados ou registados e comunicar diretamente com eles, em grupo ou individualmente.

> 💁 Os serviços IoT também implementam funcionalidades adicionais, e os fornecedores de cloud disponibilizam serviços e aplicações adicionais que podem ser ligados ao serviço. Por exemplo, se quiser armazenar numa base de dados todas as mensagens de telemetria enviadas por todos os dispositivos, bastam normalmente alguns cliques na ferramenta de configuração do fornecedor de cloud para ligar o serviço a uma base de dados e transmitir os dados.

## Criar um serviço IoT na cloud

Agora que tem uma subscrição do Azure, pode inscrever-se num serviço IoT. O serviço IoT da Microsoft chama-se Azure IoT Hub.

![O logótipo do Azure IoT Hub](../../../../../translated_images/pt-PT/azure-iot-hub-logo.28a19de76d0a1932.webp)

O vídeo abaixo apresenta uma breve visão geral do Azure IoT Hub:

[![Vídeo de apresentação do Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Clique na imagem acima para ver um vídeo

✅ Reserve um momento para pesquisar e ler a apresentação geral do IoT Hub na [documentação do Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Os serviços cloud disponíveis no Azure podem ser configurados através de um portal baseado na Web ou de uma interface de linha de comandos (CLI). Nesta tarefa, vai utilizar a CLI.

### Tarefa - instalar a CLI do Azure

Para utilizar a CLI do Azure, primeiro tem de a instalar no seu PC ou Mac.

1. Siga as instruções da [documentação da CLI do Azure](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) para instalar a CLI.

1. A CLI do Azure suporta várias extensões que acrescentam funcionalidades para gerir uma grande variedade de serviços do Azure. Instale a extensão IoT executando o seguinte comando na linha de comandos ou no terminal:

    ```sh
    az extension add --name azure-iot
    ```

1. Na linha de comandos ou no terminal, execute o seguinte comando para iniciar sessão na sua subscrição do Azure através da CLI do Azure.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Se tiver várias subscrições do Azure, como uma fornecida pela escola e a sua própria subscrição Azure for Students, terá de selecionar aquela que pretende utilizar. Execute o seguinte comando para listar todas as subscrições a que tem acesso:

    ```sh
    az account list --output table
    ```

    No resultado, verá o nome de cada subscrição, bem como o respetivo `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Para selecionar a subscrição que pretende utilizar, use o seguinte comando:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Substitua `<SubscriptionId>` pelo ID da subscrição que pretende utilizar. Depois de executar este comando, volte a executar o comando para listar as suas contas. Verá que a coluna `IsDefault` estará assinalada como `True` para a subscrição que acabou de definir.

### Tarefa — criar um grupo de recursos

Os serviços do Azure, como instâncias do IoT Hub, máquinas virtuais, bases de dados ou serviços de IA, são denominados **recursos**. Todos os recursos têm de estar dentro de um **Grupo de recursos**, um agrupamento lógico de um ou mais recursos.

> 💁 A utilização de grupos de recursos permite-lhe gerir vários serviços de uma só vez. Por exemplo, quando terminar todas as lições deste projeto, pode eliminar o grupo de recursos e todos os recursos nele contidos serão eliminados automaticamente.

1. Existem vários centros de dados do Azure em todo o mundo, divididos por regiões. Quando cria um recurso ou grupo de recursos do Azure, tem de especificar onde pretende criá-lo. Execute o seguinte comando para obter a lista de localizações:

    ```sh
    az account list-locations --output table
    ```

    Verá uma lista de localizações. Esta lista será extensa.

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

    Anote o valor da `Name` coluna da região mais próxima de si. Pode encontrar as regiões num mapa na [página das geografias do Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Execute o seguinte comando para criar um grupo de recursos com o nome `soil-moisture-sensor`. Os nomes dos grupos de recursos têm de ser exclusivos na sua subscrição.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Substitua `<location>` pela localização que selecionou no passo anterior.

### Tarefa — criar um IoT Hub

Agora pode criar um recurso IoT Hub no seu grupo de recursos.

1. Utilize o seguinte comando para criar o seu recurso IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Substitua `<hub_name>` por um nome para o seu Hub. Este nome tem de ser globalmente exclusivo, ou seja, nenhum outro IoT Hub criado por alguém pode ter o mesmo nome. Este nome é utilizado num URL que aponta para o Hub, pelo que tem de ser exclusivo. Utilize algo como `soil-moisture-sensor-` e acrescente um identificador exclusivo no final, como algumas palavras aleatórias ou o seu nome.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

O IoT Hub será criado. A conclusão deste processo poderá demorar cerca de um minuto.

## Comunicar com o IoT Hub

Na lição anterior, utilizou MQTT e enviou mensagens em ambos os sentidos através de tópicos diferentes, cada um com uma finalidade distinta. Em vez de enviar mensagens através de tópicos diferentes, o IoT Hub tem várias formas predefinidas de o dispositivo comunicar com o Hub ou de o Hub comunicar com o dispositivo.

> 💁 Nos bastidores, esta comunicação entre o IoT Hub e o dispositivo pode utilizar MQTT, HTTPS ou AMQP.

* Do dispositivo para a cloud (D2C) — estas mensagens são enviadas de um dispositivo para o IoT Hub, por exemplo, dados de telemetria. Em seguida, o código da sua aplicação pode lê-las no IoT Hub.

    > 🎓 Nos bastidores, o IoT Hub utiliza um serviço do Azure denominado [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Quando escreve código para ler mensagens enviadas para o Hub, estas são frequentemente designadas por eventos.

* Da cloud para o dispositivo (C2D) — estas mensagens são enviadas pelo código da aplicação, através de um IoT Hub, para um dispositivo IoT.

* Pedidos de métodos diretos — são mensagens enviadas pelo código da aplicação, através de um IoT Hub, para um dispositivo IoT, solicitando que o dispositivo execute uma ação, como controlar um atuador. Estas mensagens exigem uma resposta, para que o código da aplicação possa verificar se foram processadas com êxito.

* Gémeos do dispositivo — são documentos JSON mantidos sincronizados entre o dispositivo e o IoT Hub e utilizados para armazenar definições ou outras propriedades comunicadas pelo dispositivo, ou que se pretende definir no dispositivo (designadas por «pretendidas») pelo IoT Hub.

O IoT Hub pode armazenar mensagens e pedidos de métodos diretos durante um período configurável (que, por predefinição, é de um dia), pelo que, se um dispositivo ou o código da aplicação perder a ligação, ainda poderá obter, depois de voltar a ligar-se, as mensagens enviadas enquanto estava offline. Os gémeos do dispositivo são mantidos permanentemente no IoT Hub, pelo que um dispositivo pode voltar a ligar-se a qualquer momento e obter o gémeo do dispositivo mais recente.

✅ Pesquise: leia mais sobre estes tipos de mensagens nas orientações [sobre comunicações do dispositivo para a cloud](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)e nas orientações [sobre comunicações da cloud para o dispositivo](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) na documentação do IoT Hub.

## Ligar o dispositivo ao serviço IoT

Depois de criar o Hub, o seu dispositivo IoT pode ligar-se a ele. Apenas os dispositivos registados podem ligar-se a um serviço, pelo que terá de registar primeiro o seu dispositivo. Ao registá-lo, poderá obter uma cadeia de ligação que o dispositivo pode utilizar para se ligar. Esta cadeia de ligação é específica do dispositivo e contém informações sobre o IoT Hub e o dispositivo, bem como uma chave secreta que permitirá a este dispositivo estabelecer ligação.

> 🎓 Cadeia de ligação é um termo genérico para um texto que contém dados de ligação. Estas cadeias são utilizadas para estabelecer ligação a IoT Hubs, bases de dados e muitos outros serviços. Normalmente, incluem um identificador do serviço, como um URL, e informações de segurança, como uma chave secreta. São transmitidas aos SDKs para estabelecer ligação ao serviço.

> ⚠️ As cadeias de ligação devem ser mantidas em segurança! A segurança será abordada com mais detalhe numa lição futura.

### Tarefa — registar o dispositivo IoT

O dispositivo IoT pode ser registado no IoT Hub através da CLI do Azure.

1. Execute o seguinte comando para registar um dispositivo:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o seu IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Quando o dispositivo IoT se liga ao IoT Hub através do SDK, tem de utilizar uma cadeia de ligação que forneça o URL do Hub, bem como uma chave secreta. Execute o seguinte comando para obter a cadeia de ligação:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o seu IoT Hub.

1. Guarde a cadeia de ligação apresentada no resultado, pois irá precisar dela mais tarde.

### Tarefa — ligar o dispositivo IoT à cloud

Siga o guia adequado para ligar o dispositivo IoT à cloud:

* [Arduino — Wio Terminal](wio-terminal-connect-hub.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-connect-hub.md)

### Tarefa — monitorizar eventos

Por agora, não irá atualizar o código do servidor. Em vez disso, pode utilizar a CLI do Azure para monitorizar eventos do dispositivo IoT.

1. Certifique-se de que o dispositivo IoT está em execução e a enviar valores de telemetria da humidade do solo

1. Execute o seguinte comando na linha de comandos ou no terminal para monitorizar as mensagens enviadas para o IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o seu IoT Hub.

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

    O conteúdo de `payload` corresponderá à mensagem enviada pelo dispositivo IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Estas mensagens têm várias propriedades associadas automaticamente, como a marca temporal em que foram enviadas. Estas propriedades são denominadas *anotações*. Para ver todas as anotações da mensagem, utilize o seguinte comando:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o seu IoT Hub.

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

    Os valores de tempo nas anotações estão no formato [hora UNIX](https://wikipedia.org/wiki/Unix_time), que representa o número de segundos desde a meia-noite de 1<sup>de</sup> janeiro de 1970.

    Exit the event monitor when you are done.

### Tarefa — controlar o dispositivo IoT

Também pode utilizar a CLI do Azure para chamar métodos diretos no dispositivo IoT.

1. Execute o seguinte comando na linha de comandos ou no terminal para invocar o método `relay_on` no dispositivo IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o seu IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Repita o passo anterior, mas defina `--method-name` como `relay_off`. Verá o relé desligar-se e o resultado correspondente do dispositivo IoT.

---

## 🚀 Desafio

O escalão gratuito do IoT Hub permite 8 000 mensagens por dia. O código que escreveu envia mensagens de telemetria a cada 10 segundos. Quantas mensagens por dia corresponde a uma mensagem a cada 10 segundos?

Pense na frequência com que devem ser enviadas as medições da humidade do solo. Como pode alterar o seu código para se manter dentro do escalão gratuito e verificar com a frequência necessária, mas não em excesso? E se quisesse adicionar um segundo dispositivo?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Revisão e estudo autónomo

O SDK do IoT Hub é de código aberto, tanto para Arduino como para Python. Nos repositórios de código do GitHub existem vários exemplos que mostram como trabalhar com diferentes funcionalidades do IoT Hub.

* Se estiver a utilizar um Wio Terminal, consulte os [exemplos de Arduino no GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Se estiver a utilizar um Raspberry Pi ou um dispositivo virtual, consulte os [exemplos de Python no GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Trabalho prático

[Aprender sobre serviços cloud](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->