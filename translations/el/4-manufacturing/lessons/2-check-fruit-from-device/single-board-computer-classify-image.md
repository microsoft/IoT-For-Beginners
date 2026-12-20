# Ταξινόμηση εικόνας - Εικονικό υλικό IoT και Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα στείλετε την εικόνα που καταγράφηκε από την κάμερα στην υπηρεσία Custom Vision για ταξινόμηση.

## Αποστολή εικόνων στο Custom Vision

Η υπηρεσία Custom Vision διαθέτει ένα SDK για Python που μπορείτε να χρησιμοποιήσετε για να ταξινομήσετε εικόνες.

### Εργασία - αποστολή εικόνων στο Custom Vision

1. Ανοίξτε τον φάκελο `fruit-quality-detector` στο VS Code. Αν χρησιμοποιείτε μια εικονική συσκευή IoT, βεβαιωθείτε ότι το εικονικό περιβάλλον εκτελείται στο τερματικό.

1. Το SDK Python για την αποστολή εικόνων στο Custom Vision διατίθεται ως πακέτο Pip. Εγκαταστήστε το με την ακόλουθη εντολή:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Προσθέστε τις ακόλουθες δηλώσεις εισαγωγής στην κορυφή του `app.py` αρχείου:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Αυτό εισάγει ορισμένες λειτουργικές μονάδες από τις βιβλιοθήκες του Custom Vision: μία για τον έλεγχο ταυτότητας με το κλειδί πρόβλεψης και μία για την παροχή μιας κλάσης προγράμματος-πελάτη πρόβλεψης που μπορεί να καλεί το Custom Vision.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος του αρχείου:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Αντικαταστήστε το `<prediction_url>` με τη διεύθυνση URL που αντιγράψατε από το παράθυρο διαλόγου *Διεύθυνση URL πρόβλεψης* νωρίτερα σε αυτό το μάθημα. Αντικαταστήστε το `<prediction key>` με το κλειδί πρόβλεψης που αντιγράψατε από το ίδιο παράθυρο διαλόγου.

1. Η διεύθυνση URL πρόβλεψης που παρέχεται από το παράθυρο διαλόγου *Διεύθυνση URL πρόβλεψης* προορίζεται για χρήση κατά την απευθείας κλήση του τελικού σημείου REST. Το SDK Python χρησιμοποιεί τμήματα της διεύθυνσης URL σε διαφορετικά σημεία. Προσθέστε τον ακόλουθο κώδικα για να διαχωρίσετε αυτήν τη διεύθυνση URL στα απαραίτητα τμήματα:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Αυτό διαχωρίζει τη διεύθυνση URL, εξάγοντας το τελικό σημείο `https://<location>.api.cognitive.microsoft.com`, το αναγνωριστικό του έργου και το όνομα της δημοσιευμένης επανάληψης.

1. Δημιουργήστε ένα αντικείμενο πρόβλεψης για την εκτέλεση της πρόβλεψης με τον ακόλουθο κώδικα:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Το `prediction_credentials` περιβάλλει το κλειδί πρόβλεψης. Στη συνέχεια, αυτά χρησιμοποιούνται για τη δημιουργία ενός αντικειμένου προγράμματος-πελάτη πρόβλεψης που δείχνει στο τελικό σημείο.

1. Στείλτε την εικόνα στο Custom Vision χρησιμοποιώντας τον ακόλουθο κώδικα:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Αυτό επαναφέρει την εικόνα στην αρχή και, στη συνέχεια, τη στέλνει στο πρόγραμμα-πελάτη πρόβλεψης.

1. Τέλος, εμφανίστε τα αποτελέσματα με τον ακόλουθο κώδικα:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Αυτό θα επαναλάβει όλες τις προβλέψεις που έχουν επιστραφεί και θα τις εμφανίσει στο τερματικό. Οι πιθανότητες που επιστρέφονται είναι αριθμοί κινητής υποδιαστολής από 0 έως 1, όπου το 0 αντιστοιχεί σε πιθανότητα 0% να ταιριάζει με την ετικέτα και το 1 σε πιθανότητα 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Εκτελέστε τον κώδικά σας έχοντας την κάμερά σας στραμμένη προς κάποια φρούτα, ένα κατάλληλο σύνολο εικόνων ή φρούτα που είναι ορατά στην κάμερα web, αν χρησιμοποιείτε εικονικό υλικό IoT. Θα δείτε την έξοδο στην κονσόλα:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Θα μπορείτε να δείτε την εικόνα που τραβήχτηκε, καθώς και αυτές τις τιμές στην καρτέλα **Προβλέψεις** στο Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/el/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ή [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Το πρόγραμμά σας για την ταξινόμηση της ποιότητας των φρούτων πέτυχε!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->