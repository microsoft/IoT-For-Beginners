# Chame seu detector de objetos a partir do seu dispositivo IoT - Wio Terminal

Depois que o detector de objetos for publicado, ele poderá ser usado no seu dispositivo IoT.

## Copie o projeto do classificador de imagens

A maior parte do detector de estoque é igual ao classificador de imagens que você criou em uma lição anterior.

### Tarefa - copiar o projeto do classificador de imagens

1. Conecte sua ArduCam ao Wio Terminal, seguindo as etapas da [lição 2 do projeto de manufatura](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Talvez você também queira fixar a câmera em uma única posição, por exemplo, pendurando o cabo sobre uma caixa ou lata, ou fixando a câmera a uma caixa com fita dupla face.

1. Crie um novo projeto do Wio Terminal usando o PlatformIO. Dê a este projeto o nome `stock-counter`.

1. Repita as etapas da [lição 2 do projeto de manufatura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) para capturar imagens da câmera.

1. Repita as etapas da [lição 2 do projeto de manufatura](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) para chamar o classificador de imagens. A maior parte desse código será reutilizada para detectar objetos.

## Altere o código de um classificador para um detector de imagens

O código usado para classificar imagens é muito semelhante ao código para detectar objetos. A principal diferença está na URL chamada, obtida no Custom Vision, e nos resultados dessa chamada.

### Tarefa - alterar o código de um classificador para um detector de imagens

1. Adicione a seguinte diretiva include ao início do `main.cpp` arquivo:

    ```cpp
    #include <vector>
    ```

1. Renomeie a `classifyImage` função para `detectStock`, tanto o nome da função quanto a chamada na `buttonPressed` função.

1. Acima da `detectStock` função, declare um limite para filtrar as detecções com baixa probabilidade:

    ```cpp
    const float threshold = 0.3f;
    ```

    Ao contrário de um classificador de imagens, que retorna apenas um resultado por tag, o detector de objetos retorna vários resultados; portanto, é necessário filtrar os que têm baixa probabilidade.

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

    Ela recebe uma lista de previsões e as imprime no monitor serial.

1. Na `detectStock` função, substitua o conteúdo do `for` loop que percorre as previsões pelo seguinte:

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

    Esse código percorre as previsões, comparando a probabilidade com o limite. Todas as previsões com probabilidade acima do limite são adicionadas a um `list` e passadas para a `processPredictions` função.

1. Carregue e execute seu código. Aponte a câmera para objetos em uma prateleira e pressione o botão C. Você verá a saída no monitor serial:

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

    > 💁 Talvez seja necessário ajustar o `threshold` para um valor adequado às suas imagens.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pt-BR/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Você pode encontrar esse código na pasta [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Seu programa de contagem de estoque foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->