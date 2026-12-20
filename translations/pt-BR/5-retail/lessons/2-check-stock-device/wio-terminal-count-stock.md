# Conte o estoque com seu dispositivo IoT - Wio Terminal

Uma combinação das previsões e de suas caixas delimitadoras pode ser usada para contar o estoque em uma imagem.

## Contar o estoque

![4 latas de extrato de tomate, cada uma com uma caixa delimitadora ao redor](../../../../../translated_images/pt-BR/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Na imagem acima, as caixas delimitadoras se sobrepõem um pouco. Se essa sobreposição fosse muito maior, as caixas poderiam indicar o mesmo objeto. Para contar os objetos corretamente, é preciso ignorar as caixas com uma sobreposição significativa.

### Tarefa - contar o estoque ignorando sobreposições

1. Abra seu `stock-counter` projeto, se ele ainda não estiver aberto.

1. Acima da `processPredictions` função, adicione o seguinte código:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Isso define o percentual de sobreposição permitido antes que as caixas delimitadoras sejam consideradas como o mesmo objeto. 0.20 define uma sobreposição de 20%.

1. Abaixo disso e acima da `processPredictions` função, adicione o seguinte código para calcular a sobreposição entre dois retângulos:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    Este código define uma `Point` estrutura para armazenar pontos na imagem e uma `Rect` estrutura para definir um retângulo usando as coordenadas do canto superior esquerdo e do canto inferior direito. Em seguida, define uma `area` função que calcula a área de um retângulo a partir das coordenadas do canto superior esquerdo e do canto inferior direito.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Abaixo da `overlappingArea` função, declare uma função para converter uma caixa delimitadora em um `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    Isso recebe uma previsão do detector de objetos, extrai a caixa delimitadora e usa os valores dessa caixa para definir um retângulo. O lado direito é calculado somando a largura ao lado esquerdo. A parte inferior é calculada somando a altura ao topo.

1. As previsões precisam ser comparadas entre si e, se duas previsões tiverem uma sobreposição maior que o limite, uma delas deverá ser excluída. O limite de sobreposição é um percentual, então ele precisa ser multiplicado pelo tamanho da menor caixa delimitadora para verificar se a sobreposição excede o percentual informado da caixa delimitadora, e não o percentual informado da imagem inteira. Comece excluindo o conteúdo de `processPredictions` , a função.

1. Adicione o seguinte à `processPredictions` função vazia:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    Este código declara um vetor para armazenar as previsões que não se sobrepõem. Em seguida, percorre todas as previsões, criando um `Rect` a partir da caixa delimitadora.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Depois disso, adicione o seguinte código para enviar os detalhes das previsões aprovadas ao monitor serial:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    Este código percorre as previsões aprovadas e exibe seus detalhes no monitor serial.

1. Abaixo disso, adicione código para exibir o número de itens contados no monitor serial:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Isso poderia então ser enviado a um serviço de IoT para emitir um alerta quando os níveis de estoque estivessem baixos.

1. Carregue e execute seu código. Aponte a câmera para objetos em uma prateleira e pressione o botão C. Experimente ajustar o valor de `overlap_threshold` para ver previsões sendo ignoradas.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 Você pode encontrar este código na pasta [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Seu programa contador de estoque foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->