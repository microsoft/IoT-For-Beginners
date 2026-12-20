# Σύνδεση της συσκευής IoT στο cloud - Εικονικό υλικό IoT και Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα συνδέσετε την εικονική συσκευή IoT ή το Raspberry Pi σας στο IoT Hub, για να στέλνετε τηλεμετρία και να λαμβάνετε εντολές.

## Σύνδεση της συσκευής σας στο IoT Hub

Το επόμενο βήμα είναι να συνδέσετε τη συσκευή σας στο IoT Hub.

### Εργασία - σύνδεση στο IoT Hub

1. Ανοίξτε τον `soil-moisture-sensor` φάκελο στο VS Code. Αν χρησιμοποιείτε εικονική συσκευή IoT, βεβαιωθείτε ότι το εικονικό περιβάλλον εκτελείται στο τερματικό.

1. Εγκαταστήστε μερικά πρόσθετα πακέτα Pip:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` είναι μια βιβλιοθήκη για επικοινωνία με το IoT Hub σας.

1. Προσθέστε τις ακόλουθες εντολές εισαγωγής στην αρχή του `app.py` αρχείου, κάτω από τις υπάρχουσες εντολές εισαγωγής:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Αυτός ο κώδικας εισάγει το SDK για επικοινωνία με το IoT Hub σας.

1. Καταργήστε τη `import paho.mqtt.client as mqtt` γραμμή, καθώς αυτή η βιβλιοθήκη δεν χρειάζεται πλέον. Καταργήστε όλο τον κώδικα MQTT, συμπεριλαμβανομένων των ονομάτων των θεμάτων, όλου του κώδικα που χρησιμοποιεί `mqtt_client` και την `handle_command`. Διατηρήστε τον `while True:` βρόχο, απλώς διαγράψτε τη `mqtt_client.publish` γραμμή από αυτόν τον βρόχο.

1. Προσθέστε τον ακόλουθο κώδικα κάτω από τις εντολές εισαγωγής:

    ```python
    connection_string = "<connection string>"
    ```

    Αντικαταστήστε το `<connection string>` με τη συμβολοσειρά σύνδεσης που ανακτήσατε νωρίτερα σε αυτό το μάθημα για τη συσκευή.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Κάτω από αυτόν τον κώδικα, προσθέστε τα ακόλουθα για να δημιουργήσετε ένα αντικείμενο-πελάτη συσκευής που μπορεί να επικοινωνεί με το IoT Hub και να συνδεθείτε σε αυτό:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Εκτελέστε αυτόν τον κώδικα. Θα δείτε τη συσκευή σας να συνδέεται.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Αποστολή τηλεμετρίας

Τώρα που η συσκευή σας είναι συνδεδεμένη, μπορείτε να στέλνετε τηλεμετρία στο IoT Hub αντί για τον μεσολαβητή MQTT.

### Εργασία - αποστολή τηλεμετρίας

1. Προσθέστε τον ακόλουθο κώδικα μέσα στον `while True` βρόχο, ακριβώς πριν από την αναμονή:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Αυτός ο κώδικας δημιουργεί ένα `Message` του IoT Hub που περιέχει την ένδειξη υγρασίας του εδάφους ως συμβολοσειρά JSON και, στη συνέχεια, το στέλνει στο IoT Hub ως μήνυμα από συσκευή προς cloud.

## Χειρισμός εντολών

Η συσκευή σας πρέπει να χειρίζεται μια εντολή από τον κώδικα διακομιστή για τον έλεγχο του ρελέ. Αυτή αποστέλλεται ως αίτημα άμεσης μεθόδου.

## Εργασία - χειρισμός αιτήματος άμεσης μεθόδου

1. Προσθέστε τον ακόλουθο κώδικα πριν από τον `while True` βρόχο:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Αυτό ορίζει μια μέθοδο, τη `handle_method_request`, η οποία θα καλείται όταν το IoT Hub καλεί μια άμεση μέθοδο. Κάθε άμεση μέθοδος έχει ένα όνομα και αυτός ο κώδικας αναμένει μια μέθοδο που ονομάζεται `relay_on` για να ενεργοποιήσει το ρελέ και `relay_off` για να απενεργοποιήσει το ρελέ.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Οι άμεσες μέθοδοι απαιτούν απόκριση, ώστε να ενημερώσουν τον κώδικα που τις καλεί ότι έχουν διεκπεραιωθεί. Προσθέστε τον ακόλουθο κώδικα στο τέλος της `handle_method_request` συνάρτησης για να δημιουργήσετε μια απόκριση στο αίτημα:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Αυτός ο κώδικας στέλνει απόκριση στο αίτημα άμεσης μεθόδου με κωδικό κατάστασης HTTP 200 και την επιστρέφει στο IoT Hub.

1. Προσθέστε τον ακόλουθο κώδικα κάτω από τον ορισμό αυτής της συνάρτησης:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Αυτός ο κώδικας ενημερώνει τον πελάτη IoT Hub να καλεί τη `handle_method_request` συνάρτηση όταν καλείται μια άμεση μέθοδος.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον [κώδικα/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ή στον [κώδικα/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) φάκελο.

😀 Το πρόγραμμα του αισθητήρα υγρασίας εδάφους σας έχει συνδεθεί στο IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->