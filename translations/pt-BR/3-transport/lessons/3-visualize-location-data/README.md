# Visualizar dados de localização

![Uma visão geral ilustrada desta lição](../../../../../translated_images/pt-BR/lesson-13.a259db1485021be7.webp)

> Ilustração de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral do Azure Maps com IoT, um serviço que será abordado nesta lição.

[![Azure Maps - a plataforma corporativa de localização do Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Clique na imagem acima para assistir ao vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Introdução

Na última lição, você aprendeu a obter dados de GPS dos sensores e salvá-los na nuvem em um contêiner de armazenamento usando código sem servidor. Agora, você vai descobrir como visualizar esses pontos em um mapa do Azure. Você aprenderá a criar um mapa em uma página da Web, conhecerá o formato de dados GeoJSON e verá como usá-lo para plotar todos os pontos de GPS capturados no mapa.

Nesta lição, abordaremos:

* [O que é visualização de dados](#what-is-data-visualization)
* [Serviços de mapas](#map-services)
* [Criar um recurso do Azure Maps](#create-an-azure-maps-resource)
* [Exibir um mapa em uma página da Web](#show-a-map-on-a-web-page)
* [O formato GeoJSON](#the-geojson-format)
* [Plotar dados de GPS em um mapa usando GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Esta lição envolve uma pequena quantidade de HTML e JavaScript. Se quiser saber mais sobre desenvolvimento para a Web usando HTML e JavaScript, confira [Desenvolvimento para a Web para iniciantes](https://github.com/microsoft/Web-Dev-For-Beginners).

## O que é visualização de dados

Como o nome sugere, a visualização de dados consiste em representar os dados visualmente de maneiras que facilitem a compreensão por parte das pessoas. Geralmente, ela é associada a tabelas e gráficos, mas qualquer forma de representação pictórica que ajude as pessoas não só a compreender melhor os dados, mas também a tomar decisões, pode ser considerada uma visualização.

Um exemplo simples: no projeto da fazenda, você capturou as leituras de umidade do solo. Uma tabela com os dados de umidade do solo capturados a cada hora em 1º de junho de 2021 poderia ser semelhante à seguinte:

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

Para uma pessoa, pode ser difícil entender esses dados. É uma parede de números sem significado. Como primeiro passo para visualizar esses dados, eles podem ser plotados em um gráfico de linhas:

![Um gráfico de linhas dos dados acima](../../../../../translated_images/pt-BR/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

É possível aprimorar ainda mais o gráfico adicionando uma linha que indique quando o sistema de irrigação automatizado foi ligado, ao atingir uma leitura de umidade do solo de 450:

![Um gráfico de linhas da umidade do solo com uma linha em 450](../../../../../translated_images/pt-BR/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Este gráfico mostra rapidamente não apenas quais eram os níveis de umidade do solo, mas também os pontos em que o sistema de irrigação foi ligado.

Os gráficos não são a única ferramenta para visualizar dados. Dispositivos IoT que monitoram o clima podem ter aplicativos da Web ou para dispositivos móveis que representam as condições climáticas com símbolos, como uma nuvem para dias nublados, uma nuvem com chuva para dias chuvosos e assim por diante. Há muitas maneiras de visualizar dados: algumas mais sérias, outras mais divertidas.

✅ Pense em maneiras como você já viu dados serem visualizados. Quais métodos foram mais claros e permitiram que você tomasse decisões mais rapidamente?

As melhores visualizações permitem que as pessoas tomem decisões rapidamente. Por exemplo, é difícil interpretar uma parede de medidores que mostram todo tipo de leitura de máquinas industriais, mas uma luz vermelha piscante quando algo dá errado permite que uma pessoa tome uma decisão. Às vezes, a melhor visualização é uma luz piscante!

Ao trabalhar com dados de GPS, a visualização mais clara pode ser plotar os dados em um mapa. Por exemplo, um mapa que mostre caminhões de entrega pode ajudar os funcionários de uma unidade de processamento a saber quando os caminhões chegarão. Se o mapa mostrar mais do que apenas imagens dos caminhões em suas localizações atuais e também der uma ideia do conteúdo de cada caminhão, os funcionários da unidade poderão se planejar adequadamente: se virem um caminhão refrigerado nas proximidades, saberão que devem preparar espaço em uma geladeira.

## Serviços de mapas

Trabalhar com mapas é uma atividade interessante, e há muitas opções, como Bing Maps, Leaflet, Open Street Maps e Google Maps. Nesta lição, você aprenderá sobre [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) e como ele pode exibir seus dados de GPS.

![O logotipo do Azure Maps](../../../../../translated_images/pt-BR/azure-maps-logo.35d01dcfbd81fe61.webp)

O Azure Maps é “uma coleção de serviços geoespaciais e SDKs que usam dados cartográficos atualizados para fornecer contexto geográfico a aplicativos da Web e para dispositivos móveis”. Os desenvolvedores recebem ferramentas para criar mapas interativos e atraentes, capazes de oferecer rotas recomendadas com base no trânsito, informações sobre incidentes de trânsito, navegação em ambientes internos, recursos de pesquisa, informações de elevação, serviços meteorológicos e muito mais.

✅ Experimente alguns [exemplos de código de mapeamento](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Você pode exibir mapas como uma tela em branco, mapas em blocos, imagens de satélite, imagens de satélite com ruas sobrepostas, vários tipos de mapas em escala de cinza, mapas com relevo sombreado para mostrar a elevação, mapas com visualização noturna e mapas de alto contraste. Você pode obter atualizações em tempo real nos mapas integrando-os ao [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Você pode controlar o comportamento e a aparência dos mapas habilitando vários controles para que eles reajam a eventos como pinçar, arrastar e clicar. Para controlar a aparência do mapa, você pode adicionar camadas com círculos, linhas, polígonos, mapas de calor e muito mais. O estilo de mapa implementado depende da sua escolha de SDK.

Você pode acessar as APIs do Azure Maps usando a [API REST](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), o [SDK da Web](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), ou, se estiver criando um aplicativo para dispositivos móveis, o [SDK para Android](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Nesta lição, você usará o SDK da Web para desenhar um mapa e exibir o trajeto da localização GPS do seu sensor.

## Criar um recurso do Azure Maps

O primeiro passo é criar uma conta do Azure Maps.

### Tarefa - criar um recurso do Azure Maps

1. Execute o seguinte comando no Terminal ou no Prompt de Comando para criar um recurso do Azure Maps no seu `gps-sensor` grupo de recursos:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Isso criará um recurso do Azure Maps chamado `gps-sensor`. O tipo de preço usado é `S1`, um tipo pago que inclui vários recursos, mas oferece uma quantidade generosa de chamadas gratuitas.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Você precisará de uma chave de API para o recurso de mapas. Use o seguinte comando para obter essa chave:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Copie o `PrimaryKey` valor.

## Exibir um mapa em uma página da Web

Agora, você pode dar o próximo passo, que é exibir o mapa em uma página da Web. Usaremos apenas um `html` arquivo para seu pequeno aplicativo da Web; lembre-se de que, em um ambiente de produção ou de equipe, seu aplicativo da Web provavelmente terá mais componentes!

### Tarefa - exibir um mapa em uma página da Web

1. Crie um arquivo chamado index.html em uma pasta em algum lugar do seu computador. Adicione marcação HTML para exibir um mapa:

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

    O mapa será carregado no `myMap` `div`. Alguns estilos permitem que ele ocupe toda a largura e altura da página.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Abaixo da tag de abertura `<head>` adicione uma folha de estilos externa para controlar a exibição do mapa e um script externo do SDK da Web para gerenciar seu comportamento:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Esta folha de estilos contém as configurações da aparência do mapa, e o arquivo de script contém o código para carregá-lo. Adicionar esse código é semelhante a incluir arquivos de cabeçalho em C++ ou importar módulos em Python.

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

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/pt-BR/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Uma maneira melhor de trabalhar com aplicativos da Web localmente é instalar o [http-server](https://www.npmjs.com/package/http-server). Você precisará do [node.js](https://nodejs.org/) e do [npm](https://www.npmjs.com/) instalados antes de usar essa ferramenta. Depois que essas ferramentas estiverem instaladas, você poderá navegar até o local do seu `index.html` arquivo e digitar `http-server`. O aplicativo da Web será aberto em um servidor Web local [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## O formato GeoJSON

Agora que você configurou seu aplicativo da Web e o mapa está sendo exibido, precisa extrair os dados de GPS da sua conta de armazenamento e exibi-los em uma camada de marcadores sobre o mapa. Antes de fazer isso, vamos conhecer o formato [GeoJSON](https://wikipedia.org/wiki/GeoJSON) exigido pelo Azure Maps.

[GeoJSON](https://geojson.org/) é uma especificação JSON de padrão aberto, com formatação especial para lidar com dados geográficos. Você pode conhecê-la testando dados de exemplo usando o [geojson.io](https://geojson.io), que também é uma ferramenta útil para depurar arquivos GeoJSON.

Os dados GeoJSON de exemplo são semelhantes a estes:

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

É particularmente interessante observar como os dados são aninhados como um `Feature` dentro de um `FeatureCollection`. Dentro desse objeto, é possível encontrar `geometry` com o `coordinates` indicando a latitude e a longitude.

✅ Ao criar seu GeoJSON, preste atenção à ordem de `latitude` e `longitude` no objeto, ou seus pontos não aparecerão nos locais corretos! O GeoJSON espera que os dados dos pontos estejam na ordem `lon,lat` e não na ordem `lat,lon`.

`Geometry` pode ter diferentes tipos, como um ponto único ou um polígono. Neste exemplo, trata-se de um ponto com duas coordenadas especificadas: a longitude e a latitude.

✅ O Azure Maps oferece suporte ao GeoJSON padrão e a alguns [recursos aprimorados](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) incluindo a capacidade de desenhar círculos e outras geometrias.

## Plotar dados de GPS em um mapa usando GeoJSON

Agora você está pronto para consumir os dados do armazenamento que configurou na lição anterior. Como lembrete, eles estão armazenados em vários arquivos no armazenamento de blobs, então você precisará recuperar os arquivos e analisá-los para que o Azure Maps possa usar os dados.

### Tarefa - configurar o armazenamento para ser acessado de uma página da Web

Se você fizer uma chamada ao seu armazenamento para buscar os dados, talvez se surpreenda ao ver erros no console do navegador. Isso acontece porque é preciso definir permissões para [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) nesse armazenamento para permitir que aplicativos Web externos leiam seus dados.

> 🎓 CORS significa "Compartilhamento de recursos entre origens" e geralmente precisa ser configurado explicitamente no Azure por motivos de segurança. Isso impede que sites não autorizados acessem seus dados.

1. Execute o seguinte comando para habilitar o CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Substitua `<storage_name>` pelo nome da sua conta de armazenamento. Substitua `<key1>` pela chave da sua conta de armazenamento.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Tarefa - carregar os dados de GPS do armazenamento

1. Substitua todo o conteúdo da `init` função pelo código a seguir:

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

    Substitua `<storage_name>` pelo nome da sua conta de armazenamento. Substitua `<subscription_key>` pela chave de API da sua conta do Azure Maps.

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

    Essa função é chamada pela rotina de busca para percorrer os dados JSON e convertê-los em coordenadas de longitude e latitude no formato GeoJSON.
    Depois de analisados, os dados são definidos como parte de um GeoJSON `Feature`. O mapa será inicializado e pequenas bolhas aparecerão ao longo do trajeto representado pelos dados:

1. Carregue a página HTML no navegador. Ela carregará o mapa, buscará todos os dados de GPS do armazenamento e os exibirá no mapa.

    ![Um mapa do parque estadual Saint Edward, perto de Seattle, com círculos mostrando um caminho ao redor da borda do parque](../../../../../translated_images/pt-BR/map-path.896832e72dc696ff.webp)

> 💁 Você encontra esse código na pasta [de código](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Desafio

É bom poder exibir dados estáticos em um mapa como marcadores. Você consegue aprimorar este aplicativo Web para adicionar animação e mostrar o trajeto dos marcadores ao longo do tempo, usando os arquivos JSON com carimbos de data e hora? Aqui estão [alguns exemplos](https://azuremapscodesamples.azurewebsites.net/) de como usar animação em mapas.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Revisão e estudo individual

O Azure Maps é particularmente útil para trabalhar com dispositivos IoT.

* Pesquise alguns dos usos na [documentação do Azure Maps no Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Aprofunde seus conhecimentos sobre criação de mapas e pontos de referência com o módulo de aprendizado autoguiado [Crie seu primeiro aplicativo de planejamento de rotas com o Azure Maps, no Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Tarefa

[Implante seu aplicativo](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->