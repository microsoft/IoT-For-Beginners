# Armazenar dados de localização

![Visão geral desta aula em sketchnote](../../../../../translated_images/pt-BR/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Introdução

Na aula anterior, você aprendeu a usar um sensor GPS para capturar dados de localização. Para usar esses dados para visualizar a localização de um caminhão carregado de alimentos e seu trajeto, eles precisam ser enviados a um serviço de IoT na nuvem e, em seguida, armazenados em algum lugar.

Nesta aula, você aprenderá sobre as diferentes maneiras de armazenar dados de IoT e como armazenar dados do seu serviço de IoT usando código sem servidor.

Nesta aula, abordaremos:

* [Dados estruturados e não estruturados](#structured-and-unstructured-data)
* [Enviar dados de GPS para um IoT Hub](#send-gps-data-to-an-iot-hub)
* [Caminhos quente, morno e frio](#hot-warm-and-cold-paths)
* [Lidar com eventos de GPS usando código sem servidor](#handle-gps-events-using-serverless-code)
* [Contas de Armazenamento do Azure](#azure-storage-accounts)
* [Conectar seu código sem servidor ao armazenamento](#connect-your-serverless-code-to-storage)

## Dados estruturados e não estruturados

Os sistemas de computador lidam com dados, e esses dados podem ter os mais diversos formatos e tamanhos. Eles podem variar de números isolados a grandes volumes de texto, vídeos e imagens, além de dados de IoT. Em geral, os dados podem ser divididos em uma de duas categorias: *estruturados* dados e *não estruturados* dados.

* **Dados estruturados** são dados com uma estrutura rígida e bem definida, que não muda e geralmente corresponde a tabelas de dados com relacionamentos. Um exemplo são os dados pessoais de alguém, incluindo nome, data de nascimento e endereço.

* **Dados não estruturados** são dados sem uma estrutura rígida e bem definida, incluindo dados cuja estrutura pode mudar com frequência. Um exemplo são documentos, como textos ou planilhas.

✅ Pesquise: Você consegue pensar em outros exemplos de dados estruturados e não estruturados?

> 💁 Também existem dados semiestruturados, que são estruturados, mas não se encaixam em tabelas de dados fixas

Os dados de IoT geralmente são considerados dados não estruturados.

Imagine que você estivesse adicionando dispositivos de IoT a uma frota de veículos de uma grande fazenda comercial. Talvez você queira usar dispositivos diferentes para cada tipo de veículo. Por exemplo:

* Para veículos agrícolas, como tratores, você quer dados de GPS para garantir que estejam trabalhando nos campos corretos
* Para caminhões de entrega que transportam alimentos para armazéns, você quer dados de GPS, além de dados de velocidade e aceleração, para garantir que o motorista esteja dirigindo com segurança, bem como dados de identificação do motorista e de início/e fim da jornada, para garantir o cumprimento das leis locais sobre horário de trabalho
* Para caminhões refrigerados, você também quer dados de temperatura para garantir que os alimentos não fiquem quentes ou frios demais e estraguem durante o transporte

Esses dados podem mudar constantemente. Por exemplo, se o dispositivo de IoT estiver na cabine de um caminhão, os dados que ele envia podem mudar conforme o reboque muda. Por exemplo, ele pode enviar dados de temperatura somente quando um reboque refrigerado estiver sendo usado.

✅ Que outros dados de IoT poderiam ser capturados? Pense nos tipos de carga que os caminhões podem transportar, além de dados de manutenção.

Esses dados variam de veículo para veículo, mas todos são enviados ao mesmo serviço de IoT para processamento. O serviço de IoT precisa conseguir processar esses dados não estruturados e armazená-los de uma forma que permita pesquisá-los ou analisá-los, mas que também funcione com as diferentes estruturas desses dados.

### Armazenamento SQL vs. NoSQL

Bancos de dados são serviços que permitem armazenar e consultar dados. Os bancos de dados são de dois tipos: SQL e NoSQL

#### Bancos de dados SQL

Os primeiros bancos de dados eram Sistemas de Gerenciamento de Banco de Dados Relacionais (RDBMS), ou bancos de dados relacionais. Eles também são conhecidos como bancos de dados SQL, por causa da Linguagem de Consulta Estruturada (SQL) usada para interagir com eles e adicionar, remover, atualizar ou consultar dados. Esses bancos de dados consistem em um esquema — um conjunto bem definido de tabelas de dados, semelhante a uma planilha. Cada tabela tem várias colunas nomeadas. Ao inserir dados, você adiciona uma linha à tabela e coloca valores em cada uma das colunas. Isso mantém os dados em uma estrutura muito rígida — embora você possa deixar colunas vazias, se quiser adicionar uma nova coluna, terá que fazer isso no banco de dados e preencher os valores das linhas existentes. Esses bancos de dados são relacionais, ou seja, uma tabela pode ter um relacionamento com outra.

![Um banco de dados relacional em que o ID da tabela de usuários se relaciona à coluna de ID do usuário da tabela de compras, e o ID da tabela de produtos se relaciona ao ID do produto na tabela de compras](../../../../../translated_images/pt-BR/sql-database.be160f12bfccefd3.webp)

Por exemplo, se você armazenasse os dados pessoais dos usuários em uma tabela, teria algum tipo de ID exclusivo interno para cada usuário, usado em uma linha de uma tabela que contém o nome e o endereço desse usuário. Se quisesse armazenar outros dados sobre esse usuário, como as compras que fez, em outra tabela, haveria uma coluna nessa nova tabela para o ID do usuário. Ao consultar um usuário, você pode usar o ID dele para obter seus dados pessoais em uma tabela e suas compras em outra.

Bancos de dados SQL são ideais para armazenar dados estruturados e quando você quer garantir que os dados correspondam ao seu esquema.

✅ Se você nunca usou SQL, reserve um momento para ler sobre o assunto na [página da SQL na Wikipédia](https://wikipedia.org/wiki/SQL).

Alguns bancos de dados SQL conhecidos são Microsoft SQL Server, MySQL e PostgreSQL.

✅ Pesquise: Leia sobre alguns desses bancos de dados SQL e seus recursos.

#### Banco de dados NoSQL

Os bancos de dados NoSQL são chamados assim porque não têm a mesma estrutura rígida dos bancos de dados SQL. Também são conhecidos como bancos de dados de documentos, pois podem armazenar dados não estruturados, como documentos.

> 💁 Apesar do nome, alguns bancos de dados NoSQL permitem usar SQL para consultar os dados.

![Documentos em pastas em um banco de dados NoSQL](../../../../../translated_images/pt-BR/noqsl-database.62d24ccf5b73f60d.webp)

Os bancos de dados NoSQL não têm um esquema predefinido que limite a forma como os dados são armazenados. Em vez disso, você pode inserir quaisquer dados não estruturados, geralmente usando documentos JSON. Esses documentos podem ser organizados em pastas, de forma semelhante aos arquivos do seu computador. Cada documento pode ter campos diferentes dos demais. Por exemplo, se você estivesse armazenando dados de IoT dos veículos da sua fazenda, alguns poderiam ter campos para dados de acelerômetro e velocidade, enquanto outros poderiam ter campos para a temperatura no reboque. Se você adicionasse um novo tipo de caminhão, como um com balanças integradas para acompanhar o peso dos produtos transportados, seu dispositivo de IoT poderia adicionar esse novo campo, que seria armazenado sem nenhuma alteração no banco de dados.

Alguns bancos de dados NoSQL conhecidos incluem Azure CosmosDB, MongoDB e CouchDB.

✅ Pesquise: Leia sobre alguns desses bancos de dados NoSQL e seus recursos.

Nesta aula, você usará armazenamento NoSQL para armazenar dados de IoT.

## Enviar dados de GPS para um IoT Hub

Na aula anterior, você capturou dados de GPS de um sensor GPS conectado ao seu dispositivo de IoT. Para armazenar esses dados de IoT na nuvem, você precisa enviá-los a um serviço de IoT. Mais uma vez, você usará o Azure IoT Hub, o mesmo serviço de IoT na nuvem que usou no projeto anterior.

![Envio de telemetria GPS de um dispositivo de IoT para o IoT Hub](../../../../../translated_images/pt-BR/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Tarefa: enviar dados de GPS para um IoT Hub

1. Crie um novo IoT Hub usando o nível gratuito.

    > ⚠️ Se precisar, consulte as [instruções para criar um IoT Hub do projeto 2, aula 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Lembre-se de criar um novo Grupo de Recursos. Dê ao novo Grupo de Recursos o nome `gps-sensor`, e ao novo IoT Hub um nome exclusivo baseado em `gps-sensor`, como `gps-sensor-<your name>`.

    > 💁 Se você ainda tiver o IoT Hub do projeto anterior, poderá reutilizá-lo. Lembre-se de usar o nome desse IoT Hub e do Grupo de Recursos ao qual ele pertence ao criar outros serviços.

1. Adicione um novo dispositivo ao IoT Hub. Dê a esse dispositivo o nome `gps-sensor`. Copie a cadeia de conexão do dispositivo.

1. Atualize o código do dispositivo para enviar os dados de GPS ao novo IoT Hub usando a cadeia de conexão do dispositivo obtida na etapa anterior.

    > ⚠️ Se precisar, consulte as [instruções para conectar seu dispositivo a um IoT Hub do projeto 2, aula 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. Ao enviar os dados de GPS, use JSON no seguinte formato:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Envie dados de GPS a cada minuto para não consumir toda a sua cota diária de mensagens.

Se estiver usando o Wio Terminal, lembre-se de adicionar todas as bibliotecas necessárias e definir a hora usando um servidor NTP. Seu código também precisará garantir que todos os dados da porta serial sejam lidos antes de enviar a localização GPS, usando o código existente da aula anterior. Use o código a seguir para construir o documento JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Se estiver usando um dispositivo de IoT virtual, lembre-se de instalar todas as bibliotecas necessárias usando um ambiente virtual.

Tanto para o Raspberry Pi quanto para o dispositivo de IoT virtual, use o código existente da aula anterior para obter os valores de latitude e longitude e, em seguida, envie-os no formato JSON correto com o código a seguir:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Você encontra esse código na pasta [de código/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [de código/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) ou na pasta [de código/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Execute o código do dispositivo e confirme que as mensagens estão chegando ao IoT Hub usando o comando `az iot hub monitor-events` da CLI.

## Caminhos quente, morno e frio

Os dados que fluem de um dispositivo de IoT para a nuvem nem sempre são processados em tempo real. Alguns dados precisam de processamento em tempo real, outros podem ser processados pouco tempo depois, e outros ainda podem ser processados muito mais tarde. O fluxo de dados para diferentes serviços, que os processam em momentos distintos, é chamado de caminho quente, morno ou frio.

### Caminho quente

O caminho quente se refere a dados que precisam ser processados em tempo real ou quase em tempo real. Você usaria dados do caminho quente para alertas, como avisos de que um veículo está se aproximando de um depósito ou de que a temperatura em um caminhão refrigerado está alta demais.

Para usar dados do caminho quente, seu código responderia aos eventos assim que eles fossem recebidos pelos serviços na nuvem.

### Caminho morno

O caminho morno se refere a dados que podem ser processados pouco tempo depois de recebidos, por exemplo, para relatórios ou análises de curto prazo. Você usaria dados do caminho morno para gerar relatórios diários sobre a quilometragem dos veículos, com base nos dados coletados no dia anterior.

Os dados do caminho morno são armazenados assim que são recebidos pelo serviço na nuvem, em algum tipo de armazenamento que possa ser acessado rapidamente.

### Caminho frio

O caminho frio se refere a dados históricos, armazenados por longo prazo e processados sempre que necessário. Por exemplo, você poderia usar o caminho frio para gerar relatórios anuais da quilometragem dos veículos ou analisar rotas para encontrar o trajeto mais eficiente e reduzir os custos com combustível.

Os dados do caminho frio são armazenados em data warehouses — bancos de dados projetados para armazenar grandes volumes de dados que nunca mudarão e que podem ser consultados de forma rápida e fácil. Normalmente, você teria uma tarefa periódica no seu aplicativo na nuvem, executada em um horário regular a cada dia, semana ou mês, para mover dados do armazenamento do caminho morno para o data warehouse.

✅ Pense nos dados que você capturou até agora nestas aulas. Eles pertencem ao caminho quente, morno ou frio?

## Lidar com eventos de GPS usando código sem servidor

Quando os dados estiverem chegando ao seu IoT Hub, você poderá escrever código sem servidor para escutar os eventos publicados no ponto de extremidade compatível com Event Hub. Esse é o caminho morno: esses dados serão armazenados e usados na próxima aula para gerar relatórios sobre o trajeto.

![Envio de telemetria GPS de um dispositivo de IoT para o IoT Hub e, em seguida, para o Azure Functions por meio de um gatilho de Event Hub](../../../../../translated_images/pt-BR/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Tarefa: lidar com eventos de GPS usando código sem servidor

1. Crie um aplicativo do Azure Functions usando a CLI do Azure Functions. Use o runtime do Python e crie-o em uma pasta chamada `gps-trigger`, usando o mesmo nome para o projeto do Functions App. Não se esqueça de criar um ambiente virtual para usá-lo.

    > ⚠️ Se precisar, consulte as [instruções para criar um projeto do Azure Functions do projeto 2, aula 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Adicione um gatilho de evento do IoT Hub que use o ponto de extremidade compatível com Event Hub do IoT Hub.

    > ⚠️ Se precisar, consulte as [instruções para criar um gatilho de evento do IoT Hub do projeto 2, aula 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Defina a cadeia de conexão do ponto de extremidade compatível com Event Hub no arquivo `local.settings.json` e use a chave dessa entrada no arquivo `function.json` .

1. Use o aplicativo Azurite como emulador de armazenamento local

1. Execute o aplicativo de funções para confirmar que ele está recebendo eventos do seu dispositivo GPS. Verifique também se o dispositivo de IoT está em execução e enviando dados de GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Contas de Armazenamento do Azure

![O logotipo do Armazenamento do Azure](../../../../../translated_images/pt-BR/azure-storage-logo.605c0f602c640d48.webp)

As Contas de Armazenamento do Azure são um serviço de armazenamento de uso geral que pode armazenar dados de várias maneiras diferentes. Você pode armazenar dados como blobs, em filas, em tabelas ou como arquivos, e tudo isso ao mesmo tempo.

### Armazenamento de blobs

A palavra *Blob* significa objetos binários grandes, mas passou a ser o termo usado para qualquer dado não estruturado. Você pode armazenar qualquer dado no armazenamento de blobs, desde documentos JSON que contêm dados de IoT até arquivos de imagem e vídeo. O armazenamento de blobs usa o conceito de *contêineres*, chamados de buckets, nos quais você pode armazenar dados, de forma semelhante às tabelas em um banco de dados relacional. Esses contêineres podem ter uma ou mais pastas para armazenar blobs, e cada pasta pode conter outras pastas, assim como os arquivos são armazenados no disco rígido do computador.

Nesta lição, você usará o armazenamento de blobs para armazenar dados de IoT.

✅ Pesquise: leia sobre o [Armazenamento de Blobs do Azure](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Armazenamento de tabelas

O armazenamento de tabelas permite armazenar dados semiestruturados. Na verdade, o armazenamento de tabelas é um banco de dados NoSQL, portanto não exige que um conjunto de tabelas seja definido previamente, mas foi projetado para armazenar dados em uma ou mais tabelas, com chaves exclusivas para identificar cada linha.

✅ Pesquise: leia sobre o [Armazenamento de Tabelas do Azure](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Armazenamento de filas

O armazenamento de filas permite armazenar mensagens de até 64 KB em uma fila. Você pode adicionar mensagens ao final da fila e removê-las do início. As filas armazenam mensagens indefinidamente, desde que ainda haja espaço de armazenamento, permitindo que as mensagens sejam armazenadas por longos períodos e removidas quando necessário. Por exemplo, se você quisesse executar um trabalho mensal para processar dados de GPS, poderia adicioná-los a uma fila todos os dias durante um mês e, no fim do mês, processar todas as mensagens da fila.

✅ Pesquise: leia sobre o [Armazenamento de Filas do Azure](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Armazenamento de arquivos

O armazenamento de arquivos armazena arquivos na nuvem, e qualquer aplicativo ou dispositivo pode se conectar usando protocolos padrão do setor. Você pode gravar arquivos no armazenamento de arquivos e montá-lo como uma unidade no PC ou Mac.

✅ Pesquise: leia sobre o [Armazenamento de Arquivos do Azure](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Conecte seu código sem servidor ao armazenamento

Agora, seu aplicativo de funções precisa se conectar ao armazenamento de blobs para armazenar as mensagens do Hub IoT. Há duas maneiras de fazer isso:

* Conectar-se ao armazenamento de blobs dentro do código da função usando o SDK do Python para armazenamento de blobs e gravar os dados como blobs
* Usar uma associação de saída de função para vincular o valor de retorno da função ao armazenamento de blobs e salvar o blob automaticamente

Nesta lição, você usará o SDK do Python para ver como interagir com o armazenamento de blobs.

![Envio de telemetria de GPS de um dispositivo IoT para o Hub IoT, depois para o Azure Functions por meio de um gatilho de hub de eventos e, em seguida, salvamento no armazenamento de blobs](../../../../../translated_images/pt-BR/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Os dados serão salvos como um blob JSON no seguinte formato:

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

### Tarefa - conecte seu código sem servidor ao armazenamento

1. Crie uma conta de Armazenamento do Azure. Dê a ela um nome como `gps<your name>`.

    > ⚠️ Se necessário, consulte as [instruções para criar uma conta de armazenamento do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  se necessário.

    Se você ainda tiver uma conta de armazenamento do projeto anterior, poderá reutilizá-la.

    > 💁 Você poderá usar a mesma conta de armazenamento para implantar seu aplicativo do Azure Functions mais adiante nesta lição.

1. Execute o seguinte comando para obter a cadeia de conexão da conta de armazenamento:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Substitua `<storage_name>` pelo nome da conta de armazenamento que você criou na etapa anterior.

1. Adicione uma nova entrada ao arquivo `local.settings.json` para a cadeia de conexão da conta de armazenamento, usando o valor da etapa anterior. Dê a ela o nome `STORAGE_CONNECTION_STRING`

1. Adicione o seguinte ao arquivo `requirements.txt` para instalar os pacotes Pip do Armazenamento do Azure:

    ```sh
    azure-storage-blob
    ```

    Instale os pacotes deste arquivo no seu ambiente virtual.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. No arquivo `__init__.py` para o `iot-hub-trigger`, adicione as seguintes instruções de importação:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    O módulo `json` system será usado para ler e gravar JSON; o módulo `os` system será usado para ler a cadeia de conexão; o módulo `uuid` system será usado para gerar um ID exclusivo para a leitura do GPS.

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

    O SDK de blobs do Python não tem um método auxiliar para criar um contêiner caso ele não exista. Este código carregará a cadeia de conexão do arquivo `local.settings.json` ou das Configurações do Aplicativo após a implantação na nuvem (ou das Configurações do Aplicativo após a implantação na nuvem), e então criará uma classe `BlobServiceClient` a partir dela para interagir com a conta de armazenamento de blobs. Em seguida, ele percorre todos os contêineres da conta de armazenamento de blobs, procurando um com o nome fornecido. Se encontrar um, retornará uma classe `ContainerClient` que pode interagir com o contêiner para criar blobs. Se não encontrar, o contêiner será criado e o cliente do novo contêiner será retornado.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Diferentemente do caso da umidade do solo, com este código queremos armazenar cada evento; portanto, adicione o seguinte código dentro do loop `for event in events:` no `main` da função, abaixo da instrução `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Este código obtém o ID do dispositivo dos metadados do evento e o usa para criar um nome de blob. Os blobs podem ser armazenados em pastas, e o ID do dispositivo será usado como nome da pasta, para que cada dispositivo tenha todos os seus eventos de GPS em uma pasta. O nome do blob é essa pasta, seguida por um nome de documento, separados por barras, de forma semelhante aos caminhos do Linux e do macOS (e também do Windows, embora o Windows use barras invertidas). O nome do documento é um ID exclusivo gerado usando o módulo Python `uuid` , com o tipo de arquivo `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Adicione o seguinte código abaixo deste:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Este código obtém o cliente do contêiner usando a classe auxiliar `get_or_create_container` e, em seguida, obtém um objeto de cliente de blob usando o nome do blob. Esses clientes de blob podem se referir a blobs existentes ou, como neste caso, a um novo blob.

1. Adicione o seguinte código depois deste:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Este código cria o corpo do blob que será gravado no armazenamento de blobs. É um documento JSON que contém o ID do dispositivo, o horário em que a telemetria foi enviada ao Hub IoT e as coordenadas de GPS da telemetria.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Adicione o seguinte código abaixo deste:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Este código registra que um blob está prestes a ser gravado, junto com seus detalhes, e então carrega o corpo do blob como conteúdo do novo blob.

1. Execute o aplicativo do Functions. Você verá blobs sendo gravados para todos os eventos de GPS na saída:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Certifique-se de não estar executando o monitor de eventos do Hub IoT ao mesmo tempo.

> 💁 Você pode encontrar este código na pasta [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Tarefa - verificar os blobs carregados

1. Para ver os blobs criados, você pode usar o [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), uma ferramenta gratuita que permite visualizar e gerenciar suas contas de armazenamento, ou a CLI.

    1. Para usar a CLI, primeiro você precisará de uma chave de conta. Execute o seguinte comando para obter essa chave:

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

        Substitua `<storage_name>` pelo nome da conta de armazenamento e `<key1>` pelo valor de `key1` que você copiou na última etapa.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Baixe um dos blobs usando o seguinte comando:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Substitua `<storage_name>` pelo nome da conta de armazenamento e `<key1>` pelo valor de `key1` que você copiou na etapa anterior.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Tarefa - implantar seu aplicativo do Functions na nuvem

Agora que seu aplicativo de funções está funcionando, você pode implantá-lo na nuvem.

1. Crie um novo aplicativo do Azure Functions usando a conta de armazenamento que você criou anteriormente. Dê a ele um nome como `gps-sensor-` e acrescente um identificador exclusivo ao final, como algumas palavras aleatórias ou seu nome.

    > ⚠️ Se necessário, consulte as [instruções para criar um aplicativo do Functions do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) se necessário.

1. Carregue os valores de `IOT_HUB_CONNECTION_STRING` e `STORAGE_CONNECTION_STRING` nas Configurações do Aplicativo

    > ⚠️ Se necessário, consulte as [instruções para carregar Configurações do Aplicativo do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) se necessário.

1. Implante seu aplicativo local do Functions na nuvem.

    > ⚠️ Se necessário, consulte as [instruções para implantar seu aplicativo do Functions do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) se necessário.

---

## 🚀 Desafio

Os dados de GPS não são perfeitamente precisos, e os locais detectados podem apresentar uma diferença de alguns metros ou até mais, especialmente em túneis e áreas com edifícios altos.

Pense em como a navegação por satélite poderia superar isso. Que dados seu navegador GPS tem que permitiriam fazer previsões melhores sobre sua localização?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Revisão e estudo individual

* Leia sobre dados estruturados na [página Modelo de dados da Wikipédia](https://wikipedia.org/wiki/Data_model)
* Leia sobre dados semiestruturados na [página Dados semiestruturados da Wikipédia](https://wikipedia.org/wiki/Semi-structured_data)
* Leia sobre dados não estruturados na [página Dados não estruturados da Wikipédia](https://wikipedia.org/wiki/Unstructured_data)
* Saiba mais sobre o Armazenamento do Azure e os diferentes tipos de armazenamento na [documentação do Armazenamento do Azure](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Tarefa

[Investigue as associações de função](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->