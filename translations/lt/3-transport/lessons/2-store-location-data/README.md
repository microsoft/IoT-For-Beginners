# Vietos duomenų saugojimas

![Šios pamokos apžvalga sketchnote formatu](../../../../../translated_images/lt/lesson-12.ca7f53039712a3ec.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę versiją.

## Testas prieš paskaitą

[Testas prieš paskaitą](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Įvadas

Praeitoje pamokoje sužinojote, kaip GPS jutikliu rinkti vietos duomenis. Norint šiuos duomenis panaudoti maistu pakrauto sunkvežimio vietai ir jo maršrutui vizualizuoti, juos reikia nusiųsti į debesyje veikiančią IoT paslaugą ir kur nors saugoti.

Šioje pamokoje sužinosite apie įvairius IoT duomenų saugojimo būdus ir išmoksite serverless kodu saugoti duomenis iš savo IoT paslaugos.

Šioje pamokoje aptarsime:

* [Struktūrizuotus ir nestruktūrizuotus duomenis](#structured-and-unstructured-data)
* [GPS duomenų siuntimą į IoT Hub](#send-gps-data-to-an-iot-hub)
* [Karštuosius, šiltuosius ir šaltuosius duomenų srautus](#hot-warm-and-cold-paths)
* [GPS įvykių apdorojimą naudojant serverless kodą](#handle-gps-events-using-serverless-code)
* [Azure Storage paskyras](#azure-storage-accounts)
* [Serverless kodo prijungimą prie saugyklos](#connect-your-serverless-code-to-storage)

## Struktūrizuoti ir nestruktūrizuoti duomenys

Kompiuterinės sistemos apdoroja duomenis, kurie būna įvairiausių formų ir dydžių. Tai gali būti pavieniai skaičiai, dideli tekstų kiekiai, vaizdo įrašai ir vaizdai, taip pat IoT duomenys. Duomenis paprastai galima suskirstyti į dvi kategorijas: *struktūrizuotus* duomenis ir *nestruktūrizuotus* duomenis.

* **Struktūrizuoti duomenys** – tai duomenys, kurių struktūra yra aiškiai apibrėžta, nekinta ir paprastai atitinka susijusių duomenų lenteles. Pavyzdžiui, asmens duomenys: vardas, gimimo data ir adresas.

* **Nestruktūrizuoti duomenys** – tai duomenys, neturintys aiškiai apibrėžtos, nekintančios struktūros, įskaitant duomenis, kurių struktūra gali dažnai keistis. Pavyzdžiui, dokumentai, tokie kaip tekstiniai dokumentai ar skaičiuoklės.

✅ Pasidomėkite: ar galite sugalvoti kitų struktūrizuotų ir nestruktūrizuotų duomenų pavyzdžių?

> 💁 Taip pat yra pusiau struktūrizuotų duomenų: jie yra struktūrizuoti, tačiau netelpa į fiksuotas duomenų lenteles

IoT duomenys paprastai laikomi nestruktūrizuotais duomenimis.

Įsivaizduokite, kad didelio komercinio ūkio transporto priemonių parke diegiate IoT įrenginius. Galbūt norėsite skirtingų tipų transporto priemonėse naudoti skirtingus įrenginius. Pavyzdžiui:

* Ūkio transporto priemonėse, pavyzdžiui, traktoriuose, norėsite naudoti GPS duomenis, kad įsitikintumėte, jog jie dirba tinkamuose laukuose
* Maistą į sandėlius vežančiuose sunkvežimiuose norėsite naudoti GPS duomenis, taip pat greičio ir pagreičio duomenis, kad įsitikintumėte, jog vairuotojas vairuoja saugiai, taip pat vairuotojo tapatybės ir darbo pradžios/bei pabaigos duomenis, kad būtų užtikrinta, jog vairuotojas laikosi vietos darbo laiko įstatymų
* Šaldytuvuose sunkvežimiuose taip pat norėsite naudoti temperatūros duomenis, kad įsitikintumėte, jog maistas kelionėje per daug neįšyla ir neatšąla bei nesugenda

Šie duomenys gali nuolat keistis. Pavyzdžiui, jei IoT įrenginys yra sunkvežimio kabinoje, jo siunčiami duomenys gali keistis priklausomai nuo priekabos, pavyzdžiui, temperatūros duomenys siunčiami tik tada, kai naudojama šaldoma priekaba.

✅ Kokie kiti IoT duomenys galėtų būti renkami? Pagalvokite, kokius krovinius gali vežti sunkvežimiai, taip pat apie priežiūros duomenis.

Šie duomenys skiriasi priklausomai nuo transporto priemonės, tačiau visi jie siunčiami tai pačiai IoT paslaugai apdoroti. IoT paslauga turi gebėti apdoroti šiuos nestruktūrizuotus duomenis ir saugoti juos taip, kad juos būtų galima ieškoti ar analizuoti, kartu palaikant skirtingas jų struktūras.

### SQL ir NoSQL saugyklos

Duomenų bazės – tai paslaugos, leidžiančios saugoti duomenis ir vykdyti jų užklausas. Duomenų bazės būna dviejų tipų: SQL ir NoSQL

#### SQL duomenų bazės

Pirmosios duomenų bazės buvo reliacinės duomenų bazių valdymo sistemos (RDBMS), arba reliacinės duomenų bazės. Jos taip pat vadinamos SQL duomenų bazėmis pagal struktūrizuotų užklausų kalbą (SQL) naudojamą sąveikauti su jomis – įtraukti, pašalinti, atnaujinti ar ieškoti duomenų. Šios duomenų bazės turi schemą – aiškiai apibrėžtą duomenų lentelių rinkinį, panašų į skaičiuoklę. Kiekvienoje lentelėje yra keli pavadinti stulpeliai. Įterpdami duomenis, įtraukiate eilutę į lentelę ir įrašote reikšmes į kiekvieną stulpelį. Taip duomenų struktūra išlieka labai griežta, nors stulpelius galima palikti tuščius. Jei norite įtraukti naują stulpelį, tai turite padaryti duomenų bazėje ir užpildyti esamų eilučių reikšmes. Šios duomenų bazės yra reliacinės, nes viena lentelė gali būti susieta su kita.

![Reliacinė duomenų bazė, kurioje lentelės User ID susietas su lentelės purchases stulpeliu user ID, o lentelės products ID susietas su lentelės purchases stulpeliu product ID](../../../../../translated_images/lt/sql-database.be160f12bfccefd3.webp)

Pavyzdžiui, jei lentelėje saugotumėte asmens duomenis, kiekvienam asmeniui turėtumėte priskirti tam tikrą unikalų vidinį ID, kuris naudojamas eilutėje, kurioje saugomas asmens vardas ir adresas. Jei norėtumėte kitoje lentelėje saugoti kitą informaciją apie tą asmenį, pavyzdžiui, jo pirkinius, naujoje lentelėje turėtumėte vieną stulpelį to asmens ID. Ieškodami asmens, pagal jo ID galėtumėte vienoje lentelėje rasti jo asmens duomenis, o kitoje – pirkinius.

SQL duomenų bazės puikiai tinka struktūrizuotiems duomenims saugoti ir tais atvejais, kai norite užtikrinti, kad duomenys atitiktų jūsų schemą.

✅ Jei dar nesate naudoję SQL, skirkite akimirką ir pasiskaitykite apie tai [SQL puslapyje Vikipedijoje](https://wikipedia.org/wiki/SQL).

Žinomos SQL duomenų bazės: Microsoft SQL Server, MySQL ir PostgreSQL.

✅ Pasidomėkite: paskaitykite apie kai kurias iš šių SQL duomenų bazių ir jų galimybes.

#### NoSQL duomenų bazė

NoSQL duomenų bazės taip vadinamos todėl, kad neturi tokios griežtos struktūros kaip SQL duomenų bazės. Jos dar vadinamos dokumentų duomenų bazėmis, nes jose galima saugoti nestruktūrizuotus duomenis, pavyzdžiui, dokumentus.

> 💁 Nepaisant pavadinimo, kai kuriose NoSQL duomenų bazėse duomenų užklausoms vykdyti galima naudoti SQL.

![Dokumentai aplankuose NoSQL duomenų bazėje](../../../../../translated_images/lt/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL duomenų bazės neturi iš anksto nustatytos schemos, kuri ribotų duomenų saugojimo būdą. Vietoj to jose galima įterpti bet kokius nestruktūrizuotus duomenis, paprastai naudojant JSON dokumentus. Šiuos dokumentus galima tvarkyti aplankuose, panašiai kaip failus kompiuteryje. Skirtinguose dokumentuose gali būti skirtingų laukų. Pavyzdžiui, jei saugotumėte IoT duomenis iš ūkio transporto priemonių, kai kuriuose dokumentuose galėtų būti akselerometro ir greičio duomenų laukai, o kituose – priekabos temperatūros laukai. Jei pridėtumėte naujo tipo sunkvežimį, pavyzdžiui, su įmontuotomis svarstyklėmis vežamų produktų svoriui matuoti, IoT įrenginys galėtų įtraukti šį naują lauką, ir jį būtų galima saugoti neatliekant jokių duomenų bazės pakeitimų.

Žinomos NoSQL duomenų bazės: Azure CosmosDB, MongoDB ir CouchDB.

✅ Pasidomėkite: paskaitykite apie kai kurias iš šių NoSQL duomenų bazių ir jų galimybes.

Šioje pamokoje IoT duomenims saugoti naudosite NoSQL saugyklą.

## GPS duomenų siuntimas į IoT Hub

Praeitoje pamokoje rinkote GPS duomenis iš prie IoT įrenginio prijungto GPS jutiklio. Norint šiuos IoT duomenis saugoti debesyje, reikia nusiųsti juos į IoT paslaugą. Kaip ir anksčiau, naudosite Azure IoT Hub – tą pačią debesijos IoT paslaugą, kurią naudojote ankstesniame projekte.

![GPS telemetrijos siuntimas iš IoT įrenginio į IoT Hub](../../../../../translated_images/lt/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Užduotis – siųsti GPS duomenis į IoT Hub

1. Naudodami nemokamą planą sukurkite naują IoT Hub.

    > ⚠️ Jei reikia, galite pasinaudoti [instrukcijomis, kaip sukurti IoT Hub 2 projekto 4 pamokoje](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Nepamirškite sukurti naujos išteklių grupės. Pavadinkite naują išteklių grupę `gps-sensor`, o naujajam IoT Hub suteikite unikalų pavadinimą, pagrįstą `gps-sensor`, pavyzdžiui, `gps-sensor-<your name>`.

    > 💁 Jei iš ankstesnio projekto vis dar turite IoT Hub, galite jį naudoti pakartotinai. Kurdami kitas paslaugas nepamirškite naudoti šio IoT Hub pavadinimo ir išteklių grupės, kurioje jis yra.

1. Pridėkite naują įrenginį prie IoT Hub. Pavadinkite jį `gps-sensor`. Gaukite įrenginio ryšio eilutę.

1. Atnaujinkite įrenginio kodą, kad GPS duomenys būtų siunčiami į naują IoT Hub, naudojant ankstesniame žingsnyje gautą įrenginio ryšio eilutę.

    > ⚠️ Jei reikia, galite pasinaudoti [instrukcijomis, kaip prijungti įrenginį prie IoT iš 2 projekto 4 pamokos](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. GPS duomenis siųskite JSON formatu, kaip nurodyta toliau:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Siųskite GPS duomenis kas minutę, kad neišnaudotumėte dienos pranešimų limito.

Jei naudojate Wio Terminal, nepamirškite pridėti visų reikiamų bibliotekų ir nustatyti laiką naudojant NTP serverį. Prieš siunčiant GPS vietą jūsų kodas taip pat turi užtikrinti, kad iš nuosekliojo prievado būtų nuskaityti visi duomenys. Tam naudokite esamą ankstesnės pamokos kodą. JSON dokumentui sudaryti naudokite šį kodą:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Jei naudojate virtualų IoT įrenginį, nepamirškite virtualioje aplinkoje įdiegti visų reikiamų bibliotekų.

Tiek Raspberry Pi, tiek virtualiam IoT įrenginiui naudokite esamą ankstesnės pamokos kodą platumos ir ilgumos reikšmėms gauti, tada toliau pateiktu kodu išsiųskite jas tinkamu JSON formatu:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Šį kodą rasite aplanke [kodas/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [kodas/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) arba [kodas/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Paleiskite įrenginio kodą ir įsitikinkite, kad pranešimai siunčiami į IoT Hub, naudodami `az iot hub monitor-events` CLI komandą.

## Karštieji, šiltieji ir šaltieji duomenų srautai

Iš IoT įrenginio į debesį siunčiami duomenys ne visada apdorojami realiuoju laiku. Kai kuriuos duomenis reikia apdoroti realiuoju laiku, kitus galima apdoroti po trumpo laiko, o dar kitus – gerokai vėliau. Duomenų srautai, nukreipiami į skirtingas paslaugas ir apdorojami skirtingu laiku, vadinami karštaisiais, šiltaisiais ir šaltaisiais srautais.

### Karštasis srautas

Karštasis srautas – tai duomenys, kuriuos reikia apdoroti realiuoju laiku arba beveik realiuoju laiku. Karštojo srauto duomenys naudojami įspėjimams, pavyzdžiui, pranešti, kad transporto priemonė artėja prie bazės arba kad temperatūra šaldytuve sunkvežimyje yra per aukšta.

Norėdamas naudoti karštojo srauto duomenis, jūsų kodas reaguotų į įvykius iškart, kai tik juos gauna debesijos paslaugos.

### Šiltasis srautas

Šiltasis srautas – tai duomenys, kuriuos galima apdoroti praėjus šiek tiek laiko nuo jų gavimo, pavyzdžiui, ataskaitoms ar trumpalaikei analizei. Šiltojo srauto duomenis naudotumėte kasdienėms transporto priemonių ridos ataskaitoms rengti pagal praėjusią dieną surinktus duomenis.

Gauti šiltojo srauto duomenys saugomi debesijos paslaugoje esančioje saugykloje, kurią galima greitai pasiekti.

### Šaltasis srautas

Šaltasis srautas apima istorinius duomenis, kurie saugomi ilgą laiką ir apdorojami tada, kai prireikia. Pavyzdžiui, šaltąjį srautą galėtumėte naudoti metinėms transporto priemonių ridos ataskaitoms sudaryti arba maršrutams analizuoti ir optimaliam maršrutui, padedančiam sumažinti degalų sąnaudas, rasti.

Šaltojo srauto duomenys saugomi duomenų saugyklose – duomenų bazėse, skirtose dideliems nekintančių duomenų kiekiams saugoti ir greitai bei lengvai užklausoms vykdyti. Paprastai debesijos programoje turėtumėte suplanuotą užduotį, kuri kasdien, kas savaitę ar kas mėnesį perkeltų duomenis iš šiltojo srauto saugyklos į duomenų saugyklą.

✅ Pagalvokite apie duomenis, kuriuos iki šiol rinkote šiose pamokose. Ar tai karštojo, šiltojo, ar šaltojo srauto duomenys?

## GPS įvykių apdorojimas naudojant serverless kodą

Kai duomenys pradeda plūsti į IoT Hub, galite parašyti serverless kodą, kuris klausytų įvykių, publikuojamų su Event Hub suderinamame galiniame taške. Tai šiltasis srautas – šie duomenys bus saugomi ir naudojami kitoje pamokoje maršruto ataskaitai rengti.

![GPS telemetrijos siuntimas iš IoT įrenginio į IoT Hub, o tada į Azure Functions naudojant Event Hub aktyviklį](../../../../../translated_images/lt/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Užduotis – apdoroti GPS įvykius naudojant serverless kodą

1. Naudodami Azure Functions CLI sukurkite Azure Functions programą. Pasirinkite Python vykdymo aplinką ir sukurkite ją aplanke, pavadintame `gps-trigger`, o tą patį pavadinimą naudokite ir Functions App projekto pavadinimui. Būtinai sukurkite virtualiąją aplinką, kurią naudosite.

    > ⚠️ Jei reikia, galite pasinaudoti [instrukcijomis, kaip sukurti Azure Functions projektą 2 projekto 5 pamokoje](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Pridėkite IoT Hub įvykių aktyviklį, kuris naudoja su IoT Hub suderinamą Event Hub galinį tašką.

    > ⚠️ Jei reikia, galite pasinaudoti [instrukcijomis, kaip sukurti IoT Hub įvykių aktyviklį 2 projekto 5 pamokoje](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Su Event Hub suderinamo galinio taško ryšio eilutę nustatykite faile `local.settings.json` , o šio įrašo raktą naudokite faile `function.json` .

1. Naudokite Azurite programą kaip vietinės saugyklos emuliatorių

1. Paleiskite savo Functions programą ir įsitikinkite, kad ji gauna įvykius iš GPS įrenginio. Patikrinkite, ar IoT įrenginys taip pat veikia ir siunčia GPS duomenis.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage paskyros

![Azure Storage logotipas](../../../../../translated_images/lt/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage paskyros – bendrosios paskirties saugyklos paslauga, kurioje duomenis galima saugoti įvairiais būdais. Duomenis galite saugoti kaip objektus, eilėse, lentelėse arba kaip failus – ir visa tai vienu metu.

### Objektų saugykla

Žodis *Blob* reiškia dvejetainius didelius objektus, tačiau dabar šiuo terminu vadinami bet kokie nestruktūrizuoti duomenys. Objektų saugykloje galite saugoti bet kokius duomenis – nuo JSON dokumentų su IoT duomenimis iki vaizdų ir filmų failų. Objektų saugykloje naudojamos *konteineriai*, – pavadinti segmentai, kuriuose galima saugoti duomenis, panašiai kaip reliacinės duomenų bazės lentelėse. Šiuose konteineriuose gali būti vienas ar daugiau aplankų objektams saugoti, o kiekviename aplanke gali būti kitų aplankų, kaip ir failai saugomi kompiuterio standžiajame diske.

Šioje pamokoje objektų saugyklą naudosite IoT duomenims saugoti.

✅ Pasidomėkite: paskaitykite apie [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Lentelių saugykla

Lentelių saugykloje galima saugoti pusiau struktūrizuotus duomenis. Iš tikrųjų lentelių saugykla yra NoSQL duomenų bazė, todėl nereikia iš anksto apibrėžti lentelių rinkinio. Tačiau ji skirta duomenims saugoti vienoje ar keliose lentelėse, o kiekvieną eilutę apibrėžia unikalūs raktai.

✅ Pasidomėkite: paskaitykite apie [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Eilių saugykla

Eilių saugykloje eilėje galima laikyti iki 64 KB dydžio pranešimus. Pranešimus galite įtraukti į eilės galą, o skaityti – iš pradžios. Pranešimai eilėse saugomi neribotą laiką, kol yra laisvos vietos, todėl juos galima laikyti ilgai ir nuskaityti, kai prireikia. Pavyzdžiui, jei norėtumėte kas mėnesį vykdyti GPS duomenų apdorojimo užduotį, galėtumėte visą mėnesį kasdien įtraukti duomenis į eilę, o mėnesio pabaigoje apdoroti visus eilėje esančius pranešimus.

✅ Pasidomėkite: paskaitykite apie [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Failų saugykla

Failų saugykla – tai failų saugojimas debesyje, prie kurio bet kokios programos ar įrenginiai gali prisijungti naudodami pramonės standartus atitinkančius protokolus. Failus galite įrašyti į failų saugyklą, o tada prijungti ją kaip diską prie savo PC arba Mac.

✅ Pasidomėkite: paskaitykite apie [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Prijunkite savo kodą be serverio prie saugyklos

Dabar jūsų funkcijų programai reikia prisijungti prie objektų saugyklos, kad būtų galima saugoti pranešimus iš IoT Hub. Tai galima atlikti dviem būdais:

* Funkcijos kode prisijungti prie objektų saugyklos naudojant objektų saugyklos Python SDK ir įrašyti duomenis kaip objektus
* Naudoti išvesties funkcijos susiejimą, kad funkcijos grąžinama reikšmė būtų susieta su objektų saugykla ir objektas būtų išsaugotas automatiškai

Šioje pamokoje naudositės Python SDK ir sužinosite, kaip dirbti su objektų saugykla.

![GPS telemetrijos siuntimas iš IoT įrenginio į IoT Hub, tada per įvykių telkinio aktyviklį į Azure Functions, o vėliau – išsaugojimas objektų saugykloje](../../../../../translated_images/lt/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Duomenys bus išsaugoti kaip JSON objektas tokiu formatu:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Užduotis – prijunkite savo kodą be serverio prie saugyklos

1. Sukurkite Azure Storage paskyrą. Pavadinkite ją, pavyzdžiui, `gps<your name>`.

    > ⚠️ Jei reikia, žr. [projekto 2 pamokos 5 instrukcijas, kaip sukurti saugyklos paskyrą](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  .

    Jei dar turite ankstesniame projekte sukurtą saugyklos paskyrą, galite ją naudoti iš naujo.

    > 💁 Tą pačią saugyklos paskyrą galėsite naudoti ir vėliau šioje pamokoje diegdami Azure Functions programą.

1. Vykdykite šią komandą, kad gautumėte saugyklos paskyros ryšio eilutę:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Pakeiskite `<storage_name>` ankstesniame veiksme sukurtos saugyklos paskyros pavadinimu.

1. Įtraukite naują įrašą į `local.settings.json` failą, skirtą saugyklos paskyros ryšio eilutei, naudodami ankstesniame veiksme gautą reikšmę. Pavadinkite jį `STORAGE_CONNECTION_STRING`

1. Įtraukite toliau pateiktą informaciją į `requirements.txt` failą, kad įdiegtumėte Azure Storage Pip paketus:

    ```sh
    azure-storage-blob
    ```

    Įdiekite paketus iš šio failo savo virtualiojoje aplinkoje.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Faile `__init__.py` skirtame `iot-hub-trigger`, pridėkite šiuos importavimo sakinius:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Modulis `json` bus naudojamas JSON duomenims skaityti ir įrašyti, modulis `os` bus naudojamas ryšio eilutei nuskaityti, o modulis `uuid` bus naudojamas unikaliam GPS rodmens ID sugeneruoti.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Prieš metodą `main` pridėkite šią pagalbinę funkciją:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python blob SDK neturi pagalbinio metodo, kuris sukurtų konteinerį, jei jo dar nėra. Šis kodas įkels ryšio eilutę iš `local.settings.json` failo (arba iš programos parametrų, kai ji bus įdiegta debesyje), o tada sukurs klasę `BlobServiceClient` skirtą sąveikai su objektų saugyklos paskyra. Tuomet kodas peržiūri visus objektų saugyklos paskyros konteinerius ir ieško nurodyto pavadinimo konteinerio. Jei jį randa, grąžina klasę `ContainerClient` kuri leidžia sąveikauti su konteineriu ir kurti objektus. Jei tokio konteinerio neranda, jis sukuriamas ir grąžinamas naujo konteinerio klientas.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Kitaip nei dirbant su dirvožemio drėgme, šiuo kodu norime išsaugoti kiekvieną įvykį, todėl įtraukite toliau pateiktą kodą į `for event in events:` ciklą `main` funkcijoje, po sakinio `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Šis kodas paima įrenginio ID iš įvykio metaduomenų, tada pagal jį sukuria objekto pavadinimą. Objektus galima saugoti aplankuose, o aplanko pavadinimui bus naudojamas įrenginio ID, todėl visi vieno įrenginio GPS įvykiai bus viename aplanke. Objekto pavadinimą sudaro šis aplankas ir dokumento pavadinimas, atskirti pasviraisiais brūkšniais, kaip Linux ir macOS keliuose (taip pat ir Windows sistemoje, tačiau Windows naudoja kairiuosius pasviruosius brūkšnius). Dokumento pavadinimas yra unikalus ID, sugeneruotas naudojant Python modulį `uuid` , o failo tipas yra `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Po šiuo kodu įtraukite toliau pateiktą kodą:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Šis kodas gauna konteinerio klientą naudodamas pagalbinę klasę `get_or_create_container` ir pagal objekto pavadinimą gauna objekto kliento objektą. Šie objektų klientai gali nurodyti esamus objektus arba, kaip šiuo atveju, naują objektą.

1. Po šio kodo įtraukite toliau pateiktą kodą:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Taip sukuriamas objekto, kuris bus įrašytas į objektų saugyklą, turinys. Tai JSON dokumentas, kuriame pateikiamas įrenginio ID, telemetrijos išsiuntimo į IoT Hub laikas ir telemetrijoje esančios GPS koordinatės.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Po šiuo kodu įtraukite toliau pateiktą kodą:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Šis kodas užregistruoja, kad netrukus bus įrašytas objektas, ir pateikia jo informaciją, tada įkelia objekto turinį kaip naujo objekto turinį.

1. Paleiskite Functions programą. Išvestyje matysite, kad įrašomi visų GPS įvykių objektai:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Įsitikinkite, kad tuo pačiu metu neveikia IoT Hub įvykių stebėjimo priemonė.

> 💁 Šį kodą rasite aplanke [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Užduotis – patikrinkite įkeltus objektus

1. Norėdami peržiūrėti sukurtus objektus, galite naudoti [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)– nemokamą įrankį, leidžiantį peržiūrėti ir tvarkyti saugyklos paskyras, arba CLI.

    1. Norint naudoti CLI, pirmiausia reikės paskyros rakto. Vykdykite šią komandą, kad gautumėte šį raktą:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Pakeiskite `<storage_name>` saugyklos paskyros pavadinimu.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Pakeiskite `<storage_name>` saugyklos paskyros pavadinimu, o `<key1>` – reikšme `key1` , kurią nukopijavote atlikdami ankstesnį veiksmą.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Atsisiųskite vieną iš objektų naudodami šią komandą:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Pakeiskite `<storage_name>` saugyklos paskyros pavadinimu, o `<key1>` – reikšme `key1` , kurią nukopijavote atlikdami ankstesnį veiksmą.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Užduotis – įdiekite Functions programą debesyje

Dabar, kai jūsų Functions programa veikia, galite ją įdiegti debesyje.

1. Sukurkite naują Azure Functions programą naudodami anksčiau sukurtą saugyklos paskyrą. Pavadinkite ją, pavyzdžiui, `gps-sensor-` ir pavadinimo pabaigoje pridėkite unikalų identifikatorių, pavyzdžiui, atsitiktinių žodžių arba savo vardą.

    > ⚠️ Jei reikia, žr. [projekto 2 pamokos 5 instrukcijas, kaip sukurti Functions programą](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) .

1. Įkelkite `IOT_HUB_CONNECTION_STRING` ir `STORAGE_CONNECTION_STRING` reikšmes į programos parametrus

    > ⚠️ Jei reikia, žr. [projekto 2 pamokos 5 instrukcijas, kaip įkelti programos parametrus](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) .

1. Įdiekite vietinę Functions programą debesyje.

    > ⚠️ Jei reikia, žr. [projekto 2 pamokos 5 instrukcijas, kaip įdiegti Functions programą](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) .

---

## 🚀 Iššūkis

GPS duomenys nėra visiškai tikslūs, o nustatytos vietos gali skirtis keliais metrais ar net daugiau, ypač tuneliuose ir vietovėse, kuriose yra aukštų pastatų.

Pagalvokite, kaip palydovinė navigacija galėtų tai įveikti. Kokius duomenis turi jūsų navigacijos įrenginys, kurie padėtų tiksliau nustatyti jūsų buvimo vietą?

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Apžvalga ir savarankiškas mokymasis

* Skaitykite apie struktūrizuotus duomenis [Vikipedijos duomenų modelio puslapyje](https://wikipedia.org/wiki/Data_model)
* Skaitykite apie pusiau struktūrizuotus duomenis [Vikipedijos pusiau struktūrizuotų duomenų puslapyje](https://wikipedia.org/wiki/Semi-structured_data)
* Skaitykite apie nestruktūrizuotus duomenis [Vikipedijos nestruktūrizuotų duomenų puslapyje](https://wikipedia.org/wiki/Unstructured_data)
* Daugiau apie Azure Storage ir skirtingus saugyklos tipus skaitykite [Azure Storage dokumentacijoje](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Užduotis

[Išnagrinėkite funkcijų susiejimus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->