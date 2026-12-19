# Compreender a linguagem

![Uma visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-22.6148ea28500d9e00.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introdução

Na última lição, converteu fala em texto. Para que este texto possa ser utilizado para programar um temporizador inteligente, o seu código terá de compreender o que foi dito. Poderia partir do princípio de que o utilizador irá dizer uma frase fixa, como «Definir um temporizador de 3 minutos», e analisar essa expressão para determinar a duração do temporizador, mas isso não é muito intuitivo. Se um utilizador disser «Definir um temporizador para 3 minutos», tanto eu como você perceberíamos o que quer dizer, mas o seu código não; estaria à espera de uma frase fixa.

É aqui que entra a compreensão da linguagem, que utiliza modelos de IA para interpretar texto e devolver os detalhes necessários. Por exemplo, consegue interpretar tanto «Definir um temporizador de 3 minutos» como «Definir um temporizador para 3 minutos» e compreender que é necessário um temporizador de 3 minutos.

Nesta lição, irá aprender sobre modelos de compreensão da linguagem, como os criar e treinar e como utilizá-los a partir do seu código.

Nesta lição, iremos abordar:

* [Compreensão da linguagem](#language-understanding)
* [Criar um modelo de compreensão da linguagem](#create-a-language-understanding-model)
* [Intenções e entidades](#intents-and-entities)
* [Utilizar o modelo de compreensão da linguagem](#use-the-language-understanding-model)

## Compreensão da linguagem

Os seres humanos utilizam a linguagem para comunicar há centenas de milhares de anos. Comunicamos com palavras, sons ou ações e compreendemos o que é dito, tanto o significado das palavras, dos sons ou das ações, como o respetivo contexto. Compreendemos a sinceridade e o sarcasmo, o que permite que as mesmas palavras tenham significados diferentes consoante o tom de voz.

✅ Pense em algumas conversas que teve recentemente. Que partes da conversa seriam difíceis de compreender para um computador por dependerem do contexto?

A compreensão da linguagem, também designada por compreensão da linguagem natural, faz parte de um ramo da inteligência artificial denominado processamento de linguagem natural (ou NLP), e ocupa-se da compreensão da leitura, procurando compreender os detalhes das palavras ou frases. Se utiliza um assistente de voz como a Alexa ou a Siri, já utilizou serviços de compreensão da linguagem. Estes são os serviços de IA que funcionam em segundo plano e convertem «Alexa, reproduz o álbum mais recente da Taylor Swift» na minha filha a dançar pela sala ao som das suas músicas favoritas.

> 💁 Apesar de todos os seus avanços, os computadores ainda têm um longo caminho a percorrer até conseguirem compreender verdadeiramente o texto. Quando nos referimos à compreensão da linguagem por computadores, não queremos dizer algo que se aproxime sequer da comunicação humana; queremos dizer que se recebem algumas palavras e se extraem delas os principais detalhes.

Enquanto seres humanos, compreendemos a linguagem sem pensar muito nisso. Se pedisse a outra pessoa para «reproduzir o álbum mais recente da Taylor Swift», ela perceberia instintivamente o que eu queria dizer. Para um computador, isto é mais difícil. Teria de analisar as palavras, convertidas de fala em texto, e determinar as seguintes informações:

* É necessário reproduzir música
* A música é da artista Taylor Swift
* A música em questão é um álbum completo, com várias faixas por ordem
* A Taylor Swift tem muitos álbuns, pelo que é necessário ordená-los cronologicamente e selecionar o mais recentemente publicado

✅ Pense em algumas outras frases que tenha dito ao fazer pedidos, como pedir um café ou pedir a um familiar que lhe passe algo. Tente dividi-las nas informações que um computador teria de extrair para compreender a frase.

Os modelos de compreensão da linguagem são modelos de IA treinados para extrair determinados detalhes da linguagem e, em seguida, treinados para tarefas específicas através da aprendizagem por transferência, tal como treinou um modelo Custom Vision utilizando um pequeno conjunto de imagens. Pode utilizar um modelo e, em seguida, treiná-lo com o texto que pretende que compreenda.

## Criar um modelo de compreensão da linguagem

![O logótipo do LUIS](../../../../../translated_images/pt-PT/luis-logo.5cb4f3e88c020ee6.webp)

Pode criar modelos de compreensão da linguagem com o LUIS, um serviço de compreensão da linguagem da Microsoft que faz parte dos Cognitive Services.

### Tarefa – criar um recurso de criação

Para utilizar o LUIS, tem de criar um recurso de criação.

1. Utilize o seguinte comando para criar um recurso de criação no seu `smart-timer` grupo de recursos:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização que utilizou ao criar o grupo de recursos.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > escolha outra região.

    This will create a free-tier LUIS authoring resource.

### Tarefa – criar uma aplicação de compreensão da linguagem

1. Abra o portal do LUIS em [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) no browser e inicie sessão com a mesma conta que tem utilizado para o Azure.

1. Siga as instruções da caixa de diálogo para selecionar a sua subscrição do Azure e, em seguida, selecione o `smart-timer-luis-authoring` recurso que acabou de criar.

1. Na lista *Aplicações de conversação* , selecione o botão **Nova aplicação** para criar uma nova aplicação. Dê à nova aplicação o nome `smart-timer`e defina a *Culture* para o seu idioma.

    > 💁 Existe um campo para um recurso de previsão. Pode criar um segundo recurso apenas para previsões, mas o recurso de criação gratuito permite 1000 previsões por mês, o que deverá ser suficiente para o desenvolvimento; por isso, pode deixar este campo em branco.

1. Leia o guia que aparece depois de criar a aplicação para compreender as etapas necessárias para treinar o modelo de compreensão da linguagem. Quando terminar, feche o guia.

## Intenções e entidades

A compreensão da linguagem baseia-se em *intenções* e *entidades*. As intenções correspondem ao objetivo das palavras, por exemplo, reproduzir música, definir um temporizador ou pedir comida. As entidades correspondem àquilo a que a intenção se refere, como o álbum, a duração do temporizador ou o tipo de comida. Cada frase interpretada pelo modelo deve ter pelo menos uma intenção e, opcionalmente, uma ou mais entidades.

Alguns exemplos:

| Frase                                            | Intenção           | Entidades                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| «Reproduz o álbum mais recente da Taylor Swift»             | *reproduzir música*     | *o álbum mais recente da Taylor Swift*         |
| «Definir um temporizador de 3 minutos»                              | *definir um temporizador*    | *3 minutos*                                |
| «Cancelar o meu temporizador»                                   | *cancelar um temporizador* | Nenhuma                                       |
| «Pedir 3 pizzas grandes de ananás e uma salada Caesar» | *pedir comida*     | *3 pizzas grandes de ananás*, *salada Caesar* |

✅ Nas frases em que pensou anteriormente, qual seria a intenção e que entidades estariam presentes?

Para treinar o LUIS, primeiro define as entidades. Estas podem ser uma lista fixa de termos ou ser aprendidas a partir do texto. Por exemplo, poderia fornecer uma lista fixa dos alimentos disponíveis no seu menu, com variantes (ou sinónimos) de cada palavra, como *beringela* e *aubergine* como variantes de *aubergine*. O LUIS também inclui entidades pré-criadas que podem ser utilizadas, como números e localizações.

Para definir um temporizador, poderia utilizar uma entidade com as entidades numéricas pré-criadas para a duração e outra para as unidades, como minutos e segundos. Cada unidade teria várias variantes para abranger as formas singular e plural, como minuto e minutos.

Depois de definir as entidades, cria intenções. O modelo aprende-as com base em frases de exemplo que fornece (conhecidas como enunciados). Por exemplo, para uma intenção de *definir temporizador* , poderia fornecer as seguintes frases:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Em seguida, indica ao LUIS que partes destas frases correspondem às entidades:

![A frase «definir um temporizador para 1 minuto e 12 segundos», dividida em entidades](../../../../../translated_images/pt-PT/sentence-as-intent-entities.301401696f992259.webp)

A frase `set a timer for 1 minute and 12 seconds` tem a intenção de `set timer`. Também tem 2 entidades, cada uma com 2 valores:

|            | duração | unidade   |
| ---------- | ---: | ------ |
| 1 minuto   | 1    | minuto |
| 12 segundos | 12   | segundo |

Para treinar um bom modelo, precisa de vários exemplos de frases diferentes que abranjam as muitas formas de pedir a mesma coisa.

> 💁 Tal como acontece com qualquer modelo de IA, quanto mais dados utilizar para o treino e quanto mais precisos forem, melhor será o modelo.

✅ Pense nas diferentes formas de pedir a mesma coisa e que espera que uma pessoa compreenda.

### Tarefa – adicionar entidades aos modelos de compreensão da linguagem

Para o temporizador, tem de adicionar 2 entidades: uma para a unidade de tempo (minutos ou segundos)e outra para o número de minutos ou segundos.

Pode encontrar instruções sobre como utilizar o portal do LUIS na documentação [Início rápido: Criar a sua aplicação no portal do LUIS, em Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. No portal do LUIS, selecione o separador *Entidades* e adicione a entidade pré-criada de *número* selecionando o botão **Adicionar entidade pré-criada** e, em seguida, selecionando *número* na lista.

1. Crie uma nova entidade para a unidade de tempo utilizando o botão **Criar** . Dê à entidade o nome `time unit` e defina o tipo como *Lista*. Adicione valores para `minute` e `second` à lista de *valores normalizados* , adicionando as formas singular e plural à lista de *sinónimos* . Prima `return` depois de adicionar cada sinónimo para o incluir na lista.

    | Valor normalizado | Sinónimos        |
    | ---------------- | --------------- |
    | minuto           | minuto, minutos |
    | segundo           | segundo, segundos |

### Tarefa – adicionar intenções aos modelos de compreensão da linguagem

1. No separador *Intenções* , selecione o botão **Criar** para criar uma nova intenção. Dê-lhe o nome `set timer`.

1. Nos exemplos, introduza diferentes formas de definir um temporizador, utilizando minutos, segundos ou uma combinação de minutos e segundos. Por exemplo:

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

    Alterne entre números escritos por extenso e algarismos para que o modelo aprenda a lidar com ambas as formas.

1. À medida que introduz cada exemplo, o LUIS começa a detetar entidades e sublinha e identifica as que encontra.

    ![Os exemplos com os números e as unidades de tempo sublinhados pelo LUIS](../../../../../translated_images/pt-PT/luis-intent-examples.25716580b2d2723c.webp)

### Tarefa – treinar e testar o modelo

1. Depois de configurar as entidades e as intenções, pode treinar o modelo utilizando o botão **Treinar** no menu superior. Selecione este botão e o modelo deverá ser treinado em poucos segundos. O botão ficará desativado durante o treino e será novamente ativado quando este terminar.

1. Selecione o botão **Testar** no menu superior para testar o modelo de compreensão da linguagem. Introduza texto como `set a timer for 5 minutes and 4 seconds` e prima Enter. A frase aparecerá numa caixa por baixo da caixa de texto onde a introduziu e, por baixo dessa caixa, estará a *intenção principal*, ou seja, a intenção detetada com a maior probabilidade. Esta deverá ser `set timer`. O nome da intenção será seguido da probabilidade de a intenção detetada estar correta.

1. Selecione a opção **Inspecionar** para ver uma análise detalhada dos resultados. Verá a intenção com a pontuação mais elevada e a respetiva probabilidade percentual, bem como listas das entidades detetadas.

1. Feche o painel *Testar* quando terminar os testes.

### Tarefa – publicar o modelo

Para utilizar este modelo a partir do código, tem de o publicar. Ao publicar a partir do LUIS, pode publicar num ambiente de preparação para testes ou num ambiente de produção para uma versão final. Nesta lição, um ambiente de preparação é suficiente.

1. No portal do LUIS, selecione o botão **Publicar** no menu superior.

1. Certifique-se de que está selecionado *Ambiente de preparação* e, em seguida, selecione **Concluído**. Será apresentada uma notificação quando a aplicação for publicada.

1. Pode testar isto com o curl. Para criar o comando curl, precisa de três valores: o ponto final, o ID da aplicação (ID da aplicação) e uma chave de API. Pode aceder-lhes no separador **GERIR** , que pode selecionar no menu superior.

    1. Na secção *Definições* , copie o ID da aplicação

    1. Na secção *Recursos do Azure* , selecione *Recurso de criação*, e copie a *Chave primária* e o *URL do ponto final*

1. Execute o seguinte comando curl na linha de comandos ou no terminal:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Substitua `<endpoint url>` pelo URL do ponto final da secção *Recursos do Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. A saída desta chamada será um documento JSON que detalha a consulta, a intenção principal e uma lista de entidades discriminadas por tipo.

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

    O JSON acima resultou da consulta com `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Utilizar o modelo de compreensão da linguagem

Depois de publicado, o modelo LUIS pode ser chamado a partir do código. Nas lições anteriores, utilizou um Hub IoT para gerir a comunicação com serviços na cloud, enviando telemetria e à escuta de comandos. Isto é muito assíncrono: depois de a telemetria ser enviada, o código não aguarda uma resposta e, se o serviço na cloud estiver indisponível, não saberá.

Para um temporizador inteligente, queremos uma resposta imediata, para podermos informar o utilizador de que o temporizador está definido ou avisá-lo de que os serviços na cloud estão indisponíveis. Para tal, o nosso dispositivo IoT chamará diretamente um ponto final Web, em vez de depender de um Hub IoT.

Em vez de chamar o LUIS a partir do dispositivo IoT, pode utilizar código sem servidor com outro tipo de acionador: um acionador HTTP. Isto permite à aplicação de funções escutar pedidos REST e responder-lhes. Esta função será um ponto final REST que o dispositivo poderá chamar.

> 💁 Embora possa chamar o LUIS diretamente a partir do dispositivo IoT, é melhor utilizar algo como código sem servidor. Assim, quando quiser alterar a aplicação LUIS que chama, por exemplo, quando treinar um modelo melhor ou um modelo noutra língua, só terá de atualizar o código na cloud, em vez de voltar a implementar o código em potencialmente milhares ou milhões de dispositivos IoT.

### Tarefa - criar uma aplicação de funções sem servidor

1. Crie uma aplicação do Azure Functions chamada `smart-timer-trigger`, e abra-a no VS Code

1. Adicione a esta aplicação um acionador HTTP chamado `speech-trigger` utilizando o seguinte comando no terminal do VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Isto irá criar um acionador HTTP chamado `text-to-timer`.

1. Teste o acionador HTTP executando a aplicação de funções. Quando estiver em execução, verá o ponto final listado na saída:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Teste-o carregando o [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL no seu browser.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Tarefa - utilizar o modelo de compreensão da linguagem

1. O SDK do LUIS está disponível através de um pacote Pip. Adicione a seguinte linha ao `requirements.txt` ficheiro para adicionar uma dependência deste pacote:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Certifique-se de que o ambiente virtual está ativado no terminal do VS Code e execute o seguinte comando para instalar os pacotes Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Se receber erros, poderá ter de atualizar o pip com o seguinte comando:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Adicione novas entradas ao `local.settings.json` ficheiro para a chave da API do LUIS, o URL do ponto final e o ID da aplicação, disponíveis no separador **GERIR** do portal LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Substitua `<endpoint url>` pelo URL do ponto final da secção *Recursos do Azure* do separador **GERIR** Será `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Adicione as seguintes importações ao `__init__.py` ficheiro:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Isto importa algumas bibliotecas do sistema, bem como as bibliotecas para interagir com o LUIS.

1. Elimine o conteúdo do `main` método e adicione o seguinte código:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Isto carrega os valores que adicionou ao `local.settings.json` ficheiro para a sua aplicação LUIS, cria um objeto de credenciais com a sua chave da API e, em seguida, cria um objeto cliente do LUIS para interagir com a sua aplicação LUIS.

1. Este acionador HTTP será chamado com o texto a compreender transmitido como JSON, no qual o texto estará numa propriedade chamada `text`. O código seguinte extrai o valor do corpo do pedido HTTP e regista-o na consola. Adicione este código à função `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. As previsões são pedidas ao LUIS através do envio de um pedido de previsão — um documento JSON que contém o texto a prever. Crie-o com o seguinte código:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Este pedido pode então ser enviado ao LUIS, utilizando o ambiente de teste onde a sua aplicação foi publicada:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. A resposta da previsão contém a intenção principal — a intenção com a pontuação de previsão mais elevada — juntamente com as entidades. Se a intenção principal for `set timer`, então as entidades podem ser lidas para obter o tempo necessário para o temporizador:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    As `number` entidades serão um conjunto de números. Por exemplo, se disser *"Definir um temporizador de quatro minutos e 17 segundos."*, então o conjunto `number` conterá 2 números inteiros: 4 e 17.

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

    Este código também define uma variável para o tempo total do temporizador, em segundos. O seu valor será preenchido com os valores das entidades.

1. As entidades não estão associadas entre si, mas podemos fazer algumas suposições sobre elas. Surgirão pela ordem em que foram ditas, pelo que a posição no conjunto pode ser utilizada para determinar que número corresponde a que unidade de tempo. Por exemplo:

    * *"Definir um temporizador de 30 segundos"* — terá um número, `30`, e uma unidade de tempo, `second` pelo que o único número corresponderá à única unidade de tempo.
    * *"Definir um temporizador de 2 minutos e 30 segundos"* — terá dois números, `2` e `30`, e duas unidades de tempo, `minute` e `second` pelo que o primeiro número corresponderá à primeira unidade de tempo (2 minutos), e o segundo número à segunda unidade de tempo (30 segundos).

    O código seguinte obtém o número de itens nas entidades numéricas e utiliza esse valor para extrair o primeiro item de cada conjunto, depois o segundo e assim sucessivamente. Adicione-o dentro do bloco `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Para *"Definir um temporizador de quatro minutos e 17 segundos."*, o ciclo será executado duas vezes, produzindo os seguintes valores:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Dentro deste ciclo, utilize o número e a unidade de tempo para calcular o tempo total do temporizador, somando 60 segundos por cada minuto e o número de segundos correspondente aos segundos.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Fora deste ciclo pelas entidades, registe o tempo total do temporizador:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. O número de segundos tem de ser devolvido pela função como uma resposta HTTP. No final do bloco `if` , adicione o seguinte:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Este código cria um payload que contém o número total de segundos do temporizador, converte-o numa cadeia JSON e devolve-o como resultado HTTP com o código de estado 200, que significa que a chamada foi bem-sucedida.

1. Por fim, fora do bloco `if` , trate o caso em que a intenção não foi reconhecida, devolvendo um código de erro:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 é o código de estado para *não encontrado*.

1. Execute a aplicação de funções e teste-a com curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Substitua `<text>` pelo texto do seu pedido, por exemplo `set a 2 minutes 27 second timer`.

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

    A chamada a curl devolverá o seguinte:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    O número de segundos do temporizador está no valor `"seconds"` .

> 💁 Pode encontrar este código na pasta [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Tarefa - disponibilizar a função ao dispositivo IoT

1. Para que o dispositivo IoT possa chamar o seu ponto final REST, terá de saber o URL. Quando o acedeu anteriormente, utilizou `localhost`, que é um atalho para aceder a pontos finais REST na sua máquina local. Para permitir que o dispositivo IoT lhe aceda, terá de publicar na cloud ou obter o seu endereço IP para aceder localmente.

    > ⚠️ Se estiver a utilizar um Wio Terminal, é mais fácil executar a aplicação de funções localmente, pois existe uma dependência de bibliotecas que impede a implementação da aplicação de funções da mesma forma que fez anteriormente. Execute a aplicação de funções localmente e aceda-lhe através do endereço IP do seu computador. Se quiser implementá-la na cloud, serão fornecidas informações sobre como o fazer numa lição posterior.

    * Publique a aplicação Functions — siga as instruções das lições anteriores para publicar a aplicação de funções na cloud. Depois de publicada, o URL será `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, em que `<APP_NAME>` será o nome da sua aplicação de funções. Certifique-se também de que publica as definições locais.

      Por predefinição, os acionadores HTTP estão protegidos por uma chave da aplicação de funções. Para obter esta chave, execute o seguinte comando:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Copie o valor da entrada `default` da secção `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Esta chave tem de ser adicionada como parâmetro de consulta ao URL, pelo que o URL final será `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, em que `<APP_NAME>` será o nome da sua aplicação de funções e  `<FUNCTION_KEY>` será a chave de função predefinida.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Teste o endpoint acedendo-lhe com o curl.

---

## 🚀 Desafio

Existem muitas formas de pedir a mesma coisa, como definir um temporizador. Pense em diferentes formas de o fazer e use-as como exemplos na sua aplicação LUIS. Teste-as para ver até que ponto o seu modelo consegue lidar com várias formas de pedir um temporizador.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Revisão e estudo autónomo

* Leia mais sobre o LUIS e as suas capacidades na [Compreensão de linguagem (LUIS) página de documentação nos Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Leia mais sobre compreensão da linguagem na [página sobre compreensão da linguagem natural na Wikipédia](https://wikipedia.org/wiki/Natural-language_understanding)
* Leia mais sobre acionadores HTTP na [documentação dos acionadores HTTP do Azure Functions no Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Tarefa

[Cancelar o temporizador](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->