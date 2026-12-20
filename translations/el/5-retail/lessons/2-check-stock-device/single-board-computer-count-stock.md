# Καταμέτρηση αποθέματος από τη συσκευή IoT σας - Εικονικό υλικό IoT και Raspberry Pi

Ο συνδυασμός των προβλέψεων και των πλαισίων οριοθέτησής τους μπορεί να χρησιμοποιηθεί για την καταμέτρηση του αποθέματος σε μια εικόνα

## Εμφάνιση πλαισίων οριοθέτησης

Ως χρήσιμο βήμα αποσφαλμάτωσης, μπορείτε όχι μόνο να εμφανίσετε τα πλαίσια οριοθέτησης, αλλά και να τα σχεδιάσετε στην εικόνα που αποθηκεύτηκε στον δίσκο κατά τη λήψη της.

### Εργασία - εμφάνιση των πλαισίων οριοθέτησης

1. Βεβαιωθείτε ότι το `stock-counter` έργο είναι ανοιχτό στο VS Code και ότι το εικονικό περιβάλλον είναι ενεργοποιημένο, αν χρησιμοποιείτε εικονική συσκευή IoT.

1. Αλλάξτε τη `print` εντολή στο `for` βρόχο ως εξής, για να εμφανίζονται τα πλαίσια οριοθέτησης στην κονσόλα:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Εκτελέστε την εφαρμογή με την κάμερα στραμμένη προς κάποιο απόθεμα σε ένα ράφι. Τα πλαίσια οριοθέτησης θα εμφανιστούν στην κονσόλα, με τιμές αριστερά, πάνω, πλάτος και ύψος από 0 έως 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Εργασία - σχεδίαση πλαισίων οριοθέτησης στην εικόνα

