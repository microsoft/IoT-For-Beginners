# Raspberry Pi

Το [Raspberry Pi](https://raspberrypi.org) είναι ένας υπολογιστής μίας πλακέτας. Μπορείτε να προσθέσετε αισθητήρες και ενεργοποιητές χρησιμοποιώντας ένα ευρύ φάσμα συσκευών και οικοσυστημάτων, ενώ σε αυτά τα μαθήματα θα χρησιμοποιήσετε ένα οικοσύστημα υλικού που ονομάζεται [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Θα προγραμματίσετε το Pi σας και θα έχετε πρόσβαση στους αισθητήρες Grove χρησιμοποιώντας Python.

![Ένα Raspberry Pi 4](../../../../../translated_images/el/raspberry-pi-4.fd4590d308c3d456.webp)

## Ρύθμιση

Αν χρησιμοποιείτε ένα Raspberry Pi ως υλικό IoT, έχετε δύο επιλογές - μπορείτε να παρακολουθήσετε όλα αυτά τα μαθήματα και να γράψετε κώδικα απευθείας στο Pi ή μπορείτε να συνδεθείτε απομακρυσμένα σε ένα «headless» Pi και να γράφετε κώδικα από τον υπολογιστή σας.

Πριν ξεκινήσετε, πρέπει επίσης να συνδέσετε το Grove Base Hat στο Pi σας.

### Εργασία - ρύθμιση

Εγκαταστήστε το Grove base hat στο Pi σας και ρυθμίστε το Pi

1. Συνδέστε το Grove base hat στο Pi σας. Η υποδοχή του hat εφαρμόζει πάνω από όλες τις ακίδες GPIO του Pi και ολισθαίνει μέχρι κάτω στις ακίδες, ώστε να εφαρμόσει σταθερά στη βάση. Τοποθετείται πάνω από το Pi και το καλύπτει.

    ![Τοποθέτηση του Grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Αποφασίστε πώς θέλετε να προγραμματίσετε το Pi σας και μεταβείτε στην κατάλληλη ενότητα παρακάτω:

    * [Εργασία απευθείας στο Pi σας](#work-directly-on-your-pi)
    * [Απομακρυσμένη πρόσβαση για προγραμματισμό του Pi](#remote-access-to-code-the-pi)

### Εργασία απευθείας στο Pi σας

Αν θέλετε να εργαστείτε απευθείας στο Pi σας, μπορείτε να χρησιμοποιήσετε την έκδοση desktop του Raspberry Pi OS και να εγκαταστήσετε όλα τα εργαλεία που χρειάζεστε.

#### Εργασία - εργασία απευθείας στο Pi σας

Ρυθμίστε το Pi σας για ανάπτυξη.

1. Ακολουθήστε τις οδηγίες στον [οδηγό ρύθμισης του Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) για να ρυθμίσετε το Pi σας, να το συνδέσετε με πληκτρολόγιο,/ποντίκι/και οθόνη, να το συνδέσετε στο δίκτυο WiFi ή Ethernet και να ενημερώσετε το λογισμικό.

Για να προγραμματίσετε το Pi χρησιμοποιώντας τους αισθητήρες και τους ενεργοποιητές Grove, θα χρειαστεί να εγκαταστήσετε έναν επεξεργαστή κώδικα που θα σας επιτρέπει να γράφετε τον κώδικα της συσκευής, καθώς και διάφορες βιβλιοθήκες και εργαλεία που αλληλεπιδρούν με το υλικό Grove.

1. Μόλις γίνει επανεκκίνηση του Pi, εκκινήστε το Terminal κάνοντας κλικ στο εικονίδιο **Terminal** στην επάνω γραμμή μενού ή επιλέγοντας *Μενού -> Βοηθήματα -> Terminal*

1. Εκτελέστε την ακόλουθη εντολή για να βεβαιωθείτε ότι το λειτουργικό σύστημα και το εγκατεστημένο λογισμικό είναι ενημερωμένα:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Εκτελέστε τις ακόλουθες εντολές για να εγκαταστήσετε όλες τις απαραίτητες βιβλιοθήκες για το υλικό Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Αρχικά εγκαθιστά το Git, μαζί με το Pip για την εγκατάσταση πακέτων Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Κάντε επανεκκίνηση του Pi είτε χρησιμοποιώντας το μενού είτε εκτελώντας την ακόλουθη εντολή στο Terminal:

    ```sh
    sudo reboot
    ```

1. Μόλις γίνει επανεκκίνηση του Pi, ανοίξτε ξανά το Terminal και εκτελέστε την ακόλουθη εντολή για να εγκαταστήσετε το [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - αυτός είναι ο επεξεργαστής που θα χρησιμοποιήσετε για να γράφετε τον κώδικα της συσκευής σας σε Python.

    ```sh
    sudo apt install code
    ```

    Μόλις εγκατασταθεί, το VS Code θα είναι διαθέσιμο από το επάνω μενού.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Εγκαταστήστε το Pylance. Πρόκειται για μια επέκταση του VS Code που παρέχει υποστήριξη για τη γλώσσα Python. Ανατρέξτε στην [τεκμηρίωση της επέκτασης Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) για οδηγίες εγκατάστασης αυτής της επέκτασης στο VS Code.

### Απομακρυσμένη πρόσβαση για προγραμματισμό του Pi

Αντί να γράφετε κώδικα απευθείας στο Pi, μπορείτε να το εκτελείτε «headless», δηλαδή χωρίς να είναι συνδεδεμένο σε πληκτρολόγιο,/ποντίκι/και οθόνη, και να το ρυθμίζετε και να γράφετε κώδικα σε αυτό από τον υπολογιστή σας, χρησιμοποιώντας το Visual Studio Code.

#### Ρύθμιση του Pi OS

Για να γράφετε κώδικα απομακρυσμένα, το Pi OS πρέπει να εγκατασταθεί σε μια κάρτα SD.

##### Εργασία - ρύθμιση του Pi OS

Ρυθμίστε το headless Pi OS.

1. Κατεβάστε το **Raspberry Pi Imager** από τη [σελίδα λογισμικού Raspberry Pi OS](https://www.raspberrypi.org/software/) και εγκαταστήστε το

1. Τοποθετήστε μια κάρτα SD στον υπολογιστή σας, χρησιμοποιώντας αν χρειάζεται έναν προσαρμογέα

1. Εκκινήστε το Raspberry Pi Imager

1. Στο Raspberry Pi Imager, επιλέξτε το κουμπί **ΕΠΙΛΟΓΗ ΛΕΙΤΟΥΡΓΙΚΟΥ ΣΥΣΤΗΜΑΤΟΣ** και, στη συνέχεια, επιλέξτε *Raspberry Pi OS (Άλλο)*, και μετά *Raspberry Pi OS Lite (32-bit)*

    ![Το Raspberry Pi Imager με επιλεγμένο το Raspberry Pi OS Lite](../../../../../translated_images/el/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Το Raspberry Pi OS Lite είναι μια έκδοση του Raspberry Pi OS που δεν διαθέτει γραφικό περιβάλλον εργασίας ή εργαλεία βασισμένα σε γραφικό περιβάλλον. Αυτά δεν χρειάζονται για ένα headless Pi, ενώ έτσι η εγκατάσταση είναι μικρότερη και ο χρόνος εκκίνησης ταχύτερος.

1. Επιλέξτε το κουμπί **ΕΠΙΛΟΓΗ ΑΠΟΘΗΚΕΥΤΙΚΟΥ ΧΩΡΟΥ** και, στη συνέχεια, επιλέξτε την κάρτα SD σας

1. Ανοίξτε τις **Προηγμένες επιλογές** πατώντας `Ctrl+Shift+X`. Αυτές οι επιλογές επιτρέπουν να προρυθμίσετε ορισμένες ρυθμίσεις του Raspberry Pi OS πριν από την εγγραφή του στην κάρτα SD.

    1. Επιλέξτε το πλαίσιο ελέγχου **Ενεργοποίηση SSH** και ορίστε έναν κωδικό πρόσβασης για τον `pi` χρήστη. Αυτός είναι ο κωδικός πρόσβασης που θα χρησιμοποιήσετε αργότερα για να συνδεθείτε στο Pi.

    1. Αν σκοπεύετε να συνδεθείτε στο Pi μέσω WiFi, επιλέξτε το πλαίσιο ελέγχου **Ρύθμιση WiFi** και εισαγάγετε το SSID και τον κωδικό πρόσβασης του WiFi σας, καθώς και επιλέξτε τη χώρα WiFi. Δεν χρειάζεται να το κάνετε αυτό αν θα χρησιμοποιήσετε καλώδιο Ethernet. Βεβαιωθείτε ότι το δίκτυο στο οποίο συνδέεστε είναι το ίδιο με αυτό του υπολογιστή σας.

    1. Επιλέξτε το πλαίσιο ελέγχου **Ρύθμιση τοπικών ρυθμίσεων** και ορίστε τη χώρα και τη ζώνη ώρας σας

    1. Επιλέξτε το κουμπί **ΑΠΟΘΗΚΕΥΣΗ** «Αποθήκευση»

1. Επιλέξτε το κουμπί **ΕΓΓΡΑΦΗ** για να εγγράψετε το λειτουργικό σύστημα στην κάρτα SD. Αν χρησιμοποιείτε macOS, θα σας ζητηθεί να εισαγάγετε τον κωδικό πρόσβασής σας, καθώς το υποκείμενο εργαλείο εγγραφής εικόνων δίσκου χρειάζεται δικαιώματα πρόσβασης.

Το λειτουργικό σύστημα θα εγγραφεί στην κάρτα SD και, μόλις ολοκληρωθεί η διαδικασία, το λειτουργικό σύστημα θα εξαγάγει την κάρτα και θα σας ειδοποιήσει. Αφαιρέστε την κάρτα SD από τον υπολογιστή σας, τοποθετήστε την στο Pi, ενεργοποιήστε το Pi και περιμένετε περίπου 2 λεπτά για να ολοκληρωθεί σωστά η εκκίνηση.

#### Σύνδεση στο Pi

Το επόμενο βήμα είναι η απομακρυσμένη πρόσβαση στο Pi. Μπορείτε να το κάνετε χρησιμοποιώντας το `ssh`, το οποίο είναι διαθέσιμο σε macOS, Linux και πρόσφατες εκδόσεις των Windows.

##### Εργασία - σύνδεση στο Pi

Αποκτήστε απομακρυσμένη πρόσβαση στο Pi.

1. Εκκινήστε ένα Terminal ή τη Γραμμή εντολών και πληκτρολογήστε την ακόλουθη εντολή για να συνδεθείτε στο Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Αν χρησιμοποιείτε Windows και μια παλαιότερη έκδοση που δεν έχει εγκατεστημένο το `ssh` , μπορείτε να χρησιμοποιήσετε το OpenSSH. Μπορείτε να βρείτε τις οδηγίες εγκατάστασης στην [τεκμηρίωση εγκατάστασης του OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Με αυτόν τον τρόπο θα συνδεθείτε στο Pi και θα σας ζητηθεί ο κωδικός πρόσβασης.

    Η δυνατότητα εντοπισμού υπολογιστών στο δίκτυό σας μέσω του `<hostname>.local` είναι μια σχετικά πρόσφατη προσθήκη στο Linux και τα Windows. Αν χρησιμοποιείτε Linux ή Windows και εμφανιστούν σφάλματα που αναφέρουν ότι δεν βρέθηκε το όνομα κεντρικού υπολογιστή, θα χρειαστεί να εγκαταστήσετε πρόσθετο λογισμικό για να ενεργοποιήσετε τη δικτύωση ZeroConf (γνωστή επίσης ως Bonjour από την Apple):

    1. Αν χρησιμοποιείτε Linux, εγκαταστήστε το Avahi χρησιμοποιώντας την ακόλουθη εντολή:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Αν χρησιμοποιείτε Windows, ο ευκολότερος τρόπος για να ενεργοποιήσετε το ZeroConf είναι να εγκαταστήσετε το [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Μπορείτε επίσης να εγκαταστήσετε το [iTunes for Windows](https://www.apple.com/itunes/download/) για να αποκτήσετε μια νεότερη έκδοση του βοηθητικού προγράμματος (η οποία δεν διατίθεται αυτόνομα).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Πληκτρολογήστε τον κωδικό πρόσβασης που ορίσατε στις Προηγμένες επιλογές του Raspberry Pi Imager

#### Ρύθμιση λογισμικού στο Pi

Μόλις συνδεθείτε στο Pi, πρέπει να βεβαιωθείτε ότι το λειτουργικό σύστημα είναι ενημερωμένο και να εγκαταστήσετε διάφορες βιβλιοθήκες και εργαλεία που αλληλεπιδρούν με το υλικό Grove.

##### Εργασία - ρύθμιση λογισμικού στο Pi

Ρυθμίστε το εγκατεστημένο λογισμικό του Pi και εγκαταστήστε τις βιβλιοθήκες Grove.

1. Από τη συνεδρία `ssh` σας, εκτελέστε την ακόλουθη εντολή για να ενημερώσετε και στη συνέχεια να επανεκκινήσετε το Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Το Pi θα ενημερωθεί και θα επανεκκινηθεί. Η συνεδρία `ssh` θα τερματιστεί όταν γίνει επανεκκίνηση του Pi, οπότε περιμένετε περίπου 30 δευτερόλεπτα και, στη συνέχεια, συνδεθείτε ξανά.

1. Από την επανασυνδεδεμένη συνεδρία `ssh` σας, εκτελέστε τις ακόλουθες εντολές για να εγκαταστήσετε όλες τις απαραίτητες βιβλιοθήκες για το υλικό Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Αρχικά εγκαθιστά το Git, μαζί με το Pip για την εγκατάσταση πακέτων Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Κάντε επανεκκίνηση του Pi εκτελώντας την ακόλουθη εντολή:

    ```sh
    sudo reboot
    ```

    Η συνεδρία `ssh` θα τερματιστεί όταν γίνει επανεκκίνηση του Pi. Δεν χρειάζεται να συνδεθείτε ξανά.

#### Ρύθμιση του VS Code για απομακρυσμένη πρόσβαση

Μόλις ρυθμιστεί το Pi, μπορείτε να συνδεθείτε σε αυτό χρησιμοποιώντας το Visual Studio Code (VS Code) από τον υπολογιστή σας - πρόκειται για ένα δωρεάν πρόγραμμα επεξεργασίας κειμένου για προγραμματιστές, το οποίο θα χρησιμοποιήσετε για να γράψετε τον κώδικα της συσκευής σας σε Python.

##### Εργασία - ρύθμιση του VS Code για απομακρυσμένη πρόσβαση

Εγκαταστήστε το απαιτούμενο λογισμικό και συνδεθείτε απομακρυσμένα στο Pi σας.

1. Εγκαταστήστε το VS Code στον υπολογιστή σας ακολουθώντας την [τεκμηρίωση του VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Ακολουθήστε τις οδηγίες στην [τεκμηρίωση για την απομακρυσμένη ανάπτυξη με SSH στο VS Code](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) για να εγκαταστήσετε τα απαραίτητα στοιχεία

1. Ακολουθώντας τις ίδιες οδηγίες, συνδέστε το VS Code στο Pi

1. Μόλις συνδεθείτε, ακολουθήστε τις οδηγίες για [τη διαχείριση επεκτάσεων](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) για να εγκαταστήσετε την [επέκταση Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) απομακρυσμένα στο Pi

## Hello world

Είναι παράδοση, όταν ξεκινάτε με μια νέα γλώσσα προγραμματισμού ή τεχνολογία, να δημιουργείτε μια εφαρμογή «Hello World» - μια μικρή εφαρμογή που εμφανίζει κάτι όπως το κείμενο `"Hello World"` για να δείξετε ότι όλα τα εργαλεία έχουν ρυθμιστεί σωστά.

Η εφαρμογή Hello World για το Pi θα διασφαλίσει ότι έχετε εγκαταστήσει σωστά την Python και το Visual Studio Code.

Αυτή η εφαρμογή θα βρίσκεται σε έναν φάκελο με το όνομα `nightlight`, ο οποίος θα χρησιμοποιηθεί ξανά με διαφορετικό κώδικα σε επόμενα μέρη αυτής της εργασίας για τη δημιουργία της εφαρμογής νυχτερινού φωτιστικού.

### Εργασία - hello world

Δημιουργήστε την εφαρμογή Hello World.

1. Εκκινήστε το VS Code, είτε απευθείας στο Pi είτε στον υπολογιστή σας, και συνδεθείτε στο Pi χρησιμοποιώντας την επέκταση Remote SSH

1. Εκκινήστε το τερματικό του VS Code επιλέγοντας *Terminal -> New Terminal ή πατώντας `` CTRL+` ``. `pi` Θα ανοίξει στον αρχικό κατάλογο του χρήστη.

1. Εκτελέστε τις ακόλουθες εντολές για να δημιουργήσετε έναν κατάλογο για τον κώδικά σας και ένα αρχείο Python με το όνομα `app.py` μέσα σε αυτόν τον κατάλογο:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Ανοίξτε αυτόν τον φάκελο στο VS Code επιλέγοντας *File -> Open...* και επιλέγοντας τον φάκελο *nightlight* και, στη συνέχεια, επιλέγοντας **OK**

    ![Το παράθυρο διαλόγου ανοίγματος του VS Code που εμφανίζει τον φάκελο nightlight](../../../../../translated_images/el/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Ανοίξτε το αρχείο `app.py` από την εξερεύνηση του VS Code και προσθέστε τον ακόλουθο κώδικα:

    ```python
    print('Hello World!')
    ```

    Η συνάρτηση `print` εκτυπώνει στην κονσόλα οτιδήποτε της μεταβιβάζεται.

1. Από το τερματικό του VS Code, εκτελέστε τα ακόλουθα για να εκκινήσετε την εφαρμογή Python:

    ```sh
    python app.py
    ```

    > 💁 Ίσως χρειαστεί να καλέσετε ρητά την εντολή `python3` για να εκτελέσετε αυτόν τον κώδικα, αν έχετε εγκαταστήσει την Python 2 επιπλέον της Python 3 (την πιο πρόσφατη έκδοση). Αν έχετε εγκαταστήσει την Python 2, τότε η κλήση της εντολής `python` θα χρησιμοποιήσει την Python 2 αντί για την Python 3. Από προεπιλογή, στις πιο πρόσφατες εκδόσεις του Raspberry Pi OS είναι εγκατεστημένη μόνο η Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Το πρόγραμμά σας «Hello World» πέτυχε!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->