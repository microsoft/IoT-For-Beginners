# Treinar um detetor de qualidade de fruta

![Uma visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral do serviço Azure Custom Vision, um serviço que será abordado nesta lição.

[![Custom Vision – Aprendizagem automática facilitada | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Clique na imagem acima para ver o vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introdução

O recente crescimento da Inteligência Artificial (IA) e da aprendizagem automática (ML) está a proporcionar uma vasta gama de capacidades aos programadores de hoje. Os modelos de ML podem ser treinados para reconhecer diferentes elementos em imagens, incluindo fruta verde, e isto pode ser utilizado em dispositivos IoT para ajudar a fazer a triagem dos produtos, quer durante a colheita, quer durante o processamento em fábricas ou armazéns.

Nesta lição, irá aprender sobre classificação de imagens — a utilização de modelos de ML para distinguir imagens de diferentes elementos. Irá aprender a treinar um classificador de imagens para distinguir fruta em bom estado de fruta em mau estado, demasiado verde ou demasiado madura, pisada ou podre.

Nesta lição, iremos abordar:

* [Utilizar IA e ML para fazer a triagem de alimentos](#using-ai-and-ml-to-sort-food)
* [Classificação de imagens através de aprendizagem automática](#image-classification-via-machine-learning)
* [Treinar um classificador de imagens](#train-an-image-classifier)
* [Testar o seu classificador de imagens](#test-your-image-classifier)
* [Voltar a treinar o seu classificador de imagens](#retrain-your-image-classifier)

## Utilizar IA e ML para fazer a triagem de alimentos

Alimentar a população mundial é difícil, sobretudo a um preço que torne os alimentos acessíveis a todos. Um dos maiores custos é a mão de obra, pelo que os agricultores recorrem cada vez mais à automatização e a ferramentas como a IoT para reduzir esses custos. A colheita manual exige muita mão de obra (e é muitas vezes um trabalho extremamente árduo), sendo substituída por máquinas, especialmente nos países mais ricos. Apesar da redução de custos proporcionada pela utilização de máquinas na colheita, existe uma desvantagem: a capacidade de fazer a triagem dos alimentos durante a colheita.

Nem todas as culturas amadurecem de forma uniforme. Os tomates, por exemplo, podem ainda ter alguns frutos verdes na planta quando a maioria está pronta para a colheita. Embora seja um desperdício colhê-los demasiado cedo, é mais barato e fácil para o agricultor colher tudo com máquinas e eliminar posteriormente os produtos ainda verdes.

✅ Observe diferentes frutas ou legumes, quer estejam a crescer perto de si, numa quinta ou no seu jardim, quer estejam à venda numa loja. Estão todos igualmente maduros ou nota diferenças?

Com o aparecimento da colheita automatizada, a triagem dos produtos passou da colheita para a fábrica. Os alimentos percorriam longas correias transportadoras, com equipas de pessoas a escolher os produtos e a retirar tudo o que não cumprisse o padrão de qualidade exigido. A maquinaria tornou a colheita mais barata, mas continuava a haver custos associados à triagem manual dos alimentos.

![Se for detetado um tomate vermelho, este continua o seu percurso sem interrupções. Se for detetado um tomate verde, uma alavanca desvia-o para um contentor de resíduos](../../../../../translated_images/pt-PT/optical-tomato-sorting.61aa134bdda4e5b1.webp)

A evolução seguinte consistiu em utilizar máquinas para fazer a triagem, instaladas na própria máquina de colheita ou nas unidades de processamento. A primeira geração destas máquinas utilizava sensores óticos para detetar cores e controlava atuadores que empurravam os tomates verdes para um contentor de resíduos, com alavancas ou jatos de ar, deixando os tomates vermelhos continuar pelas correias transportadoras.

Neste vídeo, à medida que os tomates caem de uma correia transportadora para outra, os tomates verdes são detetados e desviados para um contentor com alavancas.

✅ De que condições precisaria numa fábrica ou num campo para que estes sensores óticos funcionassem corretamente?

As versões mais recentes destas máquinas de triagem tiram partido da IA e do ML, utilizando modelos treinados para distinguir os produtos em bom estado dos que estão em mau estado. Não se baseiam apenas em diferenças de cor óbvias, como tomates verdes e vermelhos, mas também em diferenças mais subtis na aparência, que podem indicar doenças ou pisaduras.

## Classificação de imagens através de aprendizagem automática

A programação tradicional consiste em receber dados, aplicar um algoritmo aos dados e obter um resultado. Por exemplo, no projeto anterior, utilizou coordenadas GPS e uma geocerca, aplicou um algoritmo fornecido pelo Azure Maps e obteve como resultado a indicação de se o ponto estava dentro ou fora da geocerca. Introduz mais dados e obtém mais resultados.

![A programação tradicional recebe dados de entrada e um algoritmo e produz um resultado. A aprendizagem automática utiliza dados de entrada e de saída para treinar um modelo, que pode receber novos dados de entrada para gerar novos resultados](../../../../../translated_images/pt-PT/traditional-vs-ml.5c20c169621fa539.webp)

A aprendizagem automática inverte este processo: começa com dados e resultados conhecidos, e o algoritmo de aprendizagem automática aprende com os dados. Em seguida, pode utilizar esse algoritmo treinado, denominado *modelo de aprendizagem automática* ou *modelo*, e introduzir novos dados para obter novos resultados.

> 🎓 O processo através do qual um algoritmo de aprendizagem automática aprende com os dados chama-se *treino*. Os dados de entrada e os resultados conhecidos chamam-se *dados de treino*.

Por exemplo, poderia fornecer a um modelo milhões de imagens de bananas verdes como dados de entrada para treino e definir o resultado do treino como `unripe`, além de milhões de imagens de bananas maduras como dados de treino, com o resultado definido como `ripe`. O algoritmo de ML criaria então um modelo com base nestes dados. Depois, poderia fornecer a este modelo uma nova imagem de uma banana, e ele preveria se a banana da imagem estava madura ou verde.

> 🎓 Os resultados dos modelos de ML chamam-se *previsões*

![Duas bananas: uma madura, com uma previsão de 99,7% de estar madura e 0,3% de estar verde; e uma verde, com uma previsão de 1,4% de estar madura e 98,6% de estar verde](../../../../../translated_images/pt-PT/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Os modelos de ML não dão uma resposta binária; em vez disso, fornecem probabilidades. Por exemplo, poderia ser apresentada a um modelo uma imagem de uma banana, e este poderia prever `ripe` com uma probabilidade de 99,7% e `unripe` com uma probabilidade de 0,3%. Em seguida, o seu código escolheria a previsão mais provável e concluiria que a banana está madura.

O modelo de ML utilizado para detetar imagens como esta chama-se *classificador de imagens* — são-lhe fornecidas imagens etiquetadas e, em seguida, classifica novas imagens com base nessas etiquetas.

> 💁 Esta é uma simplificação excessiva, e existem muitas outras formas de treinar modelos que nem sempre precisam de resultados etiquetados, como a aprendizagem não supervisionada. Se quiser saber mais sobre ML, consulte [ML para principiantes, um currículo de 24 lições sobre aprendizagem automática](https://aka.ms/ML-beginners).

## Treinar um classificador de imagens

Para treinar com êxito um classificador de imagens, são necessárias milhões de imagens. Acontece que, depois de treinar um classificador de imagens com milhões ou milhares de milhões de imagens variadas, pode reutilizá-lo e voltar a treiná-lo com um pequeno conjunto de imagens, obtendo excelentes resultados através de um processo denominado *aprendizagem por transferência*.

> 🎓 A aprendizagem por transferência consiste em transferir a aprendizagem de um modelo de ML existente para um novo modelo, com base em novos dados.

Depois de um classificador de imagens ser treinado com uma grande variedade de imagens, os seus componentes internos são muito bons a reconhecer formas, cores e padrões. A aprendizagem por transferência permite que o modelo utilize aquilo que já aprendeu ao reconhecer partes de imagens para reconhecer novas imagens.

![Depois de reconhecer formas, pode combiná-las de diferentes maneiras para formar um barco ou um gato](../../../../../translated_images/pt-PT/shapes-to-images.1a309f0ea88dd66f.webp)

Pode pensar nisto como os livros infantis sobre formas: depois de reconhecer um semicírculo, um retângulo e um triângulo, consegue reconhecer um veleiro ou um gato, consoante a forma como essas formas estão combinadas. O classificador de imagens consegue reconhecer as formas, e a aprendizagem por transferência ensina-lhe que combinação forma um barco, um gato ou uma banana madura.

Existe uma vasta gama de ferramentas que o podem ajudar a fazer isto, incluindo serviços baseados na cloud que o ajudam a treinar o seu modelo e, em seguida, a utilizá-lo através de APIs Web.

> 💁 O treino destes modelos exige muito poder de computação, geralmente através de unidades de processamento gráfico, ou GPUs. O mesmo hardware especializado que faz com que os jogos na Xbox tenham um aspeto incrível também pode ser utilizado para treinar modelos de aprendizagem automática. Ao utilizar a cloud, pode alugar tempo em computadores potentes com GPUs para treinar estes modelos, tendo acesso ao poder de computação de que precisa apenas durante o tempo necessário.

## Custom Vision

O Custom Vision é uma ferramenta baseada na cloud para treinar classificadores de imagens. Permite-lhe treinar um classificador utilizando apenas um pequeno número de imagens. Pode carregar imagens através de um portal Web, de uma API Web ou de um SDK, atribuindo a cada imagem uma *etiqueta* com a classificação dessa imagem. Em seguida, treina o modelo e testa o seu desempenho. Quando estiver satisfeito com o modelo, pode publicar versões que podem ser acedidas através de uma API Web ou de um SDK.

![O logótipo do Azure Custom Vision](../../../../../translated_images/pt-PT/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Pode treinar um modelo do Custom Vision com apenas 5 imagens por classificação, mas quanto mais imagens tiver, melhor. Pode obter melhores resultados com pelo menos 30 imagens.

O Custom Vision faz parte de um conjunto de ferramentas de IA da Microsoft denominado Cognitive Services. Estas ferramentas de IA podem ser utilizadas sem qualquer treino ou com uma pequena quantidade de treino. Incluem reconhecimento e tradução de voz, compreensão de linguagem e análise de imagens. Estão disponíveis no Azure como serviços com um escalão gratuito.

> 💁 O escalão gratuito é mais do que suficiente para criar um modelo, treiná-lo e utilizá-lo em trabalhos de desenvolvimento. Pode consultar os limites do escalão gratuito na [página Limites e quotas do Custom Vision na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Tarefa — criar um recurso dos serviços cognitivos

Para utilizar o Custom Vision, primeiro tem de criar dois recursos dos serviços cognitivos no Azure através da CLI do Azure: um para o treino do Custom Vision e outro para as previsões do Custom Vision.

1. Crie um Grupo de Recursos para este projeto com o nome `fruit-quality-detector`

1. Utilize o seguinte comando para criar um recurso gratuito de treino do Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização que utilizou ao criar o Grupo de Recursos.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Utilize `S0` sku se já tiver uma conta gratuita com qualquer um dos Cognitive Services.

1. Utilize o seguinte comando para criar um recurso gratuito de previsões do Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização que utilizou ao criar o Grupo de Recursos.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Tarefa — criar um projeto de classificador de imagens

1. Aceda ao portal do Custom Vision em [CustomVision.ai](https://customvision.ai)e inicie sessão com a conta Microsoft que utilizou para a sua conta do Azure.

1. Siga a secção [Criar um novo projeto do início rápido «Criar um classificador» na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) para criar um novo projeto do Custom Vision. A interface pode mudar, e esta documentação é sempre a referência mais atualizada.

    Dê ao seu projeto o nome `fruit-quality-detector`.

    Ao criar o projeto, certifique-se de que utiliza o `fruit-quality-detector-training` recurso que criou anteriormente. Selecione o tipo de projeto *Classificação* , o tipo de classificação *Multiclasse* e o domínio *Alimentação* .

    ![As definições do projeto do Custom Vision: nome fruit-quality-detector, sem descrição, recurso fruit-quality-detector-training, tipo de projeto classificação, tipo de classificação multiclasse e domínio alimentação](../../../../../translated_images/pt-PT/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Explore durante algum tempo a interface do Custom Vision do seu classificador de imagens.

### Tarefa — treinar o seu projeto de classificador de imagens

Para treinar um classificador de imagens, irá precisar de várias imagens de fruta, em bom e mau estado, para etiquetar como boa ou má, como, por exemplo, uma banana madura e outra demasiado madura.

> 💁 Estes classificadores podem classificar imagens de qualquer coisa. Por isso, se não tiver fruta de diferentes qualidades à mão, pode utilizar dois tipos diferentes de fruta, ou gatos e cães!

Idealmente, cada imagem deve mostrar apenas a fruta, com um fundo uniforme ou com uma grande variedade de fundos. Certifique-se de que não há nada no fundo que seja específico da fruta madura ou verde.

> 💁 É importante evitar fundos específicos ou elementos que não estejam relacionados com aquilo que está a ser classificado em cada etiqueta; caso contrário, o classificador poderá classificar as imagens com base no fundo. Houve um classificador de cancro da pele que foi treinado com sinais de pele benignos e cancerígenos, e os sinais cancerígenos tinham todos réguas ao lado para medir o seu tamanho. Descobriu-se que o classificador era quase 100% exato a identificar réguas nas imagens, e não sinais cancerígenos.

Os classificadores de imagens funcionam com uma resolução muito baixa. Por exemplo, o Custom Vision pode receber imagens de treino e de previsão até 10240x10240, mas treina e executa o modelo com imagens de 227x227. As imagens maiores são reduzidas para este tamanho, por isso, certifique-se de que o objeto que está a classificar ocupa uma grande parte da imagem; caso contrário, poderá ficar demasiado pequeno na imagem mais pequena utilizada pelo classificador.

1. Reúna imagens para o seu classificador. Vai precisar de, pelo menos, 5 imagens por etiqueta para treinar o classificador, mas quanto mais, melhor. Também vai precisar de algumas imagens adicionais para testar o classificador. Todas estas imagens devem ser imagens diferentes do mesmo objeto. Por exemplo:

    * Tire algumas fotografias de cada uma das 2 bananas maduras, de vários ângulos, tirando pelo menos 7 fotografias (5 para treinar, 2 para testar), mas, idealmente, mais.

        ![Fotografias de 2 bananas diferentes](../../../../../translated_images/pt-PT/banana-training-images.530eb203346d73bc.webp)

    * Repita o mesmo processo com 2 bananas verdes

    Deverá ter, pelo menos, 10 imagens de treino, com pelo menos 5 maduras e 5 verdes, e 4 imagens de teste: 2 maduras e 2 verdes. As imagens devem ser PNG ou JPEG e ter menos de 6 MB. Se as criar, por exemplo, com um iPhone, poderão ser imagens HEIC de alta resolução, pelo que terão de ser convertidas e, possivelmente, reduzidas. Quanto mais imagens, melhor, e deverá ter um número semelhante de bananas maduras e verdes.

    Se não tiver fruta madura e verde, pode utilizar frutos diferentes ou quaisquer dois objetos que tenha disponíveis. Também pode encontrar algumas imagens de exemplo na pasta de [imagens](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) de bananas maduras e verdes que pode utilizar.

1. Siga a secção [carregar e etiquetar imagens do início rápido para criar um classificador na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) para carregar as imagens de treino. Etiquete os frutos maduros como `ripe`e os frutos verdes como `unripe`.

    ![As caixas de diálogo de carregamento mostram o carregamento de fotografias de bananas maduras e verdes](../../../../../translated_images/pt-PT/image-upload-bananas.0751639f3815e0ec.webp)

1. Siga a secção [treinar o classificador do início rápido para criar um classificador na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) para treinar o classificador de imagens com as imagens que carregou.

    Ser-lhe-á apresentada uma opção de tipo de treino. Selecione **Treino rápido**.

O classificador será então treinado. O treino demorará alguns minutos a concluir.

> 🍌 Se decidir comer a sua fruta enquanto o classificador está a ser treinado, certifique-se primeiro de que tem imagens suficientes para testar!

## Testar o classificador de imagens

Depois de o classificador ser treinado, pode testá-lo fornecendo-lhe uma nova imagem para classificar.

### Tarefa - testar o classificador de imagens

1. Siga a [documentação sobre como testar o modelo na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) para testar o classificador de imagens. Utilize as imagens de teste que criou anteriormente, e não as imagens que utilizou para o treino.

    ![Uma banana verde prevista como verde com uma probabilidade de 98,9% e como madura com uma probabilidade de 1,1%](../../../../../translated_images/pt-PT/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Experimente todas as imagens de teste a que tem acesso e observe as probabilidades.

## Voltar a treinar o classificador de imagens

Ao testar o classificador, os resultados poderão não ser os esperados. Os classificadores de imagens utilizam aprendizagem automática para fazer previsões sobre o conteúdo de uma imagem, com base na probabilidade de determinadas características da imagem corresponderem a uma etiqueta específica. Não compreendem o conteúdo da imagem: não sabem o que é uma banana nem compreendem o que faz com que uma banana seja uma banana e não um barco. Pode melhorar o classificador voltando a treiná-lo com imagens que classifica incorretamente.

Sempre que faz uma previsão através da opção de teste rápido, a imagem e os resultados são guardados. Pode utilizar estas imagens para voltar a treinar o modelo.

### Tarefa - voltar a treinar o classificador de imagens

1. Siga a [documentação sobre como utilizar a imagem prevista para o treino na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) para voltar a treinar o modelo, utilizando a etiqueta correta para cada imagem.

1. Depois de voltar a treinar o modelo, teste-o com imagens novas.

---

## 🚀 Desafio

O que acha que aconteceria se utilizasse uma imagem de um morango com um modelo treinado com bananas, ou uma imagem de uma banana insuflável, ou de uma pessoa com um fato de banana, ou até de uma personagem de desenhos animados amarela, como uma personagem dos Simpsons?

Experimente e veja quais são as previsões. Pode encontrar imagens para testar através da [Pesquisa de imagens do Bing](https://www.bing.com/images/trending).

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Revisão e estudo autónomo

* Ao treinar o classificador, terá visto valores de *Precisão*, *Revocação*, e *AP* que avaliam o modelo criado. Consulte a [secção sobre como avaliar o classificador do início rápido para criar um classificador na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Consulte também a [documentação da Microsoft sobre como melhorar o modelo do Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Trabalho

[Treine o classificador para várias frutas e legumes](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->