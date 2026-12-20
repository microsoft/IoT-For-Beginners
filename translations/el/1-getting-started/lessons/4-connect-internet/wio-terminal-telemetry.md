# Έλεγχος του νυχτερινού φωτιστικού μέσω Internet - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα στείλετε τηλεμετρία με επίπεδα φωτεινότητας από το Wio Terminal σας στον broker MQTT.

## Εγκατάσταση των βιβλιοθηκών JSON για Arduino

Ένας δημοφιλής τρόπος αποστολής μηνυμάτων μέσω MQTT είναι η χρήση JSON. Υπάρχει μια βιβλιοθήκη Arduino για JSON που διευκολύνει την ανάγνωση και τη σύνταξη εγγράφων JSON.

### Εργασία

Εγκαταστήστε τη βιβλιοθήκη Arduino JSON.

1. Ανοίξτε το έργο του νυχτερινού φωτιστικού στο VS Code.

1. Προσθέστε τα ακόλουθα ως πρόσθετη γραμμή στη `lib_deps` λίστα στο `platformio.ini` αρχείο:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Αυτό εισάγει τη [ArduinoJson](https://arduinojson.org), μια βιβλιοθήκη Arduino για JSON.

## Δημοσίευση τηλεμετρίας

Το επόμενο βήμα είναι να δημιουργήσετε ένα έγγραφο JSON με τηλεμετρία και να το στείλετε στον broker MQTT.

### Εργασία - δημοσίευση τηλεμετρίας

Δημοσιεύστε τηλεμετρία στον broker MQTT.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος του `config.h` αρχείου για να ορίσετε το όνομα του θέματος τηλεμετρίας για τον broker MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Το `CLIENT_TELEMETRY_TOPIC` είναι το θέμα στο οποίο η συσκευή θα δημοσιεύει τα επίπεδα φωτεινότητας.

1. Ανοίξτε το `main.cpp` αρχείο

1. Προσθέστε την ακόλουθη `#include` εντολή στην αρχή του αρχείου:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Προσθέστε τον ακόλουθο κώδικα εντός της `loop` συνάρτησης, ακριβώς πριν από το `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Αυτός ο κώδικας διαβάζει το επίπεδο φωτεινότητας και δημιουργεί ένα έγγραφο JSON που περιέχει αυτό το επίπεδο, χρησιμοποιώντας το ArduinoJson. Στη συνέχεια, το έγγραφο σειριοποιείται σε συμβολοσειρά και δημοσιεύεται στο θέμα τηλεμετρίας MQTT από τον πελάτη MQTT.

1. Ανεβάστε τον κώδικα στο Wio Terminal σας και χρησιμοποιήστε το Serial Monitor για να δείτε τα επίπεδα φωτεινότητας που αποστέλλονται στον broker MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) φάκελο.

😀 Στείλατε με επιτυχία τηλεμετρία από τη συσκευή σας.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->