# Conta le scorte dal tuo dispositivo IoT - Wio Terminal

Una combinazione delle previsioni e dei relativi riquadri di delimitazione può essere usata per contare le scorte in un'immagine.

## Conta le scorte

![4 barattoli di concentrato di pomodoro, ciascuno circondato da un riquadro di delimitazione](../../../../../translated_images/it/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Nell'immagine mostrata sopra, i riquadri di delimitazione si sovrappongono leggermente. Se la sovrapposizione fosse molto più ampia, i riquadri potrebbero indicare lo stesso oggetto. Per contare correttamente gli oggetti, devi ignorare i riquadri che si sovrappongono in modo significativo.

### Attività: contare le scorte ignorando le sovrapposizioni

1. Apri il tuo `stock-counter` progetto, se non è già aperto.

1. Sopra la `processPredictions` funzione, aggiungi il codice seguente:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Definisce la percentuale di sovrapposizione consentita prima che i riquadri di delimitazione siano considerati riferiti allo stesso oggetto. 0.20 definisce una sovrapposizione del 20%.

1. Sotto questo codice e sopra la `processPredictions` funzione, aggiungi il codice seguente per calcolare la sovrapposizione tra due rettangoli:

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

    Questo codice definisce una `Point` struct per memorizzare i punti dell'immagine e una `Rect` struct per definire un rettangolo usando le coordinate in alto a sinistra e in basso a destra. Definisce quindi una `area` funzione che calcola l'area di un rettangolo a partire dalle coordinate in alto a sinistra e in basso a destra.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Sotto la `overlappingArea` funzione, dichiara una funzione per convertire un riquadro di delimitazione in un `Rect`:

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

    Prende una previsione dal rilevatore di oggetti, estrae il riquadro di delimitazione e usa i valori del riquadro per definire un rettangolo. Il lato destro si calcola sommando la larghezza al lato sinistro. Il lato inferiore si calcola sommando l'altezza al lato superiore.

1. Le previsioni devono essere confrontate tra loro e, se due previsioni si sovrappongono per una percentuale superiore alla soglia, una delle due deve essere eliminata. La soglia di sovrapposizione è una percentuale, quindi va moltiplicata per la dimensione del riquadro di delimitazione più piccolo per verificare che la sovrapposizione superi la percentuale indicata del riquadro, non dell'intera immagine. Inizia eliminando il contenuto della `processPredictions` funzione.

1. Aggiungi quanto segue alla `processPredictions` funzione vuota:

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

    Questo codice dichiara un vettore per memorizzare le previsioni che non si sovrappongono. Poi scorre tutte le previsioni, creando un `Rect` a partire dal riquadro di delimitazione.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Dopodiché, aggiungi il codice seguente per inviare i dettagli delle previsioni valide al monitor seriale:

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

    Questo codice scorre le previsioni valide e ne stampa i dettagli sul monitor seriale.

1. Sotto questo codice, aggiungi il codice per stampare il numero di articoli contati sul monitor seriale:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    A questo punto, il risultato potrebbe essere inviato a un servizio IoT per inviare un avviso quando i livelli delle scorte sono bassi.

1. Carica ed esegui il codice. Punta la videocamera verso gli oggetti su uno scaffale e premi il pulsante C. Prova a modificare il valore di `overlap_threshold` per vedere quali previsioni vengono ignorate.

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

> 💁 Puoi trovare questo codice nella cartella [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Il programma per contare le scorte ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->