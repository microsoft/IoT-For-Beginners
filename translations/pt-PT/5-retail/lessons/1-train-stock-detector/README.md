# Treinar um detetor de objetos

![Uma visão geral desta aula em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-19.cf6973cecadf080c.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral da deteção de objetos com o serviço Azure Custom Vision, um serviço que será abordado nesta aula.

[![Custom Vision 2 - Deteção de objetos facilitada | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Clique na imagem acima para ver o vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introdução

No projeto anterior, usou IA para treinar um classificador de imagens — um modelo que consegue determinar se uma imagem contém algo, como fruta madura ou verde. Outro tipo de modelo de IA que pode ser usado com imagens é o detetor de objetos. Estes modelos não classificam uma imagem através de etiquetas; em vez disso, são treinados para reconhecer objetos e encontrá-los nas imagens. Não só detetam a presença do objeto na imagem, como também identificam a sua localização. Isto permite-lhe contar objetos nas imagens.

Nesta aula, vai aprender sobre a deteção de objetos, incluindo a forma como pode ser utilizada no retalho. Também vai aprender a treinar um detetor de objetos na cloud.

Nesta aula, vamos abordar:

* [Deteção de objetos](#object-detection)
* [Utilizar a deteção de objetos no retalho](#use-object-detection-in-retail)
* [Treinar um detetor de objetos](#train-an-object-detector)
* [Testar o detetor de objetos](#test-your-object-detector)
* [Voltar a treinar o detetor de objetos](#retrain-your-object-detector)

## Deteção de objetos

A deteção de objetos consiste em detetar objetos em imagens com IA. Ao contrário do classificador de imagens que treinou no último projeto, a deteção de objetos não consiste em prever a melhor etiqueta para a imagem inteira, mas em encontrar um ou mais objetos numa imagem.

### Deteção de objetos vs. classificação de imagens

A classificação de imagens consiste em classificar uma imagem como um todo — quais são as probabilidades de a imagem inteira corresponder a cada etiqueta. São devolvidas probabilidades para todas as etiquetas usadas para treinar o modelo.

![Classificação de imagens de cajus e polpa de tomate](../../../../../translated_images/pt-PT/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

No exemplo acima, duas imagens são classificadas com um modelo treinado para classificar embalagens de cajus ou latas de polpa de tomate. A primeira imagem mostra uma embalagem de cajus e tem dois resultados do classificador de imagens:

| Etiqueta            | Probabilidade |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

A segunda imagem mostra uma lata de polpa de tomate e os resultados são:

| Etiqueta            | Probabilidade |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Poderia usar estes valores com uma percentagem limite para prever o que estava na imagem. Mas e se uma imagem contivesse várias latas de polpa de tomate, ou cajus e polpa de tomate? Os resultados provavelmente não seriam os pretendidos. É aqui que entra a deteção de objetos.

A deteção de objetos consiste em treinar um modelo para reconhecer objetos. Em vez de lhe fornecer imagens que contenham o objeto e indicar que cada imagem corresponde a uma etiqueta ou a outra, destaca a secção da imagem que contém o objeto específico e atribui-lhe uma etiqueta. Pode etiquetar um único objeto numa imagem ou vários. Desta forma, o modelo aprende o aspeto do próprio objeto, e não apenas o aspeto das imagens que o contêm.

Quando o utilizar para prever imagens, em vez de receber uma lista de etiquetas e percentagens, receberá uma lista de objetos detetados, com a respetiva caixa delimitadora e a probabilidade de o objeto corresponder à etiqueta atribuída.

> 🎓 *Caixas delimitadoras* são as caixas à volta de um objeto.

![Deteção de objetos em cajus e polpa de tomate](../../../../../translated_images/pt-PT/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

A imagem acima contém uma embalagem de cajus e três latas de polpa de tomate. O detetor de objetos detetou os cajus e devolveu a caixa delimitadora que os contém, juntamente com a probabilidade de a caixa delimitadora conter o objeto — neste caso, 97,6%. O detetor de objetos também detetou três latas de polpa de tomate e apresenta três caixas delimitadoras distintas, uma para cada lata detetada, cada uma com uma probabilidade de conter uma lata de polpa de tomate.

✅ Pense em alguns cenários diferentes em que gostaria de usar modelos de IA baseados em imagens. Quais exigiriam classificação e quais exigiriam deteção de objetos?

### Como funciona a deteção de objetos

A deteção de objetos utiliza modelos complexos de ML. Estes modelos dividem a imagem em várias células e, em seguida, verificam se o centro da caixa delimitadora corresponde ao centro de uma imagem que corresponda a uma das imagens usadas para treinar o modelo. Pode pensar nisto como executar um classificador de imagens em diferentes partes da imagem para procurar correspondências.

> 💁 Isto é uma simplificação drástica. Existem muitas técnicas de deteção de objetos e pode ler mais sobre elas na [página sobre deteção de objetos na Wikipédia](https://wikipedia.org/wiki/Object_detection).

Existem vários modelos diferentes que conseguem realizar a deteção de objetos. Um modelo particularmente conhecido é o [YOLO (You Only Look Once)](https://pjreddie.com/darknet/yolo/), que é incrivelmente rápido e consegue detetar 20 classes diferentes de objetos, como pessoas, cães, garrafas e automóveis.

✅ Informe-se sobre o modelo YOLO em [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Os modelos de deteção de objetos podem ser treinados novamente com aprendizagem por transferência para detetar objetos personalizados.

## Utilizar a deteção de objetos no retalho

A deteção de objetos tem várias aplicações no retalho. Algumas incluem:

* **Verificação e contagem de stock** — reconhecer quando há pouco stock nas prateleiras. Se o stock for demasiado baixo, podem ser enviadas notificações aos funcionários ou aos robôs para reabastecerem as prateleiras.
* **deteção de máscaras** — em lojas com regras de utilização de máscara durante emergências de saúde pública, a deteção de objetos consegue reconhecer pessoas com máscara e sem máscara.
* **Faturação automatizada** — detetar artigos retirados das prateleiras em lojas automatizadas e cobrar os clientes adequadamente.
* **Deteção de perigos** — reconhecer artigos partidos no chão ou líquidos derramados e alertar as equipas de limpeza.

✅ Pesquise: que outras aplicações poderá ter a deteção de objetos no retalho?

## Treinar um detetor de objetos

Pode treinar um detetor de objetos com o Custom Vision, de forma semelhante à que usou para treinar um classificador de imagens.

### Tarefa — criar um detetor de objetos

1. Crie um grupo de recursos para este projeto com o nome `stock-detector`

1. Crie um recurso gratuito de preparação do Custom Vision e um recurso gratuito de previsão do Custom Vision no `stock-detector` grupo de recursos. Atribua-lhes os nomes `stock-detector-training` e `stock-detector-prediction`.

    > 💁 Só pode ter um recurso gratuito de preparação e um recurso gratuito de previsão, por isso certifique-se de que limpou os recursos do projeto das aulas anteriores.

    > ⚠️ Se necessário, pode consultar [as instruções para criar recursos de preparação e previsão do projeto 4, aula 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Aceda ao portal Custom Vision em [CustomVision.ai](https://customvision.ai), e inicie sessão com a conta Microsoft que usou para a sua conta Azure.

1. Siga a secção [Criar um novo projeto do início rápido Criar um detetor de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) para criar um novo projeto do Custom Vision. A interface poderá mudar; esta documentação é sempre a referência mais atualizada.

    Dê ao projeto o nome `stock-detector`.

    Ao criar o projeto, certifique-se de que usa o recurso de `stock-detector-training` que criou anteriormente. Use o tipo de projeto *Deteção de objetos* e o domínio *Produtos nas prateleiras* .

    ![As definições do projeto Custom Vision, com o nome fruit-quality-detector, sem descrição, o recurso fruit-quality-detector-training, o tipo de projeto definido como classificação, o tipo de classificação definido como várias classes e o domínio definido como alimentos](../../../../../translated_images/pt-PT/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ O domínio de produtos nas prateleiras foi concebido especificamente para detetar stock nas prateleiras das lojas. Saiba mais sobre os diferentes domínios na documentação [Selecionar um domínio na documentação do Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Explore durante algum tempo a interface do Custom Vision para o seu detetor de objetos.

### Tarefa — treinar o detetor de objetos

Para treinar o modelo, precisa de um conjunto de imagens que contenham os objetos que pretende detetar.

1. Reúna imagens que contenham o objeto a detetar. Vai precisar de pelo menos 15 imagens de cada objeto a detetar, tiradas de vários ângulos e com diferentes condições de iluminação; quanto mais, melhor. Este detetor de objetos usa o domínio *Produtos nas prateleiras* , por isso, tente dispor os objetos como se estivessem numa prateleira de uma loja. Também vai precisar de algumas imagens para testar o modelo. Se estiver a detetar mais do que um objeto, precisará de algumas imagens de teste que contenham todos os objetos.

    > 💁 As imagens com vários objetos diferentes contam para o mínimo de 15 imagens de cada um dos objetos presentes na imagem.

    As imagens devem estar no formato png ou jpeg e ter menos de 6 MB. Se as criar, por exemplo, com um iPhone, poderão ser imagens HEIC de alta resolução, pelo que terão de ser convertidas e possivelmente reduzidas. Quanto mais imagens, melhor; deve ter um número semelhante de imagens de fruta madura e verde.

    O modelo foi concebido para produtos nas prateleiras, por isso tente fotografar os objetos em prateleiras.

    Pode encontrar algumas imagens de exemplo que pode usar na pasta [images](../../../../../5-retail/lessons/1-train-stock-detector/images) de cajus e polpa de tomate.

1. Siga a secção [Carregar e etiquetar imagens do início rápido Criar um detetor de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) para carregar as imagens de treino. Crie etiquetas adequadas aos tipos de objetos que pretende detetar.

    ![As caixas de diálogo de carregamento mostram o carregamento de imagens de bananas maduras e verdes](../../../../../translated_images/pt-PT/image-upload-object-detector.77c7892c3093cb59.webp)

    Ao desenhar caixas delimitadoras para os objetos, mantenha-as bem ajustadas à volta dos objetos. Pode demorar algum tempo a contornar todas as imagens, mas a ferramenta detetará as caixas delimitadoras que considera corretas, tornando o processo mais rápido.

    ![Etiquetar polpa de tomate](../../../../../translated_images/pt-PT/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Se tiver mais de 15 imagens de cada objeto, pode treinar o modelo depois de 15 e, em seguida, usar a funcionalidade **Etiquetas sugeridas** . Esta funcionalidade usa o modelo treinado para detetar os objetos nas imagens não etiquetadas. Pode então confirmar os objetos detetados ou rejeitá-los e voltar a desenhar as caixas delimitadoras. Isto pode poupar *muito* tempo.

1. Siga a secção [Treinar o detetor do início rápido Criar um detetor de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) para treinar o detetor de objetos com as imagens etiquetadas.

    Será apresentada uma opção para escolher o tipo de treino. Selecione **Treino rápido**.

O detetor de objetos será então treinado. O treino demorará alguns minutos a concluir.

## Testar o detetor de objetos

Depois de treinar o detetor de objetos, pode testá-lo fornecendo-lhe novas imagens para detetar objetos.

### Tarefa — testar o detetor de objetos

1. Use o botão **Teste rápido** para carregar imagens de teste e verificar se os objetos são detetados. Use as imagens de teste que criou anteriormente, não as imagens que usou para o treino.

    ![3 latas de polpa de tomate detetadas com probabilidades de 38%, 35,5% e 34,6%](../../../../../translated_images/pt-PT/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Experimente todas as imagens de teste a que tem acesso e observe as probabilidades.

## Voltar a treinar o detetor de objetos

Ao testar o detetor de objetos, poderá não obter os resultados esperados, tal como aconteceu com os classificadores de imagens no projeto anterior. Pode melhorar o detetor de objetos voltando a treiná-lo com imagens que classificou incorretamente.

Sempre que fizer uma previsão com a opção de teste rápido, a imagem e os resultados são guardados. Pode usar estas imagens para voltar a treinar o modelo.

1. Use o separador **Previsões** para localizar as imagens que usou nos testes

1. Confirme as deteções corretas, elimine as incorretas e adicione os objetos em falta.

1. Volte a treinar e a testar o modelo.

---

## 🚀 Desafio

O que aconteceria se usasse o detetor de objetos com artigos de aspeto semelhante, como latas da mesma marca de polpa de tomate e de tomate picado?

Se tiver artigos de aspeto semelhante, experimente adicionar imagens desses artigos ao detetor de objetos.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Revisão e estudo autónomo

* Ao treinar o detetor de objetos, terá visto valores de *Precisão*, *Revocação*, e *mAP* que avaliam o modelo criado. Informe-se sobre estes valores na secção [Avaliar o detetor do início rápido Criar um detetor de objetos na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Leia mais sobre a deteção de objetos na [página sobre deteção de objetos na Wikipédia](https://wikipedia.org/wiki/Object_detection)

## Trabalho

[Comparar domínios](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->