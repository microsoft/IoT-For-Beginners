# Chamar o detetor de objetos a partir do seu dispositivo IoT - Hardware IoT virtual e Raspberry Pi

Depois de publicado, o seu detetor de objetos pode ser utilizado a partir do seu dispositivo IoT.

## Copiar o projeto do classificador de imagens

A maior parte do seu detetor de stock é igual ao classificador de imagens que criou numa lição anterior.

### Tarefa - copiar o projeto do classificador de imagens

1. Crie uma pasta chamada `stock-counter` no seu computador, se estiver a utilizar um dispositivo IoT virtual, ou no seu Raspberry Pi. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que configura um ambiente virtual.

1. Configure o hardware da câmara.

    * Se estiver a utilizar um Raspberry Pi, terá de instalar a PiCamera. Também poderá querer fixar a câmara numa posição, por exemplo, pendurando o cabo numa caixa ou numa lata, ou fixando a câmara a uma caixa com fita adesiva de dupla face.
    * Se estiver a utilizar um dispositivo IoT virtual, terá de instalar o CounterFit e o shim CounterFit PyCamera. Se pretender utilizar imagens estáticas, capture algumas imagens que o seu detetor de objetos ainda não tenha visto. Se pretender utilizar a câmara Web, certifique-se de que está posicionada de forma a conseguir captar o stock que está a detetar.

1. Repita os passos da [lição 2 do projeto de fabrico](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) para capturar imagens da câmara.

1. Repita os passos da [lição 2 do projeto de fabrico](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) para chamar o classificador de imagens. A maior parte deste código será reutilizada para detetar objetos.

## Alterar o código de um classificador para um detetor de imagens

O código utilizado para classificar imagens é muito semelhante ao código para detetar objetos. A principal diferença está no método chamado no SDK do Custom Vision e nos resultados da chamada.

### Tarefa - alterar o código de um classificador para um detetor de imagens

1. Elimine as três linhas de código que classificam a imagem e processam as previsões:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Remova estas três linhas.

1. Adicione o seguinte código para detetar objetos na imagem:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Este código chama o `detect_image` método no preditor para executar o detetor de objetos. Em seguida, reúne todas as previsões com uma probabilidade superior a um limiar e apresenta-as na consola.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Execute este código para capturar uma imagem, enviá-la para o detetor de objetos e apresentar os objetos detetados. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que tem uma imagem adequada selecionada no CounterFit ou de que a câmara Web está selecionada. Se estiver a utilizar um Raspberry Pi, certifique-se de que a câmara está apontada para objetos numa prateleira.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Poderá ter de ajustar o `threshold` para um valor adequado às suas imagens.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pt-PT/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Pode encontrar este código na pasta [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ou na pasta [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 O seu programa de contagem de stock foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->