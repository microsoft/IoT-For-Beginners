# Geocercas

![Uma visão geral desta aula em formato de esboço](../../../../../translated_images/pt-PT/lesson-14.63980c5150ae3c15.webp)

> Esboço de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral das geocercas e da forma de as utilizar no Azure Maps, temas que serão abordados nesta aula:

[![Geofencing com o Azure Maps, do programa Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Clique na imagem acima para ver um vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introdução

Nas últimas 3 aulas, utilizou IoT para localizar os camiões que transportam os produtos da sua exploração agrícola até a um centro de processamento. Capturou dados de GPS, enviou-os para a cloud para os armazenar e visualizou-os num mapa. O próximo passo para aumentar a eficiência da sua cadeia de abastecimento consiste em receber um alerta quando um camião estiver prestes a chegar ao centro de processamento, para que a equipa necessária para descarregar possa estar preparada com empilhadores e outro equipamento assim que o veículo chegar. Desta forma, poderá descarregar rapidamente e não pagará a um camião e ao respetivo motorista para ficarem à espera.

Nesta aula, vai aprender sobre geocercas — regiões geoespaciais definidas, como uma área a menos de 2 minutos de condução de um centro de processamento — e sobre como testar se as coordenadas GPS estão dentro ou fora de uma geocerca, para saber se o sensor GPS chegou a uma área ou saiu dela.

Nesta aula, vamos abordar:

* [O que são geocercas](#what-are-geofences)
* [Definir uma geocerca](#defining-a-geofence)
* [Testar pontos em relação a uma geocerca](#testing-points-against-a-geofence)
* [Utilizar geocercas em código sem servidor](#use-geofences-from-serverless-code)

> 🗑 Esta é a última aula deste projeto. Por isso, depois de concluir esta aula e a tarefa, não se esqueça de eliminar os serviços cloud. Vai precisar dos serviços para concluir a tarefa, por isso certifique-se de que a conclui primeiro.
>
> Consulte o [guia para limpar o seu projeto](../../../clean-up.md) se precisar de instruções sobre como o fazer.

## O que são geocercas

Uma geocerca é um perímetro virtual que delimita uma região geográfica real. As geocercas podem ser círculos definidos por um ponto e um raio (por exemplo, um círculo com 100 m de largura à volta de um edifício), ou um polígono que abranja uma área, como a zona escolar, os limites de uma cidade ou o campus de uma universidade ou empresa.

![Alguns exemplos de geocercas: uma geocerca circular à volta da loja da Microsoft e uma geocerca poligonal à volta do campus ocidental da Microsoft](../../../../../translated_images/pt-PT/geofence-examples.172fbc534665769f.webp)

> 💁 Talvez já tenha utilizado geocercas sem o saber. Se definiu um lembrete com base numa localização na aplicação Lembretes do iOS ou no Google Keep, utilizou uma geocerca. Estas aplicações criam uma geocerca com base na localização indicada e enviam-lhe um alerta quando o telemóvel entra na geocerca.

Há muitas razões para querer saber se um veículo está dentro ou fora de uma geocerca:

* Preparação para a descarga — receber uma notificação de que um veículo chegou ao local permite que a equipa se prepare para o descarregar, reduzindo o tempo de espera do veículo. Isto pode permitir que um motorista faça mais entregas num dia, com menos tempo de espera.
* Conformidade fiscal — alguns países, como a Nova Zelândia, cobram impostos rodoviários aos veículos a gasóleo com base no peso do veículo, mas apenas quando circulam em estradas públicas. A utilização de geocercas permite acompanhar a quilometragem percorrida em estradas públicas, em vez de estradas privadas em locais como explorações agrícolas ou zonas de exploração florestal.
* Monitorização de roubos — se um veículo só devesse permanecer numa determinada área, como uma exploração agrícola, e sair da geocerca, poderá ter sido roubado.
* Conformidade de localização — algumas zonas de um local de trabalho, exploração agrícola ou fábrica podem ser interditas a determinados veículos, por exemplo, para manter os veículos que transportam fertilizantes artificiais e pesticidas afastados dos campos onde se cultivam produtos biológicos. Se um veículo entrar numa geocerca, estará em situação de incumprimento e o motorista poderá ser notificado.

✅ Consegue pensar noutras utilizações para as geocercas?

O Azure Maps, o serviço que utilizou na aula anterior para visualizar dados de GPS, permite-lhe definir geocercas e, em seguida, testar se um ponto está dentro ou fora da geocerca.

## Definir uma geocerca

As geocercas são definidas com GeoJSON, tal como os pontos que foram adicionados ao mapa na aula anterior. Neste caso, em vez de ser um `FeatureCollection` de `Point` valores, é um `FeatureCollection` que contém um `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Cada ponto do polígono é definido como um par longitude, latitude numa matriz, e esses pontos encontram-se numa matriz definida como `coordinates`. Num `Point` da aula anterior, o `coordinates` era uma matriz que continha 2 valores, latitude e longitude, para um `Polygon` é uma matriz de matrizes que contém 2 valores: longitude e latitude.

> 💁 Lembre-se de que o GeoJSON utiliza `longitude, latitude` para os pontos, não `latitude, longitude`

A matriz de coordenadas do polígono tem sempre mais 1 elemento do que o número de pontos do polígono, sendo o último elemento igual ao primeiro, para fechar o polígono. Por exemplo, um retângulo teria 5 pontos.

![Um retângulo com coordenadas](../../../../../translated_images/pt-PT/polygon-points.302193da381cb415.webp)

Na imagem acima, há um retângulo. As coordenadas do polígono começam no canto superior esquerdo, em 47,-122, seguem para a direita até 47,-121, depois para baixo até 46,-121, depois para a direita até 46, -122 e, por fim, regressam ao ponto inicial, em 47, -122. Assim, o polígono tem 5 pontos — canto superior esquerdo, canto superior direito, canto inferior direito, canto inferior esquerdo e, por fim, canto superior esquerdo para o fechar.

✅ Experimente criar um polígono GeoJSON à volta da sua casa ou escola. Utilize uma ferramenta como [GeoJSON.io](https://geojson.io/).

### Tarefa — definir uma geocerca

Para utilizar uma geocerca no Azure Maps, primeiro tem de a carregar para a sua conta do Azure Maps. Depois de a carregar, receberá um ID exclusivo que poderá utilizar para testar um ponto em relação à geocerca. Para carregar geocercas para o Azure Maps, tem de utilizar a API Web do Maps. Pode chamar a API Web do Azure Maps com uma ferramenta chamada [curl](https://curl.se).

> 🎓 O Curl é uma ferramenta de linha de comandos para efetuar pedidos a pontos finais Web

1. Se estiver a utilizar Linux, macOS ou uma versão recente do Windows 10, provavelmente já tem o curl instalado. Execute o seguinte no terminal ou na linha de comandos para verificar:

    ```sh
    curl --version
    ```

    Se não vir informações sobre a versão do curl, terá de o instalar a partir da [página de transferências do curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Crie um ficheiro GeoJSON que contenha um polígono. Vai testá-lo com o sensor GPS, por isso, crie um polígono à volta da sua localização atual. Pode criá-lo manualmente, editando o exemplo GeoJSON apresentado acima, ou utilizar uma ferramenta como [GeoJSON.io](https://geojson.io/).

    O GeoJSON terá de conter um `FeatureCollection`, que contenha uma `Feature` com um `geometry` do tipo `Polygon`.

    Também **TEM OBRIGATORIAMENTE DE** adicionar um elemento `properties` ao mesmo nível que o elemento `geometry` , e este tem de conter um `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Se utilizar o [GeoJSON.io](https://geojson.io/), terá de adicionar manualmente este item ao elemento vazio `properties` , depois de transferir o ficheiro JSON ou no editor JSON da aplicação.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Guarde este ficheiro com o nome `geofence.json`e navegue até à localização onde o guardou no terminal ou na consola.

1. Execute o seguinte comando curl para criar a GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Substitua `<subscription_key>` no URL pela chave da API da sua conta do Azure Maps.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Ao chamar um ponto final Web, pode passar parâmetros para a chamada, adicionando um `?` seguido de pares chave-valor, como `key=value`, separando os pares chave-valor com um `&`.

1. O Azure Maps não processa isto imediatamente, por isso, terá de verificar se o pedido de carregamento foi concluído, utilizando o URL indicado no cabeçalho `location` . Faça um pedido GET a esta localização para verificar o estado. Terá de adicionar a chave de subscrição ao fim do `location` URL, adicionando `&subscription-key=<subscription_key>` no final e substituindo `<subscription_key>` pela chave da API da sua conta do Azure Maps. Execute o seguinte comando:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Substitua `<location>` pelo valor do cabeçalho `location` e `<subscription_key>` pela chave da API da sua conta do Azure Maps.

1. Verifique o valor de `status` na resposta. Se não for `Succeeded`, aguarde um minuto e tente novamente.

1. Quando o estado for `Succeeded`, consulte o `resourceLocation` da resposta. Este contém detalhes sobre o ID exclusivo (conhecido como UDID) do objeto GeoJSON. O UDID é o valor que aparece depois de `metadata/`, sem incluir o `api-version`. Por exemplo, se o `resourceLocation` fosse:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Então, o UDID seria `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Testar pontos em relação a uma geocerca

Depois de carregar o polígono para o Azure Maps, pode testar um ponto para verificar se está dentro ou fora da geocerca. Para isso, faça um pedido à API Web, indicando o UDID da geocerca e a latitude e longitude do ponto a testar.

Ao fazer este pedido, também pode passar um valor chamado `searchBuffer`. Este indica à API do Maps o grau de precisão a utilizar ao devolver os resultados. Isto deve-se ao facto de o GPS não ser perfeitamente preciso e, por vezes, as localizações poderem ter desvios de vários metros ou mais. O valor predefinido do raio de pesquisa é 50 m, mas pode definir valores entre 0 m e 500 m.

Quando os resultados são devolvidos pela chamada à API, uma das partes do resultado é uma `distance` medida até ao ponto mais próximo no limite da geocerca, com um valor positivo se o ponto estiver fora da geocerca e um valor negativo se estiver dentro. Se esta distância for inferior ao raio de pesquisa, é devolvida a distância real em metros; caso contrário, o valor é 999 ou -999. 999 significa que o ponto está fora da geocerca a uma distância superior ao raio de pesquisa; -999 significa que está dentro da geocerca a uma distância superior ao raio de pesquisa.

![Uma geocerca com um raio de pesquisa de 50 m à sua volta](../../../../../translated_images/pt-PT/search-buffer-and-distance.e6a79af3898183c7.webp)

Na imagem acima, a geocerca tem um raio de pesquisa de 50 m.

* Um ponto no centro da geocerca, bem dentro do raio de pesquisa, tem uma distância de **-999**
* Um ponto bem fora do raio de pesquisa tem uma distância de **999**
* Um ponto dentro da geocerca e do raio de pesquisa, a 6 m da geocerca, tem uma distância de **6 m**
* Um ponto fora da geocerca, mas dentro do raio de pesquisa, a 39 m da geocerca, tem uma distância de **39 m**

É importante conhecer a distância até ao limite da geocerca e combinar esta informação com outros dados, como outras leituras de GPS, a velocidade e os dados das estradas, ao tomar decisões com base na localização de um veículo.

Por exemplo, imagine que as leituras de GPS indicam que um veículo circulava numa estrada que passa junto a uma geocerca. Se um único valor de GPS for impreciso e colocar o veículo dentro da geocerca, apesar de não haver acesso para veículos, esse valor pode ser ignorado.

![Um percurso GPS que mostra um veículo a passar pelo campus da Microsoft na 520, com leituras GPS ao longo da estrada, exceto uma no campus, dentro de uma geocerca](../../../../../translated_images/pt-PT/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Na imagem acima, há uma geocerca sobre parte do campus da Microsoft. A linha vermelha mostra um camião a circular pela 520, e os círculos representam as leituras GPS. A maioria é precisa e está ao longo da 520, mas há uma leitura imprecisa dentro da geocerca. Essa leitura não pode estar correta: não há estradas pelas quais o camião pudesse sair subitamente da 520 para entrar no campus e depois regressar à 520. O código que verifica esta geocerca terá de ter em conta as leituras anteriores antes de agir com base nos resultados do teste da geocerca.

✅ Que dados adicionais teria de verificar para saber se uma leitura GPS pode ser considerada correta?

### Tarefa - testar pontos contra uma geocerca

1. Comece por criar o URL para a consulta da API Web. O formato é:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Substitua `<subscription_key>` pela chave da API da sua conta do Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Utilize curl para fazer um pedido GET a este URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Se obtiver um código de resposta `BadRequest`, com o erro:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > então falta a secção `properties` no seu GeoJSON, com o `geometryId`. Terá de corrigir o GeoJSON e, em seguida, repetir os passos acima para voltar a carregá-lo e obter um novo UDID.

1. A resposta conterá uma lista de `geometries`, um para cada polígono definido no GeoJSON utilizado para criar a geocerca. Cada geometria tem 3 campos relevantes, `distance`, `nearestLat` e `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` e `nearestLon` são a latitude e a longitude de um ponto na extremidade da geocerca que está mais próximo da localização que está a ser testada.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Repita este procedimento várias vezes com localizações dentro e fora da geocerca.

## Utilizar geocercas a partir de código sem servidor

Agora pode adicionar um novo acionador à sua aplicação Functions para testar os dados dos eventos GPS do IoT Hub em relação à geocerca.

### Grupos de consumidores

Como se recordará de lições anteriores, o IoT Hub permite reproduzir eventos que foram recebidos pelo hub, mas ainda não foram processados. Mas o que aconteceria se vários acionadores se ligassem? Como saberia quais os eventos que cada um processou?

A resposta é que não consegue! Em vez disso, pode definir várias ligações separadas para ler eventos, e cada uma pode gerir a reprodução das mensagens não lidas. Estas são denominadas *grupos de consumidores*. Quando se liga ao ponto final, pode especificar a que grupo de consumidores pretende ligar-se. Cada componente da aplicação liga-se a um grupo de consumidores diferente

![Um IoT Hub com 3 grupos de consumidores a distribuir as mesmas mensagens por 3 aplicações Functions diferentes](../../../../../translated_images/pt-PT/consumer-groups.a3262e26fc27ba20.webp)

Em teoria, até 5 aplicações podem ligar-se a cada grupo de consumidores e todas recebem as mensagens quando estas chegam. É uma prática recomendada que apenas uma aplicação aceda a cada grupo de consumidores, para evitar o processamento duplicado de mensagens e garantir que, ao reiniciar, todas as mensagens em fila são processadas corretamente. Por exemplo, se executasse a sua aplicação Functions localmente e também na cloud, ambas processariam as mensagens, o que resultaria no armazenamento de blobs duplicados na conta de armazenamento.

Se consultar o `function.json` ficheiro do acionador do IoT Hub que criou numa lição anterior, verá o grupo de consumidores na secção de associação do acionador do hub de eventos:

```json
"consumerGroup": "$Default"
```

Quando cria um IoT Hub, obtém o grupo de consumidores `$Default` criado por predefinição. Se quiser adicionar um acionador adicional, pode fazê-lo através de um novo grupo de consumidores.

> 💁 Nesta lição, utilizará uma função diferente da utilizada para armazenar os dados GPS para testar a geocerca. Isto serve para mostrar como utilizar grupos de consumidores e separar o código, de modo a facilitar a leitura e a compreensão. Numa aplicação de produção, há muitas formas de conceber a arquitetura: colocar ambos numa única função, utilizar um acionador na conta de armazenamento para executar uma função que verifique a geocerca ou utilizar várias funções. Não existe uma forma «correta»; depende do resto da aplicação e das suas necessidades.

### Tarefa - criar um novo grupo de consumidores

1. Execute o seguinte comando para criar um novo grupo de consumidores denominado `geofence` para o seu IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o seu IoT Hub.

1. Se quiser ver todos os grupos de consumidores de um IoT Hub, execute o seguinte comando:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o seu IoT Hub. Isto irá listar todos os grupos de consumidores.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Quando executou o monitor de eventos do IoT Hub numa lição anterior, este ligou-se ao grupo de consumidores `$Default` . Por isso, não pode executar o monitor de eventos e um acionador de eventos em simultâneo. Se quiser executar ambos, pode utilizar outros grupos de consumidores para todas as aplicações de funções e manter `$Default` para o monitor de eventos.

### Tarefa - criar um novo acionador do IoT Hub

1. Adicione um novo acionador de eventos do IoT Hub à sua aplicação de funções `gps-trigger` que criou numa lição anterior. Chame a esta função `geofence-trigger`.

    > ⚠️ Se necessário, pode consultar [as instruções para criar um acionador de eventos do IoT Hub do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Configure a cadeia de ligação do IoT Hub no ficheiro `function.json` . O `local.settings.json` é partilhado por todos os acionadores na Function App.

1. Atualize o valor de `consumerGroup` no ficheiro `function.json` para fazer referência ao novo grupo de consumidores `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. Terá de utilizar a chave de subscrição da sua conta do Azure Maps neste acionador, por isso, adicione uma nova entrada ao ficheiro `local.settings.json` com o nome `MAPS_KEY`.

1. Execute a aplicação Functions para garantir que está a ligar-se e a processar mensagens. O `iot-hub-trigger` da lição anterior também será executado e carregará blobs para o armazenamento.

    > Para evitar leituras GPS duplicadas no armazenamento de blobs, pode parar a aplicação Functions que está a executar na cloud. Para o fazer, utilize o seguinte comando:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Substitua `<functions_app_name>` pelo nome que utilizou para a sua aplicação Functions.
    >
    > Pode reiniciá-la mais tarde com o seguinte comando:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Substitua `<functions_app_name>` pelo nome que utilizou para a sua aplicação Functions.

### Tarefa - testar a geocerca a partir do acionador

No início desta lição, utilizou curl para consultar uma geocerca e verificar se um ponto estava localizado no interior ou no exterior. Pode fazer um pedido Web semelhante a partir do seu acionador.

1. Para consultar a geocerca, precisa do respetivo UDID. Adicione uma nova entrada ao ficheiro `local.settings.json` com o nome `GEOFENCE_UDID` e este valor.

1. Abra o ficheiro `__init__.py` da nova `geofence-trigger` de acionador.

1. Adicione a seguinte instrução de importação no início do ficheiro:

    ```python
    import json
    import os
    import requests
    ```

    O pacote `requests` permite-lhe fazer chamadas à API Web. O Azure Maps não tem um SDK para Python, pelo que tem de fazer chamadas à API Web para o utilizar a partir de código Python.

1. Adicione as seguintes 2 linhas ao início do método `main` para obter a chave de subscrição do Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Dentro do ciclo `for event in events` , adicione o seguinte para obter a latitude e a longitude de cada evento:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Este código converte o JSON do corpo do evento num dicionário e, em seguida, extrai a `lat` e a `lon` do campo `gps` .

1. Ao utilizar `requests`, em vez de construir um URL longo como fez com curl, pode utilizar apenas a parte do URL e passar os parâmetros como um dicionário. Adicione o seguinte código para definir o URL a chamar e configurar os parâmetros:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Os elementos do dicionário `params` corresponderão aos pares de chave-valor que utilizou ao chamar a API Web através de curl.

1. Adicione as seguintes linhas de código para chamar a API Web:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Isto chama o URL com os parâmetros e obtém um objeto de resposta.

1. Adicione o seguinte código abaixo:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Este código pressupõe que existe 1 geometria e extrai a distância dessa única geometria. Em seguida, regista mensagens diferentes com base na distância.

1. Execute este código. Nos registos, verá se as coordenadas GPS estão dentro ou fora da geocerca, bem como a distância, se o ponto estiver a menos de 50 m. Experimente este código com geocercas diferentes, consoante a localização do seu sensor GPS. Experimente mover o sensor (por exemplo, ligado por tethering ao Wi-Fi de um telemóvel, ou utilize coordenadas diferentes no dispositivo IoT virtual) para ver esta alteração.

1. Quando estiver pronto, implemente este código na sua aplicação Functions na cloud. Não se esqueça de implementar as novas definições da aplicação.

    > ⚠️ Se necessário, pode consultar [as instruções para carregar as definições da aplicação do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Se necessário, pode consultar [as instruções para implementar a sua aplicação Functions do projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Pode encontrar este código na pasta [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Desafio

Nesta lição, adicionou uma geocerca utilizando um ficheiro GeoJSON com um único polígono. Pode carregar vários polígonos ao mesmo tempo, desde que tenham valores `geometryId` diferentes na secção `properties` .

Experimente carregar um ficheiro GeoJSON com vários polígonos e ajustar o seu código para descobrir de que polígono as coordenadas GPS estão mais próximas ou dentro de qual se encontram.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Revisão e estudo autónomo

* Leia mais sobre geocercas e alguns dos seus casos de utilização na [página da Wikipédia sobre geofencing](https://en.wikipedia.org/wiki/Geo-fence).
* Leia mais sobre a API de geofencing do Azure Maps na [documentação «Microsoft Azure Maps Spatial - Get Geofence»](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Leia mais sobre grupos de consumidores na [documentação «Funcionalidades e terminologia no Azure Event Hubs - Consumidores de eventos» da Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Trabalho

[Enviar notificações através do Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->