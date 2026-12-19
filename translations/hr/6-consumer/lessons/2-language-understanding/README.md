# Razumijevanje jezika

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-22.6148ea28500d9e00.webp)

> Sketchnote izradila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Uvod

U prethodnoj lekciji pretvorili ste govor u tekst. Da biste to mogli upotrijebiti za programiranje pametnog mjerača vremena, vaš će kod morati razumjeti što je izgovoreno. Mogli biste pretpostaviti da će korisnik izgovoriti zadanu frazu, primjerice „Postavi mjerač vremena na 3 minute”, i raščlaniti taj izraz da biste saznali koliko dugo mjerač vremena treba trajati, ali to nije baš praktično za korisnika. Kad bi korisnik rekao „Postavi mjerač vremena na 3 minute”, vi biste razumjeli što misli, ali vaš kod ne bi — očekivao bi zadanu frazu.

Tu na scenu stupa razumijevanje jezika: modeli umjetne inteligencije tumače tekst i vraćaju potrebne pojedinosti. Primjerice, mogu razumjeti i „Postavi mjerač vremena na 3 minute” i „Postavi mjerač vremena na 3 minute” te zaključiti da je potreban mjerač vremena od 3 minute.

U ovoj ćete lekciji naučiti o modelima za razumijevanje jezika, kako ih izraditi i uvježbati te kako ih upotrijebiti iz svojeg koda.

U ovoj ćemo lekciji obraditi:

* [Razumijevanje jezika](#language-understanding)
* [Izrada modela za razumijevanje jezika](#create-a-language-understanding-model)
* [Namjere i entiteti](#intents-and-entities)
* [Upotreba modela za razumijevanje jezika](#use-the-language-understanding-model)

## Razumijevanje jezika

Ljudi se služe jezikom za komunikaciju već stotinama tisuća godina. Komuniciramo riječima, zvukovima ili postupcima i razumijemo ono što je rečeno — značenje riječi, zvukova ili postupaka, ali i njihov kontekst. Razumijemo iskrenost i sarkazam, pa iste riječi mogu značiti različite stvari ovisno o tonu našeg glasa.

✅ Razmislite o nekim razgovorima koje ste nedavno vodili. Koliko bi toga računalo teško razumjelo jer mu je potreban kontekst?

Razumijevanje jezika, poznato i kao razumijevanje prirodnog jezika, dio je područja umjetne inteligencije koje se naziva obrada prirodnog jezika (ili NLP), a bavi se razumijevanjem pročitanoga i nastoji shvatiti pojedinosti riječi ili rečenica. Ako se služite glasovnim pomoćnikom kao što su Alexa ili Siri, koristili ste usluge za razumijevanje jezika. To su usluge umjetne inteligencije koje rade u pozadini i pretvaraju „Alexa, pusti najnoviji album Taylor Swift” u ples moje kćeri po dnevnoj sobi uz njezine omiljene pjesme.

> 💁 Računala, unatoč svim svojim napretcima, još moraju mnogo naučiti da bi doista razumjela tekst. Kad govorimo o razumijevanju jezika na računalima, ne mislimo ni na što što bi bilo približno napredno kao ljudska komunikacija, nego na izdvajanje ključnih pojedinosti iz nekih riječi.

Mi ljudi razumijemo jezik bez mnogo razmišljanja. Kad bih drugoj osobi rekao „Pusti najnoviji album Taylor Swift”, ona bi instinktivno znala što mislim. Računalu je to teže. Moralo bi uzeti riječi pretvorene iz govora u tekst i utvrditi sljedeće pojedinosti:

* Treba pustiti glazbu
* Glazba je djelo izvođačice Taylor Swift
* Tražena je konkretna glazba: cijeli album s više pjesama po redoslijedu
* Taylor Swift ima mnogo albuma, pa ih treba poredati kronološki; traži se najnovije objavljeni album

✅ Razmislite o drugim rečenicama koje ste izgovorili postavljajući zahtjeve, primjerice naručujući kavu ili moleći člana obitelji da vam nešto doda. Pokušajte ih rastaviti na pojedinosti koje bi računalo trebalo izdvojiti da bi razumjelo rečenicu.

Modeli za razumijevanje jezika modeli su umjetne inteligencije koji se uvježbavaju za izdvajanje određenih pojedinosti iz jezika, a zatim se dodatno uvježbavaju za konkretne zadatke pomoću prijenosnog učenja, baš kao što ste uvježbali model Custom Vision s malim skupom slika. Možete uzeti model i uvježbati ga tekstom koji želite da razumije.

## Izrada modela za razumijevanje jezika

![Logotip LUIS-a](../../../../../translated_images/hr/luis-logo.5cb4f3e88c020ee6.webp)

Modele za razumijevanje jezika možete izraditi pomoću servisa LUIS, Microsoftova servisa za razumijevanje jezika koji je dio usluge Cognitive Services.

### Zadatak – izrada resursa za stvaranje

Da biste upotrebljavali LUIS, morate izraditi resurs za stvaranje.

1. Upotrijebite sljedeću naredbu da biste izradili resurs za stvaranje u svojoj `smart-timer` grupi resursa:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamijenite `<location>` lokacijom koju ste upotrijebili prilikom stvaranja grupe resursa.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > odaberite drugu regiju.

    This will create a free-tier LUIS authoring resource.

### Zadatak – izrada aplikacije za razumijevanje jezika

1. U pregledniku otvorite portal LUIS na adresi [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) i prijavite se istim računom koji ste upotrebljavali za Azure.

1. Slijedite upute u dijaloškom okviru da biste odabrali pretplatu na Azure, a zatim odaberite `smart-timer-luis-authoring` resurs koji ste upravo stvorili.

1. Na popisu *Aplikacije za razgovor* odaberite gumb **Nova aplikacija** da biste izradili novu aplikaciju. Nazovite novu aplikaciju `smart-timer`i postavite *Jezik* na svoj jezik.

    > 💁 Postoji polje za resurs predviđanja. Možete izraditi drugi resurs samo za predviđanje, ali besplatni resurs za stvaranje omogućuje 1000 predviđanja mjesečno, što bi trebalo biti dovoljno za razvoj, pa to polje možete ostaviti praznim.

1. Pročitajte vodič koji se prikaže nakon izrade aplikacije da biste razumjeli korake koje trebate poduzeti kako biste uvježbali model za razumijevanje jezika. Zatvorite vodič kad završite.

## Namjere i entiteti

Razumijevanje jezika temelji se na *namjerama* i *entitetima*. Namjere su ono što riječi izražavaju, primjerice puštanje glazbe, postavljanje mjerača vremena ili naručivanje hrane. Entiteti su ono na što se namjera odnosi, primjerice album, trajanje mjerača vremena ili vrsta hrane. Svaka rečenica koju model tumači trebala bi imati barem jednu namjeru i, po želji, jedan ili više entiteta.

Nekoliko primjera:

| Rečenica                                            | Namjera           | Entiteti                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Pusti najnoviji album Taylor Swift”             | *pusti glazbu*     | *najnoviji album Taylor Swift*         |
| „Postavi mjerač vremena na 3 minute”                              | *postavi mjerač vremena*    | *3 minute*                                |
| „Otkaži moj mjerač vremena”                                   | *otkaži mjerač vremena* | Nema ih                                       |
| „Naruči 3 velike pizze s ananasom i cezar salatu” | *naruči hranu*     | *3 velike pizze s ananasom*, *cezar salata* |

✅ Za rečenice o kojima ste ranije razmišljali odredite namjeru i eventualne entitete.

Da biste uvježbali LUIS, najprije postavite entitete. To mogu biti fiksni popisi pojmova ili pojmovi naučeni iz teksta. Primjerice, možete navesti fiksni popis namirnica s jelovnika i varijante (ili sinonime) svake riječi, kao što su *patlidžan* i *melancan* kao varijante riječi *melancan*. LUIS ima i unaprijed izrađene entitete koji se mogu upotrijebiti, primjerice brojeve i lokacije.

Za postavljanje mjerača vremena možete imati jedan entitet koji upotrebljava unaprijed izrađene entitete za brojeve, a drugi za jedinice, kao što su minute i sekunde. Svaka jedinica imala bi više varijanti koje obuhvaćaju oblike jednine i množine, primjerice „minuta” i „minute”.

Kad definirate entitete, stvarate namjere. Model ih uči na temelju primjera rečenica koje navedete (poznatih kao iskazi). Primjerice, za namjeru *postavi mjerač vremena* mogli biste navesti sljedeće rečenice:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Zatim LUIS-u označite koji dijelovi tih rečenica odgovaraju entitetima:

![Rečenica „postavi mjerač vremena na 1 minutu i 12 sekundi” podijeljena na entitete](../../../../../translated_images/hr/sentence-as-intent-entities.301401696f992259.webp)

Rečenica `set a timer for 1 minute and 12 seconds` ima namjeru `set timer`. Ima i 2 entiteta, svaki s po 2 vrijednosti:

|            | vrijeme | jedinica   |
| ---------- | ---: | ------ |
| 1 minuta   | 1    | minuta |
| 12 sekundi | 12   | sekunda |

Da biste uvježbali dobar model, potreban vam je niz različitih primjera rečenica koji obuhvaća mnogo načina na koje netko može zatražiti istu stvar.

> 💁 Kao i kod svakog modela umjetne inteligencije, što je više podataka i što su oni točniji, to će model biti bolji.

✅ Razmislite o različitim načinima na koje biste mogli zatražiti istu stvar i očekivati da vas druga osoba razumije.

### Zadatak – dodavanje entiteta modelima za razumijevanje jezika

Za mjerač vremena trebate dodati 2 entiteta – jedan za jedinicu vremena (minute ili sekunde), a drugi za broj minuta ili sekundi.

Upute za upotrebu portala LUIS možete pronaći u dokumentaciji [Brzi početak: izrada aplikacije na portalu LUIS na web-mjestu Microsoftova dokumentacije](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Na portalu LUIS odaberite karticu *Entiteti* i dodajte *unaprijed izrađeni entitet za broj* tako da odaberete gumb **Dodaj unaprijed izrađeni entitet** , a zatim odaberete *broj* s popisa.

1. Izradite novi entitet za jedinicu vremena pomoću gumba **Stvori** . Nazovite entitet `time unit` i postavite vrstu na *Popis*. Dodajte vrijednosti za `minute` i `second` na popis *Normalizirane vrijednosti* , a oblike jednine i množine dodajte na popis *sinonima* . Nakon dodavanja svakog sinonima pritisnite `return` da biste ga dodali na popis.

    | Normalizirana vrijednost | Sinonimi        |
    | ---------------- | --------------- |
    | minuta           | minuta, minute |
    | sekunda           | sekunda, sekunde |

### Zadatak – dodavanje namjera modelima za razumijevanje jezika

1. Na kartici *Namjere* odaberite gumb **Stvori** da biste stvorili novu namjeru. Nazovite tu namjeru `set timer`.

1. U primjerima unesite različite načine postavljanja mjerača vremena pomoću minuta, sekundi te kombinacije minuta i sekundi. Primjeri mogu biti:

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

    Izmjenjujte brojeve napisane riječima i znamenkama kako bi model naučio obrađivati oba oblika.

1. Dok unosite svaki primjer, LUIS će početi prepoznavati entitete te će podcrtati i označiti one koje pronađe.

    ![Primjeri s brojevima i vremenskim jedinicama koje je LUIS podcrtao](../../../../../translated_images/hr/luis-intent-examples.25716580b2d2723c.webp)

### Zadatak – uvježbavanje i testiranje modela

1. Kad konfigurirate entitete i namjere, model možete uvježbati pomoću gumba **Uvježbaj** na gornjem izborniku. Odaberite taj gumb i model bi se trebao uvježbati za nekoliko sekundi. Tijekom uvježbavanja gumb će biti zasivljen, a ponovno će se aktivirati kad postupak završi.

1. Odaberite gumb **Testiraj** na gornjem izborniku da biste testirali model za razumijevanje jezika. Unesite tekst kao što je `set a timer for 5 minutes and 4 seconds` i pritisnite Enter. Rečenica će se prikazati u okviru ispod tekstnog okvira u koji ste je upisali, a ispod nje će biti prikazana *najbolja namjera*, odnosno namjera otkrivena s najvećom vjerojatnošću. To bi trebala biti `set timer`. Nakon naziva namjere prikazat će se vjerojatnost da je prepoznata namjera točna.

1. Odaberite mogućnost **Provjeri** da biste vidjeli raščlambu rezultata. Vidjet ćete namjeru s najvećim rezultatom i njezinu postotnu vjerojatnost, kao i popise otkrivenih entiteta.

1. Zatvorite okno *Testiraj* kad završite s testiranjem.

### Zadatak – objava modela

Da biste ovaj model upotrebljavali iz koda, morate ga objaviti. Prilikom objave u LUIS-u možete ga objaviti u okruženju za testiranje ili produkcijskom okruženju za potpuno izdanje. Za ovu je lekciju dovoljno okruženje za testiranje.

1. Na portalu LUIS odaberite gumb **Objavi** na gornjem izborniku.

1. Provjerite je li odabrano mjesto *Pripremno okruženje* pa odaberite **Gotovo**. Kad se aplikacija objavi, prikazat će vam se obavijest.

1. To možete testirati pomoću alata curl. Da biste sastavili naredbu curl, potrebne su vam tri vrijednosti – krajnja točka, ID aplikacije (ID aplikacije) i ključ API-ja. Njima možete pristupiti na kartici **UPRAVLJANJE** koju možete odabrati na gornjem izborniku.

    1. U odjeljku *Postavke* kopirajte ID aplikacije

    1. U odjeljku *Resursi Azurea* odaberite *Resurs za stvaranje*, i kopirajte *primarni ključ* i *URL krajnje točke*

1. Pokrenite sljedeću naredbu curl u naredbenom retku ili terminalu:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Zamijenite `<endpoint url>` URL-om krajnje točke iz odjeljka *Resursi Azurea* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Izlaz ovog poziva bit će JSON dokument s pojedinostima o upitu, najvažnijoj namjeri i popisom entiteta razvrstanih po vrsti.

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

    Gornji JSON dobiven je slanjem upita s `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Upotrijebite model za razumijevanje jezika

Nakon objave, LUIS model može se pozivati iz koda. U prethodnim ste lekcijama upotrebljavali IoT Hub za obradu komunikacije s uslugama u oblaku, slanje telemetrijskih podataka i osluškivanje naredbi. To je vrlo asinkrono – nakon slanja telemetrijskih podataka vaš kod ne čeka odgovor, a ako usluga u oblaku ne radi, to ne biste ni znali.

Za pametni mjerač vremena želimo trenutačan odgovor kako bismo mogli reći korisniku da je mjerač vremena postavljen ili ga obavijestiti da usluge u oblaku nisu dostupne. Da bismo to postigli, naš će IoT uređaj izravno pozivati krajnju točku weba umjesto da se oslanja na IoT Hub.

Umjesto da LUIS pozivate s IoT uređaja, možete upotrijebiti kod bez poslužitelja s drugom vrstom okidača – HTTP okidačem. To vašoj aplikaciji funkcija omogućuje osluškivanje REST zahtjeva i odgovaranje na njih. Ta će funkcija biti REST krajnja točka koju vaš uređaj može pozivati.

> 💁 Iako LUIS možete pozivati izravno s IoT uređaja, bolje je upotrijebiti nešto poput koda bez poslužitelja. Tako ćete, kada poželite promijeniti aplikaciju LUIS koju pozivate, primjerice kada uvježbate bolji model ili model na drugom jeziku, morati ažurirati samo kod u oblaku, a ne ponovno implementirati kod na potencijalno tisućama ili milijunima IoT uređaja.

### Zadatak – izradite aplikaciju funkcija bez poslužitelja

1. Izradite aplikaciju Azure Functions pod nazivom `smart-timer-trigger`i otvorite je u VS Codeu

1. Dodajte HTTP okidač u ovu aplikaciju pod nazivom `speech-trigger` sljedećom naredbom iz terminala u VS Codeu:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Time će se stvoriti HTTP okidač pod nazivom `text-to-timer`.

1. Testirajte HTTP okidač pokretanjem aplikacije funkcija. Kad se pokrene, krajnja točka bit će navedena u izlazu:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Testirajte ga tako da otvorite [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL u pregledniku.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Zadatak – upotrijebite model za razumijevanje jezika

1. SDK za LUIS dostupan je putem paketa Pip. Dodajte sljedeći redak u datoteku `requirements.txt` da biste dodali ovisnost o ovom paketu:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Provjerite je li virtualno okruženje aktivirano u terminalu VS Codea pa pokrenite sljedeću naredbu za instalaciju paketa Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Ako dobijete pogreške, možda ćete morati nadograditi pip sljedećom naredbom:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Dodajte nove unose u datoteku `local.settings.json` za svoj LUIS API ključ, URL krajnje točke i ID aplikacije iz kartice **UPRAVLJANJE** portala LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Zamijenite `<endpoint url>` URL-om krajnje točke iz odjeljka *Azure resursi* na kartici **UPRAVLJANJE** . To će biti `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Dodajte sljedeće uvoze u datoteku `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Time se uvoze neke sistemske biblioteke, kao i biblioteke za interakciju s LUIS-om.

1. Izbrišite sadržaj metode `main` i dodajte sljedeći kod:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Time se učitavaju vrijednosti koje ste dodali u datoteku `local.settings.json` za svoju aplikaciju LUIS, stvara se objekt vjerodajnica s vašim API ključem, a zatim objekt klijenta LUIS za interakciju s vašom aplikacijom LUIS.

1. Ovaj će se HTTP okidač pozivati uz tekst koji treba razumjeti, proslijeđen kao JSON, pri čemu se tekst nalazi u svojstvu nazvanom `text`. Sljedeći kod izdvaja vrijednost iz tijela HTTP zahtjeva i bilježi je na konzolu. Dodajte ovaj kod u funkciju `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Od LUIS-a se zatražuju predviđanja slanjem zahtjeva za predviđanje – JSON dokumenta koji sadrži tekst za predviđanje. Izradite ga sljedećim kodom:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Taj se zahtjev zatim može poslati LUIS-u pomoću probnog mjesta na koje je objavljena vaša aplikacija:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Odgovor s predviđanjem sadrži najvažniju namjeru – namjeru s najvećom ocjenom predviđanja – zajedno s entitetima. Ako je najvažnija namjera `set timer`, entiteti se mogu pročitati kako bi se utvrdilo vrijeme potrebno za mjerač vremena:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Polje `number` bit će niz brojeva. Primjerice, ako ste rekli *"Postavi mjerač vremena na četiri minute i 17 sekundi."*, tada će polje `number` sadržavati 2 cijela broja – 4 i 17.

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

    Ovaj kod također definira ukupan broj sekundi za mjerač vremena. Ta će se vrijednost popuniti vrijednostima iz entiteta.

1. Entiteti nisu povezani, ali možemo iznijeti neke pretpostavke o njima. Pojavljivat će se redoslijedom kojim su izgovoreni, pa se prema položaju u polju može odrediti koji broj odgovara kojoj jedinici vremena. Primjerice:

    * *"Postavi mjerač vremena na 30 sekundi"* – sadržavat će jedan broj, `30`i jednu jedinicu vremena, `second` pa će se jedini broj podudarati s jedinom jedinicom vremena.
    * *"Postavi mjerač vremena na 2 minute i 30 sekundi"* – sadržavat će dva broja, `2` i `30`, te dvije jedinice vremena, `minute` i `second` pa će se prvi broj odnositi na prvu jedinicu vremena (2 minute), a drugi broj na drugu jedinicu vremena (30 sekundi).

    Sljedeći kod dohvaća broj stavki u brojčanim entitetima i upotrebljava ga za izdvajanje prve stavke iz svakog polja, zatim druge i tako dalje. Dodajte ga unutar bloka `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Za izraz *"Postavi mjerač vremena na četiri minute i 17 sekundi."*, ova će se petlja izvršiti dvaput i dati sljedeće vrijednosti:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Unutar ove petlje upotrijebite broj i jedinicu vremena za izračun ukupnog vremena mjerača vremena: dodajte 60 sekundi za svaku minutu i broj sekundi za sekunde.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Izvan ove petlje kroz entitete zabilježite ukupno vrijeme mjerača vremena:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Broj sekundi treba vratiti iz funkcije kao HTTP odgovor. Na kraju bloka `if` dodajte sljedeće:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Ovaj kod stvara sadržaj koji sadrži ukupan broj sekundi za mjerač vremena, pretvara ga u JSON niz i vraća ga kao HTTP rezultat sa statusnim kodom 200, što znači da je poziv uspio.

1. Na kraju, izvan bloka `if` obradite slučaj kada namjera nije prepoznata tako da vratite kod pogreške:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 je statusni kod za *nije pronađeno*.

1. Pokrenite aplikaciju funkcija i isprobajte je pomoću curl-a.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Zamijenite `<text>` tekstom svojeg zahtjeva, primjerice `set a 2 minutes 27 second timer`.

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

    Poziv curl vratit će sljedeće:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Broj sekundi za mjerač vremena nalazi se u vrijednosti `"seconds"` .

> 💁 Taj kod možete pronaći u mapi [koda/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Zadatak – omogućite IoT uređaju pristup funkciji

1. Da bi vaš IoT uređaj mogao pozivati vašu REST krajnju točku, morat će znati njezin URL. Kad ste joj ranije pristupili, upotrijebili ste `localhost`, što je prečac za pristup REST krajnjim točkama na lokalnom računalu. Da biste IoT uređaju omogućili pristup, morate objaviti aplikaciju u oblaku ili dohvatiti svoju IP adresu kako biste joj mogli pristupiti lokalno.

    > ⚠️ Ako upotrebljavate Wio Terminal, lakše je lokalno pokrenuti aplikaciju funkcija jer postoje ovisnosti o bibliotekama zbog kojih aplikaciju funkcija ne možete implementirati na isti način kao prije. Pokrenite aplikaciju funkcija lokalno i pristupite joj putem IP adrese svojeg računala. Ako je želite implementirati u oblak, u kasnijoj će lekciji biti navedene informacije o tome kako to učiniti.

    * Objavite aplikaciju Functions – slijedite upute iz prethodnih lekcija za objavu aplikacije funkcija u oblaku. Nakon objave URL će biti `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, pri čemu je `<APP_NAME>` naziv vaše aplikacije funkcija. Obavezno objavite i lokalne postavke.

      Kada upotrebljavate HTTP okidače, oni su prema zadanim postavkama zaštićeni ključem aplikacije funkcija. Da biste dohvatili taj ključ, pokrenite sljedeću naredbu:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopirajte vrijednost unosa `default` iz odjeljka `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Taj ćete ključ morati dodati URL-u kao parametar upita, pa će konačni URL biti `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, pri čemu je `<APP_NAME>` naziv vaše aplikacije funkcija, a  `<FUNCTION_KEY>` vaš je zadani ključ funkcije.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Testirajte krajnju točku tako da joj pristupite pomoću alata curl.

---

## 🚀 Izazov

Postoji mnogo načina da zatražite isto, primjerice postavljanje mjerača vremena. Razmislite o različitim načinima na koje to možete učiniti i upotrijebite ih kao primjere u svojoj aplikaciji LUIS. Isprobajte ih kako biste vidjeli koliko se dobro vaš model nosi s različitim načinima postavljanja mjerača vremena.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Pregled i samostalno učenje

* Pročitajte više o LUIS-u i njegovim mogućnostima na stranici [Razumijevanje jezika (LUIS) dokumentacije na Microsoft Docsu](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Pročitajte više o razumijevanju jezika na [stranici o razumijevanju prirodnog jezika na Wikipediji](https://wikipedia.org/wiki/Natural-language_understanding)
* Više o HTTP okidačima pročitajte u [dokumentaciji za HTTP okidač u Azure Functions na Microsoft Docsu](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Zadatak

[Otkazati mjerač vremena](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->