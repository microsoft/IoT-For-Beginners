# Καλέστε τον ανιχνευτή αντικειμένων από τη συσκευή IoT σας - Wio Terminal

Αφού δημοσιευτεί ο ανιχνευτής αντικειμένων, μπορείτε να τον χρησιμοποιήσετε από τη συσκευή IoT σας.

## Αντιγράψτε το έργο ταξινόμησης εικόνων

Το μεγαλύτερο μέρος του ανιχνευτή αποθεμάτων είναι ίδιο με τον ταξινομητή εικόνων που δημιουργήσατε σε προηγούμενο μάθημα.

### Εργασία - αντιγραφή του έργου ταξινόμησης εικόνων

1. Συνδέστε την ArduCam στο Wio Terminal, ακολουθώντας τα βήματα από [το μάθημα 2 του έργου κατασκευής](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Ίσως θελήσετε επίσης να στερεώσετε την κάμερα σε μία σταθερή θέση, για παράδειγμα, κρεμώντας το καλώδιο πάνω από ένα κουτί ή ένα δοχείο, ή στερεώνοντας την κάμερα σε ένα κουτί με ταινία διπλής όψης.

1. Δημιουργήστε ένα εντελώς νέο έργο Wio Terminal χρησιμοποιώντας το PlatformIO. Ονομάστε αυτό το έργο `stock-counter`.

1. Επαναλάβετε τα βήματα από [το μάθημα 2 του έργου κατασκευής](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) για να καταγράψετε εικόνες από την κάμερα.

1. Επαναλάβετε τα βήματα από [το μάθημα 2 του έργου κατασκευής](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) για να καλέσετε τον ταξινομητή εικόνων. Το μεγαλύτερο μέρος αυτού του κώδικα θα επαναχρησιμοποιηθεί για την ανίχνευση αντικειμένων.

## Αλλάξτε τον κώδικα από ταξινομητή σε ανιχνευτή εικόνων

Ο κώδικας που χρησιμοποιήσατε για την ταξινόμηση εικόνων μοιάζει πολύ με τον κώδικα για την ανίχνευση αντικειμένων. Η κύρια διαφορά είναι η διεύθυνση URL που καλείται και την οποία λάβατε από το Custom Vision, καθώς και τα αποτελέσματα της κλήσης.

### Εργασία - αλλαγή του κώδικα από ταξινομητή σε ανιχνευτή εικόνων

1. Προσθέστε την ακόλουθη οδηγία include στην αρχή του `main.cpp` αρχείου:

    ```cpp
    #include <vector>
    ```

1. Μετονομάστε τη `classifyImage` συνάρτηση σε `detectStock`, τόσο το όνομα της συνάρτησης όσο και την κλήση στη `buttonPressed` συνάρτηση.

1. Πάνω από τη `detectStock` συνάρτηση, δηλώστε ένα όριο για να φιλτράρετε τις ανιχνεύσεις με χαμηλή πιθανότητα:

    ```cpp
    const float threshold = 0.3f;
    ```

    Σε αντίθεση με έναν ταξινομητή εικόνων που επιστρέφει μόνο ένα αποτέλεσμα ανά ετικέτα, ο ανιχνευτής αντικειμένων επιστρέφει πολλά αποτελέσματα, επομένως πρέπει να φιλτράρονται όσα έχουν χαμηλή πιθανότητα.

1. Πάνω από τη `detectStock` συνάρτηση, δηλώστε μια συνάρτηση για την επεξεργασία των προβλέψεων:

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

    Αυτή λαμβάνει μια λίστα προβλέψεων και τις εκτυπώνει στη σειριακή οθόνη.

1. Στη `detectStock` συνάρτηση, αντικαταστήστε τα περιεχόμενα του `for` βρόχου που διατρέχει τις προβλέψεις με τα εξής:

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

    Αυτός ο βρόχος διατρέχει τις προβλέψεις, συγκρίνοντας την πιθανότητα με το όριο. Όλες οι προβλέψεις με πιθανότητα μεγαλύτερη από το όριο προστίθενται σε ένα `list` και διαβιβάζονται στη `processPredictions` συνάρτηση.

1. Ανεβάστε και εκτελέστε τον κώδικά σας. Στρέψτε την κάμερα προς αντικείμενα σε ένα ράφι και πατήστε το κουμπί C. Θα δείτε την έξοδο στη σειριακή οθόνη:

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

    > 💁 Ίσως χρειαστεί να προσαρμόσετε το `threshold` σε κατάλληλη τιμή για τις εικόνες σας.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/el/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Το πρόγραμμα καταμέτρησης αποθεμάτων σας λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->