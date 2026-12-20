# Înțelegerea limbajului

![Prezentare generală a lecției sub formă de schiță](../../../../../translated_images/ro/lesson-22.6148ea28500d9e00.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Introducere

În lecția anterioară, ați convertit vorbirea în text. Pentru ca acesta să poată fi folosit la programarea unui cronometru inteligent, codul va trebui să înțeleagă ce s-a spus. Ați putea presupune că utilizatorul va rosti o expresie fixă, cum ar fi „Setează un cronometru de 3 minute”, și să analizați expresia pentru a afla durata cronometrului, dar acest lucru nu este prea ușor de folosit. Dacă un utilizator ar spune „Setează un cronometru pentru 3 minute”, dumneavoastră sau eu am înțelege ce vrea să spună, dar codul dumneavoastră nu ar înțelege; s-ar aștepta la o expresie fixă.

Aici intervine înțelegerea limbajului: se folosesc modele de inteligență artificială pentru a interpreta textul și a returna detaliile necesare. De exemplu, acestea pot analiza atât „Setează un cronometru de 3 minute”, cât și „Setează un cronometru pentru 3 minute” și pot înțelege că este necesar un cronometru de 3 minute.

În această lecție veți afla despre modelele de înțelegere a limbajului, cum să le creați și să le antrenați, precum și cum să le folosiți din codul dumneavoastră.

În această lecție vom aborda:

* [Înțelegerea limbajului](#language-understanding)
* [Crearea unui model de înțelegere a limbajului](#create-a-language-understanding-model)
* [Intenții și entități](#intents-and-entities)
* [Utilizarea modelului de înțelegere a limbajului](#use-the-language-understanding-model)

## Înțelegerea limbajului

Oamenii folosesc limbajul pentru a comunica de sute de mii de ani. Comunicăm prin cuvinte, sunete sau acțiuni și înțelegem ce ni se spune: atât sensul cuvintelor, sunetelor sau acțiunilor, cât și contextul acestora. Înțelegem sinceritatea și sarcasmul, ceea ce face ca aceleași cuvinte să poată avea sensuri diferite în funcție de tonul vocii.

✅ Gândiți-vă la câteva conversații pe care le-ați purtat recent. Cât de mult din conversație ar fi dificil pentru un computer de înțeles, deoarece are nevoie de context?

Înțelegerea limbajului, numită și înțelegerea limbajului natural, face parte dintr-un domeniu al inteligenței artificiale numit procesarea limbajului natural (sau NLP), și se ocupă de înțelegerea textului citit, încercând să identifice detaliile cuvintelor sau propozițiilor. Dacă folosiți un asistent vocal precum Alexa sau Siri, ați utilizat servicii de înțelegere a limbajului. Acestea sunt servicii de inteligență artificială care funcționează în fundal și transformă „Alexa, pune cel mai recent album al lui Taylor Swift” în dansul fiicei mele prin sufragerie pe melodiile ei preferate.

> 💁 Computerele, în ciuda tuturor progreselor lor, mai au un drum lung de parcurs până să poată înțelege cu adevărat textul. Când vorbim despre înțelegerea limbajului de către computere, nu ne referim la ceva nici pe departe la fel de avansat precum comunicarea umană, ci la extragerea detaliilor esențiale din anumite cuvinte.

Ca oameni, înțelegem limbajul fără să ne gândim cu adevărat la asta. Dacă i-aș cere unei alte persoane să „pună cel mai recent album al lui Taylor Swift”, aceasta ar ști instinctiv ce am vrut să spun. Pentru un computer, acest lucru este mai dificil. Ar trebui să preia cuvintele, convertite din vorbire în text, și să determine următoarele informații:

* Trebuie să fie redată muzică
* Muzica este a artistei Taylor Swift
* Muzica respectivă este un album întreg, alcătuit din mai multe piese, în ordine
* Taylor Swift are multe albume, așa că acestea trebuie sortate în ordine cronologică, iar cel mai recent publicat este cel dorit

✅ Gândiți-vă la alte propoziții pe care le-ați rostit când ați făcut cereri, de exemplu când ați comandat o cafea sau ați rugat un membru al familiei să vă dea ceva. Încercați să le descompuneți în informațiile pe care un computer ar trebui să le extragă pentru a înțelege propoziția.

Modelele de înțelegere a limbajului sunt modele de inteligență artificială antrenate să extragă anumite detalii din limbaj și apoi să fie antrenate pentru sarcini specifice folosind învățarea prin transfer, la fel cum ați antrenat un model Custom Vision folosind un set mic de imagini. Puteți lua un model și apoi să îl antrenați folosind textul pe care doriți să îl înțeleagă.

## Crearea unui model de înțelegere a limbajului

![Sigla LUIS](../../../../../translated_images/ro/luis-logo.5cb4f3e88c020ee6.webp)

Puteți crea modele de înțelegere a limbajului folosind LUIS, un serviciu Microsoft de înțelegere a limbajului, care face parte din Cognitive Services.

### Sarcină - crearea unei resurse de creare

Pentru a folosi LUIS, trebuie să creați o resursă de creare.

1. Folosiți următoarea comandă pentru a crea o resursă de creare în `smart-timer` grupul dumneavoastră de resurse:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Înlocuiți `<location>` cu locația pe care ați folosit-o la crearea grupului de resurse.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > alegeți o altă regiune.

    This will create a free-tier LUIS authoring resource.

### Sarcină - crearea unei aplicații de înțelegere a limbajului

1. Deschideți portalul LUIS la adresa [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) în browser și conectați-vă cu același cont pe care l-ați folosit pentru Azure.

1. Urmați instrucțiunile din caseta de dialog pentru a selecta abonamentul Azure, apoi selectați `smart-timer-luis-authoring` resursa pe care tocmai ați creat-o.

1. Din lista *Conversation apps* , selectați butonul **New app** pentru a crea o aplicație nouă. Denumiți noua aplicație `smart-timer`, apoi setați *Culture* la limba dumneavoastră.

    > 💁 Există un câmp pentru o resursă de predicție. Puteți crea o a doua resursă doar pentru predicții, dar resursa gratuită de creare permite 1.000 de predicții pe lună, ceea ce ar trebui să fie suficient pentru dezvoltare, așa că puteți lăsa acest câmp necompletat.

1. Parcurgeți ghidul care apare după ce creați aplicația pentru a înțelege pașii pe care trebuie să îi urmați pentru a antrena modelul de înțelegere a limbajului. Închideți ghidul după ce ați terminat.

## Intenții și entități

Înțelegerea limbajului se bazează pe *intenții* și *entități*. Intențiile reprezintă ceea ce se dorește prin cuvinte, de exemplu redarea muzicii, setarea unui cronometru sau comandarea mâncării. Entitățile sunt elementele la care se referă intenția, precum albumul, durata cronometrului sau tipul de mâncare. Fiecare propoziție interpretată de model ar trebui să aibă cel puțin o intenție și, opțional, una sau mai multe entități.

Câteva exemple:

| Propoziție                                            | Intenție           | Entități                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Redă cel mai recent album al lui Taylor Swift”             | *redarea muzicii*     | *cel mai recent album al lui Taylor Swift*         |
| „Setează un cronometru de 3 minute”                              | *setarea unui cronometru*    | *3 minute*                                |
| „Anulează cronometrul meu”                                   | *anularea unui cronometru* | Niciuna                                       |
| „Comandă 3 pizza mari cu ananas și o salată Caesar” | *comandarea mâncării*     | *3 pizza mari cu ananas*, *salată Caesar* |

✅ Pentru propozițiile la care v-ați gândit mai devreme, care ar fi intenția și ce entități ar conține fiecare propoziție?

Pentru a antrena LUIS, definiți mai întâi entitățile. Acestea pot fi o listă fixă de termeni sau pot fi învățate din text. De exemplu, puteți furniza o listă fixă cu alimentele disponibile în meniu, împreună cu variații (sau sinonime) pentru fiecare cuvânt, precum *vânătă* și *pătlăgea vânătă* ca variații pentru *pătlăgea vânătă*. LUIS are și entități predefinite care pot fi folosite, precum numerele și locațiile.

Pentru setarea unui cronometru, puteți avea o entitate care folosește entitățile predefinite pentru numere pentru a indica durata și o alta pentru unități, precum minute și secunde. Fiecare unitate ar avea mai multe variații pentru a acoperi formele de singular și plural, cum ar fi „minut” și „minute”.

După ce definiți entitățile, creați intențiile. Modelul le învață pe baza unor propoziții-exemplu pe care le furnizați, (cunoscute sub numele de enunțuri). De exemplu, pentru intenția *setarea cronometrului* ați putea furniza următoarele propoziții:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Apoi îi indicați lui LUIS ce părți ale acestor propoziții corespund entităților:

![Propoziția „setează un cronometru pentru 1 minut și 12 secunde”, descompusă în entități](../../../../../translated_images/ro/sentence-as-intent-entities.301401696f992259.webp)

Propoziția `set a timer for 1 minute and 12 seconds` are intenția `set timer`. De asemenea, are 2 entități, fiecare cu câte 2 valori:

|            | durată | unitate   |
| ---------- | ---: | ------ |
| 1 minut   | 1    | minut |
| 12 secunde | 12   | secundă |

Pentru a antrena un model bun, aveți nevoie de o varietate de propoziții-exemplu diferite, care să acopere numeroasele moduri în care cineva ar putea cere același lucru.

> 💁 Ca în cazul oricărui model de inteligență artificială, cu cât folosiți mai multe date și cu cât datele folosite la antrenare sunt mai exacte, cu atât modelul va fi mai bun.

✅ Gândiți-vă la diferitele moduri în care ați putea cere același lucru și aștepta ca o persoană să înțeleagă.

### Sarcină - adăugarea entităților la modelele de înțelegere a limbajului

Pentru cronometru, trebuie să adăugați 2 entități - una pentru unitatea de timp, (minute sau secunde), și una pentru numărul de minute sau secunde.

Puteți găsi instrucțiuni despre folosirea portalului LUIS în documentația [Quickstart: Build your app in LUIS portal de pe Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. În portalul LUIS, selectați fila *Entities* și adăugați entitatea predefinită *number* selectând butonul **Add prebuilt entity** , apoi selectând *number* din listă.

1. Creați o entitate nouă pentru unitatea de timp folosind butonul **Create** . Denumiți entitatea `time unit` și setați tipul la *List*. Adăugați valorile pentru `minute` și `second` în lista *Normalized values* , adăugând formele de singular și plural în lista *synonyms* . Apăsați `return` după ce adăugați fiecare sinonim pentru a-l adăuga la listă.

    | Valoare normalizată | Sinonime        |
    | ---------------- | --------------- |
    | minut           | minut, minute |
    | secundă           | secundă, secunde |

### Sarcină - adăugarea intențiilor la modelele de înțelegere a limbajului

1. Din fila *Intents* , selectați butonul **Create** pentru a crea o intenție nouă. Denumiți această intenție `set timer`.

1. În exemple, introduceți diferite moduri de a seta un cronometru folosind minute, secunde și combinații de minute și secunde. Exemple:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Alternați numerele scrise cu litere și cele scrise cu cifre, astfel încât modelul să învețe să le gestioneze pe ambele.

1. Pe măsură ce introduceți fiecare exemplu, LUIS va începe să detecteze entități și le va sublinia și eticheta pe cele găsite.

    ![Exemplele cu numerele și unitățile de timp subliniate de LUIS](../../../../../translated_images/ro/luis-intent-examples.25716580b2d2723c.webp)

### Sarcină - antrenarea și testarea modelului

1. După ce configurați entitățile și intențiile, puteți antrena modelul folosind butonul **Train** din meniul de sus. Selectați acest buton, iar modelul ar trebui să se antreneze în câteva secunde. Butonul va fi dezactivat în timpul antrenării și va fi reactivat după terminarea acesteia.

1. Selectați butonul **Test** din meniul de sus pentru a testa modelul de înțelegere a limbajului. Introduceți un text precum `set a timer for 5 minutes and 4 seconds` și apăsați Enter. Propoziția va apărea într-o casetă de sub câmpul în care ați introdus-o, iar dedesubt va fi afișată *intenția principală*, sau intenția detectată cu cea mai mare probabilitate. Aceasta ar trebui să fie `set timer`. Numele intenției va fi urmat de probabilitatea ca intenția detectată să fie cea corectă.

1. Selectați opțiunea **Inspect** pentru a vedea o defalcare a rezultatelor. Veți vedea intenția cu cel mai mare scor, împreună cu probabilitatea exprimată procentual și listele entităților detectate.

1. Închideți panoul *Test* după ce ați terminat testarea.

### Sarcină - publicarea modelului

Pentru a folosi acest model din cod, trebuie să îl publicați. Când publicați din LUIS, puteți alege fie un mediu de pregătire pentru testare, fie un mediu de producție pentru o lansare completă. Pentru această lecție, este suficient un mediu de pregătire.

1. În portalul LUIS, selectați butonul **Publish** din meniul de sus.

1. Asigurați-vă că este selectat *Staging slot* , apoi selectați **Done**. Veți primi o notificare după publicarea aplicației.

1. Puteți testa acest lucru folosind curl. Pentru a construi comanda curl, aveți nevoie de trei valori: endpointul, ID-ul aplicației (App ID) și o cheie API. Acestea pot fi accesate din fila **MANAGE** care poate fi selectată din meniul de sus.

    1. Din secțiunea *Settings* , copiați App ID

    1. Din secțiunea *Azure Resources* , selectați *Authoring Resource*, și copiați *Primary Key* și *Endpoint URL*

1. Rulați următoarea comandă curl în linia de comandă sau în terminal:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Înlocuiți `<endpoint url>` cu Endpoint URL din secțiunea *Azure Resources* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Rezultatul acestui apel va fi un document JSON care detaliază interogarea, intenția principală și o listă de entități grupate după tip.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    JSON-ul de mai sus a fost obținut prin interogarea cu `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Utilizați modelul de înțelegere a limbajului

După publicare, modelul LUIS poate fi apelat din cod. În lecțiile anterioare, ați folosit un hub IoT pentru a gestiona comunicarea cu serviciile cloud, trimițând telemetrie și ascultând comenzile. Acest proces este foarte asincron: după trimiterea telemetriei, codul nu așteaptă un răspuns, iar dacă serviciul cloud nu funcționează, nu veți ști acest lucru.

Pentru un cronometru inteligent, dorim un răspuns imediat, astfel încât să-i putem spune utilizatorului că a fost setat un cronometru sau să-l avertizăm că serviciile cloud nu sunt disponibile. Pentru aceasta, dispozitivul nostru IoT va apela direct un endpoint web, în loc să se bazeze pe un hub IoT.

În loc să apelați LUIS de pe dispozitivul IoT, puteți utiliza cod fără server cu un alt tip de declanșator: un declanșator HTTP. Acesta permite aplicației de funcții să asculte solicitări REST și să le răspundă. Această funcție va fi un endpoint REST pe care dispozitivul îl poate apela.

> 💁 Deși puteți apela LUIS direct de pe dispozitivul IoT, este mai bine să folosiți ceva precum codul fără server. Astfel, atunci când doriți să schimbați aplicația LUIS apelată — de exemplu, când antrenați un model mai bun sau un model într-o altă limbă — trebuie să actualizați doar codul din cloud, nu să redeplasați codul pe potențial mii sau milioane de dispozitive IoT.

### Sarcină — creați o aplicație de funcții fără server

1. Creați o aplicație Azure Functions numită `smart-timer-trigger`și deschideți-o în VS Code

1. Adăugați la această aplicație un declanșator HTTP numit `speech-trigger` folosind următoarea comandă în terminalul VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Aceasta va crea un declanșator HTTP numit `text-to-timer`.

1. Testați declanșatorul HTTP rulând aplicația de funcții. Când rulează, endpointul va apărea în rezultat:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Testați acest lucru încărcând [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL-ul în browser.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Sarcină — utilizați modelul de înțelegere a limbajului

1. SDK-ul pentru LUIS este disponibil printr-un pachet Pip. Adăugați următoarea linie în fișierul `requirements.txt` pentru a adăuga dependența la acest pachet:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Asigurați-vă că terminalul VS Code are activat mediul virtual, apoi rulați următoarea comandă pentru a instala pachetele Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Dacă apar erori, poate fi necesar să actualizați pip cu următoarea comandă:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Adăugați intrări noi în fișierul `local.settings.json` pentru cheia API LUIS, URL-ul endpointului și ID-ul aplicației din fila **MANAGE** a portalului LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Înlocuiți `<endpoint url>` cu URL-ul endpointului din secțiunea *Azure Resources* din fila **MANAGE** . Această valoare va fi `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Adăugați următoarele instrucțiuni import în fișierul `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Acestea importă câteva biblioteci de sistem, precum și bibliotecile necesare pentru interacțiunea cu LUIS.

1. Ștergeți conținutul metodei `main` și adăugați următorul cod:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Acesta încarcă valorile adăugate în fișierul `local.settings.json` pentru aplicația LUIS, creează un obiect de acreditări cu cheia API, apoi creează un obiect client LUIS pentru a interacționa cu aplicația LUIS.

1. Acest declanșator HTTP va fi apelat cu textul de înțeles transmis ca JSON, într-o proprietate numită `text`. Următorul cod extrage valoarea din corpul solicitării HTTP și o înregistrează în consolă. Adăugați acest cod la funcția `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Predicțiile sunt solicitate de la LUIS prin trimiterea unei solicitări de predicție — un document JSON care conține textul pentru care trebuie făcută predicția. Creați acest document cu următorul cod:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Această solicitare poate fi apoi trimisă către LUIS, utilizând slotul de staging în care a fost publicată aplicația:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Răspunsul predicției conține intenția principală — intenția cu cel mai mare scor de predicție — împreună cu entitățile. Dacă intenția principală este `set timer`, atunci entitățile pot fi citite pentru a afla timpul necesar cronometrului:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entitățile `number` vor fi o matrice de numere. De exemplu, dacă ați spus *"Setează un cronometru de patru minute și 17 secunde."*, atunci matricea `number` va conține 2 numere întregi — 4 și 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Acest cod definește și o variabilă pentru timpul total al cronometrului, în secunde. Aceasta va fi populată cu valorile din entități.

1. Entitățile nu sunt corelate, dar putem face câteva presupuneri. Vor apărea în ordinea în care au fost rostite, astfel încât poziția din matrice poate fi folosită pentru a determina ce număr corespunde fiecărei unități de timp. De exemplu:

    * *"Setează un cronometru de 30 de secunde"* — acesta va avea un număr, `30`și o unitate de timp, `second` așadar numărul unic va corespunde unității unice de timp.
    * *"Setează un cronometru de 2 minute și 30 de secunde"* — acesta va avea două numere, `2` și `30`, precum și două unități de timp, `minute` și `second` așadar primul număr va corespunde primei unități de timp (2 minute), iar al doilea număr celei de-a doua unități de timp (30 de secunde).

    Următorul cod obține numărul de elemente din entitățile de tip număr și îl folosește pentru a extrage primul element din fiecare matrice, apoi al doilea și așa mai departe. Adăugați-l în interiorul blocului `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Pentru *"Setează un cronometru de patru minute și 17 secunde."*, bucla se va executa de două ori, furnizând următoarele valori:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. În interiorul acestei bucle, folosiți numărul și unitatea de timp pentru a calcula timpul total al cronometrului, adăugând 60 de secunde pentru fiecare minut și numărul de secunde pentru orice valoare exprimată în secunde.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. În afara acestei bucle prin entități, înregistrați timpul total al cronometrului:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Numărul de secunde trebuie returnat de funcție ca răspuns HTTP. La sfârșitul blocului `if` , adăugați următorul cod:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Acest cod creează o sarcină utilă care conține numărul total de secunde pentru cronometru, o convertește într-un șir JSON și o returnează ca rezultat HTTP cu codul de stare 200, ceea ce înseamnă că apelul a reușit.

1. În final, în afara blocului `if` , tratați cazul în care intenția nu a fost recunoscută, returnând un cod de eroare:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 este codul de stare pentru *neidentificat*.

1. Rulați aplicația de funcții și testați-o folosind curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Înlocuiți `<text>` cu textul solicitării, de exemplu `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    Apelul curl va returna următorul rezultat:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Numărul de secunde pentru cronometru se află în valoarea `"seconds"` .

> 💁 Puteți găsi acest cod în folderul [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Sarcină — faceți funcția disponibilă pentru dispozitivul IoT

1. Pentru ca dispozitivul IoT să apeleze endpointul REST, va trebui să îi cunoască URL-ul. Când l-ați accesat mai devreme, ați folosit `localhost`, o scurtătură pentru accesarea endpointurilor REST de pe mașina locală. Pentru a permite dispozitivului IoT să îl acceseze, trebuie fie să publicați aplicația în cloud, fie să obțineți adresa IP pentru a o accesa local.

    > ⚠️ Dacă utilizați un Wio Terminal, este mai ușor să rulați local aplicația de funcții, deoarece există o dependență de biblioteci care împiedică implementarea aplicației de funcții în același mod ca înainte. Rulați aplicația de funcții local și accesați-o folosind adresa IP a computerului. Dacă doriți să o implementați în cloud, o lecție ulterioară va prezenta instrucțiuni despre cum să faceți acest lucru.

    * Publicați aplicația Functions — urmați instrucțiunile din lecțiile anterioare pentru a publica aplicația de funcții în cloud. După publicare, URL-ul va fi `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, unde `<APP_NAME>` va fi numele aplicației de funcții. Asigurați-vă că publicați și setările locale.

      Declanșatoarele HTTP sunt securizate implicit cu o cheie a aplicației de funcții. Pentru a obține această cheie, rulați următoarea comandă:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Copiați valoarea intrării `default` din secțiunea `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Această cheie trebuie adăugată ca parametru de interogare la URL, astfel încât URL-ul final va fi `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, unde `<APP_NAME>` va fi numele aplicației de funcții, iar  `<FUNCTION_KEY>` va fi cheia implicită a funcției.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testează endpointul accesându-l folosind curl.

---

## 🚀 Provocare

Există multe moduri de a solicita același lucru, cum ar fi setarea unui temporizator. Gândește-te la diferite moduri de a face acest lucru și folosește-le ca exemple în aplicația ta LUIS. Testează-le pentru a vedea cât de bine se descurcă modelul tău cu diferitele moduri de a solicita setarea unui temporizator.

## Test de după curs

[Test de după curs](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Recapitulare și studiu individual

* Citește mai multe despre LUIS și capabilitățile sale pe [Înțelegerea limbajului (LUIS) pagina de documentație de pe Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Citește mai multe despre înțelegerea limbajului pe [pagina despre înțelegerea limbajului natural de pe Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Citește mai multe despre declanșatoarele HTTP în [documentația declanșatorului HTTP din Azure Functions de pe Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Temă

[Anulează temporizatorul](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->