# Verificar a qualidade da fruta a partir de um dispositivo IoT

![Uma visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-16.215daf18b00631fb.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introdução

Na última lição, aprendeu sobre classificadores de imagens e sobre como treiná-los para detetar fruta boa e má. Para utilizar este classificador de imagens numa aplicação IoT, tem de conseguir capturar uma imagem com algum tipo de câmara e enviá-la para a nuvem para ser classificada.

Nesta lição, vai aprender sobre sensores de câmara e sobre como utilizá-los com um dispositivo IoT para capturar uma imagem. Também vai aprender a chamar o classificador de imagens a partir do seu dispositivo IoT.

Nesta lição, vamos abordar:

* [Sensores de câmara](#camera-sensors)
* [Capturar uma imagem com um dispositivo IoT](#capture-an-image-using-an-iot-device)
* [Publicar o classificador de imagens](#publish-your-image-classifier)
* [Classificar imagens a partir do seu dispositivo IoT](#classify-images-from-your-iot-device)
* [Melhorar o modelo](#Improve-the-model)

## Sensores de câmara

Como o nome sugere, os sensores de câmara são câmaras que pode ligar ao seu dispositivo IoT. Podem tirar fotografias ou capturar vídeo em fluxo contínuo. Algumas devolvem dados de imagem não processados; outras comprimem os dados de imagem num ficheiro de imagem, como JPEG ou PNG. Normalmente, as câmaras compatíveis com dispositivos IoT são muito mais pequenas e têm uma resolução inferior àquelas a que poderá estar habituado, mas também pode obter câmaras de alta resolução que rivalizam com os telemóveis topo de gama. Existem todo o tipo de objetivas intermutáveis, configurações com várias câmaras, câmaras térmicas de infravermelhos ou câmaras UV.

![A luz de uma cena passa através de uma objetiva e é focada num sensor CMOS](../../../../../translated_images/pt-PT/cmos-sensor.75f9cd74decb1371.webp)

A maioria dos sensores de câmara utiliza sensores de imagem em que cada píxel é um fotodíodo. Uma objetiva foca a imagem no sensor de imagem, e milhares ou milhões de fotodíodos detetam a luz que incide em cada um deles e registam-na como dados de píxeis.

> 💁 As objetivas invertem as imagens e, em seguida, o sensor da câmara volta a virar a imagem para a posição correta. Acontece o mesmo com os seus olhos: aquilo que vê é detetado de cabeça para baixo na parte de trás do olho e o cérebro corrige a imagem.

> 🎓 O sensor de imagem é conhecido como sensor de píxeis ativos (APS), e o tipo de APS mais popular é um sensor de semicondutor de óxido metálico complementar, ou CMOS. Talvez já tenha ouvido o termo sensor CMOS usado para designar sensores de câmara.

Os sensores de câmara são sensores digitais que enviam dados de imagem como dados digitais, geralmente com a ajuda de uma biblioteca que fornece a comunicação. As câmaras ligam-se através de protocolos como o SPI para poderem enviar grandes quantidades de dados — as imagens são substancialmente maiores do que os valores únicos provenientes de um sensor, como um sensor de temperatura.

✅ Quais são as limitações relativas ao tamanho das imagens nos dispositivos IoT? Pense sobretudo nas limitações do hardware de microcontroladores.

## Capturar uma imagem com um dispositivo IoT

Pode utilizar o seu dispositivo IoT para capturar uma imagem a classificar.

### Tarefa — capturar uma imagem com um dispositivo IoT

Siga o guia adequado para capturar uma imagem com o seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-camera.md)
* [Computador de placa única — Raspberry Pi](pi-camera.md)
* [Computador de placa única — dispositivo virtual](virtual-device-camera.md)

## Publicar o classificador de imagens

Treinou o classificador de imagens na lição anterior. Antes de o poder utilizar a partir do seu dispositivo IoT, tem de publicar o modelo.

### Iterações do modelo

Quando o seu modelo estava a ser treinado na lição anterior, poderá ter reparado que o separador **Desempenho** apresenta as iterações na lateral. Quando treinou o modelo pela primeira vez, terá visto *Iteração 1* durante o treino. Quando melhorou o modelo utilizando as imagens de previsão, terá visto *Iteração 2* durante o treino.

Sempre que treina o modelo, obtém uma nova iteração. Esta é uma forma de acompanhar as diferentes versões do modelo, treinadas com diferentes conjuntos de dados. Quando faz um **Teste rápido**, há uma lista pendente que pode utilizar para selecionar a iteração, para poder comparar os resultados de várias iterações.

Quando estiver satisfeito com uma iteração, pode publicá-la para que fique disponível para utilização por aplicações externas. Desta forma, pode ter uma versão publicada utilizada pelos seus dispositivos e, em seguida, trabalhar numa nova versão ao longo de várias iterações e publicá-la quando estiver satisfeito com ela.

### Tarefa — publicar uma iteração

As iterações são publicadas no portal do Custom Vision.

1. Aceda ao portal do Custom Vision em [CustomVision.ai](https://customvision.ai) e inicie sessão, caso ainda não tenha a sessão iniciada. Em seguida, abra o seu `fruit-quality-detector` projeto.

1. Selecione o separador **Desempenho** nas opções na parte superior

1. Selecione a iteração mais recente na lista de *iterações* na lateral

1. Selecione o botão **Publicar** correspondente à iteração

    ![O botão Publicar](../../../../../translated_images/pt-PT/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Na caixa de diálogo *Publicar modelo* , defina o *recurso de previsão* como o `fruit-quality-detector-prediction` recurso que criou na lição anterior. Mantenha o nome `Iteration2`e selecione o botão **Publicar** .

1. Depois de publicar, selecione o botão **URL de previsão** . Serão apresentados os detalhes da API de previsão, de que irá precisar para chamar o modelo a partir do seu dispositivo IoT. A secção inferior tem a designação *Se tiver um ficheiro de imagem*, e contém os detalhes de que precisa. Copie o URL apresentado, que será semelhante a:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Onde `<location>` será a localização que utilizou ao criar o seu recurso Custom Vision e `<id>` será um ID longo constituído por letras e números.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pt-PT/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Quando publicar uma nova iteração, esta terá um nome diferente. Como pensa que poderia alterar a iteração utilizada por um dispositivo IoT?

## Classificar imagens a partir do seu dispositivo IoT

Agora pode utilizar estes detalhes de ligação para chamar o classificador de imagens a partir do seu dispositivo IoT.

### Tarefa — classificar imagens a partir do seu dispositivo IoT

Siga o guia adequado para classificar imagens com o seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-classify-image.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-classify-image.md)

## Melhorar o modelo

Poderá constatar que os resultados obtidos com a câmara ligada ao seu dispositivo IoT não correspondem ao que esperava. As previsões nem sempre são tão precisas como quando utiliza imagens carregadas a partir do computador. Isto deve-se ao facto de o modelo ter sido treinado com dados diferentes dos utilizados para fazer previsões.

Para obter os melhores resultados com um classificador de imagens, deve treinar o modelo com imagens tão semelhantes quanto possível às imagens utilizadas nas previsões. Por exemplo, se utilizou a câmara do telemóvel para capturar imagens de treino, a qualidade, a nitidez e a cor das imagens serão diferentes das de uma câmara ligada a um dispositivo IoT.

![Duas fotografias de bananas: uma de baixa resolução e com má iluminação, capturada por um dispositivo IoT, e outra de alta resolução e com boa iluminação, capturada por um telemóvel](../../../../../translated_images/pt-PT/banana-picture-compare.174df164dc326a42.webp)

Na imagem acima, a fotografia da banana à esquerda foi tirada com uma câmara Raspberry Pi; a da direita foi tirada à mesma banana, no mesmo local, com um iPhone. A diferença de qualidade é evidente — a fotografia do iPhone é mais nítida, tem cores mais vivas e maior contraste.

✅ O que mais poderá fazer com que as imagens capturadas pelo seu dispositivo IoT produzam previsões incorretas? Pense nos ambientes em que um dispositivo IoT poderá ser utilizado e nos fatores que podem afetar a imagem capturada.

Para melhorar o modelo, pode voltar a treiná-lo utilizando as imagens capturadas pelo dispositivo IoT.

### Tarefa — melhorar o modelo

1. Classifique várias imagens de fruta madura e não madura com o seu dispositivo IoT.

1. No portal do Custom Vision, volte a treinar o modelo utilizando as imagens do separador *Previsões* .

    > ⚠️ Se necessário, pode consultar [as instruções para voltar a treinar o classificador na lição 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Se as suas imagens forem muito diferentes das imagens originais utilizadas para o treino, pode eliminar todas as imagens originais selecionando-as no separador *Imagens de treino* e selecionando o botão **Eliminar** . Para selecionar uma imagem, passe o cursor sobre ela; será apresentada uma marca de verificação. Selecione essa marca para selecionar ou anular a seleção da imagem.

1. Treine uma nova iteração do modelo e publique-a seguindo os passos acima.

1. Atualize o URL do ponto final no seu código e volte a executar a aplicação.

1. Repita estes passos até ficar satisfeito com os resultados das previsões.

---

## 🚀 Desafio

Qual é o impacto da resolução da imagem ou da iluminação nas previsões?

Experimente alterar a resolução das imagens no código do seu dispositivo e veja se isso afeta a qualidade das imagens. Experimente também alterar a iluminação.

Se fosse criar um dispositivo para comercializar junto de explorações agrícolas ou fábricas, como garantiria que este produz resultados consistentes em todas as ocasiões?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Revisão e estudo autónomo

Treinou o seu modelo Custom Vision utilizando o portal. Isto depende da disponibilidade de imagens — e, no mundo real, poderá não conseguir obter dados de treino que correspondam ao que a câmara do seu dispositivo captura. Pode contornar este problema treinando diretamente a partir do dispositivo através da API de treino, para treinar um modelo com imagens capturadas pelo seu dispositivo IoT.

* Consulte informações sobre a API de treino no [início rápido sobre a utilização do SDK do Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Trabalho

[Responder aos resultados da classificação](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->