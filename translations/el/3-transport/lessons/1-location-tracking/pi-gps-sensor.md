# Ανάγνωση δεδομένων GPS - Raspberry Pi

Σε αυτό το μέρος του μαθήματος, θα προσθέσετε έναν αισθητήρα GPS στο Raspberry Pi σας και θα διαβάσετε τιμές από αυτόν.

## Υλικό

Το Raspberry Pi χρειάζεται έναν αισθητήρα GPS.

Ο αισθητήρας που θα χρησιμοποιήσετε είναι ένας [αισθητήρας Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Αυτός ο αισθητήρας μπορεί να συνδεθεί με πολλά συστήματα GPS για γρήγορο και ακριβή εντοπισμό. Ο αισθητήρας αποτελείται από 2 μέρη: τα βασικά ηλεκτρονικά του αισθητήρα και μια εξωτερική κεραία που συνδέεται με ένα λεπτό καλώδιο για τη λήψη των ραδιοκυμάτων από τους δορυφόρους.

Πρόκειται για αισθητήρα UART, επομένως στέλνει δεδομένα GPS μέσω UART.

## Σύνδεση του αισθητήρα GPS

Ο αισθητήρας Grove GPS μπορεί να συνδεθεί στο Raspberry Pi.

### Εργασία - σύνδεση του αισθητήρα GPS

Συνδέστε τον αισθητήρα GPS.

![Ένας αισθητήρας Grove GPS](../../../../../translated_images/el/grove-gps-sensor.247943bf69b03f0d.webp)

1. Συνδέστε το ένα άκρο ενός καλωδίου Grove στην υποδοχή του αισθητήρα GPS. Μπορεί να τοποθετηθεί μόνο με έναν τρόπο.

1. Με το Raspberry Pi απενεργοποιημένο, συνδέστε το άλλο άκρο του καλωδίου Grove στην υποδοχή UART με την ένδειξη **UART** στην πλακέτα Grove Base που είναι συνδεδεμένη στο Pi. Αυτή η υποδοχή βρίσκεται στη μεσαία σειρά, στην πλευρά που είναι πιο κοντά στην υποδοχή της κάρτας SD, στο άκρο απέναντι από τις θύρες USB και την υποδοχή Ethernet.

    ![Ο αισθητήρας Grove GPS συνδεδεμένος στην υποδοχή UART](../../../../../translated_images/el/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Τοποθετήστε τον αισθητήρα GPS έτσι ώστε η συνδεδεμένη κεραία να έχει οπτική επαφή με τον ουρανό — ιδανικά δίπλα σε ένα ανοιχτό παράθυρο ή σε εξωτερικό χώρο. Είναι ευκολότερο να λάβετε καθαρότερο σήμα όταν δεν υπάρχει τίποτα που να εμποδίζει την κεραία.

## Προγραμματισμός του αισθητήρα GPS

Τώρα μπορείτε να προγραμματίσετε το Raspberry Pi ώστε να χρησιμοποιεί τον συνδεδεμένο αισθητήρα GPS.

### Εργασία - προγραμματισμός του αισθητήρα GPS

Προγραμματίστε τη συσκευή.

1. Ενεργοποιήστε το Pi και περιμένετε να εκκινηθεί

1. Ο αισθητήρας GPS έχει 2 LED — ένα μπλε LED που αναβοσβήνει όταν μεταδίδονται δεδομένα και ένα πράσινο LED που αναβοσβήνει κάθε δευτερόλεπτο κατά τη λήψη δεδομένων από δορυφόρους. Βεβαιωθείτε ότι το μπλε LED αναβοσβήνει όταν ενεργοποιείτε το Pi. Μετά από λίγα λεπτά, θα αναβοσβήσει και το πράσινο LED. Αν όχι, ίσως χρειαστεί να αλλάξετε θέση στην κεραία.

1. Εκκινήστε το VS Code είτε απευθείας στο Pi είτε συνδεθείτε μέσω της επέκτασης Remote SSH.

    > ⚠️ Αν χρειαστεί, ανατρέξτε στις [οδηγίες για τη ρύθμιση και την εκκίνηση του VS Code στο μάθημα 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Σε νεότερες εκδόσεις του Raspberry Pi που υποστηρίζουν Bluetooth, υπάρχει διένεξη ανάμεσα στη σειριακή θύρα που χρησιμοποιείται για το Bluetooth και σε εκείνη που χρησιμοποιείται από τη θύρα Grove UART. Για να το διορθώσετε, ακολουθήστε τα εξής βήματα:

    1. Από το τερματικό του VS Code, επεξεργαστείτε το αρχείο `/boot/config.txt` με την εντολή `nano`, χρησιμοποιώντας το nano, ένα ενσωματωμένο πρόγραμμα επεξεργασίας κειμένου τερματικού:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Δεν μπορείτε να επεξεργαστείτε αυτό το αρχείο με το VS Code, καθώς πρέπει να το επεξεργαστείτε με `sudo` δικαιώματα, δηλαδή με αυξημένα δικαιώματα. Το VS Code δεν εκτελείται με αυτά τα δικαιώματα.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Μπορείτε να επικολλήσετε χρησιμοποιώντας τις συνήθεις συντομεύσεις πληκτρολογίου της συσκευής σας (`Ctrl+v` σε Windows, Linux ή Raspberry Pi OS, `Cmd+v` σε macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Αυτό το αρχείο περιέχει αρκετά ζεύγη/κλειδιού/τιμής, χωρισμένα με κενά. Αφαιρέστε όσα ζεύγη `console`αντιστοιχούν στο κλειδί. Πιθανότατα θα μοιάζουν κάπως έτσι:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Μπορείτε να μετακινηθείτε σε αυτές τις εγγραφές με τα πλήκτρα βέλους και, στη συνέχεια, να τις διαγράψετε χρησιμοποιώντας τα συνήθη πλήκτρα `del` ή `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Η νέα έκδοση θα είναι:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Ακολουθήστε τα παραπάνω βήματα για να αποθηκεύσετε αυτό το αρχείο και να κλείσετε το nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Από το τερματικό, δημιουργήστε έναν νέο φάκελο στον κατάλογο `pi` home του χρήστη με το όνομα `gps-sensor`. Δημιουργήστε σε αυτόν τον φάκελο ένα αρχείο με το όνομα `app.py`.

1. Ανοίξτε αυτόν τον φάκελο στο VS Code

1. Η μονάδα GPS στέλνει δεδομένα UART μέσω σειριακής θύρας. Εγκαταστήστε το πακέτο `pyserial` Pip για επικοινωνία με τη σειριακή θύρα από τον κώδικα Python σας:

    ```sh
    pip3 install pyserial
    ```

1. Προσθέστε τον παρακάτω κώδικα στο αρχείο `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Αυτός ο κώδικας εισάγει τη μονάδα `serial` από το πακέτο `pyserial` Pip. Στη συνέχεια, συνδέεται με τη `/dev/ttyAMA0` σειριακή θύρα — αυτή είναι η διεύθυνση της σειριακής θύρας που χρησιμοποιεί η πλακέτα Grove Pi Base Hat για τη θύρα UART. Έπειτα, διαγράφει τυχόν υπάρχοντα δεδομένα από αυτήν τη σειριακή σύνδεση.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Εκτελέστε αυτόν τον κώδικα. Θα δείτε την ακατέργαστη έξοδο από τον αισθητήρα GPS, παρόμοια με την παρακάτω:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Αν εμφανιστεί κάποιο από τα παρακάτω σφάλματα κατά τη διακοπή και την επανεκκίνηση του κώδικά σας, προσθέστε ένα μπλοκ `try - except` στον βρόχο while σας.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Το πρόγραμμα του αισθητήρα GPS λειτούργησε με επιτυχία!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->