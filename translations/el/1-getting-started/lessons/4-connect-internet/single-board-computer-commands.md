# Ελέγξτε το φωτάκι νύχτας σας μέσω Internet - Εικονικό υλικό IoT και Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα εγγραφείτε σε εντολές που αποστέλλονται από έναν διαμεσολαβητή MQTT στο Raspberry Pi ή στην εικονική συσκευή IoT σας.

## Εγγραφή σε εντολές

Το επόμενο βήμα είναι να εγγραφείτε στις εντολές που αποστέλλονται από τον διαμεσολαβητή MQTT και να ανταποκρίνεστε σε αυτές.

### Εργασία

Εγγραφείτε σε εντολές.

1. Ανοίξτε το έργο για το φωτάκι νύχτας στο VS Code.

1. Αν χρησιμοποιείτε εικονική συσκευή IoT, βεβαιωθείτε ότι το τερματικό εκτελεί το εικονικό περιβάλλον. Αν χρησιμοποιείτε Raspberry Pi, δεν θα χρησιμοποιείτε εικονικό περιβάλλον.

1. Προσθέστε τον ακόλουθο κώδικα μετά τους ορισμούς του `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Το `server_command_topic` είναι το θέμα MQTT στο οποίο θα εγγραφεί η συσκευή για να λαμβάνει εντολές για τις λυχνίες LED.

1. Προσθέστε τον ακόλουθο κώδικα ακριβώς πριν από τον κύριο βρόχο, μετά τη γραμμή `mqtt_client.loop_start()` :

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Αυτός ο κώδικας ορίζει μια συνάρτηση, `handle_command`, η οποία διαβάζει ένα μήνυμα ως έγγραφο JSON και αναζητά την τιμή της `led_on` ιδιότητας. Αν έχει οριστεί σε `True` η λυχνία LED ανάβει, διαφορετικά σβήνει.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Εκτελέστε τον κώδικα με τον ίδιο τρόπο που εκτελέσατε τον κώδικα από το προηγούμενο μέρος της εργασίας. Αν χρησιμοποιείτε εικονική συσκευή IoT, βεβαιωθείτε ότι εκτελείται η εφαρμογή CounterFit και ότι ο αισθητήρας φωτός και η λυχνία LED έχουν δημιουργηθεί στις σωστές ακίδες.

1. Προσαρμόστε τα επίπεδα φωτός που ανιχνεύονται από τη φυσική ή την εικονική συσκευή σας. Τα μηνύματα που λαμβάνονται και οι εντολές που αποστέλλονται θα εμφανίζονται στο τερματικό. Η λυχνία LED θα ανάβει και θα σβήνει επίσης ανάλογα με το επίπεδο φωτός.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) φάκελο ή στον [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) φάκελο.

😀 Προγραμματίσατε με επιτυχία τη συσκευή σας ώστε να ανταποκρίνεται σε εντολές από έναν διαμεσολαβητή MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->