# Σύνδεση της συσκευής IoT στο cloud - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα συνδέσετε το Wio Terminal στο IoT Hub, για να στέλνετε τηλεμετρία και να λαμβάνετε εντολές.

## Σύνδεση της συσκευής σας στο IoT Hub

Το επόμενο βήμα είναι να συνδέσετε τη συσκευή σας στο IoT Hub.

### Εργασία - σύνδεση στο IoT Hub

1. Ανοίξτε το `soil-moisture-sensor` έργο στο VS Code

1. Ανοίξτε το `platformio.ini` αρχείο. Αφαιρέστε την εξάρτηση από τη `knolleary/PubSubClient` βιβλιοθήκη. Αυτή χρησιμοποιήθηκε για τη σύνδεση στον δημόσιο διακομιστή MQTT και δεν χρειάζεται για τη σύνδεση στο IoT Hub.

1. Προσθέστε τις ακόλουθες εξαρτήσεις βιβλιοθηκών:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Η `Seeed Arduino RTC` βιβλιοθήκη παρέχει κώδικα για την αλληλεπίδραση με ένα ρολόι πραγματικού χρόνου στο Wio Terminal, το οποίο χρησιμοποιείται για την παρακολούθηση της ώρας. Οι υπόλοιπες βιβλιοθήκες επιτρέπουν στη συσκευή IoT σας να συνδεθεί στο IoT Hub.

1. Προσθέστε τα ακόλουθα στο τέλος του `platformio.ini` αρχείου:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Αυτό ορίζει μια σημαία μεταγλωττιστή που είναι απαραίτητη κατά τη μεταγλώττιση του κώδικα του Arduino IoT Hub.

1. Ανοίξτε το `config.h` αρχείο κεφαλίδας. Αφαιρέστε όλες τις ρυθμίσεις MQTT και προσθέστε την ακόλουθη σταθερά για τη συμβολοσειρά σύνδεσης της συσκευής:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Αντικαταστήστε το `<connection string>` με τη συμβολοσειρά σύνδεσης της συσκευής σας που αντιγράψατε νωρίτερα.

1. Η σύνδεση στο IoT Hub χρησιμοποιεί ένα διακριτικό βάσει χρόνου. Αυτό σημαίνει ότι η συσκευή IoT πρέπει να γνωρίζει την τρέχουσα ώρα. Σε αντίθεση με λειτουργικά συστήματα όπως τα Windows, το macOS ή το Linux, οι μικροελεγκτές δεν συγχρονίζουν αυτόματα την τρέχουσα ώρα μέσω του Διαδικτύου. Αυτό σημαίνει ότι θα χρειαστεί να προσθέσετε κώδικα για να λάβετε την τρέχουσα ώρα από έναν [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) διακομιστή. Αφού ανακτηθεί η ώρα, μπορεί να αποθηκευτεί σε ένα ρολόι πραγματικού χρόνου στο Wio Terminal, ώστε να είναι δυνατή η ανάκτηση της σωστής ώρας αργότερα, με την προϋπόθεση ότι η συσκευή δεν θα χάσει την τροφοδοσία της. Προσθέστε ένα νέο αρχείο με όνομα `ntp.h` με τον ακόλουθο κώδικα:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Οι λεπτομέρειες αυτού του κώδικα δεν εμπίπτουν στο αντικείμενο αυτού του μαθήματος. Ορίζει μια συνάρτηση με όνομα `initTime` που λαμβάνει την τρέχουσα ώρα από έναν διακομιστή NTP και τη χρησιμοποιεί για να ρυθμίσει το ρολόι στο Wio Terminal.

1. Ανοίξτε το `main.cpp` αρχείο και αφαιρέστε όλο τον κώδικα MQTT, συμπεριλαμβανομένων του αρχείου κεφαλίδας `PubSubClient.h` , της δήλωσης της μεταβλητής `PubSubClient` , των μεθόδων `reconnectMQTTClient` και `createMQTTClient` , καθώς και τυχόν κλήσεων σε αυτές τις μεταβλητές και τις μεθόδους. Αυτό το αρχείο θα πρέπει να περιέχει μόνο κώδικα για τη σύνδεση στο WiFi, τη λήψη της υγρασίας του εδάφους και τη δημιουργία ενός εγγράφου JSON με αυτήν.

