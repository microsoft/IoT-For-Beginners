# Λήψη εικόνας - Wio Terminal

Σε αυτό το μέρος του μαθήματος, θα προσθέσετε μια κάμερα στο Wio Terminal και θα τραβήξετε εικόνες με αυτήν.

## Υλικό

Το Wio Terminal χρειάζεται μια κάμερα.

Η κάμερα που θα χρησιμοποιήσετε είναι μια [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Πρόκειται για κάμερα 2 megapixel που βασίζεται στον αισθητήρα εικόνας OV2640. Επικοινωνεί μέσω διασύνδεσης SPI για τη λήψη εικόνων και χρησιμοποιεί I<sup>2</sup>C για τη διαμόρφωση του αισθητήρα.

## Σύνδεση της κάμερας

Η ArduCam δεν διαθέτει υποδοχή Grove· αντίθετα, συνδέεται τόσο στον δίαυλο SPI όσο και στον δίαυλο I<sup>2</sup>C μέσω των ακίδων GPIO του Wio Terminal.

### Εργασία - σύνδεση της κάμερας

Συνδέστε την κάμερα.

![Ένας αισθητήρας ArduCam](../../../../../translated_images/el/arducam.20e4e4cbb2682965.webp)

1. Οι ακίδες στη βάση της ArduCam πρέπει να συνδεθούν στις ακίδες GPIO του Wio Terminal. Για να εντοπίσετε ευκολότερα τις σωστές ακίδες, τοποθετήστε γύρω τους το αυτοκόλλητο ακίδων GPIO που συνοδεύει το Wio Terminal:

    ![Το Wio Terminal με το αυτοκόλλητο ακίδων GPIO](../../../../../translated_images/el/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Χρησιμοποιώντας καλώδια jumper, πραγματοποιήστε τις ακόλουθες συνδέσεις:

    | Ακίδα ArduCAM | Ακίδα Wio Terminal | Περιγραφή                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Επιλογή τσιπ SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Έξοδος ελεγκτή SPI, είσοδος περιφερειακής συσκευής |
    | MISO        | 21 (SPI_MISO)    | Είσοδος ελεγκτή SPI, έξοδος περιφερειακής συσκευής |
    | SCK         | 23 (SPI_SCLK)    | Σειριακό ρολόι SPI                        |
    | GND         | 6 (GND)          | Γείωση - 0V                             |
    | VCC         | 4 (5V)           | Τροφοδοσία 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>Σειριακά δεδομένα C              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>Σειριακό ρολόι C             |

    ![Το Wio Terminal συνδεδεμένο στην ArduCam με καλώδια jumper](../../../../../translated_images/el/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Οι συνδέσεις GND και VCC παρέχουν τροφοδοσία 5V στην ArduCam. Λειτουργεί στα 5V, σε αντίθεση με τους αισθητήρες Grove που λειτουργούν στα 3V. Η τροφοδοσία παρέχεται απευθείας από τη σύνδεση USB-C που τροφοδοτεί τη συσκευή.

    > 💁 Για τη σύνδεση SPI, οι ετικέτες ακίδων στην ArduCam και τα ονόματα των ακίδων του Wio Terminal που χρησιμοποιούνται στον κώδικα εξακολουθούν να ακολουθούν την παλιά σύμβαση ονοματοδοσίας. Οι οδηγίες αυτού του μαθήματος θα χρησιμοποιούν τη νέα σύμβαση ονοματοδοσίας, εκτός από τις περιπτώσεις όπου τα ονόματα των ακίδων χρησιμοποιούνται στον κώδικα.

1. Τώρα μπορείτε να συνδέσετε το Wio Terminal στον υπολογιστή σας.

## Προγραμματισμός της συσκευής για σύνδεση με την κάμερα

Τώρα μπορείτε να προγραμματίσετε το Wio Terminal ώστε να χρησιμοποιεί τη συνδεδεμένη κάμερα ArduCAM.

### Εργασία - προγραμματισμός της συσκευής για σύνδεση με την κάμερα

1. Δημιουργήστε ένα ολοκαίνουργιο έργο Wio Terminal χρησιμοποιώντας το PlatformIO. Ονομάστε αυτό το έργο `fruit-quality-detector`. Προσθέστε κώδικα στη `setup` συνάρτηση για να διαμορφώσετε τη σειριακή θύρα.

1. Προσθέστε κώδικα για σύνδεση στο WiFi, με τα διαπιστευτήρια WiFi σε ένα αρχείο με όνομα `config.h`. Μην ξεχάσετε να προσθέσετε τις απαραίτητες βιβλιοθήκες στο αρχείο `platformio.ini` .

1. Η βιβλιοθήκη ArduCam δεν είναι διαθέσιμη ως βιβλιοθήκη Arduino που μπορεί να εγκατασταθεί από το αρχείο `platformio.ini` . Αντίθετα, πρέπει να εγκατασταθεί από τον πηγαίο κώδικα στη σελίδα τους στο GitHub. Μπορείτε να την αποκτήσετε με έναν από τους εξής τρόπους:

    * Κλωνοποιώντας το αποθετήριο από το [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Μεταβαίνοντας στο αποθετήριο στο GitHub στη διεύθυνση [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) και κατεβάζοντας τον κώδικα ως αρχείο zip από το κουμπί **Code** (Κώδικας)

1. Χρειάζεστε μόνο τον φάκελο `ArduCAM` από αυτόν τον κώδικα. Αντιγράψτε ολόκληρο τον φάκελο στον φάκελο `lib` του έργου σας.

    > ⚠️ Πρέπει να αντιγραφεί ολόκληρος ο φάκελος, ώστε ο κώδικας να βρίσκεται στον φάκελο `lib/ArduCam`. Μην αντιγράψετε μόνο τα περιεχόμενα του φακέλου `ArduCam` στον φάκελο `lib` · αντιγράψτε ολόκληρο τον φάκελο.

1. Ο κώδικας της βιβλιοθήκης ArduCam λειτουργεί με πολλούς τύπους καμερών. Ο τύπος κάμερας που θέλετε να χρησιμοποιήσετε ρυθμίζεται μέσω σημαιών μεταγλωττιστή - έτσι διατηρείται η μεταγλωττισμένη βιβλιοθήκη όσο το δυνατόν μικρότερη, αφαιρώντας τον κώδικα για κάμερες που δεν χρησιμοποιείτε. Για να διαμορφώσετε τη βιβλιοθήκη για την κάμερα OV2640, προσθέστε τα ακόλουθα στο τέλος του αρχείου `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Αυτό ορίζει 2 σημαίες μεταγλωττιστή:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Προσθέστε ένα αρχείο κεφαλίδας στον φάκελο `src` με όνομα `camera.h`. Αυτό θα περιέχει κώδικα για την επικοινωνία με την κάμερα. Προσθέστε τον ακόλουθο κώδικα σε αυτό το αρχείο:

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    Πρόκειται για κώδικα χαμηλού επιπέδου που διαμορφώνει την κάμερα μέσω των βιβλιοθηκών ArduCam και, όποτε χρειάζεται, εξάγει τις εικόνες χρησιμοποιώντας τον δίαυλο SPI. Ο κώδικας αυτός αφορά αποκλειστικά την ArduCam, επομένως δεν χρειάζεται να ανησυχείτε για τη λειτουργία του σε αυτό το στάδιο.

1. Στο αρχείο `main.cpp`, προσθέστε τον ακόλουθο κώδικα κάτω από τις υπόλοιπες εντολές `include` για να συμπεριλάβετε αυτό το νέο αρχείο και να δημιουργήσετε ένα στιγμιότυπο της κλάσης της κάμερας:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Αυτό δημιουργεί ένα αντικείμενο `Camera` που αποθηκεύει τις εικόνες ως JPEG με ανάλυση 640 επί 480. Παρότι υποστηρίζονται υψηλότερες αναλύσεις (έως 3280x2464), ο ταξινομητής εικόνων λειτουργεί με πολύ μικρότερες εικόνες (227x227) οπότε δεν χρειάζεται να τραβάτε και να στέλνετε μεγαλύτερες εικόνες.

1. Προσθέστε τον ακόλουθο κώδικα παρακάτω για να ορίσετε μια συνάρτηση που αρχικοποιεί την κάμερα:

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    Αυτή η `setupCamera` συνάρτηση ξεκινά διαμορφώνοντας την ακίδα επιλογής τσιπ SPI (`PIN_SPI_SS`) ως υψηλή, ορίζοντας έτσι το Wio Terminal ως ελεγκτή SPI. Στη συνέχεια εκκινεί τους διαύλους I<sup>2</sup>C και SPI. Τέλος, αρχικοποιεί την κλάση της κάμερας, η οποία διαμορφώνει τις ρυθμίσεις του αισθητήρα της κάμερας και διασφαλίζει ότι όλα είναι σωστά συνδεδεμένα.

1. Καλέστε αυτήν τη συνάρτηση στο τέλος της `setup` συνάρτησης:

    ```cpp
    setupCamera();
    ```

1. Δημιουργήστε και ανεβάστε αυτόν τον κώδικα και ελέγξτε την έξοδο στην οθόνη σειριακής παρακολούθησης. Αν δείτε `Error setting up the camera!` τότε ελέγξτε την καλωδίωση, για να βεβαιωθείτε ότι όλα τα καλώδια συνδέουν τις σωστές ακίδες της ArduCam με τις σωστές ακίδες GPIO του Wio Terminal και ότι όλα τα καλώδια jumper έχουν συνδεθεί σωστά.

## Λήψη εικόνας

Τώρα μπορείτε να προγραμματίσετε το Wio Terminal ώστε να τραβάει μια εικόνα όταν πατάτε ένα κουμπί.

### Εργασία - λήψη εικόνας

1. Οι μικροελεγκτές εκτελούν τον κώδικά σας συνεχώς, επομένως δεν είναι εύκολο να ενεργοποιήσετε κάτι όπως τη λήψη μιας φωτογραφίας χωρίς να αντιδράσετε σε έναν αισθητήρα. Το Wio Terminal διαθέτει κουμπιά, επομένως μπορείτε να ρυθμίσετε την κάμερα ώστε να ενεργοποιείται από ένα από αυτά. Προσθέστε τον ακόλουθο κώδικα στο τέλος της `setup` συνάρτησης, για να διαμορφώσετε το κουμπί C (ένα από τα τρία κουμπιά στο επάνω μέρος, το πλησιέστερο στον διακόπτη λειτουργίας).

    ![Το κουμπί C στο επάνω μέρος, το πλησιέστερο στον διακόπτη λειτουργίας](../../../../../translated_images/el/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Η λειτουργία `INPUT_PULLUP` αντιστρέφει ουσιαστικά μια είσοδο. Για παράδειγμα, κανονικά ένα κουμπί στέλνει χαμηλό σήμα όταν δεν πατιέται και υψηλό σήμα όταν πατιέται. Όταν ρυθμιστούν σε `INPUT_PULLUP`, στέλνουν υψηλό σήμα όταν δεν πατιούνται και χαμηλό σήμα όταν πατιούνται.

1. Προσθέστε μια κενή συνάρτηση για την απόκριση στο πάτημα του κουμπιού, πριν από τη `loop` συνάρτηση:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Καλέστε αυτήν τη συνάρτηση στη `loop` μέθοδο όταν πατηθεί το κουμπί:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    Αυτός ο κώδικας ελέγχει αν έχει πατηθεί το κουμπί. Αν έχει πατηθεί, καλείται η `buttonPressed` συνάρτηση και ο βρόχος καθυστερεί για 2 δευτερόλεπτα. Έτσι δίνεται χρόνος να αφεθεί το κουμπί, ώστε ένα παρατεταμένο πάτημα να μην καταγραφεί δύο φορές.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Προσθέστε τον ακόλουθο κώδικα στη `buttonPressed` συνάρτηση:

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    Αυτός ο κώδικας ξεκινά τη λήψη εικόνας από την κάμερα καλώντας τη `startCapture`. Το υλικό της κάμερας δεν λειτουργεί επιστρέφοντας τα δεδομένα όταν τα ζητάτε· αντίθετα, στέλνετε μια εντολή για να ξεκινήσει η λήψη και η κάμερα εργάζεται στο παρασκήνιο για να τραβήξει την εικόνα, να τη μετατρέψει σε JPEG και να την αποθηκεύσει σε ένα τοπικό buffer της ίδιας της κάμερας. Στη συνέχεια, η κλήση `captureReady` ελέγχει αν έχει ολοκληρωθεί η λήψη της εικόνας.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Δημιουργήστε και ανεβάστε αυτόν τον κώδικα και ελέγξτε την έξοδο στην οθόνη σειριακής παρακολούθησης. Κάθε φορά που πατάτε το κουμπί C, θα λαμβάνεται μια εικόνα και θα βλέπετε το μέγεθός της να αποστέλλεται στην οθόνη σειριακής παρακολούθησης.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Οι διαφορετικές εικόνες έχουν διαφορετικά μεγέθη. Συμπιέζονται ως JPEG και το μέγεθος ενός αρχείου JPEG για μια δεδομένη ανάλυση εξαρτάται από το περιεχόμενο της εικόνας.

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Καταφέρατε να τραβήξετε εικόνες με το Wio Terminal.

## Προαιρετικό - επαλήθευση των εικόνων της κάμερας με κάρτα SD

Ο ευκολότερος τρόπος να δείτε τις εικόνες που τράβηξε η κάμερα είναι να τις εγγράψετε σε μια κάρτα SD στο Wio Terminal και στη συνέχεια να τις προβάλετε στον υπολογιστή σας. Ακολουθήστε αυτό το βήμα αν έχετε διαθέσιμη κάρτα microSD και υποδοχή κάρτας microSD στον υπολογιστή σας ή αντάπτορα.

Το Wio Terminal υποστηρίζει μόνο κάρτες microSD με χωρητικότητα έως 16GB. Αν έχετε μεγαλύτερη κάρτα SD, δεν θα λειτουργήσει.

### Εργασία - επαλήθευση των εικόνων της κάμερας με κάρτα SD

1. Διαμορφώστε μια κάρτα microSD ως FAT32 ή exFAT χρησιμοποιώντας τις αντίστοιχες εφαρμογές στον υπολογιστή σας (Το Disk Utility σε macOS, η Εξερεύνηση αρχείων σε Windows ή εργαλεία γραμμής εντολών σε Linux)

1. Τοποθετήστε την κάρτα microSD στην υποδοχή ακριβώς κάτω από τον διακόπτη λειτουργίας. Βεβαιωθείτε ότι την έχετε πιέσει μέχρι τέρμα, ώσπου να ακουστεί ένα κλικ και να παραμείνει στη θέση της. Ίσως χρειαστεί να την πιέσετε με το νύχι ή με ένα λεπτό εργαλείο.

1. Προσθέστε τις ακόλουθες εντολές include στην αρχή του αρχείου `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Προσθέστε την ακόλουθη συνάρτηση πριν από τη `setup` συνάρτηση:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Αυτό διαμορφώνει την κάρτα SD χρησιμοποιώντας τον δίαυλο SPI.

1. Καλέστε την από τη `setup` συνάρτηση:

    ```cpp
    setupSDCard();
    ```

1. Προσθέστε τον ακόλουθο κώδικα πάνω από τη `buttonPressed` συνάρτηση:

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    Αυτό ορίζει μια καθολική μεταβλητή για τον αριθμό αρχείων. Χρησιμοποιείται στα ονόματα των αρχείων εικόνας, ώστε να μπορούν να ληφθούν πολλές εικόνες με αύξοντα ονόματα αρχείων - `1.jpg`, `2.jpg` και ούτω καθεξής.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Καλέστε τη συνάρτηση `saveToSDCard` από τη συνάρτηση `buttonPressed` . Η κλήση πρέπει να γίνει **πριν** διαγραφεί το buffer:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Δημιουργήστε και ανεβάστε αυτόν τον κώδικα και ελέγξτε την έξοδο στην οθόνη σειριακής παρακολούθησης. Κάθε φορά που πατάτε το κουμπί C, θα λαμβάνεται μια εικόνα και θα αποθηκεύεται στην κάρτα SD.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. Απενεργοποιήστε το Wio Terminal και αφαιρέστε την κάρτα microSD πιέζοντάς την ελαφρά προς τα μέσα και αφήνοντάς την· θα πεταχτεί προς τα έξω. Ίσως χρειαστεί να χρησιμοποιήσετε ένα λεπτό εργαλείο. Συνδέστε την κάρτα microSD στον υπολογιστή σας για να δείτε τις εικόνες.

    ![Μια φωτογραφία μπανάνας που τραβήχτηκε με την ArduCam](../../../../../translated_images/el/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Μπορεί να χρειαστούν μερικές λήψεις μέχρι να προσαρμοστεί η ισορροπία λευκού της κάμερας. Θα το παρατηρήσετε από το χρώμα των εικόνων που τραβήχτηκαν· οι πρώτες μπορεί να έχουν αλλοιωμένα χρώματα. Μπορείτε πάντα να το αντιμετωπίσετε αλλάζοντας τον κώδικα ώστε να τραβήξει μερικές εικόνες που θα αγνοηθούν στη `setup` συνάρτηση.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->