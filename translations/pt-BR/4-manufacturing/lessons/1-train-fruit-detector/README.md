# Treine um detector de qualidade de frutas

![Uma visão geral desta lição em sketchnote](../../../../../translated_images/pt-BR/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ampliá-la.

Este vídeo apresenta uma visão geral do serviço Azure Custom Vision, que será abordado nesta lição.

[![Custom Vision – Aprendizado de Máquina Facilitado | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Clique na imagem acima para assistir ao vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introdução

O recente crescimento da Inteligência Artificial (IA) e do Aprendizado de Máquina (AM) está oferecendo uma ampla variedade de recursos aos desenvolvedores da atualidade. Os modelos de AM podem ser treinados para reconhecer diferentes elementos em imagens, incluindo frutas verdes, e isso pode ser usado em dispositivos IoT para ajudar a separar os produtos, seja durante a colheita, seja durante o processamento em fábricas ou armazéns.

Nesta lição, você aprenderá sobre classificação de imagens — o uso de modelos de AM para distinguir imagens de diferentes elementos. Você aprenderá a treinar um classificador de imagens para distinguir frutas boas de frutas ruins, verdes ou passadas, machucadas ou podres.

Nesta lição, abordaremos:

* [Usar IA e AM para separar alimentos](#using-ai-and-ml-to-sort-food)
* [Classificação de imagens com Aprendizado de Máquina](#image-classification-via-machine-learning)
* [Treinar um classificador de imagens](#train-an-image-classifier)
* [Testar seu classificador de imagens](#test-your-image-classifier)
* [Treinar novamente seu classificador de imagens](#retrain-your-image-classifier)

## Usar IA e AM para separar alimentos

Alimentar a população mundial é difícil, especialmente a um preço que torne os alimentos acessíveis a todos. Um dos maiores custos é a mão de obra, por isso os agricultores recorrem cada vez mais à automação e a ferramentas como IoT para reduzir esses custos. A colheita manual exige muito trabalho (e costuma ser um trabalho exaustivo), por isso está sendo substituída por máquinas, especialmente nos países mais ricos. Apesar da economia proporcionada pelo uso de máquinas na colheita, há uma desvantagem: a possibilidade de separar os alimentos durante a colheita.

Nem todas as plantações amadurecem de maneira uniforme. Os tomates, por exemplo, podem ainda ter alguns frutos verdes na planta quando a maioria já está pronta para a colheita. Embora seja um desperdício colher esses frutos cedo, é mais barato e fácil para o agricultor colher tudo com máquinas e descartar os produtos verdes posteriormente.

✅ Observe diferentes frutas ou verduras, seja em plantações perto de você, no seu jardim ou em lojas. Todas estão no mesmo ponto de maturação ou você vê diferenças?

Com o avanço da colheita automatizada, a separação dos produtos passou da colheita para a fábrica. Os alimentos eram transportados por longas esteiras, enquanto equipes de pessoas examinavam os produtos e removiam tudo o que não atendia ao padrão de qualidade exigido. As máquinas tornaram a colheita mais barata, mas ainda havia o custo da separação manual dos alimentos.

![Se um tomate vermelho for detectado, ele segue seu caminho sem interrupções. Se um tomate verde for detectado, uma alavanca o joga em uma lixeira](../../../../../translated_images/pt-BR/optical-tomato-sorting.61aa134bdda4e5b1.webp)

A etapa seguinte foi usar máquinas para fazer a separação, integradas à colheitadeira ou instaladas nas unidades de processamento. A primeira geração dessas máquinas usava sensores ópticos para detectar cores e controlar atuadores que empurravam tomates verdes para uma lixeira usando alavancas ou jatos de ar, enquanto os tomates vermelhos continuavam por uma rede de esteiras.

Neste vídeo, enquanto os tomates caem de uma esteira para outra, os tomates verdes são detectados e jogados em uma lixeira usando alavancas.

✅ Que condições seriam necessárias em uma fábrica ou em um campo para que esses sensores ópticos funcionassem corretamente?

As versões mais recentes dessas máquinas de separação aproveitam a IA e o AM, usando modelos treinados para distinguir produtos bons dos ruins, não apenas com base em diferenças óbvias de cor, como tomates verdes e vermelhos, mas também em diferenças mais sutis na aparência que podem indicar doenças ou machucados.

## Classificação de imagens com Aprendizado de Máquina

A programação tradicional consiste em receber dados, aplicar um algoritmo a eles e obter uma saída. Por exemplo, no projeto anterior, você usou coordenadas GPS e uma cerca virtual, aplicou um algoritmo fornecido pelo Azure Maps e obteve como resultado se o ponto estava dentro ou fora da cerca virtual. Você insere mais dados e obtém mais resultados.

![O desenvolvimento tradicional recebe dados de entrada e um algoritmo e produz resultados. O aprendizado de máquina usa dados de entrada e de saída para treinar um modelo, que pode receber novos dados de entrada para gerar novos resultados](../../../../../translated_images/pt-BR/traditional-vs-ml.5c20c169621fa539.webp)

O aprendizado de máquina inverte esse processo: você começa com dados e resultados conhecidos, e o algoritmo de aprendizado de máquina aprende com os dados. Depois, você pode usar esse algoritmo treinado, chamado de *modelo de aprendizado de máquina* ou *modelo*, e inserir novos dados para obter novos resultados.

> 🎓 O processo pelo qual um algoritmo de aprendizado de máquina aprende com os dados é chamado de *treinamento*. As entradas e os resultados conhecidos são chamados de *dados de treinamento*.

Por exemplo, você poderia fornecer a um modelo milhões de imagens de bananas verdes como dados de entrada para o treinamento, definindo a saída do treinamento como `unripe`, e milhões de imagens de bananas maduras como dados de treinamento, definindo a saída como `ripe`. O algoritmo de AM criará então um modelo com base nesses dados. Em seguida, você fornecerá a esse modelo uma nova imagem de uma banana, e ele preverá se a banana da nova imagem está madura ou verde.

> 🎓 Os resultados dos modelos de AM são chamados de *previsões*

![Duas bananas: uma madura, com previsão de 99,7% de estar madura e 0,3% de estar verde; e uma verde, com previsão de 1,4% de estar madura e 98,6% de estar verde](../../../../../translated_images/pt-BR/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Os modelos de AM não dão uma resposta binária; em vez disso, fornecem probabilidades. Por exemplo, um modelo pode receber a imagem de uma banana e prever que ela está `ripe` com 99,7% de probabilidade e `unripe` com 0,3% de probabilidade. Seu código escolheria então a previsão mais provável e decidiria que a banana está madura.

O modelo de AM usado para detectar imagens como essa é chamado de *classificador de imagens* — ele recebe imagens rotuladas e, em seguida, classifica novas imagens com base nesses rótulos.

> 💁 Essa é uma simplificação excessiva, e há muitas outras maneiras de treinar modelos que nem sempre precisam de resultados rotulados, como o aprendizado não supervisionado. Se quiser saber mais sobre AM, confira [AM para iniciantes, um currículo de 24 lições sobre Aprendizado de Máquina](https://aka.ms/ML-beginners).

## Treinar um classificador de imagens

Para treinar um classificador de imagens com sucesso, são necessárias milhões de imagens. Acontece que, depois de treinar um classificador de imagens com milhões ou bilhões de imagens variadas, você pode reutilizá-lo e treiná-lo novamente usando um pequeno conjunto de imagens para obter ótimos resultados, por meio de um processo chamado *aprendizado por transferência*.

> 🎓 O aprendizado por transferência consiste em transferir o aprendizado de um modelo de AM existente para um novo modelo com base em novos dados.

Depois que um classificador de imagens é treinado com uma grande variedade de imagens, seus componentes internos se tornam ótimos para reconhecer formas, cores e padrões. O aprendizado por transferência permite que o modelo aproveite o que já aprendeu sobre o reconhecimento de partes de imagens e use isso para reconhecer novas imagens.

![Depois de reconhecer formas, você pode combiná-las de diferentes maneiras para formar um barco ou um gato](../../../../../translated_images/pt-BR/shapes-to-images.1a309f0ea88dd66f.webp)

Você pode pensar nisso como um livro infantil de formas: depois que aprende a reconhecer um semicírculo, um retângulo e um triângulo, consegue reconhecer um veleiro ou um gato dependendo da combinação dessas formas. O classificador de imagens reconhece as formas, e o aprendizado por transferência ensina qual combinação forma um barco, um gato ou uma banana madura.

Há uma ampla variedade de ferramentas que podem ajudar você a fazer isso, incluindo serviços baseados em nuvem que ajudam a treinar seu modelo e depois a usá-lo por meio de APIs Web.

> 💁 O treinamento desses modelos exige muito poder computacional, geralmente fornecido por unidades de processamento gráfico, ou GPUs. O mesmo hardware especializado que deixa os jogos no Xbox incríveis também pode ser usado para treinar modelos de aprendizado de máquina. Com a nuvem, você pode alugar tempo em computadores potentes com GPUs para treinar esses modelos, obtendo o poder computacional necessário apenas pelo período de que precisar.

## Custom Vision

O Custom Vision é uma ferramenta baseada em nuvem para treinar classificadores de imagens. Ele permite treinar um classificador usando apenas um pequeno número de imagens. Você pode carregar imagens por meio de um portal da Web, uma API Web ou um SDK, atribuindo a cada imagem uma *marca* que indique a classificação dessa imagem. Em seguida, você treina o modelo e testa seu desempenho. Quando estiver satisfeito com o modelo, poderá publicar versões dele que podem ser acessadas por meio de uma API Web ou de um SDK.

![O logotipo do Azure Custom Vision](../../../../../translated_images/pt-BR/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Você pode treinar um modelo do Custom Vision com apenas 5 imagens por classificação, mas quanto mais imagens, melhor. É possível obter resultados melhores com pelo menos 30 imagens.

O Custom Vision faz parte de um conjunto de ferramentas de IA da Microsoft chamado Cognitive Services. São ferramentas de IA que podem ser usadas sem treinamento ou com uma pequena quantidade de treinamento. Elas incluem reconhecimento e tradução de fala, compreensão de linguagem e análise de imagens. Esses serviços estão disponíveis no Azure com um nível gratuito.

> 💁 O nível gratuito é mais do que suficiente para criar um modelo, treiná-lo e usá-lo em trabalhos de desenvolvimento. Você pode consultar os limites do nível gratuito na página [Limites e cotas do Custom Vision na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Tarefa — criar um recurso dos serviços cognitivos

Para usar o Custom Vision, primeiro você precisa criar dois recursos dos serviços cognitivos no Azure usando a CLI do Azure: um para o treinamento do Custom Vision e outro para as previsões do Custom Vision.

1. Crie um Grupo de Recursos para este projeto chamado `fruit-quality-detector`

1. Use o comando a seguir para criar um recurso gratuito de treinamento do Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização usada ao criar o Grupo de Recursos.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Use `S0` sku se você já tiver uma conta gratuita com qualquer um dos serviços cognitivos.

1. Use o comando a seguir para criar um recurso gratuito de previsões do Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização usada ao criar o Grupo de Recursos.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Tarefa — criar um projeto de classificador de imagens

1. Acesse o portal do Custom Vision em [CustomVision.ai](https://customvision.ai), e entre com a conta da Microsoft que você usou na sua conta do Azure.

1. Siga a seção [Criar um novo projeto do guia de início rápido para criar um classificador na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) para criar um novo projeto do Custom Vision. A interface pode mudar, e essa documentação é sempre a referência mais atualizada.

    Dê ao projeto o nome `fruit-quality-detector`.

    Ao criar o projeto, use o `fruit-quality-detector-training` recurso que você criou anteriormente. Escolha um *Classificação* tipo de projeto, um tipo de classificação *Multiclasse* e o domínio *Alimentos* .

    ![As configurações do projeto do Custom Vision, com o nome fruit-quality-detector, sem descrição, o recurso definido como fruit-quality-detector-training, o tipo de projeto definido como classificação, o tipo de classificação definido como multiclasse e o domínio definido como alimentos](../../../../../translated_images/pt-BR/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Reserve um tempo para explorar a interface do Custom Vision para seu classificador de imagens.

### Tarefa — treinar o projeto de classificador de imagens

Para treinar um classificador de imagens, você precisará de várias fotos de frutas de boa e má qualidade para rotulá-las como boas e ruins, como uma banana madura e outra passada.

> 💁 Esses classificadores podem classificar imagens de qualquer coisa; portanto, se você não tiver frutas de diferentes qualidades à disposição, pode usar dois tipos diferentes de frutas ou gatos e cachorros!

O ideal é que cada imagem mostre apenas a fruta, com um fundo uniforme ou uma grande variedade de fundos. Certifique-se de que não haja nada no fundo que seja específico de frutas maduras ou verdes.

> 💁 É importante evitar fundos específicos ou elementos que não estejam relacionados ao item classificado por cada rótulo. Caso contrário, o classificador poderá classificar com base apenas no fundo. Um classificador de câncer de pele foi treinado com imagens de pintas normais e cancerosas, e todas as imagens das pintas cancerosas tinham réguas ao lado para medir seu tamanho. Descobriu-se que o classificador tinha quase 100% de precisão para identificar réguas nas imagens, e não pintas cancerosas.

Os classificadores de imagens funcionam em resoluções muito baixas. Por exemplo, o Custom Vision pode receber imagens de treinamento e previsão de até 10240x10240, mas treina e executa o modelo com imagens de 227x227. Imagens maiores são reduzidas para esse tamanho, portanto, certifique-se de que o objeto que você está classificando ocupe uma grande parte da imagem; caso contrário, ele poderá ficar pequeno demais na imagem menor usada pelo classificador.

1. Reúna imagens para o seu classificador. Você precisará de pelo menos 5 imagens para cada rótulo para treinar o classificador, mas quanto mais, melhor. Você também precisará de algumas imagens adicionais para testá-lo. Todas essas imagens devem ser diferentes, mas retratar a mesma coisa. Por exemplo:

    * Usando 2 bananas maduras, tire algumas fotos de cada uma de ângulos diferentes, com pelo menos 7 fotos (5 para treinamento, 2 para teste), mas, de preferência, mais.

        ![Fotos de 2 bananas diferentes](../../../../../translated_images/pt-BR/banana-training-images.530eb203346d73bc.webp)

    * Repita o mesmo processo usando 2 bananas verdes

    Você deve ter pelo menos 10 imagens de treinamento, com pelo menos 5 maduras e 5 verdes, e 4 imagens de teste, 2 maduras e 2 verdes. Suas imagens devem ser PNG ou JPEG e ter menos de 6 MB. Se você as criar, por exemplo, com um iPhone, elas podem ser imagens HEIC de alta resolução e precisarão ser convertidas e possivelmente reduzidas. Quanto mais imagens, melhor, e você deve ter um número parecido de bananas maduras e verdes.

    Se você não tiver frutas maduras e verdes, pode usar frutas diferentes ou quaisquer dois objetos que tiver à disposição. Você também pode encontrar algumas imagens de exemplo na [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) pasta com bananas maduras e verdes que você pode usar.

1. Siga a seção [carregar e marcar imagens do guia de início rápido para criar um classificador na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) para carregar suas imagens de treinamento. Marque as frutas maduras como `ripe`, e as frutas verdes como `unripe`.

    ![As caixas de diálogo de carregamento mostrando o envio de fotos de bananas maduras e verdes](../../../../../translated_images/pt-BR/image-upload-bananas.0751639f3815e0ec.webp)

1. Siga a seção [treinar o classificador do guia de início rápido para criar um classificador na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) para treinar o classificador de imagens com as imagens carregadas.

    Você poderá escolher o tipo de treinamento. Selecione **Quick Training**.

O classificador será treinado. O treinamento levará alguns minutos para ser concluído.

> 🍌 Se você decidir comer suas frutas enquanto o classificador estiver sendo treinado, primeiro confira se tem imagens suficientes para testar!

## Teste seu classificador de imagens

Depois que o classificador for treinado, você poderá testá-lo fornecendo uma nova imagem para classificar.

### Tarefa — teste seu classificador de imagens

1. Siga a documentação [testar seu modelo na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) para testar seu classificador de imagens. Use as imagens de teste que você criou anteriormente, não as imagens usadas no treinamento.

    ![Uma banana verde prevista como verde com probabilidade de 98,9% e como madura com probabilidade de 1,1%](../../../../../translated_images/pt-BR/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Experimente todas as imagens de teste disponíveis e observe as probabilidades.

## Treine novamente seu classificador de imagens

Ao testar seu classificador, talvez você não obtenha os resultados esperados. Os classificadores de imagens usam aprendizado de máquina para fazer previsões sobre o conteúdo de uma imagem com base nas probabilidades de que determinadas características da imagem correspondam a um rótulo específico. Eles não entendem o que há na imagem — não sabem o que é uma banana nem compreendem o que faz uma banana ser uma banana em vez de um barco. Você pode melhorar seu classificador treinando-o novamente com imagens que ele classifica incorretamente.

Sempre que você fizer uma previsão usando a opção de teste rápido, a imagem e os resultados serão armazenados. Você pode usar essas imagens para treinar novamente seu modelo.

### Tarefa — treine novamente seu classificador de imagens

1. Siga a documentação [usar a imagem prevista para treinamento na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) para treinar novamente seu modelo, usando o rótulo correto para cada imagem.

1. Depois que seu modelo for treinado novamente, teste-o com novas imagens.

---

## 🚀 Desafio

O que você acha que aconteceria se usasse uma foto de um morango com um modelo treinado com bananas, uma foto de uma banana inflável, de uma pessoa fantasiada de banana ou até mesmo de um personagem de desenho animado amarelo, como alguém dos Simpsons?

Experimente e veja quais são as previsões. Você pode encontrar imagens para testar usando a [Pesquisa de imagens do Bing](https://www.bing.com/images/trending).

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Revisão e estudo individual

* Ao treinar seu classificador, você deve ter visto valores de *Precisão*, *Revocação*, e *AP* que avaliam o modelo criado. Leia sobre o significado desses valores na [seção avaliar o classificador do guia de início rápido para criar um classificador na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Leia sobre como melhorar seu classificador na documentação [Como melhorar seu modelo do Custom Vision na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Tarefa

[Treine seu classificador para reconhecer várias frutas e verduras](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->