1. Προσθέστε τις ακόλουθες `#include` οδηγίες `main.cpp` στην αρχή του αρχείου, για να συμπεριλάβετε τα αρχεία κεφαλίδων των βιβλιοθηκών IoT Hub και για τη ρύθμιση της ώρας:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Προσθέστε την ακόλουθη κλήση στο τέλος της `setup` συνάρτησης, για να ρυθμίσετε την τρέχουσα ώρα:

    ```cpp
    initTime();
    ```

1. Προσθέστε την ακόλουθη δήλωση μεταβλητής στην αρχή του αρχείου, ακριβώς κάτω από τις οδηγίες include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Αυτό δηλώνει ένα `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, έναν δείκτη σύνδεσης στο IoT Hub.

1. Κάτω από αυτό, προσθέστε τον ακόλουθο κώδικα:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Αυτό δηλώνει μια συνάρτηση επανάκλησης που θα καλείται όταν αλλάζει η κατάσταση της σύνδεσης στο IoT Hub, όπως κατά τη σύνδεση ή την αποσύνδεση. Η κατάσταση αποστέλλεται στη σειριακή θύρα.

1. Κάτω από αυτό, προσθέστε μια συνάρτηση για τη σύνδεση στο IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Αυτός ο κώδικας αρχικοποιεί τον κώδικα της βιβλιοθήκης IoT Hub και, στη συνέχεια, δημιουργεί μια σύνδεση χρησιμοποιώντας τη συμβολοσειρά σύνδεσης στο αρχείο κεφαλίδας `config.h` . Αυτή η σύνδεση βασίζεται στο MQTT. Αν αποτύχει η σύνδεση, το μήνυμα αποστέλλεται στη σειριακή θύρα· αν το δείτε στην έξοδο, ελέγξτε τη συμβολοσειρά σύνδεσης. Τέλος, ρυθμίζεται η συνάρτηση επανάκλησης κατάστασης σύνδεσης.

1. Καλέστε αυτή τη συνάρτηση μέσα στη `setup` συνάρτηση, κάτω από την κλήση της `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Όπως και με τον πελάτη MQTT, αυτός ο κώδικας εκτελείται σε ένα νήμα, επομένως χρειάζεται χρόνο για να επεξεργαστεί τα μηνύματα που αποστέλλονται από τον κόμβο και προς τον κόμβο. Προσθέστε τα ακόλουθα στην αρχή της `loop` συνάρτησης για να γίνει αυτό:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Δομήστε και μεταφορτώστε αυτόν τον κώδικα. Θα δείτε τη σύνδεση στη σειριακή οθόνη:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Στην έξοδο μπορείτε να δείτε να λαμβάνεται πρώτα η ώρα μέσω NTP και στη συνέχεια να συνδέεται ο πελάτης της συσκευής. Η σύνδεση μπορεί να διαρκέσει μερικά δευτερόλεπτα, επομένως ενδέχεται να δείτε την υγρασία του εδάφους στην έξοδο όσο συνδέεται η συσκευή.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Αποστολή τηλεμετρίας

Τώρα που η συσκευή σας είναι συνδεδεμένη, μπορείτε να στέλνετε τηλεμετρία στο IoT Hub αντί στον διακομιστή MQTT.

### Εργασία - αποστολή τηλεμετρίας

1. Προσθέστε την ακόλουθη συνάρτηση πριν από τη `setup` συνάρτηση:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Αυτός ο κώδικας δημιουργεί ένα μήνυμα IoT Hub από μια συμβολοσειρά που μεταβιβάζεται ως παράμετρος, το στέλνει στον κόμβο και, στη συνέχεια, αποδεσμεύει το αντικείμενο του μηνύματος.

