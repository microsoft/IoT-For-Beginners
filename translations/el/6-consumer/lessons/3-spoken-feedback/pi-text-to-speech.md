# Μετατροπή κειμένου σε ομιλία - Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για να μετατρέπετε κείμενο σε ομιλία χρησιμοποιώντας την υπηρεσία ομιλίας.

## Μετατροπή κειμένου σε ομιλία με την υπηρεσία ομιλίας

Το κείμενο μπορεί να σταλεί στην υπηρεσία ομιλίας μέσω του REST API, ώστε να ληφθεί ένα αρχείο ήχου που μπορεί να αναπαραχθεί στη συσκευή IoT σας. Όταν ζητάτε ομιλία, πρέπει να καθορίσετε τη φωνή που θα χρησιμοποιηθεί, καθώς η ομιλία μπορεί να δημιουργηθεί με διάφορες φωνές.

Κάθε γλώσσα υποστηρίζει μια σειρά από διαφορετικές φωνές και μπορείτε να κάνετε ένα αίτημα REST στην υπηρεσία ομιλίας για να λάβετε τη λίστα των υποστηριζόμενων φωνών για κάθε γλώσσα.

### Εργασία - λήψη φωνής

1. Ανοίξτε το `smart-timer` έργο στο VS Code.

1. Προσθέστε τον ακόλουθο κώδικα πάνω από τη `say` συνάρτηση για να ζητήσετε τη λίστα φωνών για μια γλώσσα:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    Αυτός ο κώδικας ορίζει μια συνάρτηση με όνομα `get_voice` που χρησιμοποιεί την υπηρεσία ομιλίας για να λάβει μια λίστα φωνών. Στη συνέχεια, εντοπίζει την πρώτη φωνή που αντιστοιχεί στη γλώσσα που χρησιμοποιείται.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Εργασία - μετατροπή κειμένου σε ομιλία

1. Παρακάτω, ορίστε μια σταθερά για τη μορφή ήχου που θα ανακτηθεί από τις υπηρεσίες ομιλίας. Όταν ζητάτε ήχο, μπορείτε να επιλέξετε ανάμεσα σε διάφορες μορφές.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Η μορφή που μπορείτε να χρησιμοποιήσετε εξαρτάται από το υλικό σας. Αν εμφανιστούν `Invalid sample rate` σφάλματα κατά την αναπαραγωγή του ήχου, αλλάξτε την σε μια άλλη τιμή. Μπορείτε να βρείτε τη λίστα των υποστηριζόμενων τιμών στην [τεκμηρίωση του REST API για τη μετατροπή κειμένου σε ομιλία στο Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Θα χρειαστεί να χρησιμοποιήσετε τη `riff` μορφή ήχου και οι τιμές που μπορείτε να δοκιμάσετε είναι `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` και `riff-48khz-16bit-mono-pcm`.

1. Παρακάτω, δηλώστε μια συνάρτηση με όνομα `get_speech` η οποία θα μετατρέπει το κείμενο σε ομιλία χρησιμοποιώντας το REST API της υπηρεσίας ομιλίας:

    ```python
    def get_speech(text):
    ```

1. Στη `get_speech` συνάρτηση, ορίστε τη διεύθυνση URL προς την οποία θα γίνει η κλήση και τις κεφαλίδες που θα σταλούν:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Αυτό ορίζει τις κεφαλίδες ώστε να χρησιμοποιείται ένα δημιουργημένο διακριτικό πρόσβασης, ορίζει το περιεχόμενο ως SSML και καθορίζει τη μορφή ήχου που απαιτείται.

1. Παρακάτω, ορίστε το SSML που θα σταλεί στο REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Αυτό το SSML ορίζει τη γλώσσα και τη φωνή που θα χρησιμοποιηθούν, καθώς και το κείμενο προς μετατροπή.

1. Τέλος, προσθέστε σε αυτήν τη συνάρτηση κώδικα για να πραγματοποιήσετε το αίτημα REST και να επιστρέψετε τα δυαδικά δεδομένα ήχου:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Εργασία - αναπαραγωγή του ήχου

1. Κάτω από τη `get_speech` συνάρτηση, ορίστε μια νέα συνάρτηση για την αναπαραγωγή του ήχου που επιστρέφεται από την κλήση REST API:

    ```python
    def play_speech(speech):
    ```

1. Τα `speech` που μεταβιβάζονται σε αυτήν τη συνάρτηση θα είναι τα δυαδικά δεδομένα ήχου που επιστρέφονται από το REST API. Χρησιμοποιήστε τον ακόλουθο κώδικα για να τα ανοίξετε ως αρχείο wave και να τα περάσετε στο PyAudio για αναπαραγωγή:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    Αυτός ο κώδικας χρησιμοποιεί μια ροή PyAudio, όπως και κατά τη λήψη ήχου. Η διαφορά εδώ είναι ότι η ροή έχει οριστεί ως ροή εξόδου και τα δεδομένα διαβάζονται από τα δεδομένα ήχου και προωθούνται στη ροή.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Αντικαταστήστε τα περιεχόμενα της `say` συνάρτησης με τα εξής:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Αυτός ο κώδικας μετατρέπει το κείμενο σε ομιλία ως δυαδικά δεδομένα ήχου και αναπαράγει τον ήχο.

1. Εκτελέστε την εφαρμογή και βεβαιωθείτε ότι εκτελείται και η εφαρμογή συνάρτησης. Ρυθμίστε μερικά χρονόμετρα και θα ακούσετε μια εκφωνημένη απάντηση που θα λέει ότι το χρονόμετρό σας ρυθμίστηκε και, στη συνέχεια, μια άλλη εκφωνημένη απάντηση όταν ολοκληρωθεί το χρονόμετρο.

    Αν εμφανιστούν `Invalid sample rate` σφάλματα, αλλάξτε τη `playback_format` όπως περιγράφεται παραπάνω.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Το πρόγραμμά σας με το χρονόμετρο πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->