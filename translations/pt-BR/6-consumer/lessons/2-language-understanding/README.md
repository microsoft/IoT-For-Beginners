# Compreender a linguagem

![Uma visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-22.6148ea28500d9e00.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introdução

Na última lição, você converteu fala em texto. Para usar isso na programação de um temporizador inteligente, seu código precisará entender o que foi dito. Você poderia presumir que o usuário falará uma frase fixa, como "Defina um temporizador de 3 minutos", e analisar essa expressão para descobrir a duração do temporizador, mas isso não é muito prático para o usuário. Se alguém dissesse "Defina um temporizador para 3 minutos", você ou eu entenderíamos o que a pessoa quis dizer, mas seu código não: ele esperaria uma frase fixa.

É aqui que entra a compreensão da linguagem: usando modelos de IA para interpretar o texto e retornar os detalhes necessários. Por exemplo, o modelo pode receber tanto "Defina um temporizador de 3 minutos" quanto "Defina um temporizador para 3 minutos" e entender que é necessário um temporizador de 3 minutos.

Nesta lição, você aprenderá sobre modelos de compreensão da linguagem, como criá-los e treiná-los e como usá-los no seu código.

Nesta lição, abordaremos:

* [Compreensão da linguagem](#language-understanding)
* [Criar um modelo de compreensão da linguagem](#create-a-language-understanding-model)
* [Intenções e entidades](#intents-and-entities)
* [Usar o modelo de compreensão da linguagem](#use-the-language-understanding-model)

## Compreensão da linguagem

Os seres humanos usam a linguagem para se comunicar há centenas de milhares de anos. Nós nos comunicamos com palavras, sons ou ações e entendemos o que é dito: tanto o significado das palavras, dos sons ou das ações quanto o contexto. Entendemos sinceridade e sarcasmo, o que permite que as mesmas palavras tenham significados diferentes dependendo do tom de voz.

✅ Pense em algumas conversas que você teve recentemente. Que parte da conversa seria difícil para um computador entender por exigir contexto?

A compreensão da linguagem, também chamada de compreensão da linguagem natural, faz parte de uma área da inteligência artificial chamada processamento de linguagem natural (ou PLN), e trata da compreensão de leitura, buscando entender os detalhes das palavras ou frases. Se você usa um assistente de voz como a Alexa ou a Siri, já usou serviços de compreensão da linguagem. Esses são os serviços de IA que funcionam nos bastidores e convertem "Alexa, toque o álbum mais recente da Taylor Swift" na minha filha dançando pela sala ao som de suas músicas favoritas.

> 💁 Apesar de todos os avanços, os computadores ainda têm um longo caminho a percorrer para realmente entender textos. Quando falamos de compreensão da linguagem por computadores, não estamos nos referindo a nada que se aproxime da comunicação humana; queremos dizer apenas identificar algumas palavras e extrair delas os detalhes principais.

Como seres humanos, entendemos a linguagem sem pensar muito nisso. Se eu pedisse a outra pessoa para "tocar o álbum mais recente da Taylor Swift", ela saberia instintivamente o que eu quis dizer. Para um computador, isso é mais difícil. Ele teria que pegar as palavras, convertidas de fala em texto, e identificar as seguintes informações:

* É preciso tocar música
* A música é da artista Taylor Swift
* A música específica é um álbum inteiro, com várias faixas em sequência
* Taylor Swift tem muitos álbuns, então eles precisam ser ordenados cronologicamente, e o álbum solicitado é o publicado mais recentemente

✅ Pense em outras frases que você já disse ao fazer pedidos, como pedir um café ou pedir a um familiar que passe algo para você. Tente dividi-las nas informações que um computador precisaria extrair para entender a frase.

Os modelos de compreensão da linguagem são modelos de IA treinados para extrair determinados detalhes da linguagem e, em seguida, treinados para tarefas específicas usando aprendizado por transferência, da mesma forma que você treinou um modelo do Custom Vision com um pequeno conjunto de imagens. Você pode pegar um modelo e treiná-lo com o texto que deseja que ele entenda.

## Criar um modelo de compreensão da linguagem

![O logotipo do LUIS](../../../../../translated_images/pt-BR/luis-logo.5cb4f3e88c020ee6.webp)

Você pode criar modelos de compreensão da linguagem usando o LUIS, um serviço de compreensão da linguagem da Microsoft que faz parte dos Serviços Cognitivos.

### Tarefa - criar um recurso de criação

Para usar o LUIS, você precisa criar um recurso de criação.

1. Use o seguinte comando para criar um recurso de criação no seu `smart-timer` grupo de recursos:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pelo local usado ao criar o Grupo de Recursos.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > escolha outra região.

    This will create a free-tier LUIS authoring resource.

### Tarefa - criar um aplicativo de compreensão da linguagem

1. Abra o portal do LUIS em [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) no navegador e entre com a mesma conta que você vem usando no Azure.

1. Siga as instruções da caixa de diálogo para selecionar sua assinatura do Azure e, em seguida, selecione o `smart-timer-luis-authoring` recurso que você acabou de criar.

1. Na lista *Aplicativos de conversa* , selecione o botão **Novo aplicativo** para criar um novo aplicativo. Dê um nome ao novo aplicativo `smart-timer`e defina a *Cultura* para seu idioma.

    > 💁 Há um campo para um recurso de previsão. Você pode criar um segundo recurso apenas para previsões, mas o recurso de criação gratuito permite 1.000 previsões por mês, o que deve ser suficiente para o desenvolvimento; portanto, você pode deixar esse campo em branco.

1. Leia o guia que aparece depois que você cria o aplicativo para entender as etapas necessárias para treinar o modelo de compreensão da linguagem. Feche o guia quando terminar.

## Intenções e entidades

A compreensão da linguagem se baseia em *intenções* e *entidades*. As intenções representam o objetivo das palavras, por exemplo, tocar música, definir um temporizador ou pedir comida. As entidades são aquilo a que a intenção se refere, como o álbum, a duração do temporizador ou o tipo de comida. Cada frase interpretada pelo modelo deve ter pelo menos uma intenção e, opcionalmente, uma ou mais entidades.

Alguns exemplos:

| Frase                                            | Intenção           | Entidades                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Toque o álbum mais recente da Taylor Swift"             | *tocar música*     | *o álbum mais recente da Taylor Swift*         |
| "Defina um temporizador de 3 minutos"                              | *definir um temporizador*    | *3 minutos*                                |
| "Cancele meu temporizador"                                   | *cancelar um temporizador* | Nenhuma                                       |
| "Peça 3 pizzas grandes de abacaxi e uma salada Caesar" | *pedir comida*     | *3 pizzas grandes de abacaxi*, *salada Caesar* |

✅ Nas frases em que você pensou antes, qual seria a intenção e quais seriam as entidades?

Para treinar o LUIS, primeiro você define as entidades. Elas podem ser uma lista fixa de termos ou ser aprendidas a partir do texto. Por exemplo, você poderia fornecer uma lista fixa dos alimentos disponíveis no seu cardápio, com variações (ou sinônimos) de cada palavra, como *berinjela* e *aubergine* como variações de *berinjela*. O LUIS também tem entidades pré-criadas que podem ser usadas, como números e localizações.

Para definir um temporizador, você poderia ter uma entidade que usa as entidades numéricas pré-criadas para o tempo e outra para as unidades, como minutos e segundos. Cada unidade teria várias variações para abranger as formas singular e plural, como minuto e minutos.

Depois de definir as entidades, você cria intenções. O modelo as aprende com base em frases de exemplo fornecidas por você, (conhecidas como enunciados). Por exemplo, para a intenção *definir temporizador* , você poderia fornecer as seguintes frases:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Em seguida, você informa ao LUIS quais partes dessas frases correspondem às entidades:

![A frase “defina um temporizador para 1 minuto e 12 segundos” dividida em entidades](../../../../../translated_images/pt-BR/sentence-as-intent-entities.301401696f992259.webp)

A frase `set a timer for 1 minute and 12 seconds` tem a intenção de `set timer`. Ela também tem 2 entidades, cada uma com 2 valores:

|            | tempo | unidade   |
| ---------- | ---: | ------ |
| 1 minuto   | 1    | minuto |
| 12 segundos | 12   | segundo |

Para treinar um bom modelo, você precisa de vários exemplos de frases diferentes que abranjam as muitas maneiras de alguém pedir a mesma coisa.

> 💁 Como acontece com qualquer modelo de IA, quanto mais dados você usar para treinar e quanto mais precisos forem esses dados, melhor será o modelo.

✅ Pense nas diferentes maneiras de pedir a mesma coisa e ainda esperar que uma pessoa entenda.

### Tarefa - adicionar entidades aos modelos de compreensão da linguagem

Para o temporizador, você precisa adicionar 2 entidades: uma para a unidade de tempo, (minutos ou segundos), e outra para a quantidade de minutos ou segundos.

Você encontra instruções para usar o portal do LUIS na [documentação do Início Rápido: criar seu aplicativo no portal do LUIS, na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. No portal do LUIS, selecione a guia *Entidades* e adicione a entidade pré-criada de *número* selecionando o botão **Adicionar entidade pré-criada** e, em seguida, selecionando *número* na lista.

1. Crie uma nova entidade para a unidade de tempo usando o botão **Criar** . Dê à entidade o nome `time unit` e defina o tipo como *Lista*. Adicione valores para `minute` e `second` à lista de *Valores normalizados* , incluindo as formas singular e plural na lista de *sinônimos* . Pressione `return` depois de adicionar cada sinônimo para incluí-lo na lista.

    | Valor normalizado | Sinônimos        |
    | ---------------- | --------------- |
    | minuto           | minuto, minutos |
    | segundo           | segundo, segundos |

### Tarefa - adicionar intenções aos modelos de compreensão da linguagem

1. Na guia *Intenções* , selecione o botão **Criar** para criar uma nova intenção. Dê a ela o nome `set timer`.

1. Nos exemplos, insira diferentes maneiras de definir um temporizador usando minutos, segundos ou uma combinação de minutos e segundos. Alguns exemplos:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Alterne entre números escritos por extenso e em algarismos para que o modelo aprenda a lidar com ambos.

1. À medida que você insere cada exemplo, o LUIS começa a detectar entidades e sublinha e rotula as que encontrar.

    ![Os exemplos com os números e as unidades de tempo sublinhados pelo LUIS](../../../../../translated_images/pt-BR/luis-intent-examples.25716580b2d2723c.webp)

### Tarefa - treinar e testar o modelo

1. Depois de configurar as entidades e as intenções, você pode treinar o modelo usando o botão **Treinar** no menu superior. Selecione esse botão e o modelo deverá ser treinado em alguns segundos. O botão ficará desativado durante o treinamento e será reativado quando ele terminar.

1. Selecione o botão **Testar** no menu superior para testar o modelo de compreensão da linguagem. Insira um texto como `set a timer for 5 minutes and 4 seconds` e pressione Enter. A frase aparecerá em uma caixa abaixo do campo de texto em que você a digitou, e logo abaixo dela estará a *intenção principal*, ou a intenção detectada com a maior probabilidade. Ela deve ser `set timer`. O nome da intenção será seguido pela probabilidade de ela ter sido identificada corretamente.

1. Selecione a opção **Inspecionar** para ver uma análise detalhada dos resultados. Você verá a intenção com a maior pontuação e sua probabilidade percentual, além de listas das entidades detectadas.

1. Feche o painel *Testar* quando terminar os testes.

### Tarefa - publicar o modelo

Para usar esse modelo no código, você precisa publicá-lo. Ao publicar pelo LUIS, você pode escolher um ambiente de preparo para testes ou um ambiente de produção para uma versão completa. Nesta lição, um ambiente de preparo é suficiente.

1. No portal do LUIS, selecione o botão **Publicar** no menu superior.

1. Verifique se a opção *Slot de preparo* está selecionada e, em seguida, selecione **Concluído**. Você verá uma notificação quando o aplicativo for publicado.

1. Você pode testar isso usando o curl. Para criar o comando curl, são necessários três valores: o ponto de extremidade, a ID do aplicativo (ID do aplicativo) e uma chave de API. Eles podem ser acessados na guia **GERENCIAR** , que pode ser selecionada no menu superior.

    1. Na seção *Configurações* , copie a ID do aplicativo.

    1. Na seção *Recursos do Azure* , selecione *Recurso de criação*, e copie a *Chave primária* e a *URL do ponto de extremidade*

1. Execute o seguinte comando curl no prompt de comando ou terminal:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Substitua `<endpoint url>` pela URL do ponto de extremidade da seção *Recursos do Azure* .‌

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. A saída desta chamada será um documento JSON que detalha a consulta, a intenção principal e uma lista de entidades separadas por tipo.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    O JSON acima foi obtido ao consultar usando `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Usar o modelo de compreensão de linguagem

Depois de publicado, o modelo do LUIS pode ser chamado pelo código. Nas lições anteriores, você usou um Hub IoT para lidar com a comunicação com serviços de nuvem, enviando telemetria e ouvindo comandos. Isso é muito assíncrono: depois que a telemetria é enviada, seu código não aguarda uma resposta e, se o serviço de nuvem estiver indisponível, você não saberá.

Para um temporizador inteligente, queremos uma resposta imediata, para podermos informar ao usuário que um temporizador foi definido ou alertá-lo de que os serviços de nuvem estão indisponíveis. Para isso, nosso dispositivo IoT chamará diretamente um endpoint da Web, em vez de depender de um Hub IoT.

Em vez de chamar o LUIS pelo dispositivo IoT, você pode usar código sem servidor com outro tipo de gatilho: um gatilho HTTP. Isso permite que seu aplicativo de funções receba solicitações REST e responda a elas. Essa função será um endpoint REST que seu dispositivo poderá chamar.

> 💁 Embora seja possível chamar o LUIS diretamente do dispositivo IoT, é melhor usar algo como código sem servidor. Assim, quando você quiser alterar o aplicativo do LUIS chamado, por exemplo, ao treinar um modelo melhor ou um modelo em outro idioma, basta atualizar o código na nuvem, sem precisar implantar novamente o código em potencialmente milhares ou milhões de dispositivos IoT.

### Tarefa - criar um aplicativo de funções sem servidor

1. Crie um aplicativo do Azure Functions chamado `smart-timer-trigger`, e abra-o no VS Code

1. Adicione a este aplicativo um gatilho HTTP chamado `speech-trigger` usando o seguinte comando no terminal do VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Isso criará um gatilho HTTP chamado `text-to-timer`.

1. Teste o gatilho HTTP executando o aplicativo de funções. Quando ele estiver em execução, você verá o endpoint listado na saída:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Teste-o carregando o [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL no navegador.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Tarefa - usar o modelo de compreensão de linguagem

1. O SDK do LUIS está disponível em um pacote Pip. Adicione a seguinte linha ao `requirements.txt` arquivo para adicionar uma dependência desse pacote:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Verifique se o terminal do VS Code está com o ambiente virtual ativado e execute o seguinte comando para instalar os pacotes Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Se ocorrerem erros, talvez seja necessário atualizar o pip com o seguinte comando:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Adicione novas entradas ao `local.settings.json` arquivo para a chave de API, o URL do endpoint e a ID do aplicativo do LUIS, encontrados na guia **MANAGE** do portal do LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Substitua `<endpoint url>` pelo URL do endpoint da seção *Azure Resources* da guia **MANAGE** . Esse será `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Adicione as seguintes instruções de importação ao `__init__.py` arquivo:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Isso importa algumas bibliotecas do sistema, além das bibliotecas necessárias para interagir com o LUIS.

1. Exclua o conteúdo do método `main` e adicione o seguinte código:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Isso carrega os valores que você adicionou ao `local.settings.json` arquivo para o aplicativo do LUIS, cria um objeto de credenciais com sua chave de API e, em seguida, cria um objeto cliente do LUIS para interagir com seu aplicativo do LUIS.

1. Esse gatilho HTTP será chamado passando o texto a ser compreendido como JSON, com o texto em uma propriedade chamada `text`. O código a seguir extrai o valor do corpo da solicitação HTTP e o registra no console. Adicione este código à função `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. As previsões são solicitadas ao LUIS enviando uma solicitação de previsão: um documento JSON que contém o texto a ser previsto. Crie-a com o seguinte código:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Essa solicitação pode então ser enviada ao LUIS, usando o slot de preparo no qual seu aplicativo foi publicado:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. A resposta da previsão contém a intenção principal - a intenção com a maior pontuação de previsão, junto com as entidades. Se a intenção principal for `set timer`, então as entidades poderão ser lidas para obter o tempo necessário para o temporizador:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    As `number` entidades serão um array de números. Por exemplo, se você disser *"Defina um temporizador de quatro minutos e 17 segundos."*, então o array `number` conterá 2 inteiros: 4 e 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Este código também define um contador para o tempo total do temporizador em segundos. Ele será preenchido com os valores das entidades.

1. As entidades não estão vinculadas, mas podemos fazer algumas suposições sobre elas. Elas estarão na ordem em que foram ditas, então a posição no array pode ser usada para determinar qual número corresponde a cada unidade de tempo. Por exemplo:

    * *"Defina um temporizador de 30 segundos"* - isso terá um número, `30`e uma unidade de tempo, `second` portanto, o único número corresponderá à única unidade de tempo.
    * *"Defina um temporizador de 2 minutos e 30 segundos"* - isso terá dois números, `2` e `30`, e duas unidades de tempo, `minute` e `second` portanto, o primeiro número corresponderá à primeira unidade de tempo (2 minutos), e o segundo número, à segunda unidade de tempo (30 segundos).

    O código a seguir obtém a quantidade de itens nas entidades de número e usa esse valor para extrair o primeiro item de cada array, depois o segundo e assim por diante. Adicione-o dentro do bloco `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Para *"Defina um temporizador de quatro minutos e 17 segundos."*, isso fará um loop duas vezes, gerando os seguintes valores:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Dentro desse loop, use o número e a unidade de tempo para calcular o tempo total do temporizador, adicionando 60 segundos para cada minuto e o número de segundos correspondente aos segundos.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Fora desse loop pelas entidades, registre o tempo total do temporizador:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. O número de segundos precisa ser retornado pela função como uma resposta HTTP. No final do bloco `if` , adicione o seguinte:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Esse código cria um payload com o número total de segundos do temporizador, converte-o em uma string JSON e o retorna como resultado HTTP com o código de status 200, que significa que a chamada foi bem-sucedida.

1. Por fim, fora do bloco `if` , trate o caso em que a intenção não foi reconhecida, retornando um código de erro:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 é o código de status para *não encontrado*.

1. Execute o aplicativo de funções e teste-o usando curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Substitua `<text>` pelo texto da sua solicitação, por exemplo `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    A chamada do curl retornará o seguinte:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    O número de segundos do temporizador está no valor `"seconds"` .

> 💁 Você pode encontrar este código na pasta [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Tarefa - disponibilizar sua função para o dispositivo IoT

1. Para que seu dispositivo IoT chame seu endpoint REST, ele precisará saber o URL. Quando você o acessou anteriormente, usou `localhost`, que é um atalho para acessar endpoints REST na sua máquina local. Para permitir que seu dispositivo IoT o acesse, você precisa publicar na nuvem ou obter seu endereço IP para acessá-lo localmente.

    > ⚠️ Se estiver usando um Wio Terminal, é mais fácil executar o aplicativo de funções localmente, pois há dependências de bibliotecas que impedem a implantação do aplicativo de funções da mesma forma que você fez anteriormente. Execute o aplicativo de funções localmente e acesse-o pelo endereço IP do seu computador. Se quiser implantá-lo na nuvem, uma lição posterior explicará como fazer isso.

    * Publique o aplicativo do Functions: siga as instruções das lições anteriores para publicar seu aplicativo de funções na nuvem. Depois de publicado, o URL será `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, onde `<APP_NAME>` será o nome do seu aplicativo de funções. Lembre-se também de publicar as configurações locais.

      Por padrão, os gatilhos HTTP são protegidos por uma chave do aplicativo de funções. Para obter essa chave, execute o seguinte comando:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Copie o valor da entrada `default` do arquivo `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Essa chave precisará ser adicionada como um parâmetro de consulta ao URL, portanto, o URL final será `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, onde `<APP_NAME>` será o nome do seu aplicativo de funções e  `<FUNCTION_KEY>` será a chave de função padrão.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Teste o endpoint acessando-o com curl.

---

## 🚀 Desafio

Há muitas maneiras de solicitar a mesma coisa, como definir um temporizador. Pense em diferentes maneiras de fazer isso e use-as como exemplos no seu aplicativo LUIS. Teste essas opções para ver como seu modelo consegue lidar com várias maneiras de solicitar um temporizador.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Revisão e estudo individual

* Saiba mais sobre o LUIS e seus recursos na página de [Compreensão de Linguagem (LUIS) da documentação do Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Saiba mais sobre compreensão de linguagem na [página de compreensão de linguagem natural da Wikipédia](https://wikipedia.org/wiki/Natural-language_understanding)
* Saiba mais sobre gatilhos HTTP na [documentação de gatilhos HTTP do Azure Functions no Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Tarefa

[Cancelar o temporizador](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->