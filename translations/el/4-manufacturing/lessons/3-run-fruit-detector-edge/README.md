# Εκτελέστε τον ανιχνευτή φρούτων σας στο edge

![Επισκόπηση αυτού του μαθήματος σε μορφή sketchnote](../../../../../translated_images/el/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote από [Nitya Narasimhan](https://github.com/nitya). Κάντε κλικ στην εικόνα για μεγαλύτερη έκδοση.

Αυτό το βίντεο παρουσιάζει συνοπτικά την εκτέλεση ταξινομητών εικόνων σε συσκευές IoT, το θέμα που καλύπτεται σε αυτό το μάθημα.

[![Custom Vision AI στο Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Κουίζ πριν από το μάθημα

[Κουίζ πριν από το μάθημα](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Εισαγωγή

Στο προηγούμενο μάθημα χρησιμοποιήσατε τον ταξινομητή εικόνων σας για να ταξινομήσετε ώριμα και άγουρα φρούτα, στέλνοντας μέσω Internet σε μια υπηρεσία cloud μια εικόνα που καταγράφηκε από την κάμερα της συσκευής IoT σας. Αυτές οι κλήσεις απαιτούν χρόνο, κοστίζουν χρήματα και, ανάλογα με το είδος των δεδομένων εικόνας που χρησιμοποιείτε, μπορεί να έχουν επιπτώσεις στην προστασία της ιδιωτικότητας.

Σε αυτό το μάθημα θα μάθετε πώς να εκτελείτε μοντέλα μηχανικής μάθησης (ML) στο edge — σε συσκευές IoT που λειτουργούν στο δικό σας δίκτυο και όχι στο cloud. Θα μάθετε τα πλεονεκτήματα και τα μειονεκτήματα του edge computing σε σύγκριση με το cloud computing, πώς να αναπτύσσετε το μοντέλο AI σας στο edge και πώς να αποκτάτε πρόσβαση σε αυτό από τη συσκευή IoT σας.

Σε αυτό το μάθημα θα καλύψουμε τα εξής:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Καταχώριση συσκευής IoT Edge](#register-an-iot-edge-device)
* [Ρύθμιση συσκευής IoT Edge](#set-up-an-iot-edge-device)
* [Εξαγωγή του μοντέλου σας](#export-your-model)
* [Προετοιμασία του κοντέινερ για ανάπτυξη](#prepare-your-container-for-deployment)
* [Ανάπτυξη του κοντέινερ σας](#deploy-your-container)
* [Χρήση της συσκευής IoT Edge σας](#use-your-iot-edge-device)

## Edge computing

Το edge computing περιλαμβάνει τη χρήση υπολογιστών για την επεξεργασία δεδομένων IoT όσο το δυνατόν πιο κοντά στο σημείο όπου δημιουργούνται τα δεδομένα. Αντί η επεξεργασία να γίνεται στο cloud, μεταφέρεται στην άκρη του cloud — στο εσωτερικό σας δίκτυο.

![Διάγραμμα αρχιτεκτονικής που δείχνει υπηρεσίες Internet στο cloud και συσκευές IoT σε τοπικό δίκτυο](../../../../../translated_images/el/cloud-without-edge.b4da641f6022c95e.webp)

Στα μαθήματα μέχρι τώρα, είχατε συσκευές που συλλέγουν δεδομένα και τα στέλνουν στο cloud για ανάλυση, εκτέλεση συναρτήσεων χωρίς διακομιστή ή μοντέλων AI στο cloud.

![Διάγραμμα αρχιτεκτονικής που δείχνει συσκευές IoT σε τοπικό δίκτυο συνδεδεμένες με συσκευές edge, οι οποίες συνδέονται με το cloud](../../../../../translated_images/el/cloud-with-edge.1e26462c62c126fe.webp)

Το edge computing περιλαμβάνει τη μεταφορά ορισμένων υπηρεσιών cloud εκτός cloud και σε υπολογιστές που λειτουργούν στο ίδιο δίκτυο με τις συσκευές IoT, οι οποίοι επικοινωνούν με το cloud μόνο αν χρειάζεται. Για παράδειγμα, μπορείτε να εκτελείτε μοντέλα AI σε συσκευές edge για να αναλύετε την ωριμότητα των φρούτων και να στέλνετε στο cloud μόνο συγκεντρωτικά δεδομένα, όπως τον αριθμό των ώριμων και των άγουρων φρούτων.

✅ Σκεφτείτε τις εφαρμογές IoT που έχετε δημιουργήσει μέχρι τώρα. Ποια μέρη τους θα μπορούσαν να μεταφερθούν στο edge;

### Πλεονεκτήματα

Τα πλεονεκτήματα του edge computing είναι τα εξής:

1. **Ταχύτητα** - Το edge computing είναι ιδανικό για δεδομένα ευαίσθητα στον χρόνο, καθώς οι ενέργειες εκτελούνται στο ίδιο δίκτυο με τη συσκευή, αντί να πραγματοποιούνται κλήσεις μέσω Internet. Αυτό επιτρέπει υψηλότερες ταχύτητες, επειδή τα εσωτερικά δίκτυα μπορούν να λειτουργούν με σημαντικά μεγαλύτερες ταχύτητες από τις συνδέσεις Internet, ενώ τα δεδομένα διανύουν πολύ μικρότερη απόσταση.

    > 💁 Παρόλο που χρησιμοποιούνται οπτικά καλώδια για συνδέσεις Internet, επιτρέποντας στα δεδομένα να ταξιδεύουν με την ταχύτητα του φωτός, μπορεί να χρειαστεί χρόνος για να φτάσουν τα δεδομένα στους παρόχους cloud σε όλο τον κόσμο. Για παράδειγμα, αν στέλνετε δεδομένα από την Ευρώπη σε υπηρεσίες cloud στις ΗΠΑ, χρειάζονται τουλάχιστον 28ms για να διασχίσουν τα δεδομένα τον Ατλαντικό μέσω οπτικού καλωδίου, χωρίς να υπολογίζεται ο χρόνος που απαιτείται για να φτάσουν τα δεδομένα στο υπερατλαντικό καλώδιο, να μετατραπούν από ηλεκτρικά σήματα σε φωτεινά και ξανά σε ηλεκτρικά στην άλλη πλευρά και κατόπιν να μεταφερθούν από το οπτικό καλώδιο στον πάροχο cloud.

    Το edge computing απαιτεί επίσης λιγότερη κίνηση δικτύου, μειώνοντας τον κίνδυνο να επιβραδύνονται τα δεδομένα σας λόγω συμφόρησης στο περιορισμένο διαθέσιμο εύρος ζώνης μιας σύνδεσης Internet.

1. **Απομακρυσμένη πρόσβαση** - Το edge computing λειτουργεί όταν έχετε περιορισμένη ή καθόλου συνδεσιμότητα, ή όταν η συνεχής σύνδεση είναι υπερβολικά ακριβή. Για παράδειγμα, όταν εργάζεστε σε περιοχές ανθρωπιστικών καταστροφών όπου οι υποδομές είναι περιορισμένες ή σε αναπτυσσόμενες χώρες.

1. **Χαμηλότερο κόστος** - Η συλλογή, αποθήκευση και ανάλυση δεδομένων, καθώς και η ενεργοποίηση ενεργειών στη συσκευή edge, μειώνουν τη χρήση υπηρεσιών cloud και μπορούν να μειώσουν το συνολικό κόστος της εφαρμογής IoT σας. Πρόσφατα αυξήθηκε ο αριθμός συσκευών που έχουν σχεδιαστεί για edge computing, όπως οι πλακέτες επιτάχυνσης AI, όπως η [Jetson Nano της NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), η οποία μπορεί να εκτελεί φόρτους εργασίας AI χρησιμοποιώντας υλικό βασισμένο σε GPU, σε συσκευές που κοστίζουν λιγότερο από US$100.

1. **Ιδιωτικότητα και ασφάλεια** - Με το edge computing, τα δεδομένα παραμένουν στο δίκτυό σας και δεν μεταφορτώνονται στο cloud. Αυτό προτιμάται συχνά για ευαίσθητες και προσωπικά αναγνωρίσιμες πληροφορίες, ιδιαίτερα επειδή τα δεδομένα δεν χρειάζεται να αποθηκεύονται μετά την ανάλυσή τους, γεγονός που μειώνει σημαντικά τον κίνδυνο διαρροής δεδομένων. Παραδείγματα περιλαμβάνουν ιατρικά δεδομένα και βίντεο από κάμερες ασφαλείας.

1. **Διαχείριση μη ασφαλών συσκευών** - Αν έχετε συσκευές με γνωστά κενά ασφαλείας που δεν θέλετε να συνδέσετε απευθείας στο δίκτυό σας ή στο Internet, μπορείτε να τις συνδέσετε σε ξεχωριστό δίκτυο μαζί με μια συσκευή πύλης IoT Edge. Αυτή η συσκευή edge μπορεί επίσης να συνδέεται με το ευρύτερο δίκτυό σας ή το Internet και να διαχειρίζεται τη ροή δεδομένων προς τις δύο κατευθύνσεις.

1. **Υποστήριξη μη συμβατών συσκευών** - Αν έχετε συσκευές που δεν μπορούν να συνδεθούν στο IoT Hub, για παράδειγμα συσκευές που συνδέονται μόνο μέσω HTTP ή συσκευές που διαθέτουν μόνο Bluetooth για σύνδεση, μπορείτε να χρησιμοποιήσετε μια συσκευή IoT Edge ως συσκευή πύλης, προωθώντας τα μηνύματα στο IoT Hub.

✅ Κάντε έρευνα: Ποια άλλα πλεονεκτήματα μπορεί να έχει το edge computing;

### Μειονεκτήματα

Το edge computing έχει και μειονεκτήματα, οπότε το cloud μπορεί να είναι προτιμότερη επιλογή:

1. **Κλιμάκωση και ευελιξία** - Το cloud computing μπορεί να προσαρμόζεται σε πραγματικό χρόνο στις ανάγκες του δικτύου και των δεδομένων, προσθέτοντας ή μειώνοντας διακομιστές και άλλους πόρους. Για την προσθήκη περισσότερων υπολογιστών edge απαιτείται η χειροκίνητη προσθήκη περισσότερων συσκευών.

1. **Αξιοπιστία και ανθεκτικότητα** - Το cloud computing παρέχει πολλούς διακομιστές, συχνά σε πολλές τοποθεσίες, για πλεονασμό και αποκατάσταση από καταστροφές. Για να επιτευχθεί το ίδιο επίπεδο πλεονασμού στο edge απαιτούνται μεγάλες επενδύσεις και πολλή εργασία διαμόρφωσης.

1. **Συντήρηση** - Οι πάροχοι υπηρεσιών cloud αναλαμβάνουν τη συντήρηση και τις ενημερώσεις του συστήματος.

✅ Κάντε έρευνα: Ποια άλλα μειονεκτήματα μπορεί να έχει το edge computing;

Τα μειονεκτήματα είναι ουσιαστικά το αντίθετο των πλεονεκτημάτων της χρήσης του cloud — πρέπει να κατασκευάσετε και να διαχειριστείτε μόνοι σας αυτές τις συσκευές, αντί να βασίζεστε στην τεχνογνωσία και την κλίμακα των παρόχων cloud.

Ορισμένοι κίνδυνοι μετριάζονται από την ίδια τη φύση του edge computing. Για παράδειγμα, αν έχετε μια συσκευή edge σε εργοστάσιο που συλλέγει δεδομένα από μηχανήματα, δεν χρειάζεται να εξετάσετε ορισμένα σενάρια αποκατάστασης από καταστροφές. Αν διακοπεί η τροφοδοσία του εργοστασίου, δεν χρειάζεστε εφεδρική συσκευή edge, καθώς τα μηχανήματα που παράγουν τα δεδομένα τα οποία επεξεργάζεται η συσκευή edge θα μείνουν επίσης χωρίς ρεύμα.

Για συστήματα IoT, συχνά θα θέλετε έναν συνδυασμό cloud και edge computing, αξιοποιώντας κάθε υπηρεσία ανάλογα με τις ανάγκες του συστήματος, των πελατών του και των υπευθύνων συντήρησής του.

## Azure IoT Edge

![Το λογότυπο του Azure IoT Edge](../../../../../translated_images/el/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Το Azure IoT Edge είναι μια υπηρεσία που μπορεί να σας βοηθήσει να μεταφέρετε φόρτους εργασίας από το cloud στο edge. Ρυθμίζετε μια συσκευή ως συσκευή edge και, από το cloud, μπορείτε να αναπτύξετε κώδικα σε αυτήν. Έτσι μπορείτε να συνδυάζετε τις δυνατότητες του cloud και του edge.

> 🎓 *Φόρτοι εργασίας* είναι ένας όρος για κάθε υπηρεσία που εκτελεί κάποιου είδους εργασία, όπως μοντέλα AI, εφαρμογές ή συναρτήσεις χωρίς διακομιστή.

Για παράδειγμα, μπορείτε να εκπαιδεύσετε έναν ταξινομητή εικόνων στο cloud και έπειτα να τον αναπτύξετε από το cloud σε μια συσκευή edge. Στη συνέχεια, η συσκευή IoT στέλνει εικόνες στη συσκευή edge για ταξινόμηση, αντί να τις στέλνει μέσω Internet. Αν χρειάζεται να αναπτύξετε μια νέα έκδοση του μοντέλου, μπορείτε να το εκπαιδεύσετε στο cloud και να χρησιμοποιήσετε το IoT Edge για να ενημερώσετε το μοντέλο στη συσκευή edge με τη νέα έκδοση.

> 🎓 Το λογισμικό που αναπτύσσεται στο IoT Edge ονομάζεται *modules*. Από προεπιλογή, το IoT Edge εκτελεί modules που επικοινωνούν με το IoT Hub, όπως τα `edgeAgent` και `edgeHub` modules. Όταν αναπτύσσετε έναν ταξινομητή εικόνων, αυτός αναπτύσσεται ως πρόσθετο module.

Το IoT Edge είναι ενσωματωμένο στο IoT Hub, επομένως μπορείτε να διαχειρίζεστε συσκευές edge με την ίδια υπηρεσία που χρησιμοποιείτε για τη διαχείριση συσκευών IoT και με το ίδιο επίπεδο ασφάλειας.

Το IoT Edge εκτελεί κώδικα από *containers* - αυτοτελείς εφαρμογές που εκτελούνται απομονωμένα από τις υπόλοιπες εφαρμογές του υπολογιστή σας. Όταν εκτελείτε ένα κοντέινερ, λειτουργεί σαν ξεχωριστός υπολογιστής μέσα στον υπολογιστή σας, με το δικό του λογισμικό, τις δικές του υπηρεσίες και εφαρμογές. Τις περισσότερες φορές, τα κοντέινερ δεν μπορούν να αποκτήσουν πρόσβαση σε τίποτα στον υπολογιστή σας, εκτός αν επιλέξετε να μοιραστείτε στοιχεία όπως έναν φάκελο με το κοντέινερ. Στη συνέχεια, το κοντέινερ εκθέτει υπηρεσίες μέσω μιας ανοιχτής θύρας, στην οποία μπορείτε να συνδεθείτε ή να την εκθέσετε στο δίκτυό σας.

![Ένα αίτημα web που ανακατευθύνεται σε ένα κοντέινερ](../../../../../translated_images/el/container-web-browser.4ee81dd4f0d8838c.webp)

Για παράδειγμα, μπορείτε να έχετε ένα κοντέινερ με έναν ιστότοπο που λειτουργεί στη θύρα 80, την προεπιλεγμένη θύρα HTTP, και έπειτα να τον εκθέσετε από τον υπολογιστή σας επίσης στη θύρα 80.

✅ Κάντε έρευνα: Μάθετε περισσότερα για τα κοντέινερ και υπηρεσίες όπως το Docker ή το Moby.

Μπορείτε να χρησιμοποιήσετε το Custom Vision για να κατεβάσετε ταξινομητές εικόνων και να τους αναπτύξετε ως κοντέινερ, είτε εκτελώντας τους απευθείας σε μια συσκευή είτε μέσω του IoT Edge. Όταν εκτελούνται σε κοντέινερ, η πρόσβαση σε αυτούς γίνεται μέσω του ίδιου REST API με την έκδοση cloud, αλλά με το endpoint να δείχνει στη συσκευή Edge που εκτελεί το κοντέινερ.

## Καταχώριση συσκευής IoT Edge

Για να χρησιμοποιήσετε μια συσκευή IoT Edge, πρέπει να καταχωριστεί στο IoT Hub.

### Εργασία - καταχώριση συσκευής IoT Edge

1. Δημιουργήστε ένα IoT Hub στην `fruit-quality-detector` ομάδα πόρων. Δώστε του ένα μοναδικό όνομα με βάση το `fruit-quality-detector`.

1. Καταχωρίστε μια συσκευή IoT Edge με το όνομα `fruit-quality-detector-edge` στο IoT Hub σας. Η εντολή για να το κάνετε αυτό είναι παρόμοια με εκείνη που χρησιμοποιήθηκε για την καταχώριση μιας συσκευής χωρίς edge, με τη διαφορά ότι περνάτε τη σημαία `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Αντικαταστήστε το `<hub_name>` με το όνομα του IoT Hub σας.

1. Λάβετε τη συμβολοσειρά σύνδεσης της συσκευής σας χρησιμοποιώντας την ακόλουθη εντολή:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Αντικαταστήστε το `<hub_name>` με το όνομα του IoT Hub σας.

    Take a copy of the connection string that is shown in the output.

## Ρύθμιση συσκευής IoT Edge

Αφού δημιουργήσετε την καταχώριση της συσκευής edge στο IoT Hub, μπορείτε να ρυθμίσετε τη συσκευή edge.

### Εργασία - εγκατάσταση και εκκίνηση του IoT Edge Runtime

**Το IoT Edge runtime εκτελεί μόνο κοντέινερ Linux.** Μπορεί να εκτελεστεί σε Linux ή σε Windows με χρήση εικονικών μηχανών Linux.

* Αν χρησιμοποιείτε Raspberry Pi ως συσκευή IoT, τότε εκτελεί μια υποστηριζόμενη έκδοση του Linux και μπορεί να φιλοξενήσει το IoT Edge runtime. Ακολουθήστε τον οδηγό [εγκατάστασης του Azure IoT Edge για Linux στην τεκμηρίωση της Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) για να εγκαταστήσετε το IoT Edge και να ορίσετε τη συμβολοσειρά σύνδεσης.

    > 💁 Να θυμάστε ότι το Raspberry Pi OS είναι μια παραλλαγή του Debian Linux.

* Αν δεν χρησιμοποιείτε Raspberry Pi αλλά έχετε υπολογιστή Linux, μπορείτε να εκτελέσετε το IoT Edge runtime. Ακολουθήστε τον οδηγό [εγκατάστασης του Azure IoT Edge για Linux στην τεκμηρίωση της Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) για να εγκαταστήσετε το IoT Edge και να ορίσετε τη συμβολοσειρά σύνδεσης.

* Αν χρησιμοποιείτε Windows, μπορείτε να εγκαταστήσετε το IoT Edge runtime σε μια εικονική μηχανή Linux, ακολουθώντας την ενότητα [εγκατάσταση και εκκίνηση του IoT Edge runtime του οδηγού γρήγορης εκκίνησης «Ανάπτυξη της πρώτης μονάδας IoT Edge σε συσκευή Windows» στην τεκμηρίωση της Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Μπορείτε να σταματήσετε όταν φτάσετε στην ενότητα *Ανάπτυξη module* .

* Αν χρησιμοποιείτε macOS, μπορείτε να δημιουργήσετε μια εικονική μηχανή (VM) στο cloud για να τη χρησιμοποιήσετε ως συσκευή IoT Edge. Πρόκειται για υπολογιστές που μπορείτε να δημιουργήσετε στο cloud και να προσπελάσετε μέσω Internet. Μπορείτε να δημιουργήσετε μια Linux VM με εγκατεστημένο το IoT Edge. Ακολουθήστε τον οδηγό [δημιουργίας εικονικής μηχανής με IoT Edge](vm-iotedge.md) για οδηγίες σχετικά με τη διαδικασία.

## Εξαγωγή του μοντέλου σας

Για να εκτελεστεί ο ταξινομητής στο edge, πρέπει να εξαχθεί από το Custom Vision. Το Custom Vision μπορεί να δημιουργήσει δύο τύπους μοντέλων — τυπικά και συμπαγή μοντέλα. Τα συμπαγή μοντέλα χρησιμοποιούν διάφορες τεχνικές για να μειώσουν το μέγεθος του μοντέλου, ώστε να είναι αρκετά μικρό για λήψη και ανάπτυξη σε συσκευές IoT.

Όταν δημιουργήσατε τον ταξινομητή εικόνων, χρησιμοποιήσατε τον *Food* τομέα, μια έκδοση του μοντέλου βελτιστοποιημένη για εκπαίδευση με εικόνες φαγητού. Στο Custom Vision, μπορείτε να αλλάξετε τον τομέα του έργου σας και να χρησιμοποιήσετε τα δεδομένα εκπαίδευσής σας για να εκπαιδεύσετε ένα νέο μοντέλο με τον νέο τομέα. Όλοι οι τομείς που υποστηρίζει το Custom Vision διατίθενται ως τυπικοί και συμπαγείς.

### Εργασία - εκπαίδευση του μοντέλου σας με τον τομέα Food (compact) domain

1. Ανοίξτε την πύλη Custom Vision στη διεύθυνση [CustomVision.ai](https://customvision.ai) και συνδεθείτε αν δεν είναι ήδη ανοιχτή. Έπειτα ανοίξτε το `fruit-quality-detector` έργο σας.

1. Επιλέξτε το κουμπί **Settings** το (εικονίδιο ⚙)

1. Στη *λίστα Domains* επιλέξτε *Food (compact)*

1. Στην ενότητα *Εξαγωγή δυνατοτήτων*, βεβαιωθείτε ότι *Βασικές πλατφόρμες (Tensorflow, CoreML, ONNX, ...)* είναι επιλεγμένο.

1. Στο κάτω μέρος της σελίδας Settings, επιλέξτε **Αποθήκευση αλλαγών**.

1. Εκπαιδεύστε ξανά το μοντέλο με το κουμπί **Εκπαίδευση** επιλέγοντας *Γρήγορη εκπαίδευση*.

### Εργασία - εξαγωγή του μοντέλου σας

Αφού εκπαιδευτεί το μοντέλο, πρέπει να εξαχθεί ως κοντέινερ.

1. Επιλέξτε την καρτέλα **Απόδοση** και βρείτε την πιο πρόσφατη επανάληψή σας που εκπαιδεύτηκε χρησιμοποιώντας τον συμπαγή τομέα.

1. Επιλέξτε το κουμπί **Εξαγωγή** στο επάνω μέρος.

1. Επιλέξτε **DockerFile**, και, στη συνέχεια, επιλέξτε μια έκδοση που αντιστοιχεί στη συσκευή edge σας:

    * Αν εκτελείτε το IoT Edge σε υπολογιστή Linux, υπολογιστή Windows ή εικονική μηχανή, επιλέξτε την έκδοση *Linux* .
    * Αν εκτελείτε το IoT Edge σε Raspberry Pi, επιλέξτε την έκδοση *ARM (Raspberry Pi 3)* .

    > 🎓 Το Docker είναι ένα από τα δημοφιλέστερα εργαλεία διαχείρισης κοντέινερ, ενώ ένα DockerFile είναι ένα σύνολο οδηγιών για τη ρύθμιση του κοντέινερ.

1. Επιλέξτε **Εξαγωγή** για να δημιουργήσει το Custom Vision τα σχετικά αρχεία και, στη συνέχεια, **Λήψη** για να τα κατεβάσετε σε ένα αρχείο zip.

1. Αποθηκεύστε τα αρχεία στον υπολογιστή σας και, στη συνέχεια, αποσυμπιέστε τον φάκελο.

## Προετοιμασία του κοντέινερ σας για ανάπτυξη

![Τα κοντέινερ δημιουργούνται και στη συνέχεια αποστέλλονται σε ένα μητρώο κοντέινερ. Έπειτα αναπτύσσονται από το μητρώο κοντέινερ σε μια συσκευή edge μέσω του IoT Edge](../../../../../translated_images/el/container-edge-flow.c246050dd60ceefd.webp)

Αφού κατεβάσετε το μοντέλο σας, πρέπει να δημιουργηθεί ως κοντέινερ και στη συνέχεια να αποσταλεί σε ένα μητρώο κοντέινερ —μια ηλεκτρονική τοποθεσία όπου μπορείτε να αποθηκεύετε κοντέινερ. Έπειτα το IoT Edge μπορεί να κατεβάσει το κοντέινερ από το μητρώο και να το μεταφέρει στη συσκευή σας.

![Το λογότυπο του Azure Container Registry](../../../../../translated_images/el/azure-container-registry-logo.09494206991d4b29.webp)

Το μητρώο κοντέινερ που θα χρησιμοποιήσετε σε αυτό το μάθημα είναι το Azure Container Registry. Αυτή δεν είναι δωρεάν υπηρεσία, επομένως, για να εξοικονομήσετε χρήματα, φροντίστε να [καθαρίσετε το έργο σας](../../../clean-up.md) όταν ολοκληρώσετε.

> 💁 Μπορείτε να δείτε το κόστος χρήσης του Azure Container Registry στη [σελίδα τιμολόγησης του Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Εργασία - εγκατάσταση του Docker

Για να δημιουργήσετε και να αναπτύξετε τον ταξινομητή, ίσως χρειαστεί να εγκαταστήσετε το [Docker](https://www.docker.com/).

Θα χρειαστεί να το κάνετε μόνο αν σκοπεύετε να δημιουργήσετε το κοντέινερ σας από διαφορετική συσκευή από εκείνη στην οποία εγκαταστήσατε το IoT Edge — κατά την εγκατάσταση του IoT Edge, το Docker εγκαθίσταται αυτόματα.

1. Αν δημιουργείτε το κοντέινερ Docker σε διαφορετική συσκευή από τη συσκευή IoT Edge, ακολουθήστε τις οδηγίες εγκατάστασης του Docker στη [σελίδα εγκατάστασης του Docker](https://www.docker.com/products/docker-desktop) για να εγκαταστήσετε το Docker Desktop ή τη μηχανή Docker. Βεβαιωθείτε ότι εκτελείται μετά την εγκατάσταση.

### Εργασία - δημιουργία πόρου μητρώου κοντέινερ

1. Εκτελέστε την ακόλουθη εντολή από το τερματικό ή τη γραμμή εντολών σας, για να δημιουργήσετε έναν πόρο Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Αντικαταστήστε το `<Container registry name>` με ένα μοναδικό όνομα για το μητρώο κοντέινερ σας, χρησιμοποιώντας μόνο γράμματα και αριθμούς. Βασίστε το όνομα στο `fruitqualitydetector`. Αυτό το όνομα γίνεται μέρος της διεύθυνσης URL για την πρόσβαση στο μητρώο κοντέινερ, επομένως πρέπει να είναι μοναδικό παγκοσμίως.

1. Συνδεθείτε στο Azure Container Registry με την ακόλουθη εντολή:

    ```sh
    az acr login --name <Container registry name>
    ```

    Αντικαταστήστε το `<Container registry name>` με το όνομα που χρησιμοποιήσατε για το μητρώο κοντέινερ σας.

1. Ενεργοποιήστε τη λειτουργία διαχειριστή στο μητρώο κοντέινερ, ώστε να μπορείτε να δημιουργήσετε έναν κωδικό πρόσβασης με την ακόλουθη εντολή:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Αντικαταστήστε το `<Container registry name>` με το όνομα που χρησιμοποιήσατε για το μητρώο κοντέινερ σας.

1. Δημιουργήστε κωδικούς πρόσβασης για το μητρώο κοντέινερ σας με την ακόλουθη εντολή:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Αντικαταστήστε το `<Container registry name>` με το όνομα που χρησιμοποιήσατε για το μητρώο κοντέινερ σας.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Εργασία - δημιουργία του κοντέινερ σας

Αυτό που κατεβάσατε από το Custom Vision ήταν ένα DockerFile με οδηγίες για τη δημιουργία του κοντέινερ, μαζί με τον κώδικα της εφαρμογής που θα εκτελείται μέσα στο κοντέινερ για τη φιλοξενία του μοντέλου Custom Vision και ένα REST API για την κλήση του. Μπορείτε να χρησιμοποιήσετε το Docker για να δημιουργήσετε ένα κοντέινερ με ετικέτα από το DockerFile και στη συνέχεια να το αποστείλετε στο μητρώο κοντέινερ σας.

> 🎓 Στα κοντέινερ εκχωρείται μια ετικέτα που ορίζει ένα όνομα και μια έκδοση. Όταν χρειάζεται να ενημερώσετε ένα κοντέινερ, μπορείτε να το δημιουργήσετε με την ίδια ετικέτα αλλά με νεότερη έκδοση.

1. Ανοίξτε το τερματικό ή τη γραμμή εντολών και μεταβείτε στο μοντέλο που αποσυμπιέσατε και κατεβάσατε από το Custom Vision.

1. Εκτελέστε την ακόλουθη εντολή για να δημιουργήσετε και να επισημάνετε την εικόνα:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Αντικαταστήστε το `<platform>` με την πλατφόρμα στην οποία θα εκτελείται αυτό το κοντέινερ. Αν εκτελείτε το IoT Edge σε Raspberry Pi, ορίστε το σε `linux/armhf`, διαφορετικά ορίστε το σε `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Εργασία - αποστολή του κοντέινερ σας στο μητρώο κοντέινερ

1. Χρησιμοποιήστε την ακόλουθη εντολή για να αποστείλετε το κοντέινερ σας στο μητρώο κοντέινερ:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Αντικαταστήστε το `<Container registry name>` με το όνομα που χρησιμοποιήσατε για το μητρώο κοντέινερ σας.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Για να επαληθεύσετε την αποστολή, μπορείτε να εμφανίσετε τα κοντέινερ στο μητρώο σας με την ακόλουθη εντολή:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Αντικαταστήστε το `<Container registry name>` με το όνομα που χρησιμοποιήσατε για το μητρώο κοντέινερ σας.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Ο ταξινομητής σας θα εμφανιστεί στα αποτελέσματα.

## Ανάπτυξη του κοντέινερ σας

Το κοντέινερ σας μπορεί πλέον να αναπτυχθεί στη συσκευή IoT Edge. Για την ανάπτυξη, πρέπει να ορίσετε ένα μανιφέστο ανάπτυξης — ένα έγγραφο JSON που παραθέτει τις λειτουργικές μονάδες που θα αναπτυχθούν στη συσκευή edge.

### Εργασία - δημιουργία του μανιφέστου ανάπτυξης

1. Δημιουργήστε ένα νέο αρχείο με όνομα `deployment.json` κάπου στον υπολογιστή σας.

1. Προσθέστε τα ακόλουθα σε αυτό το αρχείο:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Μπορείτε να βρείτε αυτό το αρχείο στον φάκελο [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Από τον φάκελο που περιέχει το μανιφέστο ανάπτυξής σας, εκτελέστε την ακόλουθη εντολή:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Αντικαταστήστε το `<hub_name>` με το όνομα του IoT Hub σας.

    The image classifier module will be deployed to your edge device.

### Εργασία - επαλήθευση της εκτέλεσης του ταξινομητή

1. Συνδεθείτε στη συσκευή IoT Edge:

    * Αν χρησιμοποιείτε Raspberry Pi για την εκτέλεση του IoT Edge, συνδεθείτε μέσω ssh από το τερματικό σας ή μέσω απομακρυσμένης περιόδου λειτουργίας SSH στο VS Code
    * Αν εκτελείτε το IoT Edge σε κοντέινερ Linux στα Windows, ακολουθήστε τα βήματα στον οδηγό [επαλήθευσης επιτυχούς ρύθμισης παραμέτρων](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) για να συνδεθείτε στη συσκευή IoT Edge.
    * Αν εκτελείτε το IoT Edge σε εικονική μηχανή, μπορείτε να συνδεθείτε στη μηχανή μέσω SSH χρησιμοποιώντας το `adminUsername` και το `password` που ορίσατε κατά τη δημιουργία της εικονικής μηχανής, καθώς και τη διεύθυνση IP ή το όνομα DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Ή:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Όταν σας ζητηθεί, εισαγάγετε τον κωδικό πρόσβασής σας

1. Αφού συνδεθείτε, εκτελέστε την ακόλουθη εντολή για να λάβετε τη λίστα των λειτουργικών μονάδων IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Ίσως χρειαστεί να εκτελέσετε αυτή την εντολή με `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Ελέγξτε τα αρχεία καταγραφής της λειτουργικής μονάδας ταξινόμησης εικόνων με την ακόλουθη εντολή:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Ίσως χρειαστεί να εκτελέσετε αυτή την εντολή με `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Εργασία - δοκιμή του ταξινομητή εικόνων

1. Μπορείτε να χρησιμοποιήσετε το CURL για να δοκιμάσετε τον ταξινομητή εικόνων, χρησιμοποιώντας τη διεύθυνση IP ή το όνομα κεντρικού υπολογιστή του υπολογιστή που εκτελεί τον παράγοντα IoT Edge. Βρείτε τη διεύθυνση IP:

    * Αν βρίσκεστε στον ίδιο υπολογιστή όπου εκτελείται το IoT Edge, μπορείτε να χρησιμοποιήσετε το `localhost` ως όνομα κεντρικού υπολογιστή.
    * Αν χρησιμοποιείτε εικονική μηχανή, μπορείτε να χρησιμοποιήσετε είτε τη διεύθυνση IP είτε το όνομα DNS της εικονικής μηχανής
    * Διαφορετικά, μπορείτε να λάβετε τη διεύθυνση IP του υπολογιστή που εκτελεί το IoT Edge:
      * Στα Windows 10, ακολουθήστε τον οδηγό [εύρεσης της διεύθυνσης IP σας](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Στο macOS, ακολουθήστε τον οδηγό [εύρεσης της διεύθυνσης IP σας σε Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Στο Linux, ακολουθήστε την ενότητα για την εύρεση της ιδιωτικής διεύθυνσης IP στον οδηγό [εύρεσης της διεύθυνσης IP σας στο Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Μπορείτε να δοκιμάσετε το κοντέινερ με ένα τοπικό αρχείο εκτελώντας την ακόλουθη εντολή curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Αντικαταστήστε το `<IP address or name>` με τη διεύθυνση IP ή το όνομα κεντρικού υπολογιστή του υπολογιστή που εκτελεί το IoT Edge. Αντικαταστήστε το `<file_Name>` με το όνομα του αρχείου που θέλετε να δοκιμάσετε.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Δεν χρειάζεται να δώσετε εδώ κλειδί πρόβλεψης, καθώς δεν χρησιμοποιείται πόρος Azure. Αντίθετα, η ασφάλεια θα ρυθμιζόταν στο εσωτερικό δίκτυο, με βάση τις εσωτερικές ανάγκες ασφαλείας, και όχι με εξάρτηση από ένα δημόσιο τελικό σημείο και ένα κλειδί API.

## Χρήση της συσκευής IoT Edge σας

Τώρα που ο ταξινομητής εικόνων σας έχει αναπτυχθεί σε μια συσκευή IoT Edge, μπορείτε να τον χρησιμοποιήσετε από τη συσκευή IoT σας.

### Εργασία - χρήση της συσκευής IoT Edge σας

Ακολουθήστε τον σχετικό οδηγό για να ταξινομήσετε εικόνες χρησιμοποιώντας τον ταξινομητή IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Υπολογιστής μίας πλακέτας - Raspberry Pi/Εικονική συσκευή IoT](single-board-computer.md)

### Επανεκπαίδευση μοντέλου

Ένα από τα μειονεκτήματα της εκτέλεσης ταξινομητών εικόνων στο IoT Edge είναι ότι δεν συνδέονται με το έργο σας στο Custom Vision. Αν κοιτάξετε την καρτέλα **Προβλέψεις** στο Custom Vision, δεν θα δείτε τις εικόνες που ταξινομήθηκαν χρησιμοποιώντας τον ταξινομητή που βασίζεται στο Edge.

Αυτή είναι η αναμενόμενη συμπεριφορά — οι εικόνες δεν αποστέλλονται στο cloud για ταξινόμηση, επομένως δεν θα είναι διαθέσιμες εκεί. Ένα από τα πλεονεκτήματα της χρήσης του IoT Edge είναι η προστασία της ιδιωτικότητας, καθώς οι εικόνες δεν φεύγουν από το δίκτυό σας. Ένα άλλο πλεονέκτημα είναι η δυνατότητα εργασίας εκτός σύνδεσης, χωρίς να χρειάζεται η αποστολή εικόνων όταν η συσκευή δεν έχει σύνδεση στο διαδίκτυο. Το μειονέκτημα είναι η βελτίωση του μοντέλου σας — θα πρέπει να υλοποιήσετε έναν άλλο τρόπο αποθήκευσης εικόνων, ώστε να μπορούν να ταξινομηθούν ξανά με μη αυτόματο τρόπο για τη βελτίωση και την επανεκπαίδευση του ταξινομητή εικόνων.

✅ Σκεφτείτε τρόπους αποστολής εικόνων για την επανεκπαίδευση του ταξινομητή.

---

## 🚀 Πρόκληση

Η εκτέλεση μοντέλων τεχνητής νοημοσύνης σε συσκευές edge μπορεί να είναι ταχύτερη από την εκτέλεσή τους στο cloud — η διαδρομή μέσω του δικτύου είναι μικρότερη. Μπορεί επίσης να είναι πιο αργή, καθώς το υλικό στο οποίο εκτελείται το μοντέλο μπορεί να μην είναι τόσο ισχυρό όσο το cloud.

Μετρήστε τους χρόνους και συγκρίνετε αν η κλήση στη συσκευή edge σας είναι ταχύτερη ή πιο αργή από την κλήση στο cloud. Σκεφτείτε λόγους που εξηγούν τη διαφορά ή την απουσία διαφοράς. Ερευνήστε τρόπους ταχύτερης εκτέλεσης μοντέλων τεχνητής νοημοσύνης στο edge με χρήση εξειδικευμένου υλικού.

## Κουίζ μετά το μάθημα

[Κουίζ μετά το μάθημα](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Επανάληψη και αυτομελέτη

* Διαβάστε περισσότερα για τα κοντέινερ στη σελίδα [Εικονικοποίηση σε επίπεδο λειτουργικού συστήματος στη Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Διαβάστε περισσότερα για την υπολογιστική edge, με έμφαση στο πώς το 5G μπορεί να συμβάλει στην επέκτασή της, στο άρθρο [Τι είναι η υπολογιστική edge και γιατί έχει σημασία; στο NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Μάθετε περισσότερα για την εκτέλεση υπηρεσιών τεχνητής νοημοσύνης στο IoT Edge παρακολουθώντας το επεισόδιο [Μάθετε πώς να χρησιμοποιείτε το Azure IoT Edge με μια προδημιουργημένη υπηρεσία τεχνητής νοημοσύνης στο Edge για την ανίχνευση γλώσσας, στη σειρά Learn Live του Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Εργασία

[Εκτέλεση άλλων υπηρεσιών στο edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->