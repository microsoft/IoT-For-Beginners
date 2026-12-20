# Έλεγχος του νυχτερινού φωτιστικού σας μέσω Internet - Wio Terminal

Η συσκευή IoT πρέπει να προγραμματιστεί ώστε να επικοινωνεί με *test.mosquitto.org* χρησιμοποιώντας MQTT για την αποστολή τιμών τηλεμετρίας με τις μετρήσεις του αισθητήρα φωτός και τη λήψη εντολών για τον έλεγχο της λυχνίας LED.

Σε αυτό το μέρος του μαθήματος, θα συνδέσετε το Wio Terminal σας σε έναν μεσολαβητή MQTT.

## Εγκατάσταση των βιβλιοθηκών Arduino για WiFi και MQTT

Για να επικοινωνήσετε με τον μεσολαβητή MQTT, πρέπει να εγκαταστήσετε ορισμένες βιβλιοθήκες Arduino, ώστε να χρησιμοποιήσετε το τσιπ WiFi του Wio Terminal και να επικοινωνήσετε μέσω MQTT. Κατά την ανάπτυξη για συσκευές Arduino, μπορείτε να χρησιμοποιήσετε ένα ευρύ φάσμα βιβλιοθηκών που περιέχουν κώδικα ανοικτού κώδικα και παρέχουν πολλές δυνατότητες. Η Seeed δημοσιεύει βιβλιοθήκες για το Wio Terminal, οι οποίες του επιτρέπουν να επικοινωνεί μέσω WiFi. Άλλοι προγραμματιστές έχουν δημοσιεύσει βιβλιοθήκες για την επικοινωνία με μεσολαβητές MQTT και θα τις χρησιμοποιήσετε στη συσκευή σας.

Αυτές οι βιβλιοθήκες παρέχονται ως πηγαίος κώδικας, ο οποίος μπορεί να εισαχθεί αυτόματα στο PlatformIO και να μεταγλωττιστεί για τη συσκευή σας. Έτσι, οι βιβλιοθήκες Arduino λειτουργούν σε κάθε συσκευή που υποστηρίζει το πλαίσιο εργασίας Arduino, με την προϋπόθεση ότι η συσκευή διαθέτει το ειδικό υλικό που ενδέχεται να απαιτεί η βιβλιοθήκη. Ορισμένες βιβλιοθήκες, όπως οι βιβλιοθήκες WiFi της Seeed, είναι ειδικά σχεδιασμένες για συγκεκριμένο υλικό.

Οι βιβλιοθήκες μπορούν να εγκατασταθούν καθολικά και να μεταγλωττίζονται όποτε χρειάζεται ή να εγκατασταθούν σε ένα συγκεκριμένο έργο. Για αυτήν την εργασία, οι βιβλιοθήκες θα εγκατασταθούν στο έργο.

