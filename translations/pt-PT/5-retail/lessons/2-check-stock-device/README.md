# Verificar o stock a partir de um dispositivo IoT

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-20.0211df9551a8abb3.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introdução

Na lição anterior, aprendeste sobre as diferentes utilizações da deteção de objetos no retalho. Também aprendeste a treinar um detetor de objetos para identificar stock. Nesta lição, vais aprender a utilizar o teu detetor de objetos a partir do teu dispositivo IoT para contar o stock.

Nesta lição, vamos abordar:

* [Contagem de stock](#stock-counting)
* [Chamar o detetor de objetos a partir do dispositivo IoT](#call-your-object-detector-from-your-iot-device)
* [Caixas delimitadoras](#bounding-boxes)
* [Voltar a treinar o modelo](#retrain-the-model)
* [Contar o stock](#count-stock)

> 🗑 Esta é a última lição deste projeto. Por isso, depois de concluíres esta lição e a tarefa, não te esqueças de limpar os serviços na cloud. Vais precisar dos serviços para concluir a tarefa, por isso, certifica-te de que a concluis primeiro.
>
> Consulta o [guia para limpar o teu projeto](../../../clean-up.md) se precisares de instruções sobre como o fazer.

## Contagem de stock

Os detetores de objetos podem ser utilizados para verificar o stock, quer contando os artigos, quer garantindo que estão onde deveriam estar. Os dispositivos IoT com câmaras podem ser implementados em toda a loja para monitorizar o stock, começando pelas zonas de maior movimento, onde é importante repor os artigos, como as áreas onde estão armazenadas pequenas quantidades de artigos de elevado valor.

Por exemplo, se uma câmara estiver apontada para um conjunto de prateleiras com capacidade para 8 latas de concentrado de tomate e um detetor de objetos detetar apenas 7 latas, então falta uma e é necessário repor o stock.

![7 latas de concentrado de tomate numa prateleira, 4 na fila superior, 3 em cima](../../../../../translated_images/pt-PT/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Na imagem acima, um detetor de objetos detetou 7 latas de concentrado de tomate numa prateleira com capacidade para 8 latas. O dispositivo IoT pode não só enviar uma notificação a indicar que é necessário repor o stock, como também indicar a localização do artigo em falta, um dado importante se estiveres a utilizar robôs para repor as prateleiras.

> 💁 Dependendo da loja e da popularidade do artigo, provavelmente não seria necessário repor o stock se faltasse apenas 1 lata. Terias de criar um algoritmo que determinasse quando repor o stock com base nos teus produtos, nos clientes e noutros critérios.

✅ Em que outros cenários poderias combinar a deteção de objetos com robôs?

Por vezes, pode haver artigos errados nas prateleiras. Isto pode dever-se a um erro humano ao repor o stock ou a clientes que mudam de ideias sobre uma compra e deixam um artigo no primeiro espaço disponível. No caso de um artigo não perecível, como os enlatados, isto é apenas um incómodo. Se for um artigo perecível, como um produto congelado ou refrigerado, pode deixar de ser possível vendê-lo, pois poderá ser impossível saber quanto tempo esteve fora do congelador.

A deteção de objetos pode ser utilizada para detetar artigos inesperados, alertando novamente uma pessoa ou um robô para devolver o artigo assim que for detetado.

![Uma lata de milho para bebé perdida na prateleira do concentrado de tomate](../../../../../translated_images/pt-PT/stock-rogue-corn.be1f3ada8c457854.webp)

Na imagem acima, foi colocada uma lata de milho para bebé na prateleira, ao lado do concentrado de tomate. O detetor de objetos detetou-a, permitindo que o dispositivo IoT avise uma pessoa ou um robô para devolver a lata ao local correto.

## Chamar o detetor de objetos a partir do dispositivo IoT

Podes chamar, a partir do teu dispositivo IoT, o detetor de objetos que treinaste na lição anterior.

### Tarefa - publicar uma iteração do detetor de objetos

As iterações são publicadas no portal Custom Vision.

1. Acede ao portal Custom Vision em [CustomVision.ai](https://customvision.ai) e inicia sessão, caso ainda não tenhas a sessão iniciada. Em seguida, abre o teu `stock-detector` projeto.

1. Seleciona o separador **Desempenho** nas opções na parte superior

1. Seleciona a iteração mais recente na lista de *Iterações* na barra lateral

1. Seleciona o botão **Publicar** da iteração

    ![O botão Publicar](../../../../../translated_images/pt-PT/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Na caixa de diálogo *Publicar modelo* , define o *recurso de previsão* como o `stock-detector-prediction` recurso que criaste na lição anterior. Mantém o nome atual `Iteration2`e seleciona o botão **Publicar** .

1. Depois de publicar, seleciona o botão **URL de previsão** . Serão apresentados os detalhes da API de previsão, de que precisarás para chamar o modelo a partir do teu dispositivo IoT. A secção inferior tem o nome *Se tiveres um ficheiro de imagem*, e estes são os detalhes que pretendes. Copia o URL apresentado, que será semelhante a:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Onde `<location>` será a localização que utilizaste ao criar o teu recurso do Custom Vision, e `<id>` será um ID longo composto por letras e números.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pt-PT/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Quando é publicada uma nova iteração, esta tem um nome diferente. Como achas que poderias alterar a iteração utilizada por um dispositivo IoT?

### Tarefa - chamar o detetor de objetos a partir do dispositivo IoT

Segue o guia adequado abaixo para utilizar o detetor de objetos a partir do teu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Computador de placa única - Raspberry Pi/Dispositivo virtual](single-board-computer-object-detector.md)

## Caixas delimitadoras

Quando utilizas o detetor de objetos, não só recebes os objetos detetados, juntamente com as respetivas etiquetas e probabilidades, como também as caixas delimitadoras dos objetos. Estas definem onde o detetor de objetos detetou o objeto com a probabilidade indicada.

> 💁 Uma caixa delimitadora é uma caixa que define a área que contém o objeto detetado, ou seja, uma caixa que define os limites do objeto.

Os resultados de uma previsão no separador **Previsões** do Custom Vision apresentam as caixas delimitadoras desenhadas sobre a imagem enviada para previsão.

![4 latas de concentrado de tomate numa prateleira, com previsões para as 4 deteções: 35,8%, 33,5%, 25,7% e 16,6%](../../../../../translated_images/pt-PT/custom-vision-stock-prediction.942266ab1bcca341.webp)

Na imagem acima, foram detetadas 4 latas de concentrado de tomate. Nos resultados, é sobreposto um quadrado vermelho a cada objeto detetado na imagem, que indica a caixa delimitadora do objeto.

✅ Abre as previsões no Custom Vision e verifica as caixas delimitadoras.

As caixas delimitadoras são definidas por 4 valores: topo, esquerda, altura e largura. Estes valores estão numa escala de 0 a 1 e representam as posições como percentagem do tamanho da imagem. A origem (a posição 0,0) é o canto superior esquerdo da imagem. Assim, o valor do topo corresponde à distância a partir do topo, e a parte inferior da caixa delimitadora fica no topo mais a altura.

![Uma caixa delimitadora em torno de uma lata de concentrado de tomate](../../../../../translated_images/pt-PT/bounding-box.1420a7ea0d3d15f7.webp)

A imagem acima tem 600 píxeis de largura e 800 píxeis de altura. A caixa delimitadora começa a 320 píxeis do topo, o que corresponde a uma coordenada de topo de 0,4 (800 x 0,4 = 320). A partir da esquerda, a caixa delimitadora começa a 240 píxeis, o que corresponde a uma coordenada à esquerda de 0,4 (600 x 0,4 = 240). A altura da caixa delimitadora é de 240 píxeis, o que corresponde a um valor de altura de 0,3 (800 x 0,3 = 240). A largura da caixa delimitadora é de 120 píxeis, o que corresponde a um valor de largura de 0,2 (600 x 0,2 = 120).

| Coordenada | Valor |
| ---------- | ----: |
| Topo        | 0.4   |
| Esquerda       | 0.4   |
| Altura     | 0.3   |
| Largura      | 0.2   |

A utilização de valores percentuais entre 0 e 1 significa que, independentemente do tamanho para o qual a imagem seja redimensionada, a caixa delimitadora começa a 0,4 do percurso na horizontal e na vertical, e tem 0,3 da altura e 0,2 da largura.

Podes utilizar caixas delimitadoras em conjunto com as probabilidades para avaliar a precisão de uma deteção. Por exemplo, um detetor de objetos pode detetar vários objetos sobrepostos, como detetar uma lata dentro de outra. O teu código pode analisar as caixas delimitadoras, perceber que isso é impossível e ignorar os objetos que se sobrepõem significativamente a outros objetos.

![Duas caixas delimitadoras sobrepostas a uma lata de concentrado de tomate](../../../../../translated_images/pt-PT/overlap-object-detection.d431e03cae75072a.webp)

No exemplo acima, uma caixa delimitadora indica uma lata de concentrado de tomate prevista com 78,3%. Uma segunda caixa delimitadora é ligeiramente mais pequena e está dentro da primeira, com uma probabilidade de 64,3%. O teu código pode verificar as caixas delimitadoras, constatar que se sobrepõem totalmente e ignorar a de menor probabilidade, pois não é possível uma lata estar dentro de outra.

✅ Consegues imaginar uma situação em que seja válido detetar um objeto dentro de outro?

## Voltar a treinar o modelo

Tal como acontece com o classificador de imagens, podes voltar a treinar o teu modelo utilizando dados capturados pelo teu dispositivo IoT. A utilização destes dados do mundo real garante que o modelo funciona bem quando é utilizado a partir do dispositivo IoT.

Ao contrário do classificador de imagens, não podes simplesmente etiquetar uma imagem. Em vez disso, tens de rever todas as caixas delimitadoras detetadas pelo modelo. Se uma caixa estiver em torno do objeto errado, tem de ser eliminada; se estiver na localização errada, tem de ser ajustada.

### Tarefa - voltar a treinar o modelo

1. Certifica-te de que capturaste uma variedade de imagens com o teu dispositivo IoT.

1. No separador **Previsões** , seleciona uma imagem. Verás caixas vermelhas que indicam as caixas delimitadoras dos objetos detetados.

1. Verifica cada caixa delimitadora. Seleciona-a primeiro para veres uma janela de contexto com a etiqueta. Se necessário, utiliza as alças nos cantos da caixa delimitadora para ajustar o tamanho. Se a etiqueta estiver errada, remove-a com o botão **X** e adiciona a etiqueta correta. Se a caixa delimitadora não contiver um objeto, elimina-a com o botão do caixote do lixo.

1. Quando terminares, fecha o editor e a imagem passará do separador **Previsões** para o separador **Imagens de treino** . Repete o processo para todas as previsões.

1. Utiliza o botão **Treinar** para voltar a treinar o modelo. Depois de o treino terminar, publica a iteração e atualiza o dispositivo IoT para utilizar o URL da nova iteração.

1. Implementa novamente o teu código e testa o dispositivo IoT.

## Contar o stock

Combinando o número de objetos detetados com as caixas delimitadoras, podes contar o stock numa prateleira.

### Tarefa - contar o stock

Segue o guia adequado abaixo para contar o stock utilizando os resultados do detetor de objetos no teu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Computador de placa única - Raspberry Pi/Dispositivo virtual](single-board-computer-count-stock.md)

---

## 🚀 Desafio

Consegues detetar stock incorreto? Treina o teu modelo com vários objetos e, em seguida, atualiza a tua aplicação para te alertar se for detetado stock incorreto.

Podes até ir mais longe e detetar stock lado a lado na mesma prateleira, verificando se algum artigo foi colocado no sítio errado ao definir limites para as caixas delimitadoras.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Revisão e estudo autónomo

* Sabe mais sobre como conceber um sistema de ponta a ponta para a deteção de stock no [guia de padrões para deteção de ruturas de stock na periferia, na documentação da Microsoft](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Descobre outras formas de criar soluções de retalho de ponta a ponta que combinam vários serviços IoT e cloud, vendo este vídeo [Por detrás dos bastidores de uma solução de retalho - demonstração prática! no YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Tarefa

[Utiliza o teu detetor de objetos na periferia](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->