1. Καλέστε αυτόν τον κώδικα μέσα στη `loop` συνάρτηση, ακριβώς μετά τη γραμμή όπου η τηλεμετρία αποστέλλεται στη σειριακή θύρα:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Διαχείριση εντολών

Η συσκευή σας πρέπει να χειρίζεται μια εντολή από τον κώδικα διακομιστή για τον έλεγχο του ρελέ. Αυτή αποστέλλεται ως αίτημα άμεσης μεθόδου.

## Εργασία - διαχείριση αιτήματος άμεσης μεθόδου

1. Προσθέστε τον ακόλουθο κώδικα πριν από τη `connectIoTHub` συνάρτηση:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Αυτός ο κώδικας ορίζει μια μέθοδο επανάκλησης την οποία μπορεί να καλέσει η βιβλιοθήκη IoT Hub όταν λάβει ένα αίτημα άμεσης μεθόδου. Η μέθοδος που ζητείται αποστέλλεται στην παράμετρο `method_name` . Αυτή η συνάρτηση εκτυπώνει τη μέθοδο που κλήθηκε στη σειριακή θύρα και, στη συνέχεια, ενεργοποιεί ή απενεργοποιεί το ρελέ ανάλογα με το όνομα της μεθόδου.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Προσθέστε τον ακόλουθο κώδικα στο τέλος της `directMethodCallback` συνάρτησης:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Τα αιτήματα άμεσης μεθόδου χρειάζονται απάντηση, η οποία αποτελείται από δύο μέρη: μια απάντηση ως κείμενο και έναν κωδικό επιστροφής. Αυτός ο κώδικας δημιουργεί ένα αποτέλεσμα ως το ακόλουθο έγγραφο JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Στη συνέχεια, αυτό αντιγράφεται στην παράμετρο `response` και το μέγεθος αυτής της απάντησης ορίζεται στην παράμετρο `response_size` . Έπειτα, αυτός ο κώδικας επιστρέφει `IOTHUB_CLIENT_OK` για να υποδείξει ότι ο χειρισμός της μεθόδου έγινε σωστά.

1. Συνδέστε την επανάκληση προσθέτοντας τα ακόλουθα στο τέλος της `connectIoTHub` συνάρτησης:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Η `loop` συνάρτηση θα καλεί τη `IoTHubDeviceClient_LL_DoWork` συνάρτηση για την επεξεργασία συμβάντων που αποστέλλονται από το IoT Hub. Αυτή καλείται μόνο κάθε 10 δευτερόλεπτα, λόγω της `delay`, πράγμα που σημαίνει ότι οι άμεσες μέθοδοι υποβάλλονται σε επεξεργασία μόνο κάθε 10 δευτερόλεπτα. Για να γίνει αυτό πιο αποδοτικό, η καθυστέρηση των 10 δευτερολέπτων μπορεί να υλοποιηθεί ως πολλές μικρότερες καθυστερήσεις, καλώντας τη `IoTHubDeviceClient_LL_DoWork` κάθε φορά. Για να γίνει αυτό, προσθέστε τον ακόλουθο κώδικα πριν από τη `loop` συνάρτηση:

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Αυτός ο κώδικας εκτελεί επανειλημμένα έναν βρόχο, καλώντας τη `IoTHubDeviceClient_LL_DoWork` και καθυστερώντας για 100 ms κάθε φορά. Αυτό θα επαναληφθεί όσες φορές χρειάζεται, ώστε η καθυστέρηση να διαρκέσει όσο ορίζεται στην παράμετρο  `delay_time` . Αυτό σημαίνει ότι η συσκευή περιμένει το πολύ 100 ms για να επεξεργαστεί αιτήματα άμεσης μεθόδου.

1. Στη `loop` συνάρτηση, αφαιρέστε την κλήση της `IoTHubDeviceClient_LL_DoWork`και αντικαταστήστε την κλήση `delay(10000)` με την ακόλουθη, ώστε να καλείται αυτή η νέα συνάρτηση:

    ```cpp
    work_delay(10000);
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [κώδικα/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Το πρόγραμμα του αισθητήρα υγρασίας εδάφους σας είναι συνδεδεμένο στο IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->