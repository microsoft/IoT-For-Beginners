# Ελέγξτε το φωτάκι νύχτας σας μέσω Διαδικτύου - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα εγγραφείτε σε εντολές που αποστέλλονται από έναν μεσίτη MQTT στο Wio Terminal σας.

## Εγγραφή σε εντολές

Το επόμενο βήμα είναι να εγγραφείτε στις εντολές που αποστέλλονται από τον μεσίτη MQTT και να ανταποκρίνεστε σε αυτές.

### Εργασία

Εγγραφείτε σε εντολές.

1. Ανοίξτε το έργο nightlight στο VS Code.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος του `config.h` αρχείου για να ορίσετε το όνομα του θέματος για τις εντολές:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    Το `SERVER_COMMAND_TOPIC` είναι το θέμα στο οποίο θα εγγραφεί η συσκευή για να λαμβάνει εντολές LED.

1. Προσθέστε την ακόλουθη γραμμή στο τέλος της `reconnectMQTTClient` συνάρτησης, για να εγγραφεί στο θέμα εντολών όταν επανασυνδεθεί ο πελάτης MQTT:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Προσθέστε τον ακόλουθο κώδικα κάτω από τη `reconnectMQTTClient` συνάρτηση.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Αυτή η συνάρτηση θα είναι η συνάρτηση επανάκλησης που θα καλεί ο πελάτης MQTT όταν λαμβάνει ένα μήνυμα από τον διακομιστή.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Προσθέστε τον ακόλουθο κώδικα στη συνάρτηση `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Αυτός ο κώδικας ορίζει το `clientCallback` ως τη συνάρτηση επανάκλησης που θα καλείται όταν λαμβάνεται ένα μήνυμα από τον μεσίτη MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Ανεβάστε τον κώδικα στο Wio Terminal σας και χρησιμοποιήστε την Οθόνη σειριακής θύρας για να δείτε τα επίπεδα φωτός που αποστέλλονται στον μεσίτη MQTT.

1. Προσαρμόστε τα επίπεδα φωτός που ανιχνεύονται από τη φυσική ή εικονική συσκευή σας. Θα δείτε μηνύματα να λαμβάνονται και εντολές να αποστέλλονται στο τερματικό. Θα δείτε επίσης το LED να ανάβει και να σβήνει ανάλογα με το επίπεδο φωτός.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Προγραμματίσατε με επιτυχία τη συσκευή σας ώστε να ανταποκρίνεται σε εντολές από έναν μεσίτη MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->