1. Το πακέτο Pip [Pillow](https://pypi.org/project/Pillow/) μπορεί να χρησιμοποιηθεί για τη σχεδίαση πάνω σε εικόνες. Εγκαταστήστε το με την ακόλουθη εντολή:

    ```sh
    pip3 install pillow
    ```

    Αν χρησιμοποιείτε εικονική συσκευή IoT, φροντίστε να εκτελέσετε αυτή την εντολή μέσα από το ενεργοποιημένο εικονικό περιβάλλον.

1. Προσθέστε την ακόλουθη εντολή εισαγωγής στην αρχή του `app.py` αρχείου:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Αυτό εισάγει τον κώδικα που απαιτείται για την επεξεργασία της εικόνας.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος του `app.py` αρχείου:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Αυτός ο κώδικας ανοίγει την εικόνα που αποθηκεύτηκε νωρίτερα για επεξεργασία. Στη συνέχεια, διατρέχει τις προβλέψεις, λαμβάνει τα πλαίσια οριοθέτησης και υπολογίζει τις συντεταγμένες της κάτω δεξιάς γωνίας χρησιμοποιώντας τις τιμές του πλαισίου οριοθέτησης από 0 έως 1. Έπειτα, αυτές μετατρέπονται σε συντεταγμένες εικόνας πολλαπλασιάζοντας επί την αντίστοιχη διάσταση της εικόνας. Για παράδειγμα, αν η τιμή αριστερά ήταν 0.5 σε μια εικόνα πλάτους 600 pixel, θα μετατρεπόταν σε 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Εκτελέστε την εφαρμογή με την κάμερα στραμμένη προς κάποιο απόθεμα σε ένα ράφι. Θα δείτε το αρχείο `image.jpg` στον εξερευνητή του VS Code και θα μπορείτε να το επιλέξετε για να δείτε τα πλαίσια οριοθέτησης.

    ![4 κονσέρβες τοματοπολτού με πλαίσια οριοθέτησης γύρω από καθεμία](../../../../../translated_images/el/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Καταμέτρηση αποθέματος

Στην εικόνα που φαίνεται παραπάνω, τα πλαίσια οριοθέτησης επικαλύπτονται ελαφρώς. Αν αυτή η επικάλυψη ήταν πολύ μεγαλύτερη, τα πλαίσια οριοθέτησης μπορεί να υποδείκνυαν το ίδιο αντικείμενο. Για να μετρήσετε σωστά τα αντικείμενα, πρέπει να αγνοήσετε τα πλαίσια με σημαντική επικάλυψη.

### Εργασία - καταμέτρηση αποθέματος με παράβλεψη των επικαλύψεων

1. Το πακέτο Pip [Shapely](https://pypi.org/project/Shapely/) μπορεί να χρησιμοποιηθεί για τον υπολογισμό της τομής. Αν χρησιμοποιείτε Raspberry Pi, θα χρειαστεί πρώτα να εγκαταστήσετε μια εξάρτηση βιβλιοθήκης:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Εγκαταστήστε το πακέτο Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Αν χρησιμοποιείτε εικονική συσκευή IoT, φροντίστε να εκτελέσετε αυτή την εντολή μέσα από το ενεργοποιημένο εικονικό περιβάλλον.

1. Προσθέστε την ακόλουθη εντολή εισαγωγής στην αρχή του `app.py` αρχείου:

    ```python
    from shapely.geometry import Polygon
    ```

    Αυτό εισάγει τον κώδικα που απαιτείται για τη δημιουργία πολυγώνων και τον υπολογισμό της επικάλυψης.

1. Πάνω από τον κώδικα που σχεδιάζει τα πλαίσια οριοθέτησης, προσθέστε τον ακόλουθο κώδικα:

    ```python
    overlap_threshold = 0.20
    ```

    Αυτό ορίζει το ποσοστό επικάλυψης που επιτρέπεται προτού τα πλαίσια οριοθέτησης θεωρηθεί ότι αντιστοιχούν στο ίδιο αντικείμενο. Η τιμή 0.20 ορίζει επικάλυψη 20%.

1. Για να υπολογίσετε την επικάλυψη χρησιμοποιώντας το Shapely, τα πλαίσια οριοθέτησης πρέπει να μετατραπούν σε πολύγωνα Shapely. Προσθέστε την ακόλουθη συνάρτηση για να το κάνετε αυτό:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Αυτό δημιουργεί ένα πολύγωνο χρησιμοποιώντας το πλαίσιο οριοθέτησης μιας πρόβλεψης.

1. Η λογική για την αφαίρεση επικαλυπτόμενων αντικειμένων περιλαμβάνει τη σύγκριση όλων των πλαισίων οριοθέτησης και, αν κάποια ζεύγη προβλέψεων έχουν πλαίσια που επικαλύπτονται περισσότερο από το όριο, τη διαγραφή μίας από τις προβλέψεις. Για να συγκρίνετε όλες τις προβλέψεις, συγκρίνετε την πρόβλεψη 1 με τις 2, 3, 4 κ.λπ., έπειτα την 2 με τις 3, 4 κ.λπ. Ο ακόλουθος κώδικας το κάνει αυτό:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Η επικάλυψη υπολογίζεται χρησιμοποιώντας τη μέθοδο `Polygon.intersection` του Shapely, η οποία επιστρέφει ένα πολύγωνο που αντιστοιχεί στην επικάλυψη. Στη συνέχεια, υπολογίζεται το εμβαδόν αυτού του πολυγώνου. Αυτό το όριο επικάλυψης δεν είναι απόλυτη τιμή, αλλά πρέπει να εκφράζεται ως ποσοστό του πλαισίου οριοθέτησης. Επομένως, εντοπίζεται το μικρότερο πλαίσιο οριοθέτησης και χρησιμοποιείται το όριο επικάλυψης για να υπολογιστεί ποιο εμβαδόν μπορεί να έχει η επικάλυψη, ώστε να μην υπερβαίνει το ποσοστό επικάλυψης του μικρότερου πλαισίου οριοθέτησης. Αν η επικάλυψη υπερβαίνει αυτό το όριο, η πρόβλεψη επισημαίνεται για διαγραφή.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Εκτελέστε την εφαρμογή με την κάμερα στραμμένη προς κάποιο απόθεμα σε ένα ράφι. Η έξοδος θα υποδείξει τον αριθμό των πλαισίων οριοθέτησης χωρίς επικαλύψεις που υπερβαίνουν το όριο. Δοκιμάστε να προσαρμόσετε την τιμή `overlap_threshold` για να δείτε ποιες προβλέψεις αγνοούνται.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ή [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Το πρόγραμμα καταμέτρησης αποθέματος πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->