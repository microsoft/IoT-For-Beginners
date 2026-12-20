# Verifique a qualidade das frutas usando um dispositivo IoT

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-16.215daf18b00631fb.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introdução

Na última lição, você aprendeu sobre classificadores de imagens e como treiná-los para detectar frutas boas e ruins. Para usar esse classificador de imagens em um aplicativo IoT, você precisa conseguir capturar uma imagem usando algum tipo de câmera e enviá-la à nuvem para ser classificada.

Nesta lição, você aprenderá sobre sensores de câmera e como usá-los com um dispositivo IoT para capturar uma imagem. Você também aprenderá a chamar o classificador de imagens a partir do seu dispositivo IoT.

Nesta lição, abordaremos:

* [Sensores de câmera](#camera-sensors)
* [Capturar uma imagem usando um dispositivo IoT](#capture-an-image-using-an-iot-device)
* [Publicar seu classificador de imagens](#publish-your-image-classifier)
* [Classificar imagens a partir do seu dispositivo IoT](#classify-images-from-your-iot-device)
* [Aprimorar o modelo](#Improve-the-model)

## Sensores de câmera

Como o nome sugere, sensores de câmera são câmeras que você pode conectar ao seu dispositivo IoT. Elas podem tirar fotos ou capturar vídeos em sequência. Algumas retornam dados de imagem brutos; outras comprimem os dados da imagem em um arquivo, como JPEG ou PNG. Geralmente, as câmeras que funcionam com dispositivos IoT são muito menores e têm resolução mais baixa do que aquelas às quais você talvez esteja acostumado, mas é possível encontrar câmeras de alta resolução que rivalizam com os celulares mais avançados. Há todo tipo de lente intercambiável, configurações com várias câmeras, câmeras térmicas infravermelhas ou câmeras UV.

![A luz de uma cena passa por uma lente e é focalizada em um sensor CMOS](../../../../../translated_images/pt-BR/cmos-sensor.75f9cd74decb1371.webp)

A maioria dos sensores de câmera usa sensores de imagem nos quais cada pixel é um fotodiodo. Uma lente focaliza a imagem no sensor de imagem, e milhares ou milhões de fotodiodos detectam a luz que incide sobre cada um deles e a registram como dados de pixel.

> 💁 As lentes invertem as imagens; em seguida, o sensor da câmera as vira novamente para deixá-las na orientação correta. O mesmo acontece com os seus olhos: o que você vê é detectado de cabeça para baixo na parte de trás do olho, e o cérebro corrige a imagem.

> 🎓 O sensor de imagem é conhecido como Sensor de Pixels Ativos (APS), e o tipo mais popular de APS é um sensor semicondutor de óxido metálico complementar, ou CMOS. Talvez você já tenha ouvido o termo sensor CMOS para se referir a sensores de câmera.

Os sensores de câmera são sensores digitais que enviam dados de imagem em formato digital, geralmente com a ajuda de uma biblioteca que fornece a comunicação. As câmeras se conectam usando protocolos como SPI para permitir o envio de grandes quantidades de dados — as imagens são consideravelmente maiores do que os valores únicos de um sensor, como um sensor de temperatura.

✅ Quais são as limitações relacionadas ao tamanho das imagens em dispositivos IoT? Pense especialmente nas restrições do hardware de microcontroladores.

## Capturar uma imagem usando um dispositivo IoT

Você pode usar seu dispositivo IoT para capturar uma imagem que será classificada.

### Tarefa - capturar uma imagem usando um dispositivo IoT

Siga o guia relevante para capturar uma imagem usando seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Computador de placa única - Raspberry Pi](pi-camera.md)
* [Computador de placa única - dispositivo virtual](virtual-device-camera.md)

## Publicar seu classificador de imagens

Você treinou seu classificador de imagens na última lição. Antes de poder usá-lo no seu dispositivo IoT, é preciso publicar o modelo.

### Iterações do modelo

Ao treinar o modelo na última lição, você talvez tenha notado que a guia **Desempenho** mostra as iterações na lateral. Quando você treinou o modelo pela primeira vez, viu a *Iteração 1* em treinamento. Quando aprimorou o modelo usando as imagens de previsão, viu a *Iteração 2* em treinamento.

Cada vez que você treina o modelo, uma nova iteração é criada. Essa é uma forma de acompanhar as diferentes versões do modelo, treinadas com conjuntos de dados diferentes. Ao fazer um **Teste rápido**, há um menu suspenso que você pode usar para selecionar a iteração e comparar os resultados de várias iterações.

Quando estiver satisfeito com uma iteração, você poderá publicá-la para que fique disponível para uso por aplicativos externos. Assim, você pode ter uma versão publicada que seus dispositivos usam enquanto trabalha em uma nova versão ao longo de várias iterações e, quando estiver satisfeito com ela, publicá-la.

### Tarefa - publicar uma iteração

As iterações são publicadas no portal do Custom Vision.

1. Acesse o portal do Custom Vision em [CustomVision.ai](https://customvision.ai) e entre, caso ainda não esteja conectado. Em seguida, abra seu `fruit-quality-detector` projeto.

1. Selecione a guia **Desempenho** entre as opções na parte superior

1. Selecione a iteração mais recente na lista de *Iterações* na lateral

1. Selecione o botão **Publicar** da iteração

    ![O botão Publicar](../../../../../translated_images/pt-BR/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Na caixa de diálogo *Publicar modelo* , defina o *recurso de previsão* como o `fruit-quality-detector-prediction` recurso que você criou na última lição. Mantenha o nome como `Iteration2`e selecione o botão **Publicar** .

1. Depois de publicar, selecione o botão **URL de previsão** . Serão exibidos detalhes da API de previsão, necessários para chamar o modelo a partir do seu dispositivo IoT. A seção inferior é identificada como *Se você tiver um arquivo de imagem*, e esses são os detalhes de que você precisa. Copie a URL exibida, que será parecida com:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Em que `<location>` será o local que você usou ao criar seu recurso do Custom Vision, e `<id>` será um ID longo composto por letras e números.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pt-BR/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Quando uma nova iteração for publicada, ela terá um nome diferente. Como você acha que poderia alterar a iteração usada por um dispositivo IoT?

## Classificar imagens a partir do seu dispositivo IoT

Agora você pode usar esses detalhes de conexão para chamar o classificador de imagens a partir do seu dispositivo IoT.

### Tarefa - classificar imagens a partir do seu dispositivo IoT

Siga o guia relevante para classificar imagens usando seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-classify-image.md)

## Aprimorar o modelo

Talvez você perceba que os resultados obtidos ao usar a câmera conectada ao seu dispositivo IoT não correspondem ao esperado. As previsões nem sempre são tão precisas quanto as feitas com imagens enviadas do computador. Isso acontece porque o modelo foi treinado com dados diferentes dos usados para fazer as previsões.

Para obter os melhores resultados com um classificador de imagens, treine o modelo com imagens que sejam o mais semelhantes possível às usadas para fazer previsões. Por exemplo, se você usou a câmera do celular para capturar imagens de treinamento, a qualidade, a nitidez e as cores serão diferentes das de uma câmera conectada a um dispositivo IoT.

![Duas imagens de bananas: uma de baixa resolução e com pouca iluminação, tirada com um dispositivo IoT, e outra de alta resolução e com boa iluminação, tirada com um celular](../../../../../translated_images/pt-BR/banana-picture-compare.174df164dc326a42.webp)

Na imagem acima, a foto da banana à esquerda foi tirada com uma câmera Raspberry Pi; a da direita mostra a mesma banana, no mesmo local, fotografada com um iPhone. A diferença de qualidade é perceptível: a foto do iPhone é mais nítida, tem cores mais vivas e maior contraste.

✅ O que mais pode fazer com que as imagens capturadas pelo seu dispositivo IoT gerem previsões incorretas? Pense no ambiente em que um dispositivo IoT pode ser usado e nos fatores que podem afetar a imagem capturada.

Para aprimorar o modelo, você pode treiná-lo novamente usando as imagens capturadas pelo dispositivo IoT.

### Tarefa - aprimorar o modelo

1. Classifique várias imagens de frutas maduras e verdes usando seu dispositivo IoT.

1. No portal do Custom Vision, treine novamente o modelo usando as imagens da guia *Previsões* .

    > ⚠️ Se necessário, consulte [as instruções para treinar novamente seu classificador na lição 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Se suas imagens forem muito diferentes das imagens originais usadas no treinamento, você poderá excluir todas as imagens originais selecionando-as na guia *Imagens de treinamento* e selecionando o botão **Excluir** . Para selecionar uma imagem, passe o cursor sobre ela; uma marca de seleção aparecerá. Selecione essa marca para selecionar ou desmarcar a imagem.

1. Treine uma nova iteração do modelo e publique-a seguindo as etapas acima.

1. Atualize a URL do ponto de extremidade no seu código e execute o aplicativo novamente.

1. Repita essas etapas até ficar satisfeito com os resultados das previsões.

---

## 🚀 Desafio

Quanto a resolução ou a iluminação da imagem afeta a previsão?

Tente alterar a resolução das imagens no código do dispositivo e veja se isso faz diferença na qualidade delas. Experimente também alterar a iluminação.

Se você fosse criar um dispositivo comercial para vender a fazendas ou fábricas, como garantiria que ele fornecesse resultados consistentes o tempo todo?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Revisão e estudo individual

Você treinou seu modelo do Custom Vision usando o portal. Isso depende da disponibilidade de imagens — e, no mundo real, talvez não seja possível obter dados de treinamento que correspondam ao que a câmera do seu dispositivo captura. Você pode contornar esse problema treinando diretamente a partir do dispositivo com a API de treinamento, usando imagens capturadas pelo dispositivo IoT para treinar um modelo.

* Leia sobre a API de treinamento no [guia de início rápido do SDK do Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Tarefa

[Responder aos resultados da classificação](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->