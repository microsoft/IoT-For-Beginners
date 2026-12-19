# Treine um detector de objetos

![Uma visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-19.cf6973cecadf080c.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para vê-la em tamanho maior.

Este vídeo apresenta uma visão geral da Detecção de Objetos no serviço Azure Custom Vision, que será abordado nesta lição.

[![Custom Vision 2 - Detecção de objetos facilitada | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Clique na imagem acima para assistir ao vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introdução

No projeto anterior, você usou IA para treinar um classificador de imagens — um modelo que consegue dizer se uma imagem contém algo, como frutas maduras ou verdes. Outro tipo de modelo de IA que pode ser usado com imagens é o detector de objetos. Esses modelos não classificam uma imagem por etiquetas; em vez disso, são treinados para reconhecer objetos e encontrá-los em imagens. Eles não apenas detectam a presença do objeto na imagem, mas também onde ele está. Isso permite contar objetos nas imagens.

Nesta lição, você aprenderá sobre detecção de objetos, incluindo como ela pode ser usada no varejo. Você também aprenderá a treinar um detector de objetos na nuvem.

Nesta lição, abordaremos:

* [Detecção de objetos](#object-detection)
* [Usar a detecção de objetos no varejo](#use-object-detection-in-retail)
* [Treinar um detector de objetos](#train-an-object-detector)
* [Testar seu detector de objetos](#test-your-object-detector)
* [Treinar novamente seu detector de objetos](#retrain-your-object-detector)

## Detecção de objetos

A detecção de objetos consiste em detectar objetos em imagens usando IA. Ao contrário do classificador de imagens que você treinou no projeto anterior, a detecção de objetos não serve para prever a melhor etiqueta para a imagem como um todo, mas para encontrar um ou mais objetos nela.

### Detecção de objetos versus classificação de imagens

A classificação de imagens consiste em classificar a imagem como um todo — quais são as probabilidades de a imagem inteira corresponder a cada etiqueta. Você recebe as probabilidades de todas as etiquetas usadas para treinar o modelo.

![Classificação de imagens de castanhas-de-caju e extrato de tomate](../../../../../translated_images/pt-BR/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

No exemplo acima, duas imagens são classificadas usando um modelo treinado para classificar potes de castanhas-de-caju ou latas de extrato de tomate. A primeira imagem mostra um pote de castanhas-de-caju e apresenta dois resultados do classificador de imagens:

| Etiqueta            | Probabilidade |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

A segunda imagem mostra uma lata de extrato de tomate, e os resultados são:

| Etiqueta            | Probabilidade |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Você poderia usar esses valores com um percentual de limite para prever o que havia na imagem. Mas e se uma imagem contivesse várias latas de extrato de tomate, ou castanhas-de-caju e extrato de tomate? Os resultados provavelmente não seriam os desejados. É aí que entra a detecção de objetos.

A detecção de objetos consiste em treinar um modelo para reconhecer objetos. Em vez de fornecer imagens que contenham o objeto e dizer que cada imagem corresponde a uma etiqueta ou outra, você destaca a área da imagem que contém o objeto específico e atribui uma etiqueta a ela. Você pode etiquetar um único objeto em uma imagem ou vários. Dessa forma, o modelo aprende como é o próprio objeto, e não apenas como são as imagens que o contêm.

Quando você o usar para fazer previsões em imagens, em vez de receber uma lista de etiquetas e percentuais, receberá uma lista de objetos detectados, com suas caixas delimitadoras e a probabilidade de cada objeto corresponder à etiqueta atribuída.

> 🎓 *Caixas delimitadoras* são as caixas ao redor de um objeto.

![Detecção de objetos de castanhas-de-caju e extrato de tomate](../../../../../translated_images/pt-BR/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

A imagem acima contém um pote de castanhas-de-caju e três latas de extrato de tomate. O detector de objetos detectou as castanhas-de-caju e retornou a caixa delimitadora que as contém, com o percentual de probabilidade de a caixa conter o objeto — neste caso, 97,6%. O detector de objetos também detectou três latas de extrato de tomate e forneceu três caixas delimitadoras separadas, uma para cada lata detectada. Cada uma tem um percentual de probabilidade de a caixa conter uma lata de extrato de tomate.

✅ Pense em alguns cenários diferentes nos quais você gostaria de usar modelos de IA baseados em imagens. Quais exigiriam classificação e quais exigiriam detecção de objetos?

### Como funciona a detecção de objetos

A detecção de objetos usa modelos complexos de ML. Esses modelos dividem a imagem em várias células e, em seguida, verificam se o centro da caixa delimitadora coincide com o centro de uma imagem correspondente a uma das imagens usadas para treinar o modelo. Você pode pensar nisso como executar um classificador de imagens em diferentes partes da imagem para procurar correspondências.

> 💁 Esta é uma simplificação drástica. Há muitas técnicas de detecção de objetos, e você pode ler mais sobre elas na [página de detecção de objetos da Wikipédia](https://wikipedia.org/wiki/Object_detection).

Há vários modelos diferentes que conseguem detectar objetos. Um modelo particularmente famoso é o [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), que é incrivelmente rápido e consegue detectar 20 classes diferentes de objetos, como pessoas, cães, garrafas e carros.

✅ Leia sobre o modelo YOLO em [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Os modelos de detecção de objetos podem ser treinados novamente usando aprendizado por transferência para detectar objetos personalizados.

## Usar a detecção de objetos no varejo

A detecção de objetos tem vários usos no varejo. Alguns deles são:

* **Verificação e contagem de estoque** — reconhecer quando o estoque nas prateleiras está baixo. Se estiver muito baixo, notificações podem ser enviadas aos funcionários ou robôs para reabastecer as prateleiras.
* **detecção de máscaras** — em lojas com políticas de uso de máscaras durante eventos de saúde pública, a detecção de objetos pode reconhecer pessoas usando máscaras e pessoas sem máscaras.
* **Cobrança automatizada** — detectar os itens retirados das prateleiras em lojas automatizadas e cobrar os clientes adequadamente.
* **Detecção de perigos** — reconhecer itens quebrados no chão ou líquidos derramados e alertar as equipes de limpeza.

✅ Pesquise: quais são outros casos de uso da detecção de objetos no varejo?

## Treinar um detector de objetos

Você pode treinar um detector de objetos usando o Custom Vision, de maneira semelhante a como treinou um classificador de imagens.

### Tarefa — criar um detector de objetos

1. Crie um Grupo de Recursos para este projeto chamado `stock-detector`

1. Crie um recurso gratuito de treinamento do Custom Vision e um recurso gratuito de previsão do Custom Vision no `stock-detector` grupo de recursos. Dê a eles os nomes `stock-detector-training` e `stock-detector-prediction`.

    > 💁 Você só pode ter um recurso gratuito de treinamento e um de previsão, então limpe os recursos do projeto das lições anteriores.

    > ⚠️ Se precisar, consulte [as instruções para criar recursos de treinamento e previsão do projeto 4, lição 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Acesse o portal do Custom Vision em [CustomVision.ai](https://customvision.ai)e entre com a conta Microsoft que você usou na sua conta do Azure.

1. Siga a seção [Criar um novo projeto do início rápido Criar um detector de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) para criar um novo projeto do Custom Vision. A interface pode mudar, e essa documentação é sempre a referência mais atualizada.

    Dê ao projeto o nome `stock-detector`.

    Ao criar o projeto, certifique-se de usar o recurso de `stock-detector-training` que você criou anteriormente. Use o tipo de projeto *Detecção de objetos* e o domínio *Produtos nas prateleiras* .

    ![Configurações do projeto do Custom Vision com o nome fruit-quality-detector, sem descrição, o recurso definido como fruit-quality-detector-training, o tipo de projeto definido como classificação, os tipos de classificação definidos como multiclasse e os domínios definidos como alimentos](../../../../../translated_images/pt-BR/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ O domínio de produtos nas prateleiras foi criado especificamente para detectar estoque nas prateleiras das lojas. Leia mais sobre os diferentes domínios na [documentação Selecionar um domínio na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Explore por algum tempo a interface do Custom Vision para seu detector de objetos.

### Tarefa — treinar seu detector de objetos

Para treinar seu modelo, você precisará de um conjunto de imagens que contenham os objetos que deseja detectar.

1. Reúna imagens que contenham o objeto a ser detectado. Você precisará de pelo menos 15 imagens de cada objeto a detectar, tiradas de vários ângulos e em diferentes condições de iluminação. Quanto mais, melhor. Este detector de objetos usa o domínio *Produtos nas prateleiras* , então tente dispor os objetos como se estivessem em uma prateleira de loja. Você também precisará de algumas imagens para testar o modelo. Se estiver detectando mais de um objeto, você vai querer algumas imagens de teste que contenham todos os objetos.

    > 💁 Imagens com vários objetos diferentes contam para o mínimo de 15 imagens de cada objeto presente na imagem.

    Suas imagens devem ser PNG ou JPEG e ter menos de 6 MB. Se, por exemplo, você as criar com um iPhone, elas podem ser imagens HEIC de alta resolução, que precisarão ser convertidas e talvez reduzidas. Quanto mais imagens, melhor; além disso, você deve ter uma quantidade semelhante de imagens de frutas maduras e verdes.

    O modelo foi projetado para produtos nas prateleiras; portanto, tente fotografar os objetos nas prateleiras.

    Você pode encontrar algumas imagens de exemplo que pode usar na pasta [images](../../../../../5-retail/lessons/1-train-stock-detector/images) de castanhas-de-caju e extrato de tomate.

1. Siga a seção [Carregar e etiquetar imagens do início rápido Criar um detector de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) para carregar suas imagens de treinamento. Crie etiquetas relevantes de acordo com os tipos de objetos que deseja detectar.

    ![As caixas de diálogo de carregamento exibindo o envio de imagens de bananas maduras e verdes](../../../../../translated_images/pt-BR/image-upload-object-detector.77c7892c3093cb59.webp)

    Ao desenhar caixas delimitadoras para os objetos, mantenha-as justas ao redor deles. Pode levar algum tempo para contornar todas as imagens, mas a ferramenta detectará o que considera serem as caixas delimitadoras, tornando o processo mais rápido.

    ![Etiquetando extrato de tomate](../../../../../translated_images/pt-BR/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Se você tiver mais de 15 imagens para cada objeto, poderá treinar após 15 e, em seguida, usar o recurso **Etiquetas sugeridas** . Esse recurso usará o modelo treinado para detectar os objetos nas imagens sem etiquetas. Você poderá confirmar os objetos detectados ou rejeitá-los e redesenhar as caixas delimitadoras. Isso pode economizar *muito* tempo.

1. Siga a seção [Treinar o detector do início rápido Criar um detector de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) para treinar o detector de objetos com suas imagens etiquetadas.

    Você poderá escolher o tipo de treinamento. Selecione **Treinamento rápido**.

Em seguida, o detector de objetos será treinado. O treinamento levará alguns minutos para ser concluído.

## Testar seu detector de objetos

Depois que seu detector de objetos for treinado, você poderá testá-lo fornecendo novas imagens nas quais detectar objetos.

### Tarefa — testar seu detector de objetos

1. Use o botão **Teste rápido** para carregar imagens de teste e verificar se os objetos são detectados. Use as imagens de teste que você criou anteriormente, e não as imagens usadas no treinamento.

    ![3 latas de extrato de tomate detectadas com probabilidades de 38%, 35,5% e 34,6%](../../../../../translated_images/pt-BR/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Experimente todas as imagens de teste disponíveis e observe as probabilidades.

## Treinar novamente seu detector de objetos

Ao testar seu detector de objetos, talvez você não obtenha os resultados esperados, assim como aconteceu com os classificadores de imagens no projeto anterior. Você pode melhorar seu detector de objetos treinando-o novamente com imagens que ele classifica incorretamente.

Sempre que você fizer uma previsão usando a opção de teste rápido, a imagem e os resultados serão armazenados. Você poderá usar essas imagens para treinar novamente seu modelo.

1. Use a guia **Previsões** para localizar as imagens usadas nos testes

1. Confirme as detecções corretas, exclua as incorretas e adicione os objetos que estiverem faltando.

1. Treine novamente e teste o modelo outra vez.

---

## 🚀 Desafio

O que aconteceria se você usasse o detector de objetos com itens parecidos, como latas da mesma marca de extrato de tomate e de tomate picado?

Se você tiver itens parecidos, teste o detector adicionando imagens deles.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Revisão e estudo individual

* Ao treinar seu detector de objetos, você deve ter visto valores de *Precisão*, *Revocação*, e *mAP* que avaliam o modelo criado. Leia sobre o significado desses valores na [seção Avaliar o detector do início rápido Criar um detector de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Leia mais sobre detecção de objetos na [página de detecção de objetos da Wikipédia](https://wikipedia.org/wiki/Object_detection)

## Tarefa

[Comparar domínios](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->