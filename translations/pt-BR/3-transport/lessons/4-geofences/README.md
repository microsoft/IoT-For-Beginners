# Cercas geográficas

![Visão geral desta lição em sketchnote](../../../../../translated_images/pt-BR/lesson-14.63980c5150ae3c15.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ampliá-la.

Este vídeo apresenta uma visão geral das cercas geográficas e de como usá-las no Azure Maps, tópicos que serão abordados nesta lição:

[![Geofencing com o Azure Maps no programa Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Clique na imagem acima para assistir a um vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introdução

Nas últimas 3 lições, você usou a IoT para localizar os caminhões que transportam seus produtos da fazenda até um centro de processamento. Você capturou dados de GPS, enviou-os para a nuvem para armazená-los e os visualizou em um mapa. O próximo passo para aumentar a eficiência da sua cadeia de suprimentos é receber um alerta quando um caminhão estiver prestes a chegar ao centro de processamento, para que a equipe responsável pela descarga possa estar pronta com empilhadeiras e outros equipamentos assim que o veículo chegar. Assim, ela poderá descarregar rapidamente, e você não terá que pagar para um caminhão e seu motorista ficarem esperando.

Nesta lição, você aprenderá sobre cercas geográficas — regiões geoespaciais definidas, como uma área a 2 minutos de carro de um centro de processamento — e como verificar se as coordenadas de GPS estão dentro ou fora de uma cerca geográfica, para saber se o sensor GPS chegou a uma área ou saiu dela.

Nesta lição, abordaremos:

* [O que são cercas geográficas](#what-are-geofences)
* [Definir uma cerca geográfica](#defining-a-geofence)
* [Testar pontos em relação a uma cerca geográfica](#testing-points-against-a-geofence)
* [Usar cercas geográficas em código sem servidor](#use-geofences-from-serverless-code)

> 🗑 Esta é a última lição deste projeto. Portanto, depois de concluir esta lição e a tarefa, não se esqueça de limpar seus serviços de nuvem. Você precisará dos serviços para concluir a tarefa, então lembre-se de concluí-la primeiro.
>
> Consulte [o guia para limpar seu projeto](../../../clean-up.md) se precisar de instruções sobre como fazer isso.

## O que são cercas geográficas

Uma cerca geográfica é um perímetro virtual de uma região geográfica do mundo real. Cercas geográficas podem ser círculos definidos por um ponto e um raio (por exemplo, um círculo de 100 m de largura ao redor de um edifício), ou um polígono que cobre uma área, como a zona escolar, os limites de uma cidade ou o campus de uma universidade ou escritório.

![Alguns exemplos de cercas geográficas: uma cerca circular ao redor da loja da empresa Microsoft e uma cerca poligonal ao redor do campus oeste da Microsoft](../../../../../translated_images/pt-BR/geofence-examples.172fbc534665769f.webp)

> 💁 Talvez você já tenha usado cercas geográficas sem saber. Se você configurou um lembrete com base em um local no app Lembretes do iOS ou no Google Keep, já usou uma cerca geográfica. Esses apps criam uma cerca geográfica com base no local informado e avisam quando seu telefone entra nela.

Há vários motivos para você querer saber se um veículo está dentro ou fora de uma cerca geográfica:

* Preparação para descarregar — receber uma notificação de que um veículo chegou ao local permite que a equipe se prepare para descarregá-lo, reduzindo o tempo de espera do veículo. Isso pode permitir que um motorista faça mais entregas em um dia, com menos tempo de espera.
* Conformidade tributária — alguns países, como a Nova Zelândia, cobram impostos rodoviários de veículos a diesel com base no peso do veículo, apenas quando ele trafega em vias públicas. O uso de cercas geográficas permite acompanhar a quilometragem percorrida em vias públicas, em vez de vias privadas em locais como fazendas ou áreas de extração de madeira.
* Monitoramento de roubos — se um veículo deve permanecer em uma determinada área, como uma fazenda, e sair da cerca geográfica, ele pode ter sido roubado.
* Conformidade de localização — algumas áreas de um local de trabalho, fazenda ou fábrica podem ser restritas a determinados veículos. Por exemplo, veículos que transportam fertilizantes artificiais e pesticidas devem ficar longe de plantações de produtos orgânicos. Se um veículo entrar em uma cerca geográfica, estará fora de conformidade, e o motorista poderá ser avisado.

✅ Você consegue pensar em outros usos para cercas geográficas?

O Azure Maps, o serviço usado na lição anterior para visualizar dados de GPS, permite definir cercas geográficas e, em seguida, verificar se um ponto está dentro ou fora delas.

## Definir uma cerca geográfica

As cercas geográficas são definidas usando GeoJSON, assim como os pontos adicionados ao mapa na lição anterior. Neste caso, em vez de ser um `FeatureCollection` de `Point` valores, é um `FeatureCollection` que contém um `Polygon`.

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

Cada ponto do polígono é definido como um par de longitude e latitude em uma matriz, e esses pontos ficam em uma matriz definida como o `coordinates`. Em um `Point` na lição anterior, o `coordinates` era uma matriz contendo 2 valores, latitude e longitude, para um `Polygon` é uma matriz de matrizes contendo 2 valores, longitude e latitude.

> 💁 Lembre-se: o GeoJSON usa `longitude, latitude` para pontos, e não `latitude, longitude`

A matriz de coordenadas do polígono sempre tem 1 entrada a mais do que o número de pontos do polígono, e a última entrada é igual à primeira, fechando o polígono. Por exemplo, um retângulo teria 5 pontos.

![Um retângulo com coordenadas](../../../../../translated_images/pt-BR/polygon-points.302193da381cb415.webp)

Na imagem acima, há um retângulo. As coordenadas do polígono começam no canto superior esquerdo, em 47,-122, seguem para a direita até 47,-121, depois para baixo até 46,-121, em seguida para a direita até 46,-122 e, por fim, voltam para cima até o ponto inicial, em 47,-122. Assim, o polígono tem 5 pontos: superior esquerdo, superior direito, inferior direito, inferior esquerdo e, por fim, superior esquerdo para fechá-lo.

✅ Experimente criar um polígono GeoJSON ao redor da sua casa ou escola. Use uma ferramenta como [GeoJSON.io](https://geojson.io/).

### Tarefa — definir uma cerca geográfica

Para usar uma cerca geográfica no Azure Maps, primeiro é preciso carregá-la na sua conta do Azure Maps. Depois de carregá-la, você receberá um ID exclusivo que poderá usar para testar um ponto em relação à cerca geográfica. Para carregar cercas geográficas no Azure Maps, você precisa usar a API Web do Maps. Você pode chamar a API Web do Azure Maps usando uma ferramenta chamada [curl](https://curl.se).

> 🎓 Curl é uma ferramenta de linha de comando para fazer solicitações a endpoints da Web

1. Se você usa Linux, macOS ou uma versão recente do Windows 10, provavelmente já tem o curl instalado. Execute o seguinte comando no terminal ou no prompt de comando para verificar:

    ```sh
    curl --version
    ```

    Se você não vir informações de versão do curl, será necessário instalá-lo pela [página de downloads do curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Crie um arquivo GeoJSON que contenha um polígono. Você testará esse polígono usando seu sensor GPS, então crie um ao redor da sua localização atual. Você pode criá-lo manualmente editando o exemplo de GeoJSON mostrado acima ou usar uma ferramenta como [GeoJSON.io](https://geojson.io/).

    O GeoJSON precisará conter um `FeatureCollection`, contendo um `Feature` com um `geometry` do tipo `Polygon`.

    Você **DEVE** também adicionar um elemento `properties` no mesmo nível que o elemento `geometry` , e ele precisa conter um `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Se você usar [GeoJSON.io](https://geojson.io/), será necessário adicionar manualmente esse item ao elemento `properties` vazio, seja depois de baixar o arquivo JSON, seja no editor JSON do app.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Salve este arquivo como `geofence.json`e navegue até o local onde ele foi salvo no terminal ou no console.

1. Execute o seguinte comando curl para criar a cerca geográfica:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Substitua `<subscription_key>` na URL pela chave de API da sua conta do Azure Maps.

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

    > 🎓 Ao chamar um endpoint da Web, você pode passar parâmetros para a chamada adicionando um `?` seguido de pares de chave e valor como `key=value`, separando os pares de chave e valor por um `&`.

1. O Azure Maps não processa isso imediatamente, então você precisará verificar se a solicitação de carregamento foi concluída usando a URL fornecida no `location` cabeçalho. Faça uma solicitação GET para esse local para verificar o status. Você precisará adicionar sua chave de assinatura ao final da `location` URL, acrescentando `&subscription-key=<subscription_key>` ao final e substituindo `<subscription_key>` pela chave de API da sua conta do Azure Maps. Execute o seguinte comando:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Substitua `<location>` pelo valor do cabeçalho `location` e `<subscription_key>` pela chave de API da sua conta do Azure Maps.

1. Verifique o valor de `status` na resposta. Se não for `Succeeded`, aguarde um minuto e tente novamente.

1. Quando o status retornar como `Succeeded`, examine o `resourceLocation` da resposta. Ele contém detalhes sobre o ID exclusivo (conhecido como UDID) do objeto GeoJSON. O UDID é o valor depois de `metadata/`, sem incluir o `api-version`. Por exemplo, se o `resourceLocation` fosse:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    Então, o UDID seria `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Testar pontos em relação a uma cerca geográfica

Depois que o polígono for carregado no Azure Maps, você poderá testar um ponto para verificar se ele está dentro ou fora da cerca geográfica. Para isso, faça uma solicitação à API Web, passando o UDID da cerca geográfica e a latitude e longitude do ponto a ser testado.

Ao fazer essa solicitação, você também pode passar um valor chamado `searchBuffer`. Ele informa à API do Maps qual deve ser a precisão dos resultados. Isso é necessário porque o GPS não é perfeitamente preciso e, às vezes, as localizações podem apresentar erros de vários metros ou mais. O valor padrão do buffer de pesquisa é 50 m, mas você pode definir valores de 0 m a 500 m.

Quando os resultados são retornados pela chamada à API, uma das partes do resultado é uma `distance` distância até o ponto mais próximo na borda da cerca geográfica, com um valor positivo se o ponto estiver fora dela e negativo se estiver dentro. Se essa distância for menor que o buffer de pesquisa, a distância real será retornada em metros; caso contrário, o valor será 999 ou -999. 999 significa que o ponto está fora da cerca geográfica a uma distância maior que o buffer de pesquisa; -999 significa que está dentro dela a uma distância maior que o buffer de pesquisa.

![Uma cerca geográfica com um buffer de pesquisa de 50 m ao redor](../../../../../translated_images/pt-BR/search-buffer-and-distance.e6a79af3898183c7.webp)

Na imagem acima, a cerca geográfica tem um buffer de pesquisa de 50 m.

* Um ponto no centro da cerca geográfica, bem dentro do buffer de pesquisa, tem uma distância de **-999**
* Um ponto bem fora do buffer de pesquisa tem uma distância de **999**
* Um ponto dentro da cerca geográfica e do buffer de pesquisa, a 6 m da cerca geográfica, tem uma distância de **6 m**
* Um ponto fora da cerca geográfica, mas dentro do buffer de pesquisa, a 39 m da cerca geográfica, tem uma distância de **39 m**

É importante saber a distância até a borda da cerca geográfica e combinar essa informação com outros dados, como outras leituras de GPS, a velocidade e os dados das vias, ao tomar decisões com base na localização de um veículo.

Por exemplo, imagine leituras de GPS que mostrem um veículo trafegando por uma via que passa ao lado de uma cerca geográfica. Se um único valor de GPS for impreciso e indicar que o veículo está dentro da cerca geográfica, apesar de não haver acesso para veículos, essa leitura poderá ser ignorada.

![Um trajeto de GPS mostra um veículo passando pelo campus da Microsoft na rodovia 520, com leituras de GPS ao longo da estrada, exceto por uma no campus, dentro de uma cerca geográfica](../../../../../translated_images/pt-BR/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Na imagem acima, há uma cerca geográfica sobre parte do campus da Microsoft. A linha vermelha mostra um caminhão trafegando pela rodovia 520, e os círculos indicam as leituras de GPS. A maioria delas é precisa e está ao longo da rodovia 520, mas há uma leitura imprecisa dentro da cerca geográfica. Essa leitura não pode estar correta: não há estradas pelas quais o caminhão pudesse sair repentinamente da rodovia 520, entrar no campus e depois voltar para a rodovia 520. O código que verifica essa cerca geográfica precisará levar em conta as leituras anteriores antes de agir com base nos resultados do teste.

✅ Que dados adicionais você precisaria verificar para saber se uma leitura de GPS pode ser considerada correta?

### Tarefa - testar pontos em relação a uma cerca geográfica

1. Comece criando a URL para a consulta à API Web. O formato é:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Substitua `<subscription_key>` pela chave de API da sua conta do Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Use curl para fazer uma solicitação GET a esta URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Se você receber um código de resposta `BadRequest`, com o erro:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > então está faltando no seu GeoJSON a seção `properties` com a `geometryId`. Você precisará corrigir o GeoJSON e repetir as etapas acima para carregá-lo novamente e obter um novo UDID.

1. A resposta conterá uma lista de `geometries`, um para cada polígono definido no GeoJSON usado para criar a cerca geográfica. Cada geometria tem 3 campos de interesse, `distance`, `nearestLat` e `nearestLon`.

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

    * `nearestLat` e `nearestLon` são a latitude e a longitude de um ponto na borda da cerca geográfica que está mais próximo do local testado.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Repita esse processo várias vezes com locais dentro e fora da cerca geográfica.

## Usar cercas geográficas em código sem servidor

Agora você pode adicionar um novo gatilho ao seu aplicativo Functions para testar os dados de eventos de GPS do IoT Hub em relação à cerca geográfica.

### Grupos de consumidores

Como você deve se lembrar das lições anteriores, o IoT Hub permite reproduzir eventos que foram recebidos pelo hub, mas não processados. Mas o que aconteceria se vários gatilhos se conectassem? Como ele saberia qual deles processou cada evento?

A resposta é que não saberia.! Em vez disso, você pode definir várias conexões separadas para ler os eventos, e cada uma pode gerenciar a reprodução das mensagens não lidas. Elas são chamadas de *grupos de consumidores*. Ao se conectar ao ponto de extremidade, você pode especificar a qual grupo de consumidores deseja se conectar. Cada componente do seu aplicativo se conectará a um grupo de consumidores diferente

![Um IoT Hub com 3 grupos de consumidores que distribuem as mesmas mensagens para 3 aplicativos Functions diferentes](../../../../../translated_images/pt-BR/consumer-groups.a3262e26fc27ba20.webp)

Em teoria, até 5 aplicativos podem se conectar a cada grupo de consumidores, e todos receberão as mensagens quando elas chegarem. A prática recomendada é permitir que apenas um aplicativo acesse cada grupo de consumidores, para evitar o processamento duplicado de mensagens e garantir que todas as mensagens enfileiradas sejam processadas corretamente após uma reinicialização. Por exemplo, se você executasse o aplicativo Functions localmente e também na nuvem, ambos processariam as mensagens, resultando no armazenamento de blobs duplicados na conta de armazenamento.

Se você examinar o arquivo `function.json` do gatilho do IoT Hub criado em uma lição anterior, verá o grupo de consumidores na seção de associação do gatilho do hub de eventos:

```json
"consumerGroup": "$Default"
```

Quando você cria um IoT Hub, o `$Default` grupo de consumidores é criado por padrão. Se quiser adicionar outro gatilho, você pode fazer isso usando um novo grupo de consumidores.

> 💁 Nesta lição, você usará uma função diferente daquela usada para armazenar os dados de GPS para testar a cerca geográfica. Isso serve para mostrar como usar grupos de consumidores e separar o código para facilitar a leitura e a compreensão. Em um aplicativo de produção, há várias maneiras de arquitetar isso: colocar ambos em uma função, usar um gatilho na conta de armazenamento para executar uma função que verifica a cerca geográfica ou usar várias funções. Não há um jeito “certo”; depende do restante do aplicativo e das suas necessidades.

### Tarefa - criar um novo grupo de consumidores

1. Execute o seguinte comando para criar um novo grupo de consumidores chamado `geofence` para o seu IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para o seu IoT Hub.

1. Se quiser ver todos os grupos de consumidores de um IoT Hub, execute o seguinte comando:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para o seu IoT Hub. Isso listará todos os grupos de consumidores.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Quando você executou o monitor de eventos do IoT Hub em uma lição anterior, ele se conectou ao grupo de consumidores `$Default` . Por isso, não é possível executar o monitor de eventos e um gatilho de evento ao mesmo tempo. Se quiser executar ambos, você pode usar outros grupos de consumidores para todos os seus aplicativos Functions e manter `$Default` para o monitor de eventos.

### Tarefa - criar um novo gatilho do IoT Hub

1. Adicione um novo gatilho de eventos do IoT Hub ao seu aplicativo Functions `gps-trigger` criado em uma lição anterior. Chame essa função de `geofence-trigger`.

    > ⚠️ Se necessário, consulte [as instruções para criar um gatilho de eventos do IoT Hub no projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Configure a cadeia de conexão do IoT Hub no arquivo `function.json` . O valor de `local.settings.json` é compartilhado entre todos os gatilhos no aplicativo Function.

1. Atualize o valor de `consumerGroup` no arquivo `function.json` para referenciar o novo grupo de consumidores `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. Você precisará usar a chave de assinatura da sua conta do Azure Maps neste gatilho; portanto, adicione uma nova entrada ao arquivo `local.settings.json` chamada `MAPS_KEY`.

1. Execute o aplicativo Functions para garantir que ele esteja se conectando e processando as mensagens. O `iot-hub-trigger` da lição anterior também será executado e carregará blobs no armazenamento.

    > Para evitar leituras de GPS duplicadas no armazenamento de blobs, você pode parar o aplicativo Functions que está em execução na nuvem. Para isso, use o seguinte comando:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Substitua `<functions_app_name>` pelo nome que você usou para o seu aplicativo Functions.
    >
    > Você poderá reiniciá-lo mais tarde com o seguinte comando:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Substitua `<functions_app_name>` pelo nome que você usou para o seu aplicativo Functions.

### Tarefa - testar a cerca geográfica a partir do gatilho

No início desta lição, você usou curl para consultar uma cerca geográfica e verificar se um ponto estava dentro ou fora dela. Você pode fazer uma solicitação Web semelhante de dentro do seu gatilho.

1. Para consultar a cerca geográfica, você precisa do UDID dela. Adicione uma nova entrada ao arquivo `local.settings.json` chamada `GEOFENCE_UDID` com esse valor.

1. Abra o arquivo `__init__.py` do novo gatilho `geofence-trigger` .

1. Adicione a seguinte importação ao início do arquivo:

    ```python
    import json
    import os
    import requests
    ```

    O pacote `requests` permite fazer chamadas à API Web. O Azure Maps não tem um SDK para Python; portanto, você precisa fazer chamadas à API Web para usá-lo no código Python.

1. Adicione as 2 linhas a seguir ao início do método `main` para obter a chave de assinatura do Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Dentro do loop `for event in events` , adicione o seguinte para obter a latitude e a longitude de cada evento:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Este código converte o JSON do corpo do evento em um dicionário e, em seguida, extrai o `lat` e a `lon` do campo `gps` .

1. Ao usar `requests`, em vez de montar uma URL longa como você fez com curl, basta usar a parte da URL e passar os parâmetros como um dicionário. Adicione o seguinte código para definir a URL a ser chamada e configurar os parâmetros:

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

    Os itens no dicionário `params` corresponderão aos pares de chave e valor usados ao chamar a API Web com curl.

1. Adicione as linhas de código a seguir para chamar a API Web:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Isso chama a URL com os parâmetros e retorna um objeto de resposta.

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

    Este código pressupõe uma geometria e extrai a distância dessa única geometria. Em seguida, registra mensagens diferentes com base na distância.

1. Execute este código. Na saída do registro, você verá se as coordenadas de GPS estão dentro ou fora da cerca geográfica, além da distância quando o ponto estiver a até 50 m. Experimente este código com diferentes cercas geográficas, de acordo com a localização do seu sensor de GPS, e tente mover o sensor (por exemplo, conectado por tethering ao Wi-Fi de um celular, ou usando coordenadas diferentes no dispositivo IoT virtual) para ver essa mudança.

1. Quando estiver tudo pronto, implante este código no seu aplicativo Functions na nuvem. Não se esqueça de implantar as novas configurações do aplicativo.

    > ⚠️ Se necessário, consulte [as instruções para carregar as configurações do aplicativo no projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Se necessário, consulte [as instruções para implantar seu aplicativo Functions no projeto 2, lição 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Você pode encontrar esse código na pasta [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Desafio

Nesta lição, você adicionou uma cerca geográfica usando um arquivo GeoJSON com um único polígono. Você pode carregar vários polígonos ao mesmo tempo, desde que tenham valores diferentes de `geometryId` na seção `properties` .

Tente carregar um arquivo GeoJSON com vários polígonos e ajustar seu código para descobrir de qual polígono as coordenadas de GPS estão mais próximas ou dentro.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Revisão e estudo individual

* Leia mais sobre cercas geográficas e alguns de seus casos de uso na [página sobre geofencing da Wikipédia](https://en.wikipedia.org/wiki/Geo-fence).
* Leia mais sobre a API de cercas geográficas do Azure Maps na [documentação Get Geofence do Azure Maps Spatial da Microsoft](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Leia mais sobre grupos de consumidores na documentação [Recursos e terminologia do Azure Event Hubs - Consumidores de eventos, na documentação da Microsoft](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Tarefa

[Enviar notificações usando o Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->