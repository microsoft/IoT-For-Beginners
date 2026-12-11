# Μεταφέρετε τη λογική της εφαρμογής σας στο cloud

![Συνοπτική απεικόνιση αυτού του μαθήματος](../../../../../translated_images/el/lesson-9.dfe99c8e891f48e1.webp)

> Σημειώσεις από [Nitya Narasimhan](https://github.com/nitya). Κάντε κλικ στην εικόνα για μεγαλύτερη έκδοση.


Αυτό το μάθημα διδάχθηκε στο πλαίσιο της σειράς [IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) του [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Ελέγξτε τη συσκευή IoT σας με κώδικα χωρίς διακομιστή](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Κουίζ πριν από το μάθημα

[Κουίζ πριν από το μάθημα](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Εισαγωγή

Στο προηγούμενο μάθημα μάθατε πώς να συνδέσετε την παρακολούθηση της υγρασίας του εδάφους των φυτών σας και τον έλεγχο του ρελέ σε μια υπηρεσία IoT που βασίζεται στο cloud. Το επόμενο βήμα είναι να μεταφέρετε στο cloud τον κώδικα διακομιστή που ελέγχει τον χρονισμό του ρελέ. Σε αυτό το μάθημα θα μάθετε πώς να το κάνετε αυτό χρησιμοποιώντας συναρτήσεις χωρίς διακομιστή.

Σε αυτό το μάθημα θα καλύψουμε:

* [Τι είναι το serverless;](#what-is-serverless)
* [Δημιουργία εφαρμογής χωρίς διακομιστή](#create-a-serverless-application)
* [Δημιουργία ενεργοποίησης συμβάντος από το IoT Hub](#create-an-iot-hub-event-trigger)
* [Αποστολή αιτημάτων απευθείας μεθόδου από κώδικα χωρίς διακομιστή](#send-direct-method-requests-from-serverless-code)
* [Ανάπτυξη του κώδικα χωρίς διακομιστή στο cloud](#deploy-your-serverless-code-to-the-cloud)

## Τι είναι το serverless;

Το serverless, ή αλλιώς υπολογιστική χωρίς διακομιστή, περιλαμβάνει τη δημιουργία μικρών τμημάτων κώδικα που εκτελούνται στο cloud ως απόκριση σε διαφορετικά είδη συμβάντων. Όταν συμβαίνει το συμβάν, εκτελείται ο κώδικάς σας και του μεταβιβάζονται δεδομένα σχετικά με το συμβάν. Αυτά τα συμβάντα μπορούν να προέρχονται από πολλά διαφορετικά πράγματα, όπως αιτήματα ιστού, μηνύματα που τοποθετούνται σε ουρά, αλλαγές σε δεδομένα βάσης δεδομένων ή μηνύματα που αποστέλλονται σε μια υπηρεσία IoT από συσκευές IoT.

![Συμβάντα που αποστέλλονται από μια υπηρεσία IoT σε μια υπηρεσία χωρίς διακομιστή και υποβάλλονται σε επεξεργασία ταυτόχρονα από πολλές συναρτήσεις που εκτελούνται](../../../../../translated_images/el/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Αν έχετε χρησιμοποιήσει ενεργοποιητές βάσης δεδομένων στο παρελθόν, μπορείτε να το σκεφτείτε ως το ίδιο πράγμα: κώδικας που ενεργοποιείται από ένα συμβάν, όπως η εισαγωγή μιας γραμμής.

![Όταν αποστέλλονται πολλά συμβάντα ταυτόχρονα, η υπηρεσία χωρίς διακομιστή κλιμακώνεται ώστε να τα εκτελέσει όλα ταυτόχρονα](../../../../../translated_images/el/serverless-scaling.f8c769adf0413fd1.webp)

Ο κώδικάς σας εκτελείται μόνο όταν συμβαίνει το συμβάν· τις υπόλοιπες στιγμές δεν υπάρχει τίποτα που να τον διατηρεί ενεργό. Συμβαίνει το συμβάν, φορτώνεται και εκτελείται ο κώδικάς σας. Αυτό κάνει το serverless ιδιαίτερα επεκτάσιμο: αν συμβούν πολλά συμβάντα ταυτόχρονα, ο πάροχος cloud μπορεί να εκτελέσει τη συνάρτησή σας όσες φορές χρειάζεται, ταυτόχρονα, σε όποιους διακομιστές έχει διαθέσιμους. Το μειονέκτημα είναι ότι, αν χρειάζεται να μοιραστείτε πληροφορίες μεταξύ συμβάντων, πρέπει να τις αποθηκεύσετε κάπου, όπως σε μια βάση δεδομένων, αντί να τις διατηρείτε στη μνήμη.

Ο κώδικάς σας γράφεται ως συνάρτηση που λαμβάνει ως παράμετρο λεπτομέρειες για το συμβάν. Μπορείτε να χρησιμοποιήσετε ένα ευρύ φάσμα γλωσσών προγραμματισμού για να γράψετε αυτές τις συναρτήσεις χωρίς διακομιστή.

> 🎓 Το serverless αναφέρεται επίσης ως Συναρτήσεις ως υπηρεσία (FaaS) καθώς κάθε ενεργοποίηση συμβάντος υλοποιείται ως συνάρτηση στον κώδικα.

Παρά την ονομασία, το serverless χρησιμοποιεί πράγματι διακομιστές. Η ονομασία οφείλεται στο ότι, ως προγραμματιστής, δεν σας απασχολούν οι διακομιστές που απαιτούνται για την εκτέλεση του κώδικά σας· το μόνο που σας ενδιαφέρει είναι να εκτελείται ο κώδικάς σας ως απόκριση σε ένα συμβάν. Ο πάροχος cloud διαθέτει έναν χρόνο εκτέλεσης χωρίς διακομιστή *χρόνο εκτέλεσης* που διαχειρίζεται την κατανομή διακομιστών, τη δικτύωση, τον χώρο αποθήκευσης, την CPU, τη μνήμη και οτιδήποτε άλλο απαιτείται για την εκτέλεση του κώδικά σας. Αυτό το μοντέλο σημαίνει ότι δεν πληρώνετε ανά διακομιστή για την υπηρεσία, καθώς δεν υπάρχει διακομιστής. Αντίθετα, πληρώνετε για τον χρόνο εκτέλεσης του κώδικά σας και για την ποσότητα μνήμης που χρησιμοποιείται.

> 💰 Το serverless είναι ένας από τους φθηνότερους τρόπους εκτέλεσης κώδικα στο cloud. Για παράδειγμα, τη στιγμή που γράφεται αυτό το κείμενο, ένας πάροχος cloud επιτρέπει την εκτέλεση όλων των συναρτήσεών σας χωρίς διακομιστή συνολικά 1.000.000 φορές τον μήνα πριν αρχίσει να σας χρεώνει, και στη συνέχεια χρεώνει$0,20 δολάρια για κάθε 1.000.000 εκτελέσεις. Όταν ο κώδικάς σας δεν εκτελείται, δεν πληρώνετε.

Ως προγραμματιστής IoT, το μοντέλο serverless είναι ιδανικό. Μπορείτε να γράψετε μια συνάρτηση που καλείται ως απόκριση σε μηνύματα που αποστέλλονται από οποιαδήποτε συσκευή IoT είναι συνδεδεμένη στην υπηρεσία IoT που φιλοξενείται στο cloud. Ο κώδικάς σας θα χειρίζεται όλα τα μηνύματα που αποστέλλονται, αλλά θα εκτελείται μόνο όταν χρειάζεται.

✅ Ανατρέξτε στον κώδικα που γράψατε ως κώδικα διακομιστή για να ακούει μηνύματα μέσω MQTT. Πώς θα μπορούσε να εκτελείται στο cloud χρησιμοποιώντας serverless; Πώς πιστεύετε ότι θα έπρεπε να αλλάξει ο κώδικας για να υποστηρίζει την υπολογιστική χωρίς διακομιστή;

> 💁 Το μοντέλο serverless επεκτείνεται και σε άλλες υπηρεσίες cloud, πέρα από την εκτέλεση κώδικα. Για παράδειγμα, υπάρχουν βάσεις δεδομένων χωρίς διακομιστή στο cloud που χρησιμοποιούν μοντέλο τιμολόγησης serverless, όπου πληρώνετε ανά αίτημα προς τη βάση δεδομένων, όπως ένα ερώτημα ή μια εισαγωγή, συνήθως με βάση τον όγκο εργασίας που απαιτείται για την εξυπηρέτηση του αιτήματος. Για παράδειγμα, μια μεμονωμένη επιλογή μίας γραμμής βάσει πρωτεύοντος κλειδιού κοστίζει λιγότερο από μια σύνθετη λειτουργία που συνενώνει πολλούς πίνακες και επιστρέφει χιλιάδες γραμμές.

## Δημιουργία εφαρμογής χωρίς διακομιστή

Η υπηρεσία υπολογιστικής χωρίς διακομιστή της Microsoft ονομάζεται Azure Functions.

![Το λογότυπο του Azure Functions](../../../../../translated_images/el/azure-functions-logo.1cfc8e3204c9c44a.webp)

Το σύντομο βίντεο παρακάτω παρουσιάζει συνοπτικά το Azure Functions

[![Βίντεο επισκόπησης του Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Κάντε κλικ στην παραπάνω εικόνα για να παρακολουθήσετε ένα βίντεο

✅ Αφιερώστε λίγο χρόνο για να αναζητήσετε πληροφορίες και να διαβάσετε την επισκόπηση του Azure Functions στην [τεκμηρίωση του Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Για να γράψετε Azure Functions, ξεκινάτε με μια εφαρμογή Azure Functions στη γλώσσα της επιλογής σας. Από προεπιλογή, το Azure Functions υποστηρίζει Python, JavaScript, TypeScript, C#, F#, Java και Powershell. Σε αυτό το μάθημα θα μάθετε να γράφετε μια εφαρμογή Azure Functions σε Python.

> 💁 Το Azure Functions υποστηρίζει επίσης προσαρμοσμένους χειριστές, ώστε να μπορείτε να γράφετε τις συναρτήσεις σας σε οποιαδήποτε γλώσσα υποστηρίζει αιτήματα HTTP, συμπεριλαμβανομένων παλαιότερων γλωσσών όπως η COBOL.

Οι εφαρμογές Functions αποτελούνται από μία ή περισσότερες *ενεργοποιήσεις* —συναρτήσεις που αποκρίνονται σε συμβάντα. Μπορείτε να έχετε πολλές ενεργοποιήσεις μέσα σε μία εφαρμογή Functions, οι οποίες μοιράζονται όλες κοινές ρυθμίσεις παραμέτρων. Για παράδειγμα, στο αρχείο ρυθμίσεων παραμέτρων της εφαρμογής Functions μπορείτε να ορίσετε τα στοιχεία σύνδεσης του IoT Hub σας και όλες οι συναρτήσεις της εφαρμογής να τα χρησιμοποιούν για να συνδεθούν και να ακούν συμβάντα.

### Εργασία - εγκατάσταση των εργαλείων Azure Functions

> Τη στιγμή που γράφεται αυτό το κείμενο, τα εργαλεία κώδικα Azure Functions δεν λειτουργούν πλήρως σε Apple Silicon με έργα Python. Θα χρειαστεί να χρησιμοποιήσετε Mac με επεξεργαστή Intel, υπολογιστή Windows ή υπολογιστή Linux.

Ένα εξαιρετικό χαρακτηριστικό του Azure Functions είναι ότι μπορείτε να εκτελείτε τις συναρτήσεις τοπικά. Ο ίδιος χρόνος εκτέλεσης που χρησιμοποιείται στο cloud μπορεί να εκτελεστεί στον υπολογιστή σας, επιτρέποντάς σας να γράφετε κώδικα που αποκρίνεται σε μηνύματα IoT και να τον εκτελείτε τοπικά. Μπορείτε ακόμη και να κάνετε αποσφαλμάτωση του κώδικά σας καθώς γίνεται ο χειρισμός των συμβάντων. Όταν μείνετε ικανοποιημένοι με τον κώδικά σας, μπορείτε να τον αναπτύξετε στο cloud.

Τα εργαλεία Azure Functions διατίθενται ως CLI, γνωστό ως Azure Functions Core Tools.

1. Εγκαταστήστε τα βασικά εργαλεία Azure Functions ακολουθώντας τις οδηγίες στην [τεκμηρίωση του Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Εγκαταστήστε την επέκταση Azure Functions για το VS Code. Αυτή η επέκταση παρέχει υποστήριξη για τη δημιουργία, την αποσφαλμάτωση και την ανάπτυξη συναρτήσεων Azure. Ανατρέξτε στην [τεκμηρίωση της επέκτασης Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) για οδηγίες σχετικά με την εγκατάσταση αυτής της επέκτασης στο VS Code.

Όταν αναπτύσσετε την εφαρμογή Azure Functions στο cloud, χρειάζεται να χρησιμοποιεί έναν μικρό όγκο χώρου αποθήκευσης cloud για την αποθήκευση στοιχείων όπως τα αρχεία εφαρμογής και τα αρχεία καταγραφής. Όταν εκτελείτε την εφαρμογή Functions τοπικά, εξακολουθεί να χρειάζεται να συνδεθείτε σε χώρο αποθήκευσης cloud, αλλά αντί να χρησιμοποιείτε πραγματικό χώρο αποθήκευσης cloud, μπορείτε να χρησιμοποιήσετε έναν εξομοιωτή αποθήκευσης που ονομάζεται [Azurite](https://github.com/Azure/Azurite). Εκτελείται τοπικά, αλλά λειτουργεί σαν χώρος αποθήκευσης cloud.

> 🎓 Στο Azure, ο χώρος αποθήκευσης που χρησιμοποιεί το Azure Functions είναι ένας λογαριασμός Azure Storage. Αυτοί οι λογαριασμοί μπορούν να αποθηκεύουν αρχεία, αντικείμενα blob, δεδομένα σε πίνακες ή δεδομένα σε ουρές. Μπορείτε να μοιράζεστε έναν λογαριασμό αποθήκευσης ανάμεσα σε πολλές εφαρμογές, όπως μια εφαρμογή Functions και μια εφαρμογή web.

1. Το Azurite είναι εφαρμογή Node.js, επομένως θα χρειαστεί να εγκαταστήσετε το Node.js. Μπορείτε να βρείτε τις οδηγίες λήψης και εγκατάστασης στον [ιστότοπο του Node.js](https://nodejs.org/). Αν χρησιμοποιείτε Mac, μπορείτε επίσης να το εγκαταστήσετε από το [Homebrew](https://formulae.brew.sh/formula/node).

1. Εγκαταστήστε το Azurite χρησιμοποιώντας την ακόλουθη εντολή (`npm` είναι ένα εργαλείο που εγκαθίσταται όταν εγκαθιστάτε το Node.js):

    ```sh
    npm install -g azurite
    ```

1. Δημιουργήστε έναν φάκελο με όνομα `azurite` για να τον χρησιμοποιήσει το Azurite για την αποθήκευση δεδομένων:

    ```sh
    mkdir azurite
    ```

1. Εκτελέστε το Azurite, δίνοντάς του αυτόν τον νέο φάκελο:

    ```sh
    azurite --location azurite
    ```

    Ο εξομοιωτής αποθήκευσης Azurite θα εκκινηθεί και θα είναι έτοιμος για σύνδεση με τον τοπικό χρόνο εκτέλεσης Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Εργασία - δημιουργία έργου Azure Functions

Το Azure Functions CLI μπορεί να χρησιμοποιηθεί για τη δημιουργία μιας νέας εφαρμογής Functions.

1. Δημιουργήστε έναν φάκελο για την εφαρμογή Functions και μεταβείτε σε αυτόν. Ονομάστε τον `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Δημιουργήστε ένα εικονικό περιβάλλον Python μέσα σε αυτόν τον φάκελο:

    ```sh
    python3 -m venv .venv
    ```

1. Ενεργοποιήστε το εικονικό περιβάλλον:

    * Στα Windows:
        * Αν χρησιμοποιείτε τη γραμμή εντολών ή τη γραμμή εντολών μέσω του Windows Terminal, εκτελέστε:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Αν χρησιμοποιείτε το PowerShell, εκτελέστε:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Σε macOS ή Linux, εκτελέστε:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Αυτές οι εντολές πρέπει να εκτελούνται από την ίδια θέση από την οποία εκτελέσατε την εντολή δημιουργίας του εικονικού περιβάλλοντος. Δεν θα χρειαστεί ποτέ να μεταβείτε στον φάκελο `.venv` · θα πρέπει πάντα να εκτελείτε την εντολή ενεργοποίησης, καθώς και οποιεσδήποτε εντολές για την εγκατάσταση πακέτων ή την εκτέλεση κώδικα, από τον φάκελο στον οποίο βρισκόσασταν όταν δημιουργήσατε το εικονικό περιβάλλον.

1. Εκτελέστε την ακόλουθη εντολή για να δημιουργήσετε μια εφαρμογή Functions σε αυτόν τον φάκελο:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Αυτό θα δημιουργήσει τρία αρχεία μέσα στον τρέχοντα φάκελο:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Το αρχείο `local.settings.json` περιέχει μια ρύθμιση για τον λογαριασμό αποθήκευσης που θα χρησιμοποιεί η εφαρμογή Functions. Η προεπιλογή είναι κενή ρύθμιση, επομένως πρέπει να οριστεί. Για να συνδεθείτε στον τοπικό εξομοιωτή αποθήκευσης Azurite, ορίστε αυτήν την τιμή ως εξής:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Εγκαταστήστε τα απαραίτητα πακέτα Pip χρησιμοποιώντας το αρχείο απαιτήσεων:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Τα απαιτούμενα πακέτα Pip πρέπει να βρίσκονται σε αυτό το αρχείο, ώστε κατά την ανάπτυξη της εφαρμογής Functions στο cloud, ο χρόνος εκτέλεσης να μπορεί να διασφαλίσει ότι εγκαθιστά τα σωστά πακέτα.

1. Για να ελέγξετε ότι όλα λειτουργούν σωστά, μπορείτε να εκκινήσετε τον χρόνο εκτέλεσης Functions. Εκτελέστε την ακόλουθη εντολή:

    ```sh
    func start
    ```

    Θα δείτε τον χρόνο εκτέλεσης να εκκινείται και να αναφέρει ότι δεν εντόπισε συναρτήσεις εργασίας (ενεργοποιήσεις).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Αν εμφανιστεί ειδοποίηση τείχους προστασίας, παραχωρήστε πρόσβαση, καθώς η `func` εφαρμογή πρέπει να μπορεί να διαβάζει και να γράφει στο δίκτυό σας.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Μπορείτε να αγνοήσετε αυτές τις προειδοποιήσεις, αρκεί η εφαρμογή Functions να εκκινείται σωστά και να εμφανίζει τις συναρτήσεις που εκτελούνται. Όπως αναφέρεται σε [αυτήν την ερώτηση στις Ερωτήσεις και απαντήσεις του Microsoft Docs](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) μπορείτε να την αγνοήσετε.

1. Διακόψτε την εφαρμογή Functions πατώντας `ctrl+c`.

1. Ανοίξτε τον τρέχοντα φάκελο στο VS Code, είτε ανοίγοντας το VS Code και στη συνέχεια αυτόν τον φάκελο, είτε εκτελώντας την ακόλουθη εντολή:

    ```sh
    code .
    ```

    Το VS Code θα εντοπίσει το έργο Functions και θα εμφανίσει μια ειδοποίηση που αναφέρει:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Η ειδοποίηση](../../../../../translated_images/el/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Βεβαιωθείτε ότι το εικονικό περιβάλλον Python εκτελείται στο τερματικό του VS Code. Τερματίστε το και επανεκκινήστε το, αν χρειάζεται.

## Δημιουργία μιας ενεργοποίησης συμβάντων του IoT Hub

Η εφαρμογή Functions είναι το περίβλημα του κώδικα χωρίς διακομιστή. Για να ανταποκρίνεται σε συμβάντα του IoT Hub, μπορείτε να προσθέσετε σε αυτήν μια ενεργοποίηση του IoT Hub. Αυτή η ενεργοποίηση πρέπει να συνδεθεί στη ροή μηνυμάτων που αποστέλλονται στο IoT Hub και να ανταποκρίνεται σε αυτά. Για να λάβει αυτή τη ροή μηνυμάτων, η ενεργοποίησή σας πρέπει να συνδεθεί στα *τελικό σημείο συμβατό με το Event Hub*.

Το IoT Hub βασίζεται σε μια άλλη υπηρεσία Azure που ονομάζεται Azure Event Hubs. Το Event Hubs είναι μια υπηρεσία που σας επιτρέπει να στέλνετε και να λαμβάνετε μηνύματα, ενώ το IoT Hub την επεκτείνει προσθέτοντας δυνατότητες για συσκευές IoT. Ο τρόπος σύνδεσης για την ανάγνωση μηνυμάτων από το IoT Hub είναι ο ίδιος με αυτόν που θα χρησιμοποιούσατε αν εργαζόσασταν με το Event Hubs.

✅ Κάντε μια μικρή έρευνα: Διαβάστε την επισκόπηση του Event Hubs στην [τεκμηρίωση του Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Πώς συγκρίνονται οι βασικές δυνατότητές του με το IoT Hub;

Για να συνδεθεί μια συσκευή IoT στο IoT Hub, πρέπει να χρησιμοποιήσει ένα μυστικό κλειδί που διασφαλίζει ότι μπορούν να συνδεθούν μόνο εξουσιοδοτημένες συσκευές. Το ίδιο ισχύει και για τη σύνδεση με σκοπό την ανάγνωση μηνυμάτων· ο κώδικάς σας θα χρειαστεί μια συμβολοσειρά σύνδεσης που περιέχει ένα μυστικό κλειδί, καθώς και λεπτομέρειες για το IoT Hub.

> 💁 Η προεπιλεγμένη συμβολοσειρά σύνδεσης που λαμβάνετε έχει δικαιώματα **iothubowner** , τα οποία παρέχουν πλήρη δικαιώματα στο IoT Hub σε κάθε κώδικα που τη χρησιμοποιεί. Ιδανικά, θα πρέπει να συνδέεστε με το ελάχιστο απαιτούμενο επίπεδο δικαιωμάτων. Αυτό θα καλυφθεί στο επόμενο μάθημα.

Μόλις συνδεθεί η ενεργοποίησή σας, θα καλείται ο κώδικας μέσα στη συνάρτηση για κάθε μήνυμα που αποστέλλεται στο IoT Hub, ανεξάρτητα από τη συσκευή αποστολής. Το μήνυμα θα μεταβιβάζεται στην ενεργοποίηση ως παράμετρος.

### Εργασία - λήψη της συμβολοσειράς σύνδεσης για το τελικό σημείο συμβατό με το Event Hub

1. Εκτελέστε την παρακάτω εντολή από το τερματικό του VS Code για να λάβετε τη συμβολοσειρά σύνδεσης για το τελικό σημείο του IoT Hub που είναι συμβατό με το Event Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Αντικαταστήστε το `<hub_name>` με το όνομα που χρησιμοποιήσατε για το IoT Hub.

1. Στο VS Code, ανοίξτε το αρχείο `local.settings.json` . Προσθέστε την ακόλουθη πρόσθετη τιμή μέσα στην ενότητα `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Αντικαταστήστε το `<connection string>` με την τιμή από το προηγούμενο βήμα. Θα χρειαστεί να προσθέσετε κόμμα μετά την προηγούμενη γραμμή, ώστε αυτό να αποτελεί έγκυρο JSON.

### Εργασία - δημιουργία ενεργοποίησης συμβάντος

Τώρα είστε έτοιμοι να δημιουργήσετε την ενεργοποίηση συμβάντος.

1. Εκτελέστε την παρακάτω εντολή από το τερματικό του VS Code, μέσα από τον φάκελο `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Αυτό δημιουργεί μια νέα συνάρτηση με το όνομα `iot-hub-trigger`. Η ενεργοποίηση θα συνδεθεί στο τελικό σημείο του IoT Hub που είναι συμβατό με το Event Hub, επομένως μπορείτε να χρησιμοποιήσετε μια ενεργοποίηση Event Hub. Δεν υπάρχει ειδική ενεργοποίηση για το IoT Hub.

Αυτό θα δημιουργήσει έναν φάκελο μέσα στον φάκελο `soil-moisture-trigger` με το όνομα `iot-hub-trigger` που περιέχει αυτήν τη συνάρτηση. Αυτός ο φάκελος θα περιέχει τα ακόλουθα αρχεία:

* `__init__.py` - αυτό είναι το αρχείο κώδικα Python που περιέχει την ενεργοποίηση, με χρήση της τυπικής σύμβασης ονοματοδοσίας αρχείων Python για τη μετατροπή αυτού του φακέλου σε λειτουργική μονάδα Python.

    Αυτό το αρχείο θα περιέχει τον ακόλουθο κώδικα:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Ο πυρήνας της ενεργοποίησης είναι η συνάρτηση `main` . Αυτή είναι η συνάρτηση που καλείται με τα συμβάντα από το IoT Hub. Αυτή η συνάρτηση έχει μια παράμετρο με το όνομα `event` που περιέχει ένα `EventHubEvent`. Κάθε φορά που αποστέλλεται ένα μήνυμα στο IoT Hub, καλείται αυτή η συνάρτηση και της μεταβιβάζεται αυτό το μήνυμα ως `event`, μαζί με ιδιότητες ίδιες με τις σημειώσεις που είδατε στο προηγούμενο μάθημα.

    The core of this function logs the event.

* `function.json` - αυτό περιέχει τις ρυθμίσεις της ενεργοποίησης. Οι κύριες ρυθμίσεις βρίσκονται σε μια ενότητα με το όνομα `bindings`. Ο όρος «δέσμευση» αναφέρεται σε μια σύνδεση μεταξύ του Azure Functions και άλλων υπηρεσιών Azure. Αυτή η συνάρτηση έχει μια δέσμευση εισόδου σε ένα event hub - συνδέεται σε ένα event hub και λαμβάνει δεδομένα.

    > 💁 Μπορείτε επίσης να έχετε δεσμεύσεις εξόδου, ώστε η έξοδος μιας συνάρτησης να αποστέλλεται σε άλλη υπηρεσία. Για παράδειγμα, θα μπορούσατε να προσθέσετε μια δέσμευση εξόδου σε μια βάση δεδομένων και να επιστρέψετε το συμβάν του IoT Hub από τη συνάρτηση· τότε αυτό θα εισαχθεί αυτόματα στη βάση δεδομένων.

    ✅ Κάντε μια μικρή έρευνα: Διαβάστε σχετικά με τις δεσμεύσεις στην [τεκμηρίωση για τις έννοιες των ενεργοποιήσεων και των δεσμεύσεων του Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Η ενότητα `bindings` περιλαμβάνει ρυθμίσεις για τη δέσμευση. Οι τιμές που σας ενδιαφέρουν είναι:

  * `"type": "eventHubTrigger"` - αυτό ενημερώνει τη συνάρτηση ότι πρέπει να ακούει συμβάντα από ένα Event Hub
  * `"name": "events"` - αυτό είναι το όνομα της παραμέτρου που θα χρησιμοποιηθεί για τα συμβάντα του Event Hub. Αντιστοιχεί στο όνομα της παραμέτρου στη `main` συνάρτηση του κώδικα Python.
  * `"direction": "in"` - αυτή είναι μια δέσμευση εισόδου· τα δεδομένα από το event hub εισέρχονται στη συνάρτηση
  * `"connection": ""` - αυτό ορίζει το όνομα της ρύθμισης από την οποία θα διαβαστεί η συμβολοσειρά σύνδεσης. Κατά την τοπική εκτέλεση, αυτή η ρύθμιση θα διαβαστεί από το αρχείο `local.settings.json` .

    > 💁 Η συμβολοσειρά σύνδεσης δεν μπορεί να αποθηκευτεί στο αρχείο `function.json` , πρέπει να διαβαστεί από τις ρυθμίσεις. Αυτό γίνεται για να αποφύγετε την ακούσια έκθεση της συμβολοσειράς σύνδεσης.

1. Λόγω [ενός σφάλματος στο πρότυπο του Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), το `function.json` έχει εσφαλμένη τιμή για το πεδίο `cardinality` . Αλλάξτε αυτό το πεδίο από `many` σε `one`:

    ```json
    "cardinality": "one",
    ```

1. Ενημερώστε την τιμή του `"connection"` στο αρχείο `function.json` ώστε να δείχνει στη νέα τιμή που προσθέσατε στο αρχείο `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Θυμηθείτε - αυτό πρέπει να δείχνει στη ρύθμιση και όχι να περιέχει την ίδια τη συμβολοσειρά σύνδεσης.

1. Η συμβολοσειρά σύνδεσης περιέχει την τιμή `eventHubName` , επομένως η αντίστοιχη τιμή στο αρχείο `function.json` πρέπει να εκκαθαριστεί. Ενημερώστε την τιμή σε κενή συμβολοσειρά:

    ```json
    "eventHubName": "",
    ```

### Εργασία - εκτέλεση της ενεργοποίησης συμβάντος

1. Βεβαιωθείτε ότι δεν εκτελείται η παρακολούθηση συμβάντων του IoT Hub. Αν εκτελείται ταυτόχρονα με την εφαρμογή Functions, η εφαρμογή Functions δεν θα μπορεί να συνδεθεί και να καταναλώσει συμβάντα.

    > 💁 Πολλές εφαρμογές μπορούν να συνδεθούν στα τελικά σημεία του IoT Hub χρησιμοποιώντας διαφορετικές *ομάδες καταναλωτών*. . Αυτές θα καλυφθούν σε επόμενο μάθημα.

1. Για να εκτελέσετε την εφαρμογή Functions, εκτελέστε την ακόλουθη εντολή από το τερματικό του VS Code

    ```sh
    func start
    ```

    Η εφαρμογή Functions θα ξεκινήσει και θα εντοπίσει τη συνάρτηση `iot-hub-trigger` . Στη συνέχεια, θα επεξεργαστεί τυχόν συμβάντα που έχουν ήδη σταλεί στο IoT Hub κατά τη διάρκεια της τελευταίας ημέρας.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Κάθε κλήση της συνάρτησης θα περικλείεται σε ένα μπλοκ `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` στην έξοδο, ώστε να μπορείτε να δείτε πόσα μηνύματα υποβλήθηκαν σε επεξεργασία σε κάθε κλήση της συνάρτησης.

1. Βεβαιωθείτε ότι η συσκευή IoT λειτουργεί. Θα δείτε νέα μηνύματα υγρασίας εδάφους να εμφανίζονται στην εφαρμογή Functions.

1. Διακόψτε και επανεκκινήστε την εφαρμογή Functions. Θα δείτε ότι δεν θα επεξεργαστεί ξανά προηγούμενα μηνύματα, αλλά μόνο νέα.

> 💁 Το VS Code υποστηρίζει επίσης τον εντοπισμό σφαλμάτων στις Functions. Μπορείτε να ορίσετε σημεία διακοπής κάνοντας κλικ στο περιθώριο δίπλα στην αρχή κάθε γραμμής κώδικα ή τοποθετώντας τον δρομέα σε μια γραμμή κώδικα και επιλέγοντας *Εκτέλεση -> Εναλλαγή σημείου διακοπής*, ή πατώντας `F9`. Μπορείτε να εκκινήσετε το πρόγραμμα εντοπισμού σφαλμάτων επιλέγοντας *Εκτέλεση -> Έναρξη εντοπισμού σφαλμάτων*, πατώντας `F5`ή επιλέγοντας το τμήμα *Εκτέλεση και εντοπισμός σφαλμάτων* και επιλέγοντας το κουμπί **Έναρξη εντοπισμού σφαλμάτων** . Με αυτόν τον τρόπο μπορείτε να δείτε τις λεπτομέρειες των συμβάντων που υποβάλλονται σε επεξεργασία.

#### Αντιμετώπιση προβλημάτων

* Αν εμφανιστεί το ακόλουθο σφάλμα:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Βεβαιωθείτε ότι εκτελείται το Azurite και ότι έχετε ορίσει το `AzureWebJobsStorage` στο αρχείο `local.settings.json` σε `UseDevelopmentStorage=true`.

* Αν εμφανιστεί το ακόλουθο σφάλμα:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Βεβαιωθείτε ότι έχετε ορίσει το `cardinality` στο αρχείο `function.json` σε `one`.

* Αν εμφανιστεί το ακόλουθο σφάλμα:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Βεβαιωθείτε ότι έχετε ορίσει το `eventHubName` στο αρχείο `function.json` σε κενή συμβολοσειρά.

## Αποστολή αιτημάτων άμεσης μεθόδου από κώδικα χωρίς διακομιστή

Μέχρι στιγμής, η εφαρμογή Functions ακούει μηνύματα από το IoT Hub μέσω του τελικού σημείου που είναι συμβατό με το Event Hub. Τώρα πρέπει να στείλετε εντολές στη συσκευή IoT. Αυτό γίνεται με τη χρήση μιας διαφορετικής σύνδεσης στο IoT Hub μέσω του *Διαχειριστή μητρώου*. Ο Διαχειριστής μητρώου είναι ένα εργαλείο που σας επιτρέπει να βλέπετε ποιες συσκευές είναι καταχωρημένες στο IoT Hub και να επικοινωνείτε με αυτές στέλνοντας μηνύματα από το cloud προς τη συσκευή, αιτήματα άμεσης μεθόδου ή ενημερώνοντας το δίδυμο συσκευής. Μπορείτε επίσης να τον χρησιμοποιήσετε για να καταχωρίσετε, να ενημερώσετε ή να διαγράψετε συσκευές IoT από το IoT Hub.

Για να συνδεθείτε στον Διαχειριστή μητρώου, χρειάζεστε μια συμβολοσειρά σύνδεσης.

### Εργασία - λήψη της συμβολοσειράς σύνδεσης του Διαχειριστή μητρώου

1. Για να λάβετε τη συμβολοσειρά σύνδεσης, εκτελέστε την ακόλουθη εντολή:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Αντικαταστήστε το `<hub_name>` με το όνομα που χρησιμοποιήσατε για το IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Στο VS Code, ανοίξτε το αρχείο `local.settings.json` . Προσθέστε την ακόλουθη πρόσθετη τιμή μέσα στην ενότητα `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Αντικαταστήστε το `<connection string>` με την τιμή από το προηγούμενο βήμα. Θα χρειαστεί να προσθέσετε κόμμα μετά την προηγούμενη γραμμή, ώστε αυτό να αποτελεί έγκυρο JSON.

### Εργασία - αποστολή αιτήματος άμεσης μεθόδου σε συσκευή

1. Το SDK για τον Διαχειριστή μητρώου είναι διαθέσιμο μέσω ενός πακέτου Pip. Προσθέστε την ακόλουθη γραμμή στο αρχείο `requirements.txt` για να προσθέσετε εξάρτηση από αυτό το πακέτο:

    ```sh
    azure-iot-hub
    ```

1. Βεβαιωθείτε ότι το εικονικό περιβάλλον είναι ενεργοποιημένο στο τερματικό του VS Code και εκτελέστε την ακόλουθη εντολή για να εγκαταστήσετε τα πακέτα Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Προσθέστε τις ακόλουθες εισαγωγές στο αρχείο `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Αυτό εισάγει ορισμένες βιβλιοθήκες συστήματος, καθώς και τις βιβλιοθήκες για αλληλεπίδραση με τον Διαχειριστή μητρώου και αποστολή αιτημάτων άμεσης μεθόδου.

1. Αφαιρέστε τον κώδικα από το εσωτερικό της μεθόδου `main` , αλλά διατηρήστε την ίδια τη μέθοδο.

1. Στη μέθοδο `main` , προσθέστε τον ακόλουθο κώδικα:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Αυτός ο κώδικας εξάγει το σώμα του συμβάντος, το οποίο περιέχει το μήνυμα JSON που στάλθηκε από τη συσκευή IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Παρακάτω, προσθέστε τον ακόλουθο κώδικα:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Αυτός ο κώδικας λαμβάνει την υγρασία του εδάφους από το μήνυμα. Στη συνέχεια, ελέγχει την υγρασία του εδάφους και, ανάλογα με την τιμή, δημιουργεί μια βοηθητική κλάση για το αίτημα άμεσης μεθόδου για την `relay_on` ή την `relay_off` άμεση μέθοδο. Το αίτημα μεθόδου δεν χρειάζεται ωφέλιμο φορτίο, επομένως αποστέλλεται ένα κενό έγγραφο JSON.

1. Παρακάτω, προσθέστε τον ακόλουθο κώδικα:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Αυτός ο κώδικας φορτώνει το `REGISTRY_MANAGER_CONNECTION_STRING` από το αρχείο `local.settings.json` . Οι τιμές αυτού του αρχείου διατίθενται ως μεταβλητές περιβάλλοντος και μπορείτε να τις διαβάσετε χρησιμοποιώντας τη συνάρτηση `os.environ` , η οποία επιστρέφει ένα λεξικό με όλες τις μεταβλητές περιβάλλοντος.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Παρακάτω προσθέστε τον ακόλουθο κώδικα:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Αυτός ο κώδικας δίνει εντολή στον διαχειριστή μητρώου να στείλει το αίτημα άμεσης μεθόδου στη συσκευή που έστειλε τα δεδομένα τηλεμετρίας.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Εκτελέστε την εφαρμογή Functions και βεβαιωθείτε ότι η συσκευή IoT σας στέλνει δεδομένα. Θα δείτε τα μηνύματα να υποβάλλονται σε επεξεργασία και τα αιτήματα άμεσης μεθόδου να αποστέλλονται. Μετακινήστε τον αισθητήρα υγρασίας εδάφους μέσα και έξω από το χώμα, για να δείτε τις τιμές να αλλάζουν και το ρελέ να ενεργοποιείται και να απενεργοποιείται

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον φάκελο [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Ανάπτυξη του κώδικα χωρίς διακομιστή στο cloud

Ο κώδικάς σας λειτουργεί πλέον τοπικά, επομένως το επόμενο βήμα είναι να αναπτύξετε την εφαρμογή Functions στο cloud.

### Εργασία - δημιουργία των πόρων cloud

Η εφαρμογή Functions πρέπει να αναπτυχθεί σε έναν πόρο Functions App στο Azure, μέσα στην ομάδα πόρων που δημιουργήσατε για το IoT Hub. Θα χρειαστεί επίσης να δημιουργήσετε έναν λογαριασμό αποθήκευσης στο Azure, για να αντικαταστήσετε τον εξομοιωμένο λογαριασμό που εκτελείται τοπικά.

1. Εκτελέστε την ακόλουθη εντολή για να δημιουργήσετε έναν λογαριασμό αποθήκευσης:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Αντικαταστήστε το `<storage_name>` με ένα όνομα για τον λογαριασμό αποθήκευσής σας. Αυτό πρέπει να είναι μοναδικό παγκοσμίως, καθώς αποτελεί μέρος της διεύθυνσης URL που χρησιμοποιείται για την πρόσβαση στον λογαριασμό αποθήκευσης. Για αυτό το όνομα μπορείτε να χρησιμοποιήσετε μόνο πεζά γράμματα και αριθμούς, χωρίς άλλους χαρακτήρες, και έχει όριο 24 χαρακτήρων. Χρησιμοποιήστε κάτι όπως `sms` και προσθέστε στο τέλος ένα μοναδικό αναγνωριστικό, όπως μερικές τυχαίες λέξεις ή το όνομά σας.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Εκτελέστε την ακόλουθη εντολή για να δημιουργήσετε μια εφαρμογή Function:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Αντικαταστήστε το `<location>` με την τοποθεσία που χρησιμοποιήσατε κατά τη δημιουργία της ομάδας πόρων στο προηγούμενο μάθημα.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Εργασία - αποστολή των ρυθμίσεων της εφαρμογής σας

Κατά την ανάπτυξη της εφαρμογής Functions, αποθηκεύσατε ορισμένες ρυθμίσεις στο αρχείο `local.settings.json` για τις συμβολοσειρές σύνδεσης του IoT Hub. Αυτές πρέπει να καταχωριστούν στις Ρυθμίσεις εφαρμογής της εφαρμογής Functions στο Azure, ώστε να μπορούν να χρησιμοποιηθούν από τον κώδικά σας.

> 🎓 Το αρχείο `local.settings.json` προορίζεται μόνο για ρυθμίσεις τοπικής ανάπτυξης και δεν πρέπει να προστίθεται σε συστήματα ελέγχου πηγαίου κώδικα, όπως το GitHub. Κατά την ανάπτυξη στο cloud χρησιμοποιούνται οι Ρυθμίσεις εφαρμογής. Οι Ρυθμίσεις εφαρμογής είναι ζεύγη κλειδιού/τιμής που φιλοξενούνται στο cloud και διαβάζονται από μεταβλητές περιβάλλοντος, είτε από τον κώδικά σας είτε από το περιβάλλον εκτέλεσης κατά τη σύνδεση του κώδικά σας στο IoT Hub.

1. Εκτελέστε την ακόλουθη εντολή για να ορίσετε τη ρύθμιση `IOT_HUB_CONNECTION_STRING` στις Ρυθμίσεις εφαρμογής της εφαρμογής Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Αντικαταστήστε το `<functions_app_name>` με το όνομα που χρησιμοποιήσατε για την εφαρμογή Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Επαναλάβετε το παραπάνω βήμα, αλλά ορίστε την τιμή του `REGISTRY_MANAGER_CONNECTION_STRING` στην αντίστοιχη τιμή από το αρχείο `local.settings.json` .

Όταν εκτελέσετε αυτές τις εντολές, θα εμφανιστεί επίσης μια λίστα με όλες τις Ρυθμίσεις εφαρμογής της εφαρμογής Functions. Μπορείτε να τη χρησιμοποιήσετε για να ελέγξετε αν οι τιμές σας έχουν οριστεί σωστά.

> 💁 Θα δείτε ότι έχει ήδη οριστεί μια τιμή για το `AzureWebJobsStorage`. Στο αρχείο `local.settings.json` είχε οριστεί μια τιμή για τη χρήση του τοπικού εξομοιωτή αποθήκευσης. Κατά τη δημιουργία της εφαρμογής Functions, δώσατε τον λογαριασμό αποθήκευσης ως παράμετρο και αυτή η τιμή ορίζεται αυτόματα σε αυτήν τη ρύθμιση.

### Εργασία - ανάπτυξη της εφαρμογής Functions στο cloud

Τώρα που η εφαρμογή Functions είναι έτοιμη, μπορείτε να αναπτύξετε τον κώδικά σας.

1. Εκτελέστε την ακόλουθη εντολή από το τερματικό του VS Code για να δημοσιεύσετε την εφαρμογή Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Αντικαταστήστε το `<functions_app_name>` με το όνομα που χρησιμοποιήσατε για την εφαρμογή Functions.

Ο κώδικας θα συσκευαστεί και θα σταλεί στην εφαρμογή Functions, όπου θα αναπτυχθεί και θα εκκινηθεί. Θα εμφανιστεί αρκετό κείμενο στην κονσόλα, το οποίο θα καταλήξει σε επιβεβαίωση της ανάπτυξης και σε μια λίστα με τις συναρτήσεις που αναπτύχθηκαν. Σε αυτήν την περίπτωση, η λίστα θα περιέχει μόνο την ενεργοποίηση.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Βεβαιωθείτε ότι η συσκευή IoT σας λειτουργεί. Αλλάξτε τα επίπεδα υγρασίας μεταβάλλοντας την υγρασία του χώματος ή μετακινώντας τον αισθητήρα μέσα και έξω από το χώμα. Θα δείτε το ρελέ να ενεργοποιείται και να απενεργοποιείται καθώς αλλάζει η υγρασία του χώματος.

---

## 🚀 Πρόκληση

Στο προηγούμενο μάθημα, διαχειριστήκατε τον χρονισμό του ρελέ καταργώντας την εγγραφή από τα μηνύματα MQTT όσο το ρελέ ήταν ενεργοποιημένο και για λίγο μετά την απενεργοποίησή του. Δεν μπορείτε να χρησιμοποιήσετε αυτήν τη μέθοδο εδώ - δεν μπορείτε να καταργήσετε την εγγραφή της ενεργοποίησης του IoT Hub.

Σκεφτείτε διαφορετικούς τρόπους με τους οποίους θα μπορούσατε να το χειριστείτε στην εφαρμογή Functions.

## Κουίζ μετά το μάθημα

[Κουίζ μετά το μάθημα](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Επανάληψη και ατομική μελέτη

* Διαβάστε για τον υπολογισμό χωρίς διακομιστή στη [σελίδα της Wikipedia για τον υπολογισμό χωρίς διακομιστή](https://wikipedia.org/wiki/Serverless_computing)
* Διαβάστε για τη χρήση υπολογισμού χωρίς διακομιστή στο Azure, με περισσότερα παραδείγματα, στην ανάρτηση ιστολογίου [Μεταβείτε στον υπολογισμό χωρίς διακομιστή για τις ανάγκες σας στο IoT](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Μάθετε περισσότερα για το Azure Functions στο [κανάλι YouTube του Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Εργασία

[Προσθήκη χειροκίνητου ελέγχου ρελέ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->