✅ Μπορείτε να μάθετε περισσότερα σχετικά με τη διαχείριση βιβλιοθηκών και τον τρόπο εύρεσης και εγκατάστασής τους στην [τεκμηρίωση βιβλιοθηκών του PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Εργασία - εγκατάσταση των βιβλιοθηκών Arduino για WiFi και MQTT

Εγκαταστήστε τις βιβλιοθήκες Arduino.

1. Ανοίξτε το έργο του νυχτερινού φωτιστικού στο VS Code.

1. Προσθέστε τα παρακάτω στο τέλος του `platformio.ini` αρχείου:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Με αυτό εισάγονται οι βιβλιοθήκες WiFi της Seeed. Η `@ <number>` σύνταξη αναφέρεται σε έναν συγκεκριμένο αριθμό έκδοσης της βιβλιοθήκης.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Προσθέστε τα παρακάτω στο `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Με αυτό εισάγεται το [PubSubClient](https://github.com/knolleary/pubsubclient), ένας πελάτης MQTT για Arduino

## Σύνδεση σε WiFi

Τώρα μπορείτε να συνδέσετε το Wio Terminal σε WiFi.

### Εργασία - σύνδεση σε WiFi

Συνδέστε το Wio Terminal σε WiFi.

1. Δημιουργήστε ένα νέο αρχείο στον `src` φάκελο με όνομα `config.h`. Μπορείτε να το κάνετε επιλέγοντας τον `src` φάκελο ή το `main.cpp` αρχείο μέσα σε αυτόν και επιλέγοντας το κουμπί **Νέο αρχείο** από την εξερεύνηση. Αυτό το κουμπί εμφανίζεται μόνο όταν ο δείκτης του ποντικιού βρίσκεται πάνω από την εξερεύνηση.

    ![Το κουμπί δημιουργίας νέου αρχείου](../../../../../translated_images/el/vscode-new-file-button.182702340fe6723c.webp)

1. Προσθέστε τον ακόλουθο κώδικα σε αυτό το αρχείο, για να ορίσετε σταθερές για τα διαπιστευτήρια WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Αντικαταστήστε το `<SSID>` με το SSID του WiFi σας. Αντικαταστήστε το `<PASSWORD>` με τον κωδικό πρόσβασης του WiFi σας.

1. Ανοίξτε το `main.cpp` αρχείο

1. Προσθέστε τις ακόλουθες `#include` οδηγίες στην αρχή του αρχείου:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Αυτό περιλαμβάνει αρχεία κεφαλίδων για τις βιβλιοθήκες που προσθέσατε νωρίτερα, καθώς και το αρχείο κεφαλίδας διαμόρφωσης. Αυτά τα αρχεία κεφαλίδων είναι απαραίτητα, ώστε να υποδειχθεί στο PlatformIO να συμπεριλάβει τον κώδικα των βιβλιοθηκών. Αν δεν συμπεριλάβετε ρητά αυτά τα αρχεία κεφαλίδων, κάποιο μέρος του κώδικα δεν θα μεταγλωττιστεί και θα προκύψουν σφάλματα μεταγλωττιστή.

1. Προσθέστε τον ακόλουθο κώδικα πάνω από τη `setup` συνάρτηση:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Αυτός ο κώδικας επαναλαμβάνεται όσο η συσκευή δεν είναι συνδεδεμένη σε WiFi και προσπαθεί να συνδεθεί χρησιμοποιώντας το SSID και τον κωδικό πρόσβασης από το αρχείο κεφαλίδας διαμόρφωσης.

1. Προσθέστε μια κλήση σε αυτήν τη συνάρτηση στο τέλος της `setup` συνάρτησης, αφού διαμορφωθούν οι ακροδέκτες.

    ```cpp
    connectWiFi();
    ```

1. Ανεβάστε αυτόν τον κώδικα στη συσκευή σας για να ελέγξετε αν λειτουργεί η σύνδεση WiFi. Θα πρέπει να δείτε το ακόλουθο μήνυμα στη σειριακή οθόνη.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Σύνδεση σε MQTT

Μόλις το Wio Terminal συνδεθεί σε WiFi, μπορεί να συνδεθεί στον μεσολαβητή MQTT.

### Εργασία - σύνδεση σε MQTT

Συνδεθείτε στον μεσολαβητή MQTT.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος του `config.h` αρχείου, για να ορίσετε τα στοιχεία σύνδεσης με τον μεσολαβητή MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Αντικαταστήστε το `<ID>` με ένα μοναδικό αναγνωριστικό, το οποίο θα χρησιμοποιηθεί ως όνομα της συσκευής-πελάτη και αργότερα για τα θέματα στα οποία αυτή η συσκευή δημοσιεύει και από τα οποία λαμβάνει μηνύματα. Ο μεσολαβητής *test.mosquitto.org* είναι δημόσιος και χρησιμοποιείται από πολλούς ανθρώπους, συμπεριλαμβανομένων άλλων μαθητών που εκτελούν αυτήν την εργασία. Η χρήση μοναδικού ονόματος πελάτη MQTT και μοναδικών ονομάτων θεμάτων διασφαλίζει ότι ο κώδικάς σας δεν θα συγκρούεται με τον κώδικα άλλων. Θα χρειαστείτε επίσης αυτό το αναγνωριστικό κατά τη δημιουργία του κώδικα διακομιστή αργότερα σε αυτήν την εργασία.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Ανοίξτε το `main.cpp` αρχείο και προσθέστε τον ακόλουθο κώδικα κάτω από τη `connectWiFi` συνάρτηση και πάνω από τη `setup` συνάρτηση:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Αυτός ο κώδικας δημιουργεί έναν πελάτη WiFi χρησιμοποιώντας τις βιβλιοθήκες WiFi του Wio Terminal και τον χρησιμοποιεί για να δημιουργήσει έναν πελάτη MQTT.

1. Κάτω από αυτόν τον κώδικα, προσθέστε τα ακόλουθα:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Αυτή η συνάρτηση ελέγχει τη σύνδεση με τον μεσολαβητή MQTT και επανασυνδέεται αν έχει αποσυνδεθεί. Εκτελείται συνεχώς όσο δεν υπάρχει σύνδεση και προσπαθεί να συνδεθεί χρησιμοποιώντας το μοναδικό όνομα πελάτη που ορίζεται στο αρχείο κεφαλίδας διαμόρφωσης.

    If the connection fails, it retries after 5 seconds.

1. Προσθέστε τον ακόλουθο κώδικα κάτω από τη `reconnectMQTTClient` συνάρτηση:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Αυτός ο κώδικας ορίζει τον μεσολαβητή MQTT για τον πελάτη και ρυθμίζει επίσης τη συνάρτηση επανάκλησης που καλείται όταν λαμβάνεται ένα μήνυμα. Στη συνέχεια, επιχειρεί να συνδεθεί στον μεσολαβητή.

1. Καλέστε τη `createMQTTClient` συνάρτηση μέσα στη `setup` συνάρτηση, αφού συνδεθεί το WiFi.

1. Αντικαταστήστε ολόκληρη τη `loop` συνάρτηση με την ακόλουθη:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Αυτός ο κώδικας ξεκινά με την επανασύνδεση στον μεσολαβητή MQTT. Αυτές οι συνδέσεις μπορούν εύκολα να διακοπούν, επομένως αξίζει να ελέγχετε τακτικά και να επανασυνδέεστε αν χρειάζεται. Στη συνέχεια, καλεί τη `loop` μέθοδο στον πελάτη MQTT για να επεξεργαστεί τυχόν εισερχόμενα μηνύματα στο θέμα στο οποίο έχει γίνει εγγραφή. Αυτή η εφαρμογή είναι μονού νήματος, επομένως δεν είναι δυνατή η λήψη μηνυμάτων σε νήμα παρασκηνίου. Κατά συνέπεια, πρέπει να αφιερώνεται χρόνος στο κύριο νήμα για την επεξεργασία τυχόν μηνυμάτων που περιμένουν στη σύνδεση δικτύου.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Ανεβάστε τον κώδικα στο Wio Terminal σας και χρησιμοποιήστε τη σειριακή οθόνη για να δείτε τη συσκευή να συνδέεται σε WiFi και MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Συνδέσατε με επιτυχία τη συσκευή σας σε έναν μεσολαβητή MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->