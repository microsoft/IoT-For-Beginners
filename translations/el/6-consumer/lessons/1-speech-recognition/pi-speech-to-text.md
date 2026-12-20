# Μετατροπή ομιλίας σε κείμενο - Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα γράψεις κώδικα για να μετατρέπεις την ομιλία στο ηχογραφημένο αρχείο ήχου σε κείμενο, χρησιμοποιώντας την υπηρεσία ομιλίας.

## Αποστολή του ήχου στην υπηρεσία ομιλίας

Ο ήχος μπορεί να σταλεί στην υπηρεσία ομιλίας χρησιμοποιώντας το REST API. Για να χρησιμοποιήσεις την υπηρεσία ομιλίας, πρέπει πρώτα να ζητήσεις ένα διακριτικό πρόσβασης και στη συνέχεια να χρησιμοποιήσεις αυτό το διακριτικό για να αποκτήσεις πρόσβαση στο REST API. Αυτά τα διακριτικά πρόσβασης λήγουν μετά από 10 λεπτά, επομένως ο κώδικάς σου θα πρέπει να τα ζητά τακτικά, ώστε να είναι πάντα ενημερωμένα.

### Εργασία - λήψη διακριτικού πρόσβασης

1. Άνοιξε το `smart-timer` έργο στο Pi σου.

1. Αφαίρεσε τη `play_audio` συνάρτηση. Δεν χρειάζεται πλέον, καθώς δεν θέλεις ένα έξυπνο χρονόμετρο να επαναλαμβάνει όσα είπες.

1. Πρόσθεσε την ακόλουθη δήλωση εισαγωγής στην αρχή του `app.py` αρχείου:

    ```python
    import requests
    ```

1. Πρόσθεσε τον ακόλουθο κώδικα πάνω από τον `while True` βρόχο, για να δηλώσεις ορισμένες ρυθμίσεις για την υπηρεσία ομιλίας:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Αντικατάστησε το `<key>` με το κλειδί API του πόρου της υπηρεσίας ομιλίας σου. Αντικατάστησε το `<location>` με την τοποθεσία που χρησιμοποίησες όταν δημιούργησες τον πόρο της υπηρεσίας ομιλίας.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Από κάτω, πρόσθεσε την ακόλουθη συνάρτηση για τη λήψη ενός διακριτικού πρόσβασης:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Αυτή καλεί ένα τελικό σημείο έκδοσης διακριτικών, περνώντας το κλειδί API ως κεφαλίδα. Η κλήση αυτή επιστρέφει ένα διακριτικό πρόσβασης που μπορεί να χρησιμοποιηθεί για την κλήση των υπηρεσιών ομιλίας.

1. Από κάτω, δήλωσε μια συνάρτηση για τη μετατροπή της ομιλίας στο ηχογραφημένο αρχείο ήχου σε κείμενο, χρησιμοποιώντας το REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Μέσα σε αυτή τη συνάρτηση, όρισε τη διεύθυνση URL και τις κεφαλίδες του REST API:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Αυτό δημιουργεί μια διεύθυνση URL χρησιμοποιώντας την τοποθεσία του πόρου των υπηρεσιών ομιλίας. Στη συνέχεια, συμπληρώνει τις κεφαλίδες με το διακριτικό πρόσβασης από τη `get_access_token` συνάρτηση, καθώς και με τον ρυθμό δειγματοληψίας που χρησιμοποιήθηκε για την ηχογράφηση. Τέλος, ορίζει ορισμένες παραμέτρους που θα μεταβιβαστούν μαζί με τη διεύθυνση URL και περιέχουν τη γλώσσα της ομιλίας στο ηχητικό αρχείο.

1. Από κάτω, πρόσθεσε τον ακόλουθο κώδικα για να καλέσεις το REST API και να λάβεις το κείμενο:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Αυτό καλεί τη διεύθυνση URL και αποκωδικοποιεί την τιμή JSON που επιστρέφεται στην απόκριση. Η τιμή `RecognitionStatus` στην απόκριση δείχνει αν η κλήση κατάφερε να μετατρέψει επιτυχώς την ομιλία σε κείμενο και, αν αυτό `Success` ισχύει, το κείμενο επιστρέφεται από τη συνάρτηση· διαφορετικά, επιστρέφεται μια κενή συμβολοσειρά.

1. Πάνω από τον `while True:` βρόχο, όρισε μια συνάρτηση για την επεξεργασία του κειμένου που επιστρέφεται από την υπηρεσία μετατροπής ομιλίας σε κείμενο. Προς το παρόν, αυτή η συνάρτηση απλώς θα εμφανίζει το κείμενο στην κονσόλα.

    ```python
    def process_text(text):
        print(text)
    ```

1. Τέλος, αντικατάστησε την κλήση της `play_audio` στον `while True` βρόχο με μια κλήση της `convert_speech_to_text` συνάρτησης, περνώντας το κείμενο στη `process_text` συνάρτηση:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Εκτέλεσε τον κώδικα. Πάτησε το κουμπί και μίλησε στο μικρόφωνο. Άφησε το κουμπί όταν τελειώσεις και ο ήχος θα μετατραπεί σε κείμενο, το οποίο θα εμφανιστεί στην κονσόλα.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Δοκίμασε διαφορετικά είδη προτάσεων, καθώς και προτάσεις στις οποίες κάποιες λέξεις ακούγονται ίδιες αλλά έχουν διαφορετική σημασία. Για παράδειγμα, αν μιλάς αγγλικά, πες «I want to buy two bananas and an apple too» και παρατήρησε πώς θα χρησιμοποιήσει σωστά τις λέξεις to, two και too με βάση τα συμφραζόμενα, όχι μόνο τον ήχο τους.

> 💁 Μπορείς να βρεις αυτόν τον κώδικα στον φάκελο [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Το πρόγραμμά σου για τη μετατροπή ομιλίας σε κείμενο λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->