# Καταγραφή ήχου - Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα γράψετε κώδικα για την καταγραφή ήχου στο Raspberry Pi σας. Η καταγραφή ήχου θα ελέγχεται με ένα κουμπί.

## Υλικό

Το Raspberry Pi χρειάζεται ένα κουμπί για τον έλεγχο της καταγραφής ήχου.

Το κουμπί που θα χρησιμοποιήσετε είναι ένα κουμπί Grove. Πρόκειται για έναν ψηφιακό αισθητήρα που ενεργοποιεί ή απενεργοποιεί ένα σήμα. Αυτά τα κουμπιά μπορούν να ρυθμιστούν ώστε να στέλνουν σήμα υψηλής στάθμης όταν πατιούνται και χαμηλής στάθμης όταν δεν πατιούνται, ή το αντίστροφο.

Αν χρησιμοποιείτε ένα ReSpeaker 2-Mics Pi HAT ως μικρόφωνο, δεν χρειάζεται να συνδέσετε κουμπί, καθώς αυτό το HAT διαθέτει ήδη ένα ενσωματωμένο. Προχωρήστε στην επόμενη ενότητα.

### Συνδέστε το κουμπί

Το κουμπί μπορεί να συνδεθεί στο Grove Base HAT.

#### Εργασία - σύνδεση του κουμπιού

![Ένα κουμπί Grove](../../../../../translated_images/el/grove-button.a70cfbb809a85636.webp)

1. Συνδέστε το ένα άκρο ενός καλωδίου Grove στην υποδοχή της μονάδας του κουμπιού. Μπορεί να τοποθετηθεί μόνο με έναν τρόπο.

1. Με το Raspberry Pi απενεργοποιημένο, συνδέστε το άλλο άκρο του καλωδίου Grove στην ψηφιακή υποδοχή με την ένδειξη **D5** στο Grove Base HAT που είναι συνδεδεμένο στο Pi. Αυτή η υποδοχή είναι η δεύτερη από αριστερά, στη σειρά υποδοχών δίπλα στις ακίδες GPIO.

![Το κουμπί Grove συνδεδεμένο στην υποδοχή D5](../../../../../translated_images/el/pi-button.c7a1a4f55943341c.webp)

## Καταγραφή ήχου

Μπορείτε να καταγράψετε ήχο από το μικρόφωνο χρησιμοποιώντας κώδικα Python.

### Εργασία - καταγραφή ήχου

1. Ενεργοποιήστε το Pi και περιμένετε να εκκινηθεί

1. Εκκινήστε το VS Code είτε απευθείας στο Pi είτε συνδεθείτε μέσω της επέκτασης Remote SSH.

1. Το πακέτο PyAudio για Pip διαθέτει συναρτήσεις για την εγγραφή και την αναπαραγωγή ήχου. Αυτό το πακέτο εξαρτάται από ορισμένες βιβλιοθήκες ήχου που πρέπει πρώτα να εγκατασταθούν. Εκτελέστε τις ακόλουθες εντολές στο τερματικό για να τις εγκαταστήσετε:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Εγκαταστήστε το πακέτο PyAudio για Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Δημιουργήστε έναν νέο φάκελο με το όνομα `smart-timer` και προσθέστε ένα αρχείο με το όνομα `app.py` σε αυτόν τον φάκελο.

1. Προσθέστε τις ακόλουθες εισαγωγές στην αρχή αυτού του αρχείου:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Αυτό εισάγει τη `pyaudio` μονάδα, ορισμένες τυπικές μονάδες Python για τη διαχείριση αρχείων wave και τη `grove.factory` μονάδα για την εισαγωγή μιας `Factory` για τη δημιουργία μιας κλάσης κουμπιού.

1. Παρακάτω, προσθέστε κώδικα για τη δημιουργία ενός κουμπιού Grove.

    Αν χρησιμοποιείτε το ReSpeaker 2-Mics Pi HAT, χρησιμοποιήστε τον ακόλουθο κώδικα:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Αυτό δημιουργεί ένα κουμπί στη θύρα **D17**, τη θύρα στην οποία είναι συνδεδεμένο το κουμπί του ReSpeaker 2-Mics Pi HAT. Αυτό το κουμπί έχει ρυθμιστεί να στέλνει σήμα χαμηλής στάθμης όταν πατιέται.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Αυτό δημιουργεί ένα κουμπί στη θύρα **D5** που έχει ρυθμιστεί να στέλνει σήμα υψηλής στάθμης όταν πατιέται.

