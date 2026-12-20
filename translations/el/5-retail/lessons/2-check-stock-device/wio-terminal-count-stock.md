# Καταμετρήστε το απόθεμα από τη συσκευή IoT σας - Wio Terminal

Ένας συνδυασμός των προβλέψεων και των πλαισίων οριοθέτησής τους μπορεί να χρησιμοποιηθεί για την καταμέτρηση των αποθεμάτων σε μια εικόνα.

## Καταμέτρηση αποθέματος

![4 κουτιά πελτέ ντομάτας, με πλαίσια οριοθέτησης γύρω από κάθε κουτί](../../../../../translated_images/el/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Στην παραπάνω εικόνα, τα πλαίσια οριοθέτησης επικαλύπτονται ελαφρώς. Αν αυτή η επικάλυψη ήταν πολύ μεγαλύτερη, τα πλαίσια οριοθέτησης θα μπορούσαν να υποδεικνύουν το ίδιο αντικείμενο. Για να μετρήσετε σωστά τα αντικείμενα, πρέπει να αγνοήσετε τα πλαίσια με σημαντική επικάλυψη.

### Εργασία - καταμέτρηση αποθέματος χωρίς να λαμβάνεται υπόψη η επικάλυψη

1. Ανοίξτε το `stock-counter` έργο σας, αν δεν είναι ήδη ανοιχτό.

1. Πάνω από τη `processPredictions` συνάρτηση, προσθέστε τον ακόλουθο κώδικα:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Αυτό ορίζει το ποσοστό επικάλυψης που επιτρέπεται πριν τα πλαίσια οριοθέτησης θεωρηθούν ότι αντιστοιχούν στο ίδιο αντικείμενο. Το 0.20 ορίζει επικάλυψη 20%.

1. Κάτω από αυτό και πάνω από τη `processPredictions` συνάρτηση, προσθέστε τον ακόλουθο κώδικα για να υπολογίσετε την επικάλυψη μεταξύ δύο ορθογωνίων:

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

    Αυτός ο κώδικας ορίζει μια `Point` δομή για την αποθήκευση σημείων στην εικόνα και μια `Rect` δομή για τον ορισμό ενός ορθογωνίου με χρήση συντεταγμένων πάνω αριστερά και κάτω δεξιά. Στη συνέχεια ορίζει μια `area` συνάρτηση που υπολογίζει το εμβαδόν ενός ορθογωνίου από τις συντεταγμένες πάνω αριστερά και κάτω δεξιά.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Κάτω από τη `overlappingArea` συνάρτηση, δηλώστε μια συνάρτηση για τη μετατροπή ενός πλαισίου οριοθέτησης σε ένα `Rect`:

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

    Αυτό παίρνει μια πρόβλεψη από τον ανιχνευτή αντικειμένων, εξάγει το πλαίσιο οριοθέτησης και χρησιμοποιεί τις τιμές του για να ορίσει ένα ορθογώνιο. Η δεξιά πλευρά υπολογίζεται προσθέτοντας το πλάτος στην αριστερή πλευρά. Το κάτω μέρος υπολογίζεται προσθέτοντας το ύψος στην επάνω πλευρά.

1. Οι προβλέψεις πρέπει να συγκριθούν μεταξύ τους και, αν δύο προβλέψεις έχουν επικάλυψη μεγαλύτερη από το όριο, μία από αυτές πρέπει να διαγραφεί. Το όριο επικάλυψης είναι ποσοστό, επομένως πρέπει να πολλαπλασιαστεί με το εμβαδόν του μικρότερου πλαισίου οριοθέτησης, για να ελεγχθεί αν η επικάλυψη υπερβαίνει το καθορισμένο ποσοστό του πλαισίου οριοθέτησης και όχι το καθορισμένο ποσοστό ολόκληρης της εικόνας. Αρχικά, διαγράψτε το περιεχόμενο της `processPredictions` συνάρτησης.

1. Προσθέστε τα παρακάτω στην κενή `processPredictions` συνάρτηση:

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

    Αυτός ο κώδικας δηλώνει ένα διάνυσμα για την αποθήκευση των προβλέψεων που δεν αλληλεπικαλύπτονται. Στη συνέχεια, διατρέχει όλες τις προβλέψεις, δημιουργώντας ένα `Rect` από το πλαίσιο οριοθέτησης.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Στη συνέχεια, προσθέστε τον ακόλουθο κώδικα για να στείλετε λεπτομέρειες σχετικά με τις προβλέψεις που πέρασαν τον έλεγχο στη σειριακή οθόνη:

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

    Αυτός ο κώδικας διατρέχει τις προβλέψεις που πέρασαν τον έλεγχο και εκτυπώνει τις λεπτομέρειές τους στη σειριακή οθόνη.

1. Κάτω από αυτό, προσθέστε κώδικα για να εκτυπώσετε τον αριθμό των αντικειμένων που μετρήθηκαν στη σειριακή οθόνη:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Στη συνέχεια, αυτά θα μπορούσαν να σταλούν σε μια υπηρεσία IoT, ώστε να ειδοποιεί αν τα επίπεδα αποθέματος είναι χαμηλά.

1. Ανεβάστε και εκτελέστε τον κώδικά σας. Στρέψτε την κάμερα προς αντικείμενα σε ένα ράφι και πατήστε το κουμπί C. Δοκιμάστε να προσαρμόσετε την τιμή `overlap_threshold` για να δείτε ποιες προβλέψεις αγνοούνται.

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

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) φάκελο.

😀 Το πρόγραμμα καταμέτρησης αποθέματος πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->