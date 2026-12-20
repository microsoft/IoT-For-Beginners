# Οπτικοποίηση δεδομένων τοποθεσίας

![Συνοπτική επισκόπηση αυτού του μαθήματος σε μορφή sketchnote](../../../../../translated_images/el/lesson-13.a259db1485021be7.webp)

> Σκίτσο από [Nitya Narasimhan](https://github.com/nitya). Κάντε κλικ στην εικόνα για μεγαλύτερη έκδοση.

Αυτό το βίντεο παρουσιάζει συνοπτικά το Azure Maps με IoT, μια υπηρεσία που θα εξεταστεί σε αυτό το μάθημα.

[![Azure Maps - Η επιχειρησιακή πλατφόρμα τοποθεσίας του Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Κάντε κλικ στην παραπάνω εικόνα για να παρακολουθήσετε το βίντεο

## Κουίζ πριν από το μάθημα

[Κουίζ πριν από το μάθημα](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Εισαγωγή

Στο προηγούμενο μάθημα μάθατε πώς να λαμβάνετε δεδομένα GPS από τους αισθητήρες σας και να τα αποθηκεύετε στο cloud σε ένα κοντέινερ αποθήκευσης, χρησιμοποιώντας κώδικα χωρίς διακομιστή. Τώρα θα ανακαλύψετε πώς να οπτικοποιείτε αυτά τα σημεία σε έναν χάρτη Azure. Θα μάθετε πώς να δημιουργείτε έναν χάρτη σε μια ιστοσελίδα, θα γνωρίσετε τη μορφή δεδομένων GeoJSON και πώς να τη χρησιμοποιείτε για να σχεδιάζετε όλα τα σημεία GPS που συλλέχθηκαν στον χάρτη σας.

Σε αυτό το μάθημα θα καλύψουμε:

* [Τι είναι η οπτικοποίηση δεδομένων](#what-is-data-visualization)
* [Υπηρεσίες χαρτών](#map-services)
* [Δημιουργία πόρου Azure Maps](#create-an-azure-maps-resource)
* [Εμφάνιση χάρτη σε ιστοσελίδα](#show-a-map-on-a-web-page)
* [Η μορφή GeoJSON](#the-geojson-format)
* [Σχεδίαση δεδομένων GPS σε χάρτη με χρήση GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Σε αυτό το μάθημα θα χρειαστεί να χρησιμοποιήσετε λίγο HTML και JavaScript. Αν θέλετε να μάθετε περισσότερα για την ανάπτυξη ιστοσελίδων με HTML και JavaScript, δείτε το [Ανάπτυξη ιστοσελίδων για αρχάριους](https://github.com/microsoft/Web-Dev-For-Beginners).

## Τι είναι η οπτικοποίηση δεδομένων

Η οπτικοποίηση δεδομένων, όπως υποδηλώνει και το όνομά της, αφορά την παρουσίαση δεδομένων με τρόπους που διευκολύνουν την κατανόησή τους από τους ανθρώπους. Συνήθως συνδέεται με γραφήματα, αλλά μπορεί να είναι οποιοσδήποτε εικονικός τρόπος αναπαράστασης δεδομένων που βοηθά τους ανθρώπους όχι μόνο να τα κατανοήσουν καλύτερα, αλλά και να λαμβάνουν αποφάσεις.

Ας πάρουμε ένα απλό παράδειγμα: στο έργο για το αγρόκτημα καταγράψατε τις τιμές υγρασίας του εδάφους. Ένας πίνακας με δεδομένα υγρασίας του εδάφους, που καταγράφηκαν κάθε ώρα την 1η Ιουνίου 2021, θα μπορούσε να είναι κάπως έτσι:

| Ημερομηνία             | Μέτρηση |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Για έναν άνθρωπο, μπορεί να είναι δύσκολο να κατανοήσει αυτά τα δεδομένα. Είναι ένας σωρός αριθμών χωρίς κανένα νόημα. Ως πρώτο βήμα για την οπτικοποίησή τους, μπορούν να παρουσιαστούν σε ένα γραμμικό διάγραμμα:

![Γραμμικό διάγραμμα των παραπάνω δεδομένων](../../../../../translated_images/el/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Αυτό μπορεί να βελτιωθεί περαιτέρω με την προσθήκη μιας γραμμής που δείχνει πότε ενεργοποιήθηκε το αυτόματο σύστημα ποτίσματος, όταν η μέτρηση υγρασίας του εδάφους έφτασε το 450:

![Γραμμικό διάγραμμα υγρασίας εδάφους με γραμμή στο 450](../../../../../translated_images/el/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Αυτό το διάγραμμα δείχνει αμέσως όχι μόνο τα επίπεδα υγρασίας του εδάφους, αλλά και τα σημεία στα οποία ενεργοποιήθηκε το σύστημα ποτίσματος.

Τα διαγράμματα δεν είναι το μόνο εργαλείο οπτικοποίησης δεδομένων. Οι συσκευές IoT που παρακολουθούν τον καιρό μπορούν να διαθέτουν εφαρμογές ιστού ή κινητές εφαρμογές που οπτικοποιούν τις καιρικές συνθήκες με σύμβολα, όπως ένα σύννεφο για τις συννεφιασμένες ημέρες, ένα σύννεφο βροχής για τις βροχερές ημέρες και ούτω καθεξής. Υπάρχουν πάρα πολλοί τρόποι οπτικοποίησης δεδομένων, πολλοί σοβαροί και κάποιοι διασκεδαστικοί.

✅ Σκεφτείτε τρόπους με τους οποίους έχετε δει δεδομένα να οπτικοποιούνται. Ποιες μέθοδοι ήταν οι πιο σαφείς και σας επέτρεψαν να λάβετε αποφάσεις πιο γρήγορα;

Οι καλύτερες οπτικοποιήσεις επιτρέπουν στους ανθρώπους να λαμβάνουν αποφάσεις γρήγορα. Για παράδειγμα, είναι δύσκολο να επεξεργαστεί κανείς μια σειρά από όργανα μέτρησης που εμφανίζουν κάθε είδους ενδείξεις από βιομηχανικά μηχανήματα, αλλά ένα κόκκινο φως που αναβοσβήνει όταν κάτι πάει στραβά επιτρέπει σε κάποιον να αποφασίσει. Μερικές φορές, η καλύτερη οπτικοποίηση είναι ένα φως που αναβοσβήνει!

Όταν εργάζεστε με δεδομένα GPS, η σαφέστερη οπτικοποίηση μπορεί να είναι η σχεδίαση των δεδομένων σε έναν χάρτη. Για παράδειγμα, ένας χάρτης που δείχνει φορτηγά διανομής μπορεί να βοηθήσει τους εργαζομένους σε ένα εργοστάσιο επεξεργασίας να δουν πότε θα φτάσουν τα φορτηγά. Αν ο χάρτης δείχνει κάτι περισσότερο από εικόνες των φορτηγών στις τρέχουσες θέσεις τους και παρέχει πληροφορίες για το περιεχόμενο ενός φορτηγού, οι εργαζόμενοι στο εργοστάσιο μπορούν να προγραμματίσουν ανάλογα· αν δουν ένα κοντινό φορτηγό-ψυγείο, γνωρίζουν ότι πρέπει να ετοιμάσουν χώρο σε ένα ψυγείο.

## Υπηρεσίες χαρτών

Η εργασία με χάρτες είναι μια ενδιαφέρουσα δραστηριότητα και υπάρχουν πολλές επιλογές, όπως Bing Maps, Leaflet, Open Street Maps και Google Maps. Σε αυτό το μάθημα θα μάθετε για το [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) και πώς μπορεί να εμφανίσει τα δεδομένα GPS σας.

![Το λογότυπο του Azure Maps](../../../../../translated_images/el/azure-maps-logo.35d01dcfbd81fe61.webp)

Το Azure Maps είναι «μια συλλογή γεωχωρικών υπηρεσιών και SDK που χρησιμοποιούν ενημερωμένα χαρτογραφικά δεδομένα για να παρέχουν γεωγραφικό πλαίσιο σε εφαρμογές ιστού και κινητές εφαρμογές». Οι προγραμματιστές έχουν στη διάθεσή τους εργαλεία για τη δημιουργία όμορφων, διαδραστικών χαρτών, οι οποίοι μπορούν, μεταξύ άλλων, να προτείνουν διαδρομές με βάση την κίνηση, να παρέχουν πληροφορίες για συμβάντα κυκλοφορίας, εσωτερική πλοήγηση, δυνατότητες αναζήτησης, πληροφορίες υψομέτρου και υπηρεσίες καιρού.

✅ Δοκιμάστε μερικά [δείγματα κώδικα χαρτογράφησης](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Μπορείτε να εμφανίσετε τους χάρτες ως κενό καμβά, πλακίδια, δορυφορικές εικόνες, δορυφορικές εικόνες με υπερκείμενους δρόμους, διάφορους τύπους χαρτών σε αποχρώσεις του γκρι, χάρτες με ανάγλυφη σκίαση για την απεικόνιση του υψομέτρου, χάρτες νυχτερινής προβολής και χάρτες υψηλής αντίθεσης. Μπορείτε να λαμβάνετε ενημερώσεις σε πραγματικό χρόνο στους χάρτες σας, ενσωματώνοντάς τους με το [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Μπορείτε να ελέγχετε τη συμπεριφορά και την εμφάνιση των χαρτών σας ενεργοποιώντας διάφορα στοιχεία ελέγχου, ώστε ο χάρτης να ανταποκρίνεται σε συμβάντα όπως το τσίμπημα, η μεταφορά και το κλικ. Για να ελέγξετε την εμφάνιση του χάρτη σας, μπορείτε να προσθέσετε επίπεδα με φυσαλίδες, γραμμές, πολύγωνα, χάρτες θερμότητας και άλλα. Το στυλ χάρτη που θα υλοποιήσετε εξαρτάται από την επιλογή SDK.

Μπορείτε να αποκτήσετε πρόσβαση στα API του Azure Maps αξιοποιώντας το [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), το [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ή, αν δημιουργείτε μια εφαρμογή για κινητές συσκευές, το [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Σε αυτό το μάθημα, θα χρησιμοποιήσετε το web SDK για να σχεδιάσετε έναν χάρτη και να εμφανίσετε τη διαδρομή της θέσης GPS του αισθητήρα σας.

## Δημιουργία πόρου Azure Maps

Το πρώτο σας βήμα είναι να δημιουργήσετε έναν λογαριασμό Azure Maps.

### Εργασία - δημιουργία πόρου Azure Maps

1. Εκτελέστε την ακόλουθη εντολή από το Terminal ή τη γραμμή εντολών για να δημιουργήσετε έναν πόρο Azure Maps στην `gps-sensor` ομάδα πόρων σας:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Με αυτόν τον τρόπο θα δημιουργηθεί ένας πόρος Azure Maps με το όνομα `gps-sensor`. Η βαθμίδα που χρησιμοποιείται είναι η `S1`, μια επί πληρωμή βαθμίδα που περιλαμβάνει διάφορες δυνατότητες, αλλά προσφέρει γενναιόδωρο αριθμό δωρεάν κλήσεων.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Θα χρειαστείτε ένα κλειδί API για τον πόρο χαρτών. Χρησιμοποιήστε την ακόλουθη εντολή για να λάβετε αυτό το κλειδί:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Αντιγράψτε την `PrimaryKey` τιμή.

## Εμφάνιση χάρτη σε ιστοσελίδα

Τώρα μπορείτε να προχωρήσετε στο επόμενο βήμα, δηλαδή να εμφανίσετε τον χάρτη σας σε μια ιστοσελίδα. Θα χρησιμοποιήσουμε μόνο ένα `html` αρχείο για τη μικρή εφαρμογή ιστού σας· να έχετε υπόψη ότι σε περιβάλλον παραγωγής ή ομαδικής εργασίας, η εφαρμογή ιστού σας πιθανότατα θα αποτελείται από περισσότερα μέρη!

### Εργασία - εμφάνιση χάρτη σε ιστοσελίδα

1. Δημιουργήστε ένα αρχείο με το όνομα index.html σε κάποιον φάκελο στον τοπικό σας υπολογιστή. Προσθέστε σήμανση HTML για να φιλοξενήσει έναν χάρτη:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    Ο χάρτης θα φορτωθεί στο `myMap` `div`. Μερικά στυλ επιτρέπουν να καλύπτει όλο το πλάτος και το ύψος της σελίδας.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Κάτω από την ετικέτα ανοίγματος `<head>` προσθέστε ένα εξωτερικό φύλλο στυλ για τον έλεγχο της εμφάνισης του χάρτη και ένα εξωτερικό script από το Web SDK για τη διαχείριση της συμπεριφοράς του:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Αυτό το φύλλο στυλ περιέχει τις ρυθμίσεις για την εμφάνιση του χάρτη, ενώ το αρχείο script περιέχει κώδικα για τη φόρτωσή του. Η προσθήκη αυτού του κώδικα είναι παρόμοια με τη συμπερίληψη αρχείων κεφαλίδων C++ ή την εισαγωγή ενοτήτων Python.

1. Κάτω από αυτό το script, προσθέστε ένα μπλοκ script για να εκκινήσετε τον χάρτη.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Αντικαταστήστε το `<subscription_key>` με το κλειδί API για τον λογαριασμό σας Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/el/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Ένας καλύτερος τρόπος για να εργάζεστε τοπικά με εφαρμογές ιστού είναι να εγκαταστήσετε το [http-server](https://www.npmjs.com/package/http-server). Θα χρειαστείτε το [node.js](https://nodejs.org/) και το [npm](https://www.npmjs.com/) εγκατεστημένα προτού χρησιμοποιήσετε αυτό το εργαλείο. Αφού εγκαταστήσετε αυτά τα εργαλεία, μπορείτε να μεταβείτε στη θέση του `index.html` αρχείου σας και να πληκτρολογήσετε `http-server`. Η εφαρμογή ιστού θα ανοίξει σε έναν τοπικό διακομιστή ιστού [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Η μορφή GeoJSON

Τώρα που έχετε έτοιμη την εφαρμογή ιστού σας και εμφανίζεται ο χάρτης, πρέπει να εξαγάγετε δεδομένα GPS από τον λογαριασμό αποθήκευσης και να τα εμφανίσετε ως επίπεδο δεικτών πάνω από τον χάρτη. Πριν το κάνουμε αυτό, ας δούμε τη μορφή [GeoJSON](https://wikipedia.org/wiki/GeoJSON) που απαιτείται από το Azure Maps.

[Το GeoJSON](https://geojson.org/) είναι μια ανοικτή προδιαγραφή JSON με ειδική μορφοποίηση, σχεδιασμένη για τον χειρισμό γεωγραφικών δεδομένων. Μπορείτε να μάθετε γι' αυτήν δοκιμάζοντας δείγματα δεδομένων μέσω του [geojson.io](https://geojson.io), το οποίο είναι επίσης ένα χρήσιμο εργαλείο για τον εντοπισμό σφαλμάτων σε αρχεία GeoJSON.

Τα δείγματα δεδομένων GeoJSON μοιάζουν με τα εξής:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Ιδιαίτερο ενδιαφέρον έχει ο τρόπος με τον οποίο τα δεδομένα είναι εμφωλευμένα ως `Feature` μέσα σε ένα `FeatureCollection`. Μέσα σε αυτό το αντικείμενο βρίσκονται `geometry` με το `coordinates` να υποδεικνύει το γεωγραφικό πλάτος και μήκος.

✅ Κατά τη δημιουργία του geoJSON, προσέξτε τη σειρά των `latitude` και των `longitude` στο αντικείμενο, διαφορετικά τα σημεία σας δεν θα εμφανιστούν στη σωστή θέση! Το GeoJSON αναμένει τα δεδομένα με τη σειρά `lon,lat` για τα σημεία και όχι `lat,lon`.

`Geometry` μπορεί να έχει διαφορετικούς τύπους, όπως ένα μεμονωμένο σημείο ή ένα πολύγωνο. Σε αυτό το παράδειγμα είναι ένα σημείο με δύο καθορισμένες συντεταγμένες: το γεωγραφικό μήκος και το γεωγραφικό πλάτος.

✅ Το Azure Maps υποστηρίζει το τυπικό GeoJSON, καθώς και ορισμένες [βελτιωμένες δυνατότητες](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) όπως τη δυνατότητα σχεδίασης κύκλων και άλλων γεωμετρικών σχημάτων.

## Σχεδίαση δεδομένων GPS σε χάρτη με χρήση GeoJSON

Τώρα είστε έτοιμοι να χρησιμοποιήσετε δεδομένα από τον χώρο αποθήκευσης που δημιουργήσατε στο προηγούμενο μάθημα. Υπενθυμίζουμε ότι τα δεδομένα αποθηκεύονται ως αρχεία σε χώρο αποθήκευσης blob, επομένως θα χρειαστεί να ανακτήσετε τα αρχεία και να τα αναλύσετε, ώστε το Azure Maps να μπορεί να χρησιμοποιήσει τα δεδομένα.

### Εργασία - ρύθμιση της πρόσβασης σε χώρο αποθήκευσης από ιστοσελίδα

Αν κάνετε μια κλήση στον χώρο αποθήκευσής σας για να ανακτήσετε τα δεδομένα, μπορεί να εκπλαγείτε βλέποντας σφάλματα στην κονσόλα του προγράμματος περιήγησής σας. Αυτό συμβαίνει επειδή πρέπει να ορίσετε δικαιώματα για [το CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) σε αυτόν τον χώρο αποθήκευσης, ώστε να επιτρέπεται σε εξωτερικές εφαρμογές ιστού να διαβάζουν τα δεδομένα του.

> 🎓 Το CORS είναι τα αρχικά των λέξεων «Cross-Origin Resource Sharing» (Κοινή χρήση πόρων μεταξύ διαφορετικών προελεύσεων) και συνήθως πρέπει να ρυθμίζεται ρητά στο Azure για λόγους ασφαλείας. Αποτρέπει την πρόσβαση στα δεδομένα σας από ιστότοπους που δεν αναμένετε.

1. Εκτελέστε την ακόλουθη εντολή για να ενεργοποιήσετε το CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Αντικαταστήστε `<storage_name>` με το όνομα του λογαριασμού αποθήκευσής σας. Αντικαταστήστε `<key1>` με το κλειδί του λογαριασμού αποθήκευσής σας.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Εργασία - φόρτωση των δεδομένων GPS από τον χώρο αποθήκευσης

1. Αντικαταστήστε ολόκληρο το περιεχόμενο της `init` συνάρτησης με τον ακόλουθο κώδικα:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Αντικαταστήστε `<storage_name>` με το όνομα του λογαριασμού αποθήκευσής σας. Αντικαταστήστε `<subscription_key>` με το κλειδί API του λογαριασμού σας στο Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Προσθέστε τη `loadJSON` συνάρτηση στο μπλοκ script, κάτω από τη `init` συνάρτηση:

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Αυτή η συνάρτηση καλείται από τη διαδικασία fetch για να αναλύσει τα δεδομένα JSON και να τα μετατρέψει σε συντεταγμένες γεωγραφικού μήκους και πλάτους, ώστε να μπορούν να διαβαστούν ως geoJSON.
    Μόλις αναλυθούν, τα δεδομένα ορίζονται ως μέρος ενός geoJSON `Feature`. Ο χάρτης αρχικοποιείται και εμφανίζονται μικρές φυσαλίδες κατά μήκος της διαδρομής που απεικονίζουν τα δεδομένα σας:

1. Φορτώστε τη σελίδα HTML στο πρόγραμμα περιήγησής σας. Θα φορτώσει τον χάρτη, έπειτα θα φορτώσει όλα τα δεδομένα GPS από τον χώρο αποθήκευσης και θα τα απεικονίσει στον χάρτη.

    ![Χάρτης του πάρκου Saint Edward State Park κοντά στο Σιάτλ, με κύκλους που δείχνουν μια διαδρομή γύρω από την περίμετρο του πάρκου](../../../../../translated_images/el/map-path.896832e72dc696ff.webp)

> 💁 Μπορείτε να βρείτε αυτόν τον κώδικα στον [κώδικα](../../../../../3-transport/lessons/3-visualize-location-data/code) φάκελο.

---

## 🚀 Πρόκληση

Είναι ωραίο να μπορείτε να εμφανίζετε στατικά δεδομένα σε έναν χάρτη ως δείκτες. Μπορείτε να βελτιώσετε αυτήν την εφαρμογή ιστού προσθέτοντας κίνηση και εμφανίζοντας την πορεία των δεικτών με την πάροδο του χρόνου, χρησιμοποιώντας τα αρχεία JSON με χρονοσήμανση; Ακολουθούν [μερικά παραδείγματα](https://azuremapscodesamples.azurewebsites.net/) χρήσης κίνησης σε χάρτες.

## Κουίζ μετά το μάθημα

[Κουίζ μετά το μάθημα](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Επανάληψη και ατομική μελέτη

Το Azure Maps είναι ιδιαίτερα χρήσιμο για την εργασία με συσκευές IoT.

* Ερευνήστε ορισμένες από τις χρήσεις του στην [τεκμηρίωση του Azure Maps στο Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Εμβαθύνετε τις γνώσεις σας στη δημιουργία χαρτών και στα σημεία διαδρομής με την [αυτοκαθοδηγούμενη εκπαιδευτική ενότητα «Δημιουργήστε την πρώτη σας εφαρμογή εύρεσης διαδρομών με το Azure Maps» στο Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Εργασία

[Αναπτύξτε την εφαρμογή σας](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->