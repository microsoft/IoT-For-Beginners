# Μετατροπή ομιλίας σε κείμενο - Εικονική συσκευή IoT

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να μετατρέψετε σε κείμενο την ομιλία που καταγράφεται από το μικρόφωνό σας, χρησιμοποιώντας την υπηρεσία ομιλίας.

## Μετατροπή ομιλίας σε κείμενο

Στα Windows, το Linux και το macOS, μπορείτε να χρησιμοποιήσετε το Python SDK των υπηρεσιών ομιλίας για να ακούτε το μικρόφωνό σας και να μετατρέπετε σε κείμενο οποιαδήποτε ομιλία ανιχνεύεται. Θα ακούει συνεχώς, εντοπίζοντας τα επίπεδα ήχου και στέλνοντας την ομιλία για μετατροπή σε κείμενο όταν μειώνεται η ένταση του ήχου, όπως στο τέλος ενός τμήματος ομιλίας.

### Εργασία - μετατροπή ομιλίας σε κείμενο

1. Δημιουργήστε μια νέα εφαρμογή Python στον υπολογιστή σας, μέσα σε έναν φάκελο με όνομα `smart-timer` με ένα μόνο αρχείο με όνομα `app.py` και ένα εικονικό περιβάλλον Python.

1. Εγκαταστήστε το πακέτο Pip για τις υπηρεσίες ομιλίας. Βεβαιωθείτε ότι το εγκαθιστάτε από ένα τερματικό όπου είναι ενεργοποιημένο το εικονικό περιβάλλον.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Αν εμφανιστεί το ακόλουθο σφάλμα:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Θα χρειαστεί να ενημερώσετε το Pip. Εκτελέστε την ακόλουθη εντολή και, στη συνέχεια, δοκιμάστε ξανά να εγκαταστήσετε το πακέτο
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Προσθέστε τις ακόλουθες εντολές εισαγωγής στο αρχείο `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Αυτό εισάγει ορισμένες κλάσεις που χρησιμοποιούνται για την αναγνώριση ομιλίας.

1. Προσθέστε τον ακόλουθο κώδικα για να δηλώσετε ορισμένες ρυθμίσεις παραμέτρων:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Αντικαταστήστε το `<key>` με το κλειδί API για την υπηρεσία ομιλίας σας. Αντικαταστήστε το `<location>` με την περιοχή που χρησιμοποιήσατε κατά τη δημιουργία του πόρου της υπηρεσίας ομιλίας.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Προσθέστε τον ακόλουθο κώδικα για να δημιουργήσετε έναν αναγνωριστή ομιλίας:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Ο αναγνωριστής ομιλίας εκτελείται σε νήμα παρασκηνίου, ακούγοντας τον ήχο και μετατρέποντας σε κείμενο οποιαδήποτε ομιλία περιέχει. Μπορείτε να λάβετε το κείμενο χρησιμοποιώντας μια συνάρτηση επανάκλησης — μια συνάρτηση που ορίζετε και περνάτε στον αναγνωριστή. Κάθε φορά που ανιχνεύεται ομιλία, καλείται η συνάρτηση επανάκλησης. Προσθέστε τον ακόλουθο κώδικα για να ορίσετε μια συνάρτηση επανάκλησης και να την περάσετε στον αναγνωριστή, καθώς και για να ορίσετε μια συνάρτηση που επεξεργάζεται το κείμενο και το γράφει στην κονσόλα:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Ο αναγνωριστής αρχίζει να ακούει μόνο όταν τον εκκινήσετε ρητά. Προσθέστε τον ακόλουθο κώδικα για να ξεκινήσετε την αναγνώριση. Εκτελείται στο παρασκήνιο, επομένως η εφαρμογή σας θα χρειαστεί επίσης έναν ατέρμονα βρόχο με αναμονή, ώστε να παραμένει σε λειτουργία.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Εκτελέστε αυτήν την εφαρμογή. Μιλήστε στο μικρόφωνό σας και το κείμενο που θα προκύψει από τη μετατροπή του ήχου θα εμφανιστεί στην κονσόλα.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Δοκιμάστε διαφορετικά είδη προτάσεων, καθώς και προτάσεις με λέξεις που ακούγονται ίδιες αλλά έχουν διαφορετικές σημασίες. Για παράδειγμα, αν μιλάτε αγγλικά, πείτε «I want to buy two bananas and an apple too» και παρατηρήστε πώς επιλέγει τις σωστές λέξεις to, two και too με βάση τα συμφραζόμενα και όχι μόνο τον ήχο τους.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Το πρόγραμμα μετατροπής ομιλίας σε κείμενο λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->