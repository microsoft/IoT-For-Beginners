# Armazenar dados de localização

![Visão geral da aula em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introdução

Na aula anterior, aprendeu a utilizar um sensor GPS para recolher dados de localização. Para utilizar estes dados na visualização da localização de um camião carregado de alimentos e do seu percurso, é necessário enviá-los para um serviço IoT na nuvem e, em seguida, armazená-los nalgum local.

Nesta aula, vai aprender sobre as diferentes formas de armazenar dados IoT e como armazenar dados do seu serviço IoT utilizando código sem servidor.

Nesta aula, vamos abordar:

* [Dados estruturados e não estruturados](#structured-and-unstructured-data)
* [Enviar dados GPS para um Hub IoT](#send-gps-data-to-an-iot-hub)
* [Percursos quentes, mornos e frios](#hot-warm-and-cold-paths)
* [Processar eventos GPS com código sem servidor](#handle-gps-events-using-serverless-code)
* [Contas de Armazenamento do Azure](#azure-storage-accounts)
* [Ligar o seu código sem servidor ao armazenamento](#connect-your-serverless-code-to-storage)

## Dados estruturados e não estruturados

Os sistemas informáticos lidam com dados, que podem apresentar todo o tipo de formas e dimensões. Podem variar entre números isolados, grandes quantidades de texto, vídeos e imagens, e dados IoT. Geralmente, os dados podem ser divididos em duas categorias: *estruturados* dados e *não estruturados* dados.

* **Dados estruturados** são dados com uma estrutura rígida e bem definida, que não se altera e que normalmente corresponde a tabelas de dados com relações entre si. Um exemplo são os dados pessoais de uma pessoa, incluindo o nome, a data de nascimento e a morada.

* **Dados não estruturados** são dados sem uma estrutura rígida e bem definida, incluindo dados cuja estrutura pode mudar frequentemente. Um exemplo são documentos, como documentos de texto ou folhas de cálculo.

✅ Pesquise um pouco: consegue pensar noutros exemplos de dados estruturados e não estruturados?

> 💁 Existem também dados semiestruturados, que são estruturados, mas não se encaixam em tabelas de dados fixas

Os dados IoT são normalmente considerados dados não estruturados.

Imagine que estava a adicionar dispositivos IoT a uma frota de veículos de uma grande exploração agrícola comercial. Poderia querer utilizar dispositivos diferentes para diferentes tipos de veículos. Por exemplo:

* Para veículos agrícolas, como tratores, precisa de dados GPS para garantir que trabalham nos campos certos
* Para camiões de entregas que transportam alimentos para armazéns, precisa de dados GPS, bem como de dados de velocidade e aceleração, para garantir que o condutor conduz em segurança, e de dados de identificação do condutor e de início/paragem, para garantir o cumprimento das leis locais relativas ao horário de trabalho
* Para camiões refrigerados, também precisa de dados de temperatura para garantir que os alimentos não ficam demasiado quentes ou frios e se estragam durante o transporte

Estes dados podem mudar constantemente. Por exemplo, se o dispositivo IoT estiver na cabine de um camião, os dados que envia podem mudar quando o reboque é substituído; por exemplo, só envia dados de temperatura quando é utilizado um reboque refrigerado.

✅ Que outros dados IoT poderiam ser recolhidos? Pense nos tipos de cargas que os camiões podem transportar, bem como nos dados de manutenção.

Estes dados variam de veículo para veículo, mas são todos enviados para o mesmo serviço IoT para serem processados. O serviço IoT tem de conseguir processar estes dados não estruturados e armazená-los de forma a permitir a sua pesquisa ou análise, sendo compatível com as diferentes estruturas destes dados.

### Armazenamento SQL vs. NoSQL

As bases de dados são serviços que permitem armazenar e consultar dados. Existem dois tipos de bases de dados: SQL e NoSQL

#### Bases de dados SQL

As primeiras bases de dados eram Sistemas de Gestão de Bases de Dados Relacionais (RDBMS), ou bases de dados relacionais. Também são conhecidas como bases de dados SQL, devido à Linguagem de Consulta Estruturada (SQL) utilizada para interagir com elas e adicionar, remover, atualizar ou consultar dados. Estas bases de dados são constituídas por um esquema: um conjunto bem definido de tabelas de dados, semelhante a uma folha de cálculo. Cada tabela tem várias colunas com nome. Quando insere dados, adiciona uma linha à tabela, introduzindo valores em cada uma das colunas. Isto mantém os dados numa estrutura muito rígida; embora possa deixar colunas vazias, se quiser adicionar uma nova coluna, tem de o fazer na base de dados e preencher os valores das linhas existentes. Estas bases de dados são relacionais, uma vez que uma tabela pode ter uma relação com outra.

![Uma base de dados relacional em que o ID da tabela User está relacionado com a coluna de ID do utilizador da tabela purchases, e o ID da tabela products está relacionado com o ID do produto da tabela purchases](../../../../../translated_images/pt-PT/sql-database.be160f12bfccefd3.webp)

Por exemplo, se armazenasse os dados pessoais dos utilizadores numa tabela, teria algum tipo de ID interno exclusivo por utilizador, utilizado numa linha de uma tabela que contém o nome e a morada dos utilizadores. Se quisesse armazenar outros dados sobre esse utilizador, como as compras, noutra tabela, teria uma coluna nessa nova tabela para o ID do utilizador. Quando procura um utilizador, pode utilizar o respetivo ID para obter os seus dados pessoais numa tabela e as suas compras noutra.

As bases de dados SQL são ideais para armazenar dados estruturados e quando pretende garantir que os dados correspondem ao esquema.

✅ Se nunca utilizou SQL, reserve um momento para ler sobre o assunto na [página de SQL da Wikipédia](https://wikipedia.org/wiki/SQL).

Algumas bases de dados SQL conhecidas são o Microsoft SQL Server, o MySQL e o PostgreSQL.

✅ Pesquise um pouco: leia sobre algumas destas bases de dados SQL e as respetivas funcionalidades.

#### Bases de dados NoSQL

As bases de dados NoSQL têm este nome porque não têm a mesma estrutura rígida das bases de dados SQL. Também são conhecidas como bases de dados documentais, pois podem armazenar dados não estruturados, como documentos.

> 💁 Apesar do nome, algumas bases de dados NoSQL permitem utilizar SQL para consultar os dados.

![Documentos em pastas numa base de dados NoSQL](../../../../../translated_images/pt-PT/noqsl-database.62d24ccf5b73f60d.webp)

As bases de dados NoSQL não têm um esquema predefinido que limite a forma como os dados são armazenados. Em vez disso, pode inserir quaisquer dados não estruturados, normalmente utilizando documentos JSON. Estes documentos podem ser organizados em pastas, de forma semelhante aos ficheiros do seu computador. Cada documento pode ter campos diferentes dos restantes; por exemplo, se armazenasse dados IoT dos veículos agrícolas, alguns poderiam ter campos para dados do acelerómetro e da velocidade, enquanto outros poderiam ter campos para a temperatura do reboque. Se adicionasse um novo tipo de camião, como um com balanças incorporadas para registar o peso dos produtos transportados, o dispositivo IoT poderia adicionar este novo campo e este poderia ser armazenado sem quaisquer alterações à base de dados.

Algumas bases de dados NoSQL conhecidas incluem o Azure CosmosDB, o MongoDB e o CouchDB.

✅ Pesquise um pouco: leia sobre algumas destas bases de dados NoSQL e as respetivas funcionalidades.

Nesta aula, vai utilizar armazenamento NoSQL para armazenar dados IoT.

## Enviar dados GPS para um Hub IoT

Na aula anterior, recolheu dados GPS de um sensor GPS ligado ao seu dispositivo IoT. Para armazenar estes dados IoT na nuvem, tem de os enviar para um serviço IoT. Mais uma vez, vai utilizar o Azure IoT Hub, o mesmo serviço IoT na nuvem que utilizou no projeto anterior.

![Envio de telemetria GPS de um dispositivo IoT para o IoT Hub](../../../../../translated_images/pt-PT/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Tarefa — enviar dados GPS para um Hub IoT

1. Crie um novo Hub IoT com o escalão gratuito.

    > ⚠️ Pode consultar as [instruções para criar um Hub IoT do projeto 2, aula 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) se necessário.

    Lembre-se de criar um novo Grupo de Recursos. Dê ao novo Grupo de Recursos o nome `gps-sensor`, e ao novo Hub IoT um nome exclusivo baseado em `gps-sensor`, como `gps-sensor-<your name>`.

    > 💁 Se ainda tiver o Hub IoT do projeto anterior, pode reutilizá-lo. Lembre-se de utilizar o nome deste Hub IoT e do Grupo de Recursos em que se encontra ao criar outros serviços.

1. Adicione um novo dispositivo ao Hub IoT. Dê-lhe o nome `gps-sensor`. Obtenha a cadeia de ligação do dispositivo.

1. Atualize o código do dispositivo para enviar os dados GPS para o novo Hub IoT, utilizando a cadeia de ligação do dispositivo do passo anterior.

    > ⚠️ Pode consultar as [instruções para ligar o dispositivo a um Hub IoT do projeto 2, aula 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) se necessário.

1. Envie os dados GPS em formato JSON, utilizando o seguinte formato:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Envie dados GPS a cada minuto para não esgotar a quota diária de mensagens.

Se estiver a utilizar o Wio Terminal, lembre-se de adicionar todas as bibliotecas necessárias e de definir a hora utilizando um servidor NTP. O código também terá de garantir que todos os dados da porta série foram lidos antes de enviar a localização GPS, utilizando o código existente da aula anterior. Utilize o seguinte código para construir o documento JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Se estiver a utilizar um dispositivo IoT virtual, lembre-se de instalar todas as bibliotecas necessárias utilizando um ambiente virtual.

Tanto para o Raspberry Pi como para o dispositivo IoT virtual, utilize o código existente da aula anterior para obter os valores de latitude e longitude e, em seguida, envie-os no formato JSON correto com o seguinte código:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Pode encontrar este código na pasta [de código/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [de código/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) ou [de código/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Execute o código do dispositivo e certifique-se de que as mensagens estão a ser enviadas para o IoT Hub, utilizando o comando `az iot hub monitor-events` da CLI.

## Percursos quentes, mornos e frios

Os dados enviados de um dispositivo IoT para a nuvem nem sempre são processados em tempo real. Alguns dados precisam de ser processados em tempo real, outros podem ser processados pouco tempo depois e outros ainda podem ser processados muito mais tarde. O fluxo de dados para diferentes serviços que os processam em momentos diferentes é designado por percursos quentes, mornos e frios.

### Percurso quente

O percurso quente refere-se a dados que precisam de ser processados em tempo real ou quase em tempo real. Utilizaria dados do percurso quente para alertas, como receber um alerta de que um veículo se está a aproximar de um centro de distribuição ou de que a temperatura de um camião refrigerado está demasiado elevada.

Para utilizar dados do percurso quente, o código responderia aos eventos assim que fossem recebidos pelos serviços na nuvem.

### Percurso morno

O percurso morno refere-se a dados que podem ser processados pouco tempo depois de serem recebidos, por exemplo, para relatórios ou análises de curto prazo. Utilizaria dados do percurso morno para relatórios diários sobre a quilometragem dos veículos, com base nos dados recolhidos no dia anterior.

Os dados do percurso morno são armazenados assim que são recebidos pelo serviço na nuvem, num tipo de armazenamento a que se pode aceder rapidamente.

### Percurso frio

O percurso frio refere-se a dados históricos, armazenados a longo prazo para serem processados sempre que necessário. Por exemplo, poderia utilizar o percurso frio para obter relatórios anuais sobre a quilometragem dos veículos ou analisar rotas para encontrar o percurso ideal e reduzir os custos de combustível.

Os dados do percurso frio são armazenados em armazéns de dados — bases de dados concebidas para armazenar grandes quantidades de dados que nunca mudam e que podem ser consultados de forma rápida e fácil. Normalmente, teria uma tarefa periódica na aplicação na nuvem, executada regularmente todos os dias, semanas ou meses, para transferir dados do armazenamento do percurso morno para o armazém de dados.

✅ Pense nos dados que recolheu até agora nestas aulas. São dados de um percurso quente, morno ou frio?

## Processar eventos GPS com código sem servidor

Assim que os dados começarem a chegar ao IoT Hub, pode escrever código sem servidor para escutar os eventos publicados no ponto final compatível com o Event Hub. Este é o percurso morno: estes dados serão armazenados e utilizados na próxima aula para criar relatórios sobre o percurso.

![Envio de telemetria GPS de um dispositivo IoT para o IoT Hub e, em seguida, para o Azure Functions através de um acionador do Event Hub](../../../../../translated_images/pt-PT/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Tarefa — processar eventos GPS com código sem servidor

1. Crie uma aplicação do Azure Functions utilizando a CLI do Azure Functions. Utilize o runtime de Python e crie-a numa pasta chamada `gps-trigger`, utilizando o mesmo nome para o projeto da aplicação Functions. Certifique-se de que cria um ambiente virtual para a utilizar.

    > ⚠️ Pode consultar as [instruções para criar um projeto do Azure Functions do projeto 2, aula 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) se necessário.

1. Adicione um acionador de eventos do IoT Hub que utilize o ponto final compatível com o Event Hub do IoT Hub.

    > ⚠️ Pode consultar as [instruções para criar um acionador de eventos do IoT Hub do projeto 2, aula 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) se necessário.

1. Defina a cadeia de ligação do ponto final compatível com o Event Hub no ficheiro `local.settings.json` e utilize a chave dessa entrada no ficheiro `function.json` .

1. Utilize a aplicação Azurite como emulador de armazenamento local

1. Execute a aplicação Functions para garantir que recebe eventos do seu dispositivo GPS. Certifique-se de que o dispositivo IoT também está em execução e a enviar dados GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Contas de Armazenamento do Azure

![O logótipo do Azure Storage](../../../../../translated_images/pt-PT/azure-storage-logo.605c0f602c640d48.webp)

O Azure Storage é um serviço de armazenamento de uso geral que pode armazenar dados de várias formas. Pode armazenar dados como blobs, em filas, em tabelas ou como ficheiros, tudo ao mesmo tempo.

### Armazenamento de blobs

A palavra *Blob* significa objetos binários grandes, mas passou a ser o termo usado para quaisquer dados não estruturados. Pode armazenar quaisquer dados no armazenamento de blobs, desde documentos JSON que contêm dados IoT até ficheiros de imagem e vídeo. O armazenamento de blobs utiliza o conceito de *contentores*, denominados buckets, nos quais pode armazenar dados, à semelhança das tabelas numa base de dados relacional. Estes contentores podem ter uma ou mais pastas para armazenar blobs, e cada pasta pode conter outras pastas, tal como os ficheiros são armazenados no disco rígido do computador.

Nesta lição, vai utilizar o armazenamento de blobs para guardar dados IoT.

✅ Pesquise: leia sobre [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Armazenamento de tabelas

O armazenamento de tabelas permite guardar dados semiestruturados. Na verdade, o armazenamento de tabelas é uma base de dados NoSQL, pelo que não requer um conjunto de tabelas definido antecipadamente, mas foi concebido para armazenar dados numa ou mais tabelas, com chaves únicas para identificar cada linha.

✅ Pesquise: leia sobre [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Armazenamento de filas

O armazenamento de filas permite guardar mensagens com um tamanho máximo de 64 KB numa fila. Pode adicionar mensagens ao fim da fila e removê-las do início. As filas armazenam mensagens indefinidamente, desde que ainda haja espaço de armazenamento, o que permite guardá-las durante muito tempo e removê-las quando necessário. Por exemplo, se quisesse executar uma tarefa mensal para processar dados GPS, poderia adicioná-los a uma fila todos os dias durante um mês e, no fim do mês, processar todas as mensagens da fila.

✅ Pesquise: leia sobre [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Armazenamento de ficheiros

O armazenamento de ficheiros permite guardar ficheiros na nuvem, e quaisquer aplicações ou dispositivos podem ligar-se através de protocolos padrão da indústria. Pode guardar ficheiros no armazenamento de ficheiros e, em seguida, montá-lo como uma unidade no seu PC ou Mac.

✅ Pesquise: leia sobre [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Ligar o seu código sem servidor ao armazenamento

A sua aplicação de funções precisa agora de se ligar ao armazenamento de blobs para guardar as mensagens do IoT Hub. Há duas formas de o fazer:

* No código da função, ligue-se ao armazenamento de blobs através do SDK Python do armazenamento de blobs e escreva os dados como blobs
* Utilize uma associação de saída da função para associar o valor devolvido pela função ao armazenamento de blobs e guardar o blob automaticamente

Nesta lição, vai utilizar o SDK Python para ver como interagir com o armazenamento de blobs.

![Envio de telemetria GPS de um dispositivo IoT para o IoT Hub, depois para o Azure Functions através de um acionador do Event Hub e, em seguida, gravação no armazenamento de blobs](../../../../../translated_images/pt-PT/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Os dados serão guardados como um blob JSON com o seguinte formato:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Tarefa - ligar o seu código sem servidor ao armazenamento

1. Crie uma conta do Azure Storage. Dê-lhe um nome, por exemplo `gps<your name>`.

    > ⚠️ Se necessário, pode consultar as [instruções para criar uma conta de armazenamento do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  se necessário.

    Se ainda tiver uma conta de armazenamento do projeto anterior, pode voltar a utilizá-la.

    > 💁 Poderá utilizar a mesma conta de armazenamento para implementar a sua aplicação Azure Functions mais à frente nesta lição.

1. Execute o seguinte comando para obter a cadeia de ligação da conta de armazenamento:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Substitua `<storage_name>` pelo nome da conta de armazenamento que criou no passo anterior.

1. Adicione uma nova entrada ao `local.settings.json` ficheiro para a cadeia de ligação da conta de armazenamento, utilizando o valor do passo anterior. Dê-lhe o nome `STORAGE_CONNECTION_STRING`

1. Adicione o seguinte ao `requirements.txt` ficheiro para instalar os pacotes Pip do Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Instale os pacotes deste ficheiro no seu ambiente virtual.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. No `__init__.py` ficheiro da `iot-hub-trigger`, adicione as seguintes instruções de importação:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    O `json` módulo system será utilizado para ler e escrever JSON, o `os` módulo system será utilizado para ler a cadeia de ligação, e o `uuid` módulo system será utilizado para gerar um ID único para a leitura GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Antes do método `main` , adicione a seguinte função auxiliar:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    O SDK Python para blobs não tem um método auxiliar para criar um contentor caso este não exista. Este código carrega a cadeia de ligação do `local.settings.json` ficheiro (ou das Definições da Aplicação quando for implementado na nuvem), e depois cria uma `BlobServiceClient` classe para interagir com a conta do armazenamento de blobs. Em seguida, percorre todos os contentores da conta de armazenamento de blobs à procura de um com o nome fornecido. Se encontrar um, devolve uma `ContainerClient` classe que pode interagir com o contentor para criar blobs. Se não encontrar nenhum, o contentor é criado e é devolvido o cliente do novo contentor.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Ao contrário do que acontece com a humidade do solo, com este código queremos armazenar todos os eventos. Por isso, adicione o seguinte código dentro do ciclo `for event in events:` na função `main` , abaixo da instrução `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Este código obtém o ID do dispositivo a partir dos metadados do evento e, em seguida, utiliza-o para criar um nome para o blob. Os blobs podem ser armazenados em pastas, e o ID do dispositivo será utilizado como nome da pasta, para que todos os eventos GPS de cada dispositivo fiquem numa única pasta. O nome do blob é composto por esta pasta, seguida de um nome de documento, separados por barras normais, tal como nos caminhos do Linux e do macOS (e também no Windows, embora o Windows utilize barras invertidas). O nome do documento é um ID único gerado com o módulo Python `uuid` , e a extensão do ficheiro é `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Adicione o seguinte código abaixo deste:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Este código obtém o cliente do contentor através da classe auxiliar `get_or_create_container` e, em seguida, obtém um objeto cliente de blob utilizando o nome do blob. Estes clientes de blob podem referir-se a blobs existentes ou, como neste caso, a um novo blob.

1. Adicione o seguinte código a seguir:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Este código constrói o corpo do blob que será escrito no armazenamento de blobs. Trata-se de um documento JSON que contém o ID do dispositivo, a hora a que a telemetria foi enviada para o IoT Hub e as coordenadas GPS da telemetria.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Adicione o seguinte código abaixo deste:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Este código regista que um blob está prestes a ser escrito, juntamente com os respetivos detalhes, e, em seguida, carrega o corpo do blob como conteúdo do novo blob.

1. Execute a aplicação Functions. Verá blobs a serem escritos para todos os eventos GPS na saída:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Certifique-se de que não está a executar o monitor de eventos do IoT Hub ao mesmo tempo.

> 💁 Pode encontrar este código na pasta [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Tarefa - verificar os blobs carregados

1. Para ver os blobs criados, pode utilizar o [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), uma ferramenta gratuita que permite ver e gerir as suas contas de armazenamento, ou a CLI.

    1. Para utilizar a CLI, primeiro precisará de uma chave de conta. Execute o seguinte comando para obter esta chave:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Substitua `<storage_name>` pelo nome da conta de armazenamento.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Substitua `<storage_name>` pelo nome da conta de armazenamento e `<key1>` pelo valor de `key1` que copiou no passo anterior.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Transfira um dos blobs com o seguinte comando:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Substitua `<storage_name>` pelo nome da conta de armazenamento e `<key1>` pelo valor de `key1` que copiou no passo anterior.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Tarefa - implementar a sua aplicação Functions na nuvem

Agora que a sua aplicação Function está a funcionar, pode implementá-la na nuvem.

1. Crie uma nova aplicação Azure Functions utilizando a conta de armazenamento que criou anteriormente. Dê-lhe um nome, por exemplo `gps-sensor-` e acrescente um identificador único no fim, como algumas palavras aleatórias ou o seu nome.

    > ⚠️ Se necessário, pode consultar as [instruções para criar uma aplicação Functions do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) se necessário.

1. Carregue os valores de `IOT_HUB_CONNECTION_STRING` e `STORAGE_CONNECTION_STRING` para as Definições da Aplicação

    > ⚠️ Se necessário, pode consultar as [instruções para carregar as Definições da Aplicação do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) se necessário.

1. Implemente a sua aplicação Functions local na nuvem.

    > ⚠️ Se necessário, pode consultar as [instruções para implementar a sua aplicação Functions do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) se necessário.

---

## 🚀 Desafio

Os dados GPS não são perfeitamente precisos, e as localizações detetadas podem ter um erro de alguns metros, ou até maior, sobretudo em túneis e zonas com edifícios altos.

Pense em como a navegação por satélite poderia superar este problema. Que dados tem o seu sistema de navegação por satélite que lhe permitiriam fazer previsões mais precisas da sua localização?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Revisão e estudo autónomo

* Leia sobre dados estruturados na [página sobre modelos de dados da Wikipédia](https://wikipedia.org/wiki/Data_model)
* Leia sobre dados semiestruturados na [página sobre dados semiestruturados da Wikipédia](https://wikipedia.org/wiki/Semi-structured_data)
* Leia sobre dados não estruturados na [página sobre dados não estruturados da Wikipédia](https://wikipedia.org/wiki/Unstructured_data)
* Saiba mais sobre o Azure Storage e os diferentes tipos de armazenamento na [documentação do Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Trabalho

[Investigar associações de funções](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->