# Visualizar dados de localização

![Uma visão geral desta lição em sketchnote](../../../../../translated_images/pt-PT/lesson-13.a259db1485021be7.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral do Azure Maps com IoT, um serviço que será abordado nesta lição.

[![Azure Maps - A plataforma empresarial de localização do Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Clique na imagem acima para ver o vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introdução

Na última lição, aprendeu a obter dados GPS dos seus sensores e a guardá-los na cloud, num contentor de armazenamento, utilizando código sem servidor. Agora vai descobrir como visualizar esses pontos num mapa do Azure. Vai aprender a criar um mapa numa página Web, conhecer o formato de dados GeoJSON e saber como utilizá-lo para representar no mapa todos os pontos GPS capturados.

Nesta lição, vamos abordar:

* [O que é a visualização de dados](#what-is-data-visualization)
* [Serviços de mapas](#map-services)
* [Criar um recurso do Azure Maps](#create-an-azure-maps-resource)
* [Apresentar um mapa numa página Web](#show-a-map-on-a-web-page)
* [O formato GeoJSON](#the-geojson-format)
* [Representar dados GPS num mapa com GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Esta lição envolve uma pequena quantidade de HTML e JavaScript. Se quiser saber mais sobre desenvolvimento Web com HTML e JavaScript, consulte [Desenvolvimento Web para principiantes](https://github.com/microsoft/Web-Dev-For-Beginners).

## O que é a visualização de dados

A visualização de dados, como o nome indica, consiste em apresentar os dados de formas que os tornem mais fáceis de compreender para as pessoas. Está geralmente associada a gráficos e diagramas, mas inclui qualquer forma de representar dados visualmente para ajudar as pessoas não só a compreendê-los melhor, mas também a tomar decisões.

Por exemplo, no projeto da quinta, recolheu dados de humidade do solo. Uma tabela com os dados de humidade do solo recolhidos de hora a hora no dia 1 de junho de 2021 poderia ser semelhante à seguinte:

| Data             | Leitura |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Para uma pessoa, pode ser difícil compreender estes dados. É uma lista de números sem significado aparente. Como primeiro passo para visualizar estes dados, podem ser representados num gráfico de linhas:

![Gráfico de linhas dos dados acima](../../../../../translated_images/pt-PT/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Este gráfico pode ser melhorado com a adição de uma linha que indique quando o sistema de rega automático foi ligado, ao atingir uma leitura de humidade do solo de 450:

![Gráfico de linhas da humidade do solo, com uma linha em 450](../../../../../translated_images/pt-PT/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Este gráfico mostra rapidamente não só quais eram os níveis de humidade do solo, mas também os pontos em que o sistema de rega foi ligado.

Os gráficos não são a única ferramenta para visualizar dados. Os dispositivos IoT que monitorizam o tempo podem ter aplicações Web ou móveis que visualizam as condições meteorológicas através de símbolos, como uma nuvem para os dias nublados, uma nuvem com chuva para os dias chuvosos, entre outros. Existem inúmeras formas de visualizar dados: algumas mais sérias, outras mais divertidas.

✅ Pense nas formas como já viu dados serem visualizados. Que métodos foram mais claros e permitiram-lhe tomar decisões mais rapidamente?

As melhores visualizações permitem às pessoas tomar decisões rapidamente. Por exemplo, uma série de indicadores que mostram todo o tipo de leituras de máquinas industriais é difícil de interpretar, mas uma luz vermelha intermitente quando algo corre mal permite que uma pessoa tome uma decisão. Por vezes, a melhor visualização é uma luz intermitente!

Quando se trabalha com dados GPS, a forma mais clara de os visualizar pode ser representá-los num mapa. Por exemplo, um mapa que mostre os camiões de entregas pode ajudar os trabalhadores de uma unidade de processamento a saber quando os camiões vão chegar. Se o mapa mostrar mais do que apenas imagens dos camiões nas respetivas localizações atuais e também der uma ideia do conteúdo de cada camião, os trabalhadores da unidade podem planear em conformidade: se virem um camião refrigerado nas proximidades, sabem que devem preparar espaço num frigorífico.

## Serviços de mapas

Trabalhar com mapas é uma atividade interessante e há muitos à escolha, como o Bing Maps, o Leaflet, o Open Street Maps e o Google Maps. Nesta lição, vai conhecer o [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) e a forma como pode apresentar os seus dados GPS.

![O logótipo do Azure Maps](../../../../../translated_images/pt-PT/azure-maps-logo.35d01dcfbd81fe61.webp)

O Azure Maps é «um conjunto de serviços geoespaciais e SDKs que utilizam dados cartográficos atualizados para fornecer contexto geográfico a aplicações Web e móveis». Os programadores dispõem de ferramentas para criar mapas interativos e apelativos, que podem, por exemplo, fornecer percursos de trânsito recomendados, informações sobre incidentes de trânsito, navegação em espaços interiores, capacidades de pesquisa, informações de altitude, serviços meteorológicos e muito mais.

✅ Experimente alguns [exemplos de código de mapas](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Pode apresentar mapas como uma tela em branco, mosaicos, imagens de satélite, imagens de satélite com estradas sobrepostas, vários tipos de mapas em escala de cinzentos, mapas com relevo sombreado para mostrar a altitude, mapas com vista noturna e mapas de alto contraste. Pode obter atualizações em tempo real nos seus mapas integrando-os com o [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Pode controlar o comportamento e o aspeto dos seus mapas ativando vários controlos que permitem ao mapa reagir a eventos como gestos de pinça, arrastamentos e cliques. Para controlar o aspeto do mapa, pode adicionar camadas com círculos, linhas, polígonos, mapas de calor e muito mais. O estilo de mapa que implementar depende do SDK escolhido.

Pode aceder às APIs do Azure Maps utilizando a respetiva [API REST](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), o respetivo [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ou, se estiver a criar uma aplicação móvel, o respetivo [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Nesta lição, vai utilizar o Web SDK para desenhar um mapa e apresentar o percurso da localização GPS do seu sensor.

## Criar um recurso do Azure Maps

O primeiro passo é criar uma conta do Azure Maps.

### Tarefa - criar um recurso do Azure Maps

1. Execute o seguinte comando no Terminal ou na Linha de Comandos para criar um recurso do Azure Maps no seu `gps-sensor` grupo de recursos:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Este comando irá criar um recurso do Azure Maps com o nome `gps-sensor`. O escalão utilizado é o `S1`, um escalão pago que inclui várias funcionalidades, mas também um número generoso de chamadas gratuitas.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Vai precisar de uma chave de API para o recurso de mapas. Utilize o seguinte comando para obter esta chave:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Copie o `PrimaryKey` valor.

## Apresentar um mapa numa página Web

Agora, pode dar o próximo passo, que consiste em apresentar o mapa numa página Web. Vamos utilizar apenas um `html` ficheiro para a sua pequena aplicação Web; tenha em conta que, num ambiente de produção ou de equipa, é provável que a sua aplicação Web tenha muito mais componentes!

### Tarefa - apresentar um mapa numa página Web

1. Crie um ficheiro chamado index.html numa pasta qualquer do seu computador local. Adicione marcação HTML para conter um mapa:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    O mapa será carregado no `myMap` `div`. Alguns estilos permitem-lhe ocupar toda a largura e altura da página.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Abaixo da etiqueta de abertura `<head>` adicione uma folha de estilos externa para controlar a apresentação do mapa e um script externo do Web SDK para gerir o seu comportamento:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Esta folha de estilos contém as definições do aspeto do mapa e o ficheiro de script contém o código para carregar o mapa. A adição deste código é semelhante à inclusão de ficheiros de cabeçalho em C++ ou à importação de módulos Python.

1. Abaixo desse script, adicione um bloco de script para iniciar o mapa.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Substitua `<subscription_key>` pela chave de API da sua conta do Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/pt-PT/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Uma forma melhor de trabalhar localmente com aplicações Web é instalar o [http-server](https://www.npmjs.com/package/http-server). Vai precisar do [node.js](https://nodejs.org/) e do [npm](https://www.npmjs.com/) instalados antes de utilizar esta ferramenta. Depois de instalar estas ferramentas, pode navegar até à localização do seu ficheiro `index.html` e escrever `http-server`. A aplicação Web será aberta num servidor Web local [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## O formato GeoJSON

Agora que já tem a aplicação Web configurada e o mapa apresentado, tem de extrair os dados GPS da sua conta de armazenamento e apresentá-los numa camada de marcadores sobre o mapa. Antes de o fazer, vamos conhecer o formato [GeoJSON](https://wikipedia.org/wiki/GeoJSON) exigido pelo Azure Maps.

[GeoJSON](https://geojson.org/) é uma especificação JSON de padrão aberto, com uma formatação especial concebida para processar dados geográficos. Pode conhecê-la experimentando dados de exemplo em [geojson.io](https://geojson.io), uma ferramenta também útil para depurar ficheiros GeoJSON.

Os dados GeoJSON de exemplo têm este aspeto:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

É particularmente interessante a forma como os dados estão aninhados como um `Feature` dentro de um `FeatureCollection`Nesse objeto, pode encontrar-se `geometry` com o `coordinates` a indicar a latitude e a longitude.

✅ Ao criar o seu GeoJSON, tenha em atenção a ordem de `latitude` e `longitude` no objeto; caso contrário, os seus pontos não serão apresentados nas posições corretas! O GeoJSON espera que os dados estejam pela ordem `lon,lat` para os pontos, e não `lat,lon`.

`Geometry` pode ter tipos diferentes, como um ponto isolado ou um polígono. Neste exemplo, trata-se de um ponto com duas coordenadas especificadas: a longitude e a latitude.

✅ O Azure Maps suporta o GeoJSON padrão, além de algumas [funcionalidades avançadas](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) incluindo a possibilidade de desenhar círculos e outras geometrias.

## Representar dados GPS num mapa com GeoJSON

Agora está pronto para utilizar os dados do armazenamento que configurou na lição anterior. Como recordatório, os dados estão armazenados em vários ficheiros no armazenamento de blobs, pelo que terá de obter os ficheiros e analisá-los para que o Azure Maps possa utilizar os dados.

### Tarefa - configurar o armazenamento para ser acedido a partir de uma página Web

Se fizer uma chamada ao seu armazenamento para obter os dados, poderá surpreender-se ao ver erros na consola do browser. Isso acontece porque precisa de definir permissões para [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) neste armazenamento, para permitir que aplicações Web externas leiam os respetivos dados.

> 🎓 CORS significa «partilha de recursos entre origens» e, por motivos de segurança, normalmente tem de ser configurado explicitamente no Azure. Impede que sites inesperados acedam aos seus dados.

1. Execute o seguinte comando para ativar o CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Substitua `<storage_name>` pelo nome da sua conta de armazenamento. Substitua `<key1>` pela chave da sua conta de armazenamento.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Tarefa - carregar os dados GPS do armazenamento

1. Substitua todo o conteúdo da função `init` pelo seguinte código:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Substitua `<storage_name>` pelo nome da sua conta de armazenamento. Substitua `<subscription_key>` pela chave da API da sua conta do Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Adicione a função `loadJSON` ao bloco de script, abaixo da função `init` :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Esta função é chamada pela rotina de obtenção de dados para analisar os dados JSON e convertê-los em coordenadas de longitude e latitude no formato geoJSON.
    Depois de analisados, os dados são definidos como parte de um geoJSON `Feature`. O mapa será inicializado e aparecerão pequenas bolhas ao longo do percurso representado pelos seus dados:

1. Carregue a página HTML no seu browser. O mapa será carregado e, em seguida, todos os dados GPS serão obtidos do armazenamento e representados no mapa.

    ![Um mapa do Saint Edward State Park, perto de Seattle, com círculos a mostrar um percurso ao longo do limite do parque](../../../../../translated_images/pt-PT/map-path.896832e72dc696ff.webp)

> 💁 Pode encontrar este código na pasta [de](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Desafio

É útil poder apresentar dados estáticos num mapa como marcadores. Consegue melhorar esta aplicação Web para adicionar animação e mostrar o percurso dos marcadores ao longo do tempo, utilizando os ficheiros json com carimbos de data/hora? Aqui estão [alguns exemplos](https://azuremapscodesamples.azurewebsites.net/) de utilização de animações em mapas.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Revisão e estudo autónomo

O Azure Maps é particularmente útil para trabalhar com dispositivos IoT.

* Pesquise algumas das utilizações na [documentação do Azure Maps no Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Aprofunde os seus conhecimentos sobre criação de mapas e pontos de passagem com o [módulo de aprendizagem autónoma «Criar a sua primeira aplicação de cálculo de rotas com o Azure Maps» no Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Trabalho

[Implemente a sua aplicação](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->