# Chame o detector de objetos do seu dispositivo IoT - Hardware IoT Virtual e Raspberry Pi

Depois que o detector de objetos for publicado, ele poderá ser usado no seu dispositivo IoT.

## Copie o projeto do classificador de imagens

A maior parte do seu detector de estoque é igual ao classificador de imagens que você criou em uma lição anterior.

### Tarefa - copiar o projeto do classificador de imagens

1. Crie uma pasta chamada `stock-counter` no seu computador, se estiver usando um dispositivo IoT virtual, ou no Raspberry Pi. Se estiver usando um dispositivo IoT virtual, configure um ambiente virtual.

1. Configure o hardware da câmera.

    * Se estiver usando um Raspberry Pi, será necessário instalar a PiCamera. Talvez você também queira fixar a câmera em uma posição, por exemplo, pendurando o cabo sobre uma caixa ou lata, ou prendendo a câmera a uma caixa com fita dupla-face.
    * Se estiver usando um dispositivo IoT virtual, será necessário instalar o CounterFit e o shim PyCamera do CounterFit. Se for usar imagens estáticas, capture algumas imagens que o detector de objetos ainda não tenha visto. Se for usar sua webcam, posicione-a de modo que ela consiga ver o estoque que você está detectando.

1. Repita as etapas da [lição 2 do projeto de manufatura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) para capturar imagens da câmera.

1. Repita as etapas da [lição 2 do projeto de manufatura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) para chamar o classificador de imagens. A maior parte desse código será reutilizada para detectar objetos.

## Altere o código de um classificador para um detector de imagens

O código usado para classificar imagens é muito semelhante ao código para detectar objetos. A principal diferença está no método chamado no SDK do Custom Vision e nos resultados da chamada.

### Tarefa - alterar o código de um classificador para um detector de imagens

1. Exclua as três linhas de código que classificam a imagem e processam as previsões:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Remova estas três linhas.

1. Adicione o código a seguir para detectar objetos na imagem:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Este código chama o `detect_image` método no preditor para executar o detector de objetos. Em seguida, reúne todas as previsões com probabilidade acima de um limite e as imprime no console.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Execute este código para capturar uma imagem, enviá-la ao detector de objetos e imprimir os objetos detectados. Se estiver usando um dispositivo IoT virtual, verifique se há uma imagem apropriada definida no CounterFit ou se sua webcam está selecionada. Se estiver usando um Raspberry Pi, certifique-se de que a câmera esteja apontada para objetos em uma prateleira.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Talvez seja necessário ajustar o `threshold` para um valor apropriado para suas imagens.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pt-BR/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Você pode encontrar este código na pasta [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ou [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) folder.

😀 Seu programa de contagem de estoque foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->