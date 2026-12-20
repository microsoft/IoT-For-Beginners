# Ταξινόμηση εικόνας με χρήση ταξινομητή εικόνων βασισμένου στο IoT Edge - Εικονικό υλικό IoT και Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα χρησιμοποιήσετε τον ταξινομητή εικόνων που εκτελείται στη συσκευή IoT Edge.

## Χρήση του ταξινομητή IoT Edge

Η συσκευή IoT μπορεί να ανακατευθυνθεί ώστε να χρησιμοποιεί τον ταξινομητή εικόνων IoT Edge. Η διεύθυνση URL του ταξινομητή εικόνων είναι `http://<IP address or name>/image`, αντικαθιστώντας `<IP address or name>` με τη διεύθυνση IP ή το όνομα κεντρικού υπολογιστή του υπολογιστή στον οποίο εκτελείται το IoT Edge.

Η βιβλιοθήκη Python για το Custom Vision λειτουργεί μόνο με μοντέλα που φιλοξενούνται στο cloud και όχι με μοντέλα που φιλοξενούνται στο IoT Edge. Αυτό σημαίνει ότι θα χρειαστεί να χρησιμοποιήσετε το REST API για να καλέσετε τον ταξινομητή.

### Εργασία - χρήση του ταξινομητή IoT Edge

1. Ανοίξτε το `fruit-quality-detector` έργο στο VS Code, αν δεν είναι ήδη ανοιχτό. Αν χρησιμοποιείτε μια εικονική συσκευή IoT, βεβαιωθείτε ότι είναι ενεργοποιημένο το εικονικό περιβάλλον.

1. Ανοίξτε το `app.py` αρχείο και αφαιρέστε τις εντολές εισαγωγής από `azure.cognitiveservices.vision.customvision.prediction` και `msrest.authentication`.

1. Προσθέστε την ακόλουθη εντολή εισαγωγής στην αρχή του αρχείου:

    ```python
    import requests
    ```

1. Διαγράψτε όλο τον κώδικα μετά την αποθήκευση της εικόνας σε αρχείο, από `image_file.write(image.read())` έως το τέλος του αρχείου.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος του αρχείου:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Αντικαταστήστε το `<URL>` με τη διεύθυνση URL του ταξινομητή σας.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Εκτελέστε τον κώδικά σας, έχοντας την κάμερα στραμμένη προς κάποιο φρούτο ή ένα κατάλληλο σύνολο εικόνων, ή προς φρούτα που φαίνονται στην κάμερα web σας αν χρησιμοποιείτε εικονικό υλικό IoT. Θα δείτε την έξοδο στην κονσόλα:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ή [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Το πρόγραμμα ταξινόμησης ποιότητας φρούτων σας λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->