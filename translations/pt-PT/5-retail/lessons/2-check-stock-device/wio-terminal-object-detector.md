# Chame o detetor de objetos a partir do seu dispositivo IoT - Wio Terminal

Depois de publicar o detetor de objetos, pode utilizá-lo a partir do seu dispositivo IoT.

## Copiar o projeto do classificador de imagens

A maior parte do detetor de stock é igual ao classificador de imagens que criou numa lição anterior.

### Tarefa - copiar o projeto do classificador de imagens

1. Ligue a ArduCam ao Wio Terminal, seguindo os passos da [lição 2 do projeto de fabrico](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Também poderá querer fixar a câmara numa posição, por exemplo, pendurando o cabo sobre uma caixa ou uma lata, ou fixando a câmara a uma caixa com fita-cola de dupla face.

1. Crie um projeto Wio Terminal completamente novo com o PlatformIO. Chame a este projeto `stock-counter`.

1. Repita os passos da [lição 2 do projeto de fabrico](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) para capturar imagens com a câmara.

1. Repita os passos da [lição 2 do projeto de fabrico](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) para chamar o classificador de imagens. A maior parte deste código será reutilizada para detetar objetos.

## Alterar o código de classificador para detetor de imagens

O código que utilizou para classificar imagens é muito semelhante ao código para detetar objetos. A principal diferença é o URL chamado, obtido no Custom Vision, e os resultados da chamada.

### Tarefa - alterar o código de classificador para detetor de imagens

1. Adicione a seguinte diretiva include ao início do `main.cpp` ficheiro:

    ```cpp
    #include <vector>
    ```

1. Mude o nome da `classifyImage` função para `detectStock`, tanto o nome da função como a chamada na função `buttonPressed` .

1. Acima da `detectStock` função, declare um limiar para filtrar as deteções com uma probabilidade baixa:

    ```cpp
    const float threshold = 0.3f;
    ```

    Ao contrário de um classificador de imagens, que só devolve um resultado por etiqueta, o detetor de objetos devolve vários resultados. Por isso, é necessário filtrar os que têm uma probabilidade baixa.

1. Acima da `detectStock` função, declare uma função para processar as previsões:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Esta função recebe uma lista de previsões e apresenta-as no monitor série.

1. Na função `detectStock` , substitua o conteúdo do `for` ciclo que percorre as previsões pelo seguinte:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Este código percorre as previsões, comparando a probabilidade com o limiar. Todas as previsões com uma probabilidade superior ao limiar são adicionadas a um `list` e passadas à `processPredictions` função.

1. Carregue e execute o código. Aponte a câmara para objetos numa prateleira e prima o botão C. O resultado será apresentado no monitor série:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Poderá ter de ajustar o `threshold` para um valor adequado às suas imagens.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pt-PT/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Pode encontrar este código na pasta [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 O seu programa de contagem de stock foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->