1. Παρακάτω, δημιουργήστε ένα στιγμιότυπο της κλάσης PyAudio για τη διαχείριση του ήχου:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Δηλώστε τον αριθμό της κάρτας υλικού για το μικρόφωνο και το ηχείο. Αυτός θα είναι ο αριθμός της κάρτας που βρήκατε εκτελώντας `arecord -l` και `aplay -l` νωρίτερα σε αυτό το μάθημα.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Αντικαταστήστε το `<microphone card number>` με τον αριθμό της κάρτας του μικροφώνου σας.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Παρακάτω, δηλώστε τον ρυθμό δειγματοληψίας που θα χρησιμοποιηθεί για την καταγραφή και την αναπαραγωγή ήχου. Ίσως χρειαστεί να τον αλλάξετε, ανάλογα με το υλικό που χρησιμοποιείτε.

    ```python
    rate = 48000 #48KHz
    ```

    Αν εμφανιστούν σφάλματα ρυθμού δειγματοληψίας κατά την εκτέλεση αυτού του κώδικα αργότερα, αλλάξτε αυτήν την τιμή σε `44100` ή `16000`. Όσο υψηλότερη είναι η τιμή, τόσο καλύτερη είναι η ποιότητα του ήχου.

1. Παρακάτω, δημιουργήστε μια νέα συνάρτηση με το όνομα `capture_audio`. Αυτή θα καλείται για την καταγραφή ήχου από το μικρόφωνο:

    ```python
    def capture_audio():
    ```

1. Μέσα σε αυτήν τη συνάρτηση, προσθέστε τα ακόλουθα για να καταγράψετε τον ήχο:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    Αυτός ο κώδικας ανοίγει μια ροή εισόδου ήχου χρησιμοποιώντας το αντικείμενο PyAudio. Αυτή η ροή καταγράφει ήχο από το μικρόφωνο στα 16 KHz, σε τμήματα των 4096 byte.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Προσθέστε τα ακόλουθα στο τέλος αυτής της συνάρτησης:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    Αυτός ο κώδικας δημιουργεί ένα δυαδικό buffer και γράφει σε αυτόν όλο τον καταγεγραμμένο ήχο ως αρχείο [WAV](https://wikipedia.org/wiki/WAV). Αυτός είναι ένας τυπικός τρόπος εγγραφής ασυμπίεστου ήχου σε αρχείο. Στη συνέχεια, αυτό το buffer επιστρέφεται.

1. Προσθέστε την ακόλουθη `play_audio` συνάρτηση για την αναπαραγωγή του buffer ήχου:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    Αυτή η συνάρτηση ανοίγει μια άλλη ροή ήχου, αυτήν τη φορά για έξοδο — για την αναπαραγωγή του ήχου. Χρησιμοποιεί τις ίδιες ρυθμίσεις με τη ροή εισόδου. Στη συνέχεια, το buffer ανοίγεται ως αρχείο wave και εγγράφεται στη ροή εξόδου σε τμήματα των 4096 byte, αναπαράγοντας τον ήχο. Έπειτα, η ροή κλείνει.

1. Προσθέστε τον ακόλουθο κώδικα κάτω από τη `capture_audio` συνάρτηση για να γίνεται επανάληψη μέχρι να πατηθεί το κουμπί. Όταν πατηθεί το κουμπί, καταγράφεται ο ήχος και στη συνέχεια αναπαράγεται.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Εκτελέστε τον κώδικα. Πατήστε το κουμπί και μιλήστε στο μικρόφωνο. Αφήστε το κουμπί όταν τελειώσετε και θα ακούσετε την ηχογράφηση.

    Ενδέχεται να εμφανιστούν ορισμένα σφάλματα ALSA κατά τη δημιουργία του στιγμιότυπου PyAudio. Αυτό οφείλεται στη ρύθμιση των συσκευών ήχου στο Pi, οι οποίες δεν υπάρχουν στη δική σας συσκευή. Μπορείτε να αγνοήσετε αυτά τα σφάλματα.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Αν εμφανιστεί το ακόλουθο σφάλμα:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    τότε αλλάξτε το `rate` σε 44100 ή 16000.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Το πρόγραμμα ηχογράφησής σας λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->