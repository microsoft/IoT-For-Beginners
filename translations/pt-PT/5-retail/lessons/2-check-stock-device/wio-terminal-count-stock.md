# Contar o stock a partir do seu dispositivo IoT - Wio Terminal

Uma combinação das previsões e das respetivas caixas delimitadoras pode ser usada para contar o stock numa imagem.

## Contar o stock

![4 latas de polpa de tomate com caixas delimitadoras à volta de cada lata](../../../../../translated_images/pt-PT/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Na imagem acima, as caixas delimitadoras sobrepõem-se ligeiramente. Se essa sobreposição fosse muito maior, as caixas delimitadoras poderiam indicar o mesmo objeto. Para contar os objetos corretamente, é necessário ignorar as caixas com uma sobreposição significativa.

### Tarefa - contar o stock ignorando as sobreposições

1. Abra o seu `stock-counter` projeto, caso ainda não esteja aberto.

1. Acima da `processPredictions` função, adicione o seguinte código:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Isto define a percentagem de sobreposição permitida antes de as caixas delimitadoras serem consideradas como o mesmo objeto. 0.20 define uma sobreposição de 20%.

1. Abaixo disto e acima da `processPredictions` função, adicione o seguinte código para calcular a sobreposição entre dois retângulos:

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

    Este código define uma `Point` struct para armazenar pontos na imagem e uma `Rect` struct para definir um retângulo através das coordenadas do canto superior esquerdo e do canto inferior direito. Em seguida, define uma `area` função que calcula a área de um retângulo a partir das coordenadas do canto superior esquerdo e do canto inferior direito.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Abaixo da `overlappingArea` função, declare uma função para converter uma caixa delimitadora numa `Rect`:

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

    Isto recebe uma previsão do detetor de objetos, extrai a caixa delimitadora e utiliza os respetivos valores para definir um retângulo. O lado direito é calculado somando a largura ao lado esquerdo. A parte inferior é calculada somando a altura ao topo.

1. É necessário comparar as previsões entre si e, se duas previsões tiverem uma sobreposição superior ao limite, uma delas tem de ser eliminada. O limite de sobreposição é uma percentagem, por isso tem de ser multiplicado pela área da caixa delimitadora mais pequena, para verificar se a sobreposição excede a percentagem indicada da caixa delimitadora e não a percentagem indicada da imagem inteira. Comece por eliminar o conteúdo da `processPredictions` função.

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

    Este código declara um vetor para armazenar as previsões que não se sobrepõem. Em seguida, percorre todas as previsões, criando uma `Rect` a partir da caixa delimitadora.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Depois disto, adicione o seguinte código para enviar os detalhes das previsões aprovadas para o monitor série:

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

    Este código percorre as previsões aprovadas e apresenta os respetivos detalhes no monitor série.

1. Abaixo disto, adicione código para apresentar o número de itens contados no monitor série:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Este resultado poderia depois ser enviado para um serviço IoT para alertar caso os níveis de stock fossem baixos.

1. Carregue e execute o código. Aponte a câmara para objetos numa prateleira e prima o botão C. Experimente ajustar o valor de `overlap_threshold` para ver as previsões a serem ignoradas.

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

> 💁 Pode encontrar este código na pasta [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 O programa de contagem de stock foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->