# Verificar o estoque usando um dispositivo IoT

![Uma visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-20.0211df9551a8abb3.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para vê-la em tamanho maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introdução

Na lição anterior, você aprendeu sobre os diferentes usos da detecção de objetos no varejo. Você também aprendeu a treinar um detector de objetos para identificar o estoque. Nesta lição, você aprenderá a usar o detector de objetos no seu dispositivo IoT para contar o estoque.

Nesta lição, abordaremos:

* [Contagem de estoque](#stock-counting)
* [Chamar o detector de objetos pelo dispositivo IoT](#call-your-object-detector-from-your-iot-device)
* [Caixas delimitadoras](#bounding-boxes)
* [Treinar o modelo novamente](#retrain-the-model)
* [Contar o estoque](#count-stock)

> 🗑 Esta é a última lição deste projeto. Portanto, depois de concluir esta lição e a tarefa, não se esqueça de limpar seus serviços de nuvem. Você precisará dos serviços para concluir a tarefa, então conclua-a primeiro.
>
> Consulte [o guia de limpeza do projeto](../../../clean-up.md) se precisar de instruções sobre como fazer isso.

## Contagem de estoque

Os detectores de objetos podem ser usados para verificar o estoque, seja contando os itens ou garantindo que estejam onde deveriam. Dispositivos IoT com câmeras podem ser instalados por toda a loja para monitorar o estoque, começando pelos pontos críticos onde é importante repor os itens, como áreas com pequenas quantidades de produtos de alto valor.

Por exemplo, se uma câmera estiver apontada para um conjunto de prateleiras que comporta 8 latas de extrato de tomate e um detector de objetos detectar apenas 7 latas, então falta uma e ela precisa ser reposta.

![7 latas de extrato de tomate em uma prateleira, 4 na fileira de cima e 3 na de baixo](../../../../../translated_images/pt-BR/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Na imagem acima, um detector de objetos detectou 7 latas de extrato de tomate em uma prateleira que comporta 8 latas. O dispositivo IoT pode não apenas enviar uma notificação informando que é preciso repor o estoque, mas também indicar a localização do item que está faltando. Esse é um dado importante caso você esteja usando robôs para repor as prateleiras.

> 💁 Dependendo da loja e da popularidade do item, provavelmente não seria necessário repor o estoque se faltasse apenas 1 lata. Você precisaria criar um algoritmo que determinasse quando repor o estoque com base nos produtos, nos clientes e em outros critérios.

✅ Em que outros cenários você poderia combinar a detecção de objetos com robôs?

Às vezes, os itens errados podem estar nas prateleiras. Isso pode acontecer por erro humano durante a reposição ou porque um cliente mudou de ideia sobre uma compra e colocou um item de volta no primeiro espaço disponível. Quando se trata de um item não perecível, como um alimento enlatado, isso é apenas um incômodo. Se for um item perecível, como um produto congelado ou refrigerado, talvez não seja mais possível vendê-lo, pois pode ser impossível saber por quanto tempo ficou fora do freezer.

A detecção de objetos pode ser usada para identificar itens inesperados, alertando novamente uma pessoa ou um robô para devolver o item assim que ele for detectado.

![Uma lata de milho-bebê perdida na prateleira de extrato de tomate](../../../../../translated_images/pt-BR/stock-rogue-corn.be1f3ada8c457854.webp)

Na imagem acima, uma lata de milho-bebê foi colocada na prateleira ao lado do extrato de tomate. O detector de objetos a identificou, permitindo que o dispositivo IoT avise uma pessoa ou um robô para devolver a lata ao local correto.

## Chamar o detector de objetos pelo dispositivo IoT

É possível chamar pelo dispositivo IoT o detector de objetos que você treinou na lição anterior.

### Tarefa - publicar uma iteração do detector de objetos

As iterações são publicadas no portal do Custom Vision.

1. Acesse o portal do Custom Vision em [CustomVision.ai](https://customvision.ai) e entre na sua conta, caso ainda não esteja conectado. Em seguida, abra seu `stock-detector` projeto.

1. Selecione a guia **Desempenho** entre as opções na parte superior

1. Selecione a iteração mais recente na lista de *Iterações* na lateral

1. Selecione o botão **Publicar** da iteração

    ![O botão Publicar](../../../../../translated_images/pt-BR/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Na caixa de diálogo *Publicar modelo* , defina o *recurso de previsão* como o `stock-detector-prediction` recurso que você criou na lição anterior. Mantenha o nome `Iteration2`e selecione o botão **Publicar** .

1. Depois de publicar, selecione o botão **URL de previsão** . Isso exibirá os detalhes da API de previsão, necessários para chamar o modelo pelo dispositivo IoT. A seção inferior está identificada como *Se você tiver um arquivo de imagem*, e esses forem os detalhes desejados. Copie a URL exibida, que será parecida com:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Onde `<location>` será a localização que você usou ao criar o recurso do Custom Vision, e `<id>` será um ID longo composto por letras e números.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pt-BR/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Quando uma nova iteração é publicada, ela recebe um nome diferente. Como você acha que poderia alterar a iteração usada por um dispositivo IoT?

### Tarefa - chamar o detector de objetos pelo dispositivo IoT

Siga o guia correspondente abaixo para usar o detector de objetos pelo dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Computador de placa única - Raspberry Pi/Dispositivo virtual](single-board-computer-object-detector.md)

## Caixas delimitadoras

Ao usar o detector de objetos, você recebe não apenas os objetos detectados com suas tags e probabilidades, mas também as caixas delimitadoras dos objetos. Elas indicam onde o detector de objetos identificou o objeto com a probabilidade informada.

> 💁 Uma caixa delimitadora é uma caixa que define a área que contém o objeto detectado, ou seja, delimita os contornos do objeto.

Os resultados de uma previsão na guia **Previsões** do Custom Vision mostram as caixas delimitadoras desenhadas sobre a imagem enviada para previsão.

![4 latas de extrato de tomate em uma prateleira, com previsões para as 4 detecções: 35,8%, 33,5%, 25,7% e 16,6%](../../../../../translated_images/pt-BR/custom-vision-stock-prediction.942266ab1bcca341.webp)

Na imagem acima, foram detectadas 4 latas de extrato de tomate. Nos resultados, há um quadrado vermelho sobre cada objeto detectado na imagem, indicando a caixa delimitadora do objeto.

✅ Abra as previsões no Custom Vision e confira as caixas delimitadoras.

As caixas delimitadoras são definidas por 4 valores: topo, esquerda, altura e largura. Esses valores estão em uma escala de 0 a 1 e representam as posições como porcentagens do tamanho da imagem. A origem (a posição 0,0) fica no canto superior esquerdo da imagem. Portanto, o valor de topo é a distância a partir do topo, e a parte inferior da caixa delimitadora corresponde ao topo mais a altura.

![Uma caixa delimitadora em torno de uma lata de extrato de tomate](../../../../../translated_images/pt-BR/bounding-box.1420a7ea0d3d15f7.webp)

A imagem acima tem 600 pixels de largura e 800 pixels de altura. A caixa delimitadora começa a 320 pixels do topo, o que resulta em uma coordenada de topo de 0,4 (800 x 0,4 = 320). A partir da esquerda, a caixa delimitadora começa a 240 pixels, o que resulta em uma coordenada esquerda de 0,4 (600 x 0,4 = 240). A altura da caixa delimitadora é de 240 pixels, o que resulta em um valor de altura de 0,3 (800 x 0,3 = 240). A largura da caixa delimitadora é de 120 pixels, o que resulta em um valor de largura de 0,2 (600 x 0,2 = 120).

| Coordenada | Valor |
| ---------- | ----: |
| Topo        | 0.4   |
| Esquerda       | 0.4   |
| Altura     | 0.3   |
| Largura      | 0.2   |

Usar valores percentuais de 0 a 1 significa que, independentemente do tamanho para o qual a imagem seja redimensionada, a caixa delimitadora começará a 0,4 da largura e da altura e terá 0,3 da altura e 0,2 da largura.

Você pode combinar caixas delimitadoras com probabilidades para avaliar a precisão de uma detecção. Por exemplo, um detector de objetos pode detectar vários objetos sobrepostos, como uma lata dentro de outra. Seu código poderia analisar as caixas delimitadoras, perceber que isso é impossível e ignorar os objetos que se sobrepõem significativamente a outros.

![Duas caixas delimitadoras sobrepostas em uma lata de extrato de tomate](../../../../../translated_images/pt-BR/overlap-object-detection.d431e03cae75072a.webp)

No exemplo acima, uma caixa delimitadora indicou uma lata de extrato de tomate prevista com 78,3% de probabilidade. Uma segunda caixa delimitadora, um pouco menor, está dentro da primeira, com probabilidade de 64,3%. Seu código pode verificar as caixas delimitadoras, perceber que elas se sobrepõem completamente e ignorar a probabilidade mais baixa, pois uma lata não pode estar dentro de outra.

✅ Você consegue pensar em uma situação em que seja válido detectar um objeto dentro de outro?

## Treinar o modelo novamente

Assim como no classificador de imagens, você pode treinar novamente seu modelo usando dados capturados pelo dispositivo IoT. O uso desses dados do mundo real garantirá que o modelo funcione bem quando for usado pelo dispositivo IoT.

Diferentemente do classificador de imagens, não basta adicionar uma tag à imagem. Em vez disso, você precisa revisar todas as caixas delimitadoras detectadas pelo modelo. Se uma caixa estiver em torno do objeto errado, ela deverá ser excluída; se estiver na posição errada, deverá ser ajustada.

### Tarefa - treinar novamente o modelo

1. Capture uma variedade de imagens usando seu dispositivo IoT.

1. Na guia **Previsões** , selecione uma imagem. Você verá caixas vermelhas indicando as caixas delimitadoras dos objetos detectados.

1. Revise cada caixa delimitadora. Primeiro, selecione-a para ver uma janela pop-up com a tag. Use as alças nos cantos da caixa delimitadora para ajustar seu tamanho, se necessário. Se a tag estiver errada, remova-a com o botão **X** e adicione a tag correta. Se a caixa delimitadora não contiver um objeto, exclua-a com o botão da lixeira.

1. Quando terminar, feche o editor e a imagem passará da guia **Previsões** para a guia **Imagens de treinamento** . Repita o processo para todas as previsões.

1. Use o botão **Treinar** para treinar novamente o modelo. Depois que o treinamento terminar, publique a iteração e atualize o dispositivo IoT para usar a URL da nova iteração.

1. Reimplante seu código e teste o dispositivo IoT.

## Contar o estoque

Combinando a quantidade de objetos detectados com as caixas delimitadoras, você pode contar o estoque em uma prateleira.

### Tarefa - contar o estoque

Siga o guia correspondente abaixo para contar o estoque usando os resultados do detector de objetos no seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Computador de placa única - Raspberry Pi/Dispositivo virtual](single-board-computer-count-stock.md)

---

## 🚀 Desafio

Você consegue detectar itens no lugar errado? Treine seu modelo com vários objetos e atualize seu aplicativo para alertar você quando um item errado for detectado.

Você pode ir além e detectar itens lado a lado na mesma prateleira, verificando se algo foi colocado no lugar errado ao definir limites para as caixas delimitadoras.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Revisão e estudo individual

* Saiba mais sobre como projetar um sistema completo de detecção de estoque no guia de padrões [Detecção de produtos em falta na borda, na Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Conheça outras maneiras de criar soluções completas para o varejo combinando vários serviços de IoT e nuvem assistindo a este [Por dentro de uma solução para o varejo - Hands On! vídeo no YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Tarefa

[Use seu detector de objetos na borda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->