# Razumevanje jezika

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-22.6148ea28500d9e00.webp)

> Sketchnot je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Preverjanje znanja pred predavanjem

[Preverjanje znanja pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Uvod

V prejšnji lekciji ste pretvorili govor v besedilo. Da bi lahko to uporabili za programiranje pametnega časovnika, bo morala vaša koda razumeti, kaj je bilo povedano. Lahko bi predpostavili, da bo uporabnik izgovoril točno določen stavek, na primer »Nastavi časovnik na 3 minute«, in ga razčlenili, da bi ugotovili, kako dolgo naj časovnik deluje, vendar to ni preveč prijazno do uporabnika. Če bi uporabnik rekel »Nastavi časovnik za 3 minute«, bi vi ali jaz razumeli, kaj misli, vaša koda pa ne bi. Pričakovala bi namreč točno določen stavek.

Tu nastopi razumevanje jezika: z modeli umetne inteligence razlagamo besedilo in pridobimo potrebne podrobnosti. Model lahko na primer razume tako »Nastavi časovnik na 3 minute« kot »Nastavi časovnik za 3 minute« ter ugotovi, da je treba nastaviti časovnik za 3 minute.

V tej lekciji boste spoznali modele za razumevanje jezika, kako jih ustvariti in naučiti ter kako jih uporabiti v svoji kodi.

V tej lekciji bomo obravnavali:

* [Razumevanje jezika](#language-understanding)
* [Ustvarjanje modela za razumevanje jezika](#create-a-language-understanding-model)
* [Namere in entitete](#intents-and-entities)
* [Uporaba modela za razumevanje jezika](#use-the-language-understanding-model)

## Razumevanje jezika

Ljudje že več sto tisoč let uporabljamo jezik za sporazumevanje. Sporazumevamo se z besedami, zvoki ali dejanji in razumemo povedano – tako pomen besed, zvokov ali dejanj kot tudi njihov kontekst. Prepoznamo iskrenost in sarkazem, zato imajo lahko iste besede različen pomen glede na ton našega glasu.

✅ Pomislite na nekaj pogovorov, ki ste jih nedavno imeli. Koliko delov teh pogovorov bi računalnik težko razumel, ker bi za to potreboval kontekst?

Razumevanje jezika, imenovano tudi razumevanje naravnega jezika, je del področja umetne inteligence, ki se imenuje obdelava naravnega jezika (ali NLP), in se ukvarja z bralnim razumevanjem ter poskuša razumeti podrobnosti besed ali stavkov. Če uporabljate glasovnega pomočnika, kot sta Alexa ali Siri, ste že uporabljali storitve za razumevanje jezika. To so storitve umetne inteligence, ki delujejo v ozadju in pretvorijo »Alexa, predvajaj najnovejši album Taylor Swift« v mojo hčerko, ki pleše po dnevni sobi ob svojih najljubših skladbah.

> 💁 Računalniki imajo kljub vsemu napredku še vedno dolgo pot do resničnega razumevanja besedila. Ko govorimo o računalniškem razumevanju jezika, ne mislimo na nič, kar bi bilo blizu tako napredni komunikaciji kot pri ljudeh, temveč na to, da iz besed izluščimo ključne podrobnosti.

Ljudje razumemo jezik, ne da bi o tem zares razmišljali. Če bi drugega človeka prosil, naj »predvaja najnovejši album Taylor Swift«, bi nagonsko vedel, kaj mislim. Za računalnik je to težje. Vzeti bi moral besede, pretvorjene iz govora v besedilo, in ugotoviti naslednje informacije:

* Predvajati je treba glasbo
* Glasbo izvaja Taylor Swift
* Gre za celoten album z več skladbami v določenem vrstnem redu
* Taylor Swift ima veliko albumov, zato jih je treba razvrstiti kronološko in izbrati najnovejšega

✅ Spomnite se nekaterih drugih stavkov, ki ste jih izrekli ob prošnjah, na primer pri naročanju kave ali ko ste družinskega člana prosili, naj vam nekaj poda. Poskusite jih razčleniti na informacije, ki bi jih moral računalnik izluščiti, da bi stavek razumel.

Modeli za razumevanje jezika so modeli umetne inteligence, naučeni izluščiti določene podrobnosti iz jezika, nato pa se z učenjem s prenosom naučijo izvajati določene naloge. Tako ste z majhnim naborom slik naučili model Custom Vision. Vzamete lahko model in ga nato naučite z besedilom, ki ga želite, da razume.

## Ustvarjanje modela za razumevanje jezika

![Logotip LUIS](../../../../../translated_images/sl/luis-logo.5cb4f3e88c020ee6.webp)

Modele za razumevanje jezika lahko ustvarite z orodjem LUIS, Microsoftovo storitvijo za razumevanje jezika, ki je del storitve Cognitive Services.

### Naloga – ustvarite vir za ustvarjanje

Če želite uporabljati LUIS, morate ustvariti vir za ustvarjanje.

1. Z naslednjim ukazom ustvarite vir za ustvarjanje v svoji `smart-timer` skupini virov:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju skupine virov.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > izberite drugo regijo.

    This will create a free-tier LUIS authoring resource.

### Naloga – ustvarite aplikacijo za razumevanje jezika

1. V brskalniku odprite portal LUIS na naslovu [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) in se prijavite z istim računom, ki ste ga uporabljali za Azure.

1. Sledite navodilom v pogovornem oknu, da izberete svojo naročnino Azure, nato pa izberite `smart-timer-luis-authoring` vir, ki ste ga pravkar ustvarili.

1. Na seznamu *aplikacij za pogovore* izberite **gumb »Nova aplikacija«** za ustvarjanje nove aplikacije. Novo aplikacijo poimenujte `smart-timer`in nastavite *jezikovno kulturo* na svoj jezik.

    > 💁 Na voljo je polje za vir napovedovanja. Ustvarite lahko drugi vir, namenjen samo napovedovanju, vendar brezplačni vir za ustvarjanje omogoča 1.000 napovedi na mesec, kar bi moralo zadostovati za razvoj, zato lahko to polje pustite prazno.

1. Ko ustvarite aplikacijo, preberite prikazani vodnik, da se seznanite s koraki za učenje modela za razumevanje jezika. Ko končate, vodnik zaprite.

## Namere in entitete

Razumevanje jezika temelji na *namerah* in *entitetah*. Namere označujejo, kaj želimo doseči z besedami, na primer predvajanje glasbe, nastavitev časovnika ali naročilo hrane. Entitete pa označujejo, na kaj se namera nanaša, na primer na album, trajanje časovnika ali vrsto hrane. Vsak stavek, ki ga model razlaga, mora imeti vsaj eno namero in lahko tudi eno ali več entitet.

Nekaj primerov:

| Stavek                                            | Namera           | Entitete                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| »Predvajaj najnovejši album Taylor Swift«             | *predvajanje glasbe*     | *najnovejši album Taylor Swift*         |
| »Nastavi časovnik na 3 minute«                              | *nastavitev časovnika*    | *3 minute*                                |
| »Prekliči moj časovnik«                                   | *preklic časovnika* | Brez                                       |
| »Naroči 3 velike pice z ananasom in cezarjevo solato« | *naročilo hrane*     | *3 velike pice z ananasom*, *cezarjeva solata* |

✅ Pri stavkih, ki ste se jih prej spomnili, določite namero in morebitne entitete.

Za učenje LUIS najprej določite entitete. Te so lahko vnaprej določen seznam izrazov ali pa se model nauči prepoznati na podlagi besedila. Lahko na primer določite seznam jedi, ki so na voljo na vašem meniju, in različice (ali sopomenke) za vsako besedo, na primer *jajčevec* in *melancana* kot različici za *jajčevec*. LUIS ima tudi vnaprej pripravljene entitete, ki jih lahko uporabite, na primer števila in lokacije.

Za nastavitev časovnika lahko uporabite eno entiteto, ki temelji na vnaprej pripravljeni entiteti za števila in predstavlja čas, ter drugo za enote, kot sta minuti in sekunde. Vsaka enota ima lahko več različic za ednino in množino, na primer minuta in minute.

Ko določite entitete, ustvarite namere. Model se jih nauči na podlagi vzorčnih stavkov, ki jih navedete (in so znani kot izjave). Za namero *nastavitev časovnika* lahko na primer navedete naslednje stavke:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Nato LUIS-u poveste, kateri deli teh stavkov ustrezajo entitetam:

![Stavek »nastavi časovnik za 1 minuto in 12 sekund« je razčlenjen na entitete](../../../../../translated_images/sl/sentence-as-intent-entities.301401696f992259.webp)

Stavek `set a timer for 1 minute and 12 seconds` ima namero `set timer`. Ima tudi 2 entiteti, vsako z dvema vrednostma:

|            | čas | enota   |
| ---------- | ---: | ------ |
| 1 minuta   | 1    | minuta |
| 12 sekund | 12   | sekunda |

Za učenje dobrega modela potrebujete različne vzorčne stavke, ki zajemajo številne načine, kako lahko nekdo zaprosi za isto stvar.

> 💁 Tako kot pri vsakem modelu umetne inteligence velja: več podatkov kot uporabite za učenje in natančnejši kot so ti podatki, boljši bo model.

✅ Pomislite na različne načine, kako bi lahko zaprosili za isto stvar in pričakovali, da bi vas človek razumel.

### Naloga – dodajte entitete modelu za razumevanje jezika

Za časovnik morate dodati 2 entiteti – eno za časovno enoto (minute ali sekunde), drugo pa za število minut ali sekund.

Navodila za uporabo portala LUIS najdete v dokumentaciji [Hiter začetek: ustvarite aplikacijo na portalu LUIS na spletnem mestu Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Na portalu LUIS izberite zavihek *Entitete* in dodajte vnaprej pripravljeno entiteto *število* tako, da izberete gumb **Dodaj vnaprej pripravljeno entiteto** in nato izberete *število* na seznamu.

1. Ustvarite novo entiteto za časovno enoto z gumbom **Ustvari** Entiteto poimenujte `time unit` in nastavite vrsto na *Seznam*. Dodajte vrednosti za `minute` in `second` na seznam *Normalizirane vrednosti* ter dodajte edninsko in množinsko obliko na seznam *sopomenk* Po dodajanju vsake sopomenke pritisnite `return` in jo dodajte na seznam.

    | Normalizirana vrednost | Sopomenke        |
    | ---------------- | --------------- |
    | minuta           | minuta, minute |
    | sekunda           | sekunda, sekunde |

### Naloga – dodajte namere modelom za razumevanje jezika

1. Na zavihku *Namere* izberite gumb **Ustvari** in ustvarite novo namero. Poimenujte jo `set timer`.

1. V primere vnesite različne načine nastavljanja časovnika z minutami, sekundami ter kombinacijo minut in sekund. Primeri:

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

    Izmenično uporabite števila, zapisana z besedami, in števke, da se bo model naučil obravnavati oboje.

1. Med vnašanjem posameznih primerov bo LUIS začel zaznavati entitete ter podčrtal in označil vse, ki jih najde.

    ![Primeri s števili in časovnimi enotami, ki jih je LUIS podčrtal](../../../../../translated_images/sl/luis-intent-examples.25716580b2d2723c.webp)

### Naloga – naučite in preizkusite model

1. Ko nastavite entitete in namere, lahko model naučite z gumbom **Uči** v zgornjem meniju. Izberite ta gumb in model bi se moral naučiti v nekaj sekundah. Med učenjem bo gumb zatemnjen, po koncu pa bo znova na voljo.

1. V zgornjem meniju izberite gumb **Preizkusi** in preizkusite model za razumevanje jezika. Vnesite besedilo, na primer `set a timer for 5 minutes and 4 seconds` in pritisnite tipko Enter. Stavek se bo prikazal v polju pod poljem za vnos, pod njim pa bo prikazana *najvišje uvrščena namera*, oziroma namera, ki je bila zaznana z največjo verjetnostjo. To bi morala biti `set timer`. Ime namere bo spremljala verjetnost, da je zaznana namera pravilna.

1. Izberite možnost **Preglej** za prikaz podrobne razčlenitve rezultatov. Videli boste namero z najvišjo oceno in njeno verjetnost v odstotkih ter sezname zaznanih entitet.

1. Ko končate preizkušanje, zaprite podokno *Preizkusi* .

### Naloga – objavite model

Če želite ta model uporabljati v kodi, ga morate objaviti. Pri objavi iz LUIS-a lahko izberete bodisi pripravljalno okolje za preizkušanje bodisi produkcijsko okolje za popolno izdajo. Za to lekcijo zadostuje pripravljalno okolje.

1. Na portalu LUIS izberite gumb **Objavi** v zgornjem meniju.

1. Prepričajte se, da je izbrano *pripravljalno mesto* , nato pa izberite **Končano**. Ko bo aplikacija objavljena, boste prejeli obvestilo.

1. To lahko preizkusite z orodjem curl. Za sestavo ukaza curl potrebujete tri vrednosti: končno točko, ID aplikacije (ID aplikacije) in ključ API-ja. Do njih lahko dostopate na zavihku **UPRAVLJANJE** , ki ga lahko izberete v zgornjem meniju.

    1. V razdelku *Nastavitve* kopirajte ID aplikacije

    1. V razdelku *Viri Azure* izberite *Vir za ustvarjanje*, ter kopirajte *Primarni ključ* in *URL končne točke*

1. V ukazni poziv ali terminal vnesite naslednji ukaz curl:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Zamenjajte `<endpoint url>` z URL-jem končne točke iz razdelka *Viri Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Izhod tega klica bo dokument JSON s podrobnostmi o poizvedbi, najvišji nameri in seznamu entitet, razvrščenih po vrsti.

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

    Zgornji JSON je rezultat poizvedbe z `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Uporaba modela za razumevanje jezika

Ko je model LUIS objavljen, ga lahko kličete iz kode. V prejšnjih lekcijah ste za komunikacijo s storitvami v oblaku uporabljali IoT Hub, ki je pošiljal telemetrijo in poslušal ukaze. Ta način je zelo asinhron – ko pošljete telemetrijo, vaša koda ne čaka na odgovor, če pa storitev v oblaku ne deluje, tega ne boste vedeli.

Pri pametnem časovniku želimo takojšen odgovor, da lahko uporabniku povemo, da je časovnik nastavljen, ali ga opozorimo, da storitve v oblaku niso na voljo. Zato bo naša naprava IoT neposredno poklicala spletno končno točko, namesto da bi se zanašala na IoT Hub.

Namesto da bi iz naprave IoT klicali LUIS, lahko uporabite brezstrežniško kodo z drugo vrsto sprožilca – sprožilcem HTTP. Ta vaši aplikaciji funkcij omogoča poslušanje zahtev REST in odgovarjanje nanje. Ta funkcija bo končna točka REST, ki jo lahko pokliče vaša naprava.

> 💁 Čeprav lahko LUIS pokličete neposredno iz naprave IoT, je bolje uporabiti nekaj, kot je brezstrežniška koda. Tako boste morali ob spremembi aplikacije LUIS, ki jo kličete – na primer ko naučite boljši model ali model v drugem jeziku – posodobiti samo kodo v oblaku, ne pa znova namestiti kode v morebitne tisoče ali milijone naprav IoT.

### Naloga – ustvarite aplikacijo brezstrežniških funkcij

1. Ustvarite aplikacijo Azure Functions z imenom `smart-timer-trigger`, in jo odprite v VS Code

1. Tej aplikaciji dodajte sprožilec HTTP z imenom `speech-trigger` z naslednjim ukazom v terminalu VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    S tem boste ustvarili sprožilec HTTP z imenom `text-to-timer`.

1. Preizkusite sprožilec HTTP tako, da zaženete aplikacijo funkcij. Ko se zažene, bo končna točka prikazana v izhodu:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    To preizkusite tako, da odprete [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL v brskalniku.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Naloga – uporaba modela za razumevanje jezika

1. SDK za LUIS je na voljo v paketu Pip. V datoteko dodajte naslednjo vrstico `requirements.txt` za dodajanje odvisnosti od tega paketa:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Prepričajte se, da je v terminalu VS Code aktivirano navidezno okolje, nato pa zaženite naslednji ukaz za namestitev paketov Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Če se prikažejo napake, boste morda morali nadgraditi pip z naslednjim ukazom:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Dodajte nove vnose v datoteko `local.settings.json` za ključ API LUIS, URL končne točke in ID aplikacije iz zavihka **MANAGE** portala LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Zamenjajte `<endpoint url>` z URL-jem končne točke iz razdelka *Azure Resources* na zavihku **MANAGE** . To bo `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. V datoteko dodajte naslednje uvoze `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    S tem uvozite nekatere sistemske knjižnice in knjižnice za interakcijo z LUIS.

1. Izbrišite vsebino metode `main` in dodajte naslednjo kodo:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    S tem naložite vrednosti, ki ste jih dodali v datoteko `local.settings.json` za aplikacijo LUIS, ustvarite objekt poverilnic s ključem API in nato ustvarite odjemalski objekt LUIS za interakcijo z aplikacijo LUIS.

1. Ta sprožilec HTTP bo poklican z besedilom za razumevanje, posredovanim kot JSON, pri čemer bo besedilo v lastnosti z imenom `text`. Naslednja koda izvleče vrednost iz telesa zahteve HTTP in jo zabeleži v konzolo. To kodo dodajte v `main` funkcijo:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Napovedi se od LUIS zahtevajo s pošiljanjem zahteve za napoved – dokumenta JSON z besedilom za napovedovanje. Ustvarite ga z naslednjo kodo:

    ```python
    prediction_request = { 'query' : text }
    ```

1. To zahtevo lahko nato pošljete v LUIS z uporabo preskusnega mesta, na katerega je bila objavljena vaša aplikacija:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Odgovor z napovedjo vsebuje najvišjo namero – namero z najvišjo oceno napovedi – skupaj z entitetami. Če je najvišja namera `set timer`, lahko iz entitet preberete čas, potreben za časovnik:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entitete `number` bodo polje števil. Na primer, če rečete *"Set a four minute 17 second timer."*, , bo `number` polje vsebovalo 2 celi števili – 4 in 17.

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

    Ta koda določa tudi skupno trajanje časovnika v sekundah. To se bo izračunalo iz vrednosti entitet.

1. Entitete niso povezane, lahko pa podamo nekaj predpostavk o njih. Pojavile se bodo v vrstnem redu, v katerem so bile izgovorjene, zato lahko položaj v polju uporabimo za določitev, katero število ustreza kateri časovni enoti. Na primer:

    * *"Set a 30 second timer"* – to bo vsebovalo eno število, `30`in eno časovno enoto, `second` zato bo eno samo število ustrezalo eni sami časovni enoti.
    * *"Set a 2 minute and 30 second timer"* – to bo vsebovalo dve števili, `2` in `30`, ter dve časovni enoti, `minute` in `second` , zato bo prvo število ustrezalo prvi časovni enoti (2 minuti), drugo število pa drugi časovni enoti (30 sekund).

    Naslednja koda pridobi število elementov v številskih entitetah in ga uporabi za izvlečenje prvega elementa iz vsakega polja, nato drugega in tako naprej. Dodajte jo znotraj bloka `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Za *"Set a four minute 17 second timer."*, se bo zanka izvedla dvakrat, kar bo dalo naslednje vrednosti:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. V tej zanki uporabite število in časovno enoto za izračun skupnega trajanja časovnika, tako da za vsako minuto prištejete 60 sekund, za sekunde pa ustrezno število sekund.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Zunaj te zanke čez entitete zabeležite skupno trajanje časovnika:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Število sekund je treba vrniti iz funkcije kot odgovor HTTP. Na koncu bloka `if` dodajte naslednje:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Ta koda ustvari koristni tovor s skupnim številom sekund za časovnik, ga pretvori v niz JSON in vrne kot rezultat HTTP s kodo stanja 200, kar pomeni, da je bil klic uspešen.

1. Nazadnje zunaj bloka `if` obravnavajte primer, ko namera ni bila prepoznana, tako da vrnete kodo napake:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 je koda stanja za *ni bilo mogoče najti*.

1. Zaženite aplikacijo funkcij in jo preizkusite s curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Zamenjajte `<text>` z besedilom zahteve, na primer `set a 2 minutes 27 second timer`.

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

    Klic curl bo vrnil naslednje:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Število sekund za časovnik je v vrednosti `"seconds"` .

> 💁 To kodo najdete v mapi [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Naloga – omogočite dostop do funkcije iz naprave IoT

1. Da bo naprava IoT lahko klicala vašo končno točko REST, mora poznati njen URL. Ko ste do nje dostopali prej, ste uporabili `localhost`, kar je bližnjica za dostop do končnih točk REST v lokalnem računalniku. Če želite napravi IoT omogočiti dostop, morate funkcijo objaviti v oblaku ali pridobiti svoj naslov IP, da do nje dostopate lokalno.

    > ⚠️ Če uporabljate Wio Terminal, je lažje zagnati aplikacijo funkcij lokalno, saj je odvisna od knjižnic, zaradi katerih aplikacije funkcij ne morete namestiti na enak način kot prej. Zaženite aplikacijo funkcij lokalno in do nje dostopajte prek naslova IP svojega računalnika. Če jo želite objaviti v oblaku, bodo v poznejši lekciji na voljo navodila za to.

    * Objavite aplikacijo Functions – upoštevajte navodila iz prejšnjih lekcij za objavo aplikacije funkcij v oblaku. Po objavi bo URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, kjer je `<APP_NAME>` ime vaše aplikacije funkcij. Ne pozabite objaviti tudi lokalnih nastavitev.

      Pri uporabi sprožilcev HTTP so ti privzeto zaščiteni s ključem aplikacije funkcij. Ta ključ pridobite z naslednjim ukazom:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Kopirajte vrednost vnosa `default` iz razdelka `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Ta ključ je treba dodati URL-ju kot parameter poizvedbe, zato bo končni URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, kjer je `<APP_NAME>` ime vaše aplikacije funkcij,  `<FUNCTION_KEY>` pa vaš privzeti ključ funkcije.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Preizkusite končno točko tako, da do nje dostopate s curl.

---

## 🚀 Izziv

Za isto stvar, na primer nastavitev časovnika, lahko podate zahtevo na veliko načinov. Razmislite o različnih načinih in jih uporabite kot primere v svoji aplikaciji LUIS. Preizkusite jih in preverite, kako dobro se vaš model spopade z različnimi načini zahtevanja časovnika.

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Ponovitev in samostojno učenje

* Več o LUIS-u in njegovih zmogljivostih preberite na [Razumevanje jezika (LUIS) strani z dokumentacijo v Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Več o razumevanju jezika preberite na [strani o razumevanju naravnega jezika na Wikipediji](https://wikipedia.org/wiki/Natural-language_understanding)
* Več o sprožilnikih HTTP preberite v [dokumentaciji sprožilnika HTTP za Azure Functions v Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Naloga

[Prekliči časovnik](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->