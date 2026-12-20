# Perkelkite savo augalą į debesiją

![Šios pamokos apžvalga, pateikta eskizais](../../../../../translated_images/lt/lesson-8.3f21f3c11159e6a0.webp)

> Eskizus sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnį.

Ši pamoka buvo dėstoma kaip dalis [„IoT for Beginners“ 2-ojo projekto „Skaitmeninis žemės ūkis“](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) programos, kurią rengia [„Microsoft Reactor“](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Prijunkite savo įrenginį prie debesijos naudodami „Azure IoT Hub“](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Įvadas

Praeitoje pamokoje išmokote prijungti augalą prie MQTT tarpininko ir valdyti relę naudodami vietoje vykdomą serverio kodą. Tai yra pagrindas tokiai prie interneto prijungtai automatinio laistymo sistemai, kokia naudojama tiek atskiriems namų augalams, tiek komerciniuose ūkiuose.

Norint pademonstruoti principus, IoT įrenginys bendravo su viešu MQTT tarpininku, tačiau tai nėra patikimiausias ar saugiausias būdas. Šioje pamokoje sužinosite apie debesiją ir viešųjų debesijos paslaugų teikiamas IoT galimybes. Taip pat išmoksite perkelti savo augalą iš viešo MQTT tarpininko į vieną iš šių debesijos paslaugų.

Šioje pamokoje aptarsime:

* [Kas yra debesija?](#what-is-the-cloud)
* [Sukurti debesijos prenumeratą](#create-a-cloud-subscription)
* [Debesijos IoT paslaugos](#cloud-iot-services)
* [Sukurti IoT paslaugą debesijoje](#create-an-iot-service-in-the-cloud)
* [Bendrauti su „IoT Hub“](#communicate-with-iot-hub)
* [Prijungti įrenginį prie IoT paslaugos](#connect-your-device-to-the-iot-service)

## Kas yra debesija?

Prieš atsirandant debesijai, įmonė, norėdama teikti paslaugas savo darbuotojams (pavyzdžiui, duomenų bazes arba failų saugyklą)arba visuomenei (pavyzdžiui, svetaines)turėdavo įrengti ir eksploatuoti duomenų centrą. Tai galėjo būti nuo kambario su keliais kompiuteriais iki pastato, kuriame jų daugybė. Įmonė turėdavo viskuo rūpintis, įskaitant:

* Kompiuterių pirkimą
* Aparatinės įrangos priežiūrą
* Maitinimą ir vėsinimą
* Tinklų kūrimą
* Saugumą, įskaitant pastato ir jame esančių kompiuterių programinės įrangos apsaugą
* Programinės įrangos diegimą ir atnaujinimą

Visa tai galėjo būti labai brangu, reikalauti įvairių sričių kvalifikuotų darbuotojų, o prireikus pokyčius atlikti būdavo labai lėta. Pavyzdžiui, internetinei parduotuvei, norint pasiruošti įtemptam šventiniam laikotarpiui, reikėdavo prieš kelis mėnesius suplanuoti, kaip nusipirkti daugiau aparatinės įrangos, ją sukonfigūruoti ir įdiegti, taip pat įdiegti pardavimo procesui vykdyti reikalingą programinę įrangą. Pasibaigus šventėms ir sumažėjus pardavimams, įmonė likdavo su kompiuteriais, už kuriuos jau buvo sumokėjusi, bet kurie neveikdavo iki kito įtempto sezono.

✅ Kaip manote, ar tai leistų įmonėms greitai veikti? Jei internetinė drabužių parduotuvė staiga išpopuliarėtų, nes įžymybė būtų pastebėta vilkinti jos drabužius, ar ji galėtų pakankamai greitai padidinti skaičiavimo pajėgumus, kad susidorotų su staiga išaugusiu užsakymų skaičiumi?

### Kieno nors kitas kompiuteris

Debesija dažnai juokais vadinama „kieno nors kito kompiuteriu“. Pradinė idėja buvo paprasta – užuot pirkus kompiuterius, nuomotis kieno nors kito kompiuterį. Kitas asmuo – debesijos paslaugų teikėjas – valdytų didžiulius duomenų centrus. Jis būtų atsakingas už aparatinės įrangos pirkimą ir diegimą, maitinimo ir vėsinimo užtikrinimą, tinklus, pastatų saugumą, aparatinės ir programinės įrangos atnaujinimus – už viską. Būdami klientu, nuomotumėtės reikalingus kompiuterius, padidintumėte jų skaičių išaugus poreikiui, o poreikiui sumažėjus – sumažintumėte nuomojamų kompiuterių skaičių. Šie debesijos duomenų centrai išsidėstę visame pasaulyje.

![„Microsoft“ debesijos duomenų centras](../../../../../translated_images/lt/azure-region-existing.73f704604f2aa6cb.webp)
![Planuojama „Microsoft“ debesijos duomenų centro plėtra](../../../../../translated_images/lt/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Šie duomenų centrai gali užimti kelis kvadratinius kilometrus. Viršuje pateikti vaizdai buvo padaryti prieš kelerius metus „Microsoft“ debesijos duomenų centre. Juose matyti pradinis centro dydis ir planuojama plėtra. Plėtrai paruošta teritorija užima daugiau nei 5 kvadratinius kilometrus.

> 💁 Šiems duomenų centrams reikia tiek daug elektros energijos, kad kai kurie turi savo elektrines. Dėl savo dydžio ir debesijos paslaugų teikėjų investicijų jie paprastai yra labai draugiški aplinkai. Jie efektyvesni nei daugybė mažų duomenų centrų, dažniausiai naudoja atsinaujinančią energiją, o debesijos paslaugų teikėjai stengiasi mažinti atliekų kiekį, taupyti vandenį ir atsodinti miškus, kad kompensuotų tuos, kurie iškertami duomenų centrų statybai. Daugiau apie vieno debesijos paslaugų teikėjo pastangas siekti tvarumo galite sužinoti [„Azure“ tvarumo svetainėje](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Pasidomėkite: paskaitykite apie pagrindines debesijos platformas, tokias kaip [„Microsoft Azure“](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) arba [„Google GCP“](https://cloud.google.com). Kiek jos turi duomenų centrų ir kuriose pasaulio vietose jie yra?

Naudojant debesiją įmonės gali sumažinti išlaidas ir susitelkti į tai, ką moka geriausiai, o debesijos kompiuterijos kompetenciją patikėti paslaugų teikėjui. Įmonėms nebereikia nuomotis ar pirkti vietos duomenų centruose, mokėti skirtingiems tiekėjams už ryšį ir elektrą ar samdyti specialistų. Vietoj to jos gali mokėti vieną mėnesinę sąskaitą debesijos paslaugų teikėjui, kuris pasirūpins viskuo.

Debesijos paslaugų teikėjas gali pasinaudoti masto ekonomija ir sumažinti išlaidas: pirkti kompiuterius dideliais kiekiais už mažesnę kainą, investuoti į įrankius, kad sumažintų priežiūros darbų apimtį, ir netgi kurti bei gaminti savo aparatinę įrangą, taip tobulindamas debesijos paslaugas.

### „Microsoft Azure“

„Azure“ yra „Microsoft“ kūrėjams skirta debesijos platforma, kurią naudosite šiose pamokose. Toliau pateiktame vaizdo įraše trumpai apžvelgiama „Azure“:

[![„Azure“ apžvalgos vaizdo įrašas](../../../../../translated_images/lt/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Sukurti debesijos prenumeratą

Norėdami naudotis debesijos paslaugomis, turėsite užsisakyti debesijos paslaugų teikėjo prenumeratą. Šioje pamokoje užsisakysite „Microsoft Azure“ prenumeratą. Jei jau turite „Azure“ prenumeratą, šią užduotį galite praleisti. Čia aprašyta prenumeratos informacija galiojo rašymo metu, tačiau gali pasikeisti.

> 💁 Jei šias pamokas pasiekiate per savo mokyklą, gali būti, kad jau turite „Azure“ prenumeratą. Pasitarkite su mokytoju.

Galite užsisakyti dviejų skirtingų tipų nemokamas „Azure“ prenumeratas:

* **„Azure for Students“** – Ši prenumerata skirta 18 metų ir vyresniems studentams. Norint ją užsisakyti, nereikia kredito kortelės, o studento statusui patvirtinti naudojamas mokyklos el. pašto adresas. Užsisakę gausite$100 JAV dolerių debesijos ištekliams ir nemokamas paslaugas, įskaitant nemokamą IoT paslaugos versiją. Ji galioja 12 mėnesių, o kol studijuojate, galite ją kasmet pratęsti.

* **Nemokama „Azure“ prenumerata** – Ši prenumerata skirta ne studentams. Norint ją užsisakyti, reikės kredito kortelės, tačiau mokestis nuo jos nebus nuskaičiuotas – ji naudojama tik patikrinti, ar esate tikras žmogus, o ne robotas. Gaunate $200 kreditų, kuriuos per pirmąsias 30 dienų galite panaudoti bet kuriai paslaugai, taip pat nemokamus „Azure“ paslaugų planus. Išnaudojus kreditą, mokestis nuo kortelės nebus nuskaičiuojamas, nebent pereisite prie mokėjimo pagal naudojimą prenumeratos.

> 💁 „Microsoft“ siūlo ir „Azure for Students Starter“ prenumeratą jaunesniems nei 18 metų mokiniams, tačiau rašymo metu ji nepalaikė jokių IoT paslaugų.

### Užduotis – užsisakyti nemokamą debesijos prenumeratą

Jei esate 18 metų ar vyresnis studentas, galite užsisakyti „Azure for Students“ prenumeratą. Turėsite patvirtinti savo statusą mokyklos el. pašto adresu. Tai galite padaryti vienu iš dviejų būdų:

* Užsisakykite „GitHub Student Developer Pack“ adresu [education.github.com/pack](https://education.github.com/pack). Taip gausite prieigą prie įvairių įrankių ir pasiūlymų, įskaitant „GitHub“ ir „Microsoft Azure“. Užsisakę „Developer Pack“, galėsite aktyvinti „Azure for Students“ pasiūlymą.

* Tiesiogiai užsisakykite „Azure for Students“ paskyrą adresu [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Jei jūsų mokyklos el. pašto adresas neatpažįstamas, pateikite [problemą šiame saugyklos projekte](https://github.com/Microsoft/IoT-For-Beginners/issues) ir pažiūrėsime, ar jį galima įtraukti į „Azure for Students“ leidžiamų adresų sąrašą.

Jei nesate studentas arba neturite galiojančio mokyklos el. pašto adreso, galite užsisakyti nemokamą „Azure“ prenumeratą.

* Užsisakykite nemokamą „Azure“ prenumeratą adresu [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Debesijos IoT paslaugos

Jūsų naudojamas viešas bandomasis MQTT tarpininkas yra puikus mokymosi įrankis, tačiau komercinėje aplinkoje jis turi keletą trūkumų:

* Patikimumas – tai nemokama paslauga be jokių garantijų, kuri bet kada gali būti išjungta
* Saugumas – paslauga vieša, todėl bet kas gali klausytis telemetrijos arba siųsti komandas jūsų aparatinei įrangai valdyti
* Našumas – paslauga skirta vos kelioms bandomosioms žinutėms, todėl nesusidorotų su dideliu siunčiamų žinučių kiekiu
* Aptikimas – nėra galimybės sužinoti, kokie įrenginiai prijungti

Debesijos IoT paslaugos padeda išspręsti šias problemas. Jas prižiūri dideli debesijos paslaugų teikėjai, daug investuojantys į patikimumą ir pasirengę šalinti galimas problemas. Jose įdiegtos saugumo priemonės, neleidžiančios įsilaužėliams skaityti jūsų duomenų ar siųsti neteisėtų komandų. Jos taip pat pasižymi dideliu našumu ir gali apdoroti daugybę milijonų žinučių per dieną, prireikus pasinaudodamos debesija mastui didinti.

> 💁 Už šiuos privalumus mokama mėnesiniu mokesčiu, tačiau dauguma debesijos paslaugų teikėjų siūlo nemokamą IoT paslaugos versiją, kurioje ribojamas žinučių skaičius per dieną arba prijungiamų įrenginių skaičius. Šios nemokamos versijos paprastai visiškai pakanka, kad kūrėjas susipažintų su paslauga. Šioje pamokoje naudosite nemokamą versiją.

IoT įrenginiai prie debesijos paslaugos jungiasi naudodami įrenginio SDK (biblioteką, kurioje pateikiamas kodas, skirtas darbui su paslaugos funkcijomis)arba tiesiogiai per ryšio protokolą, pavyzdžiui, MQTT ar HTTP. Įrenginio SDK paprastai yra lengviausias būdas, nes jis viskuo pasirūpina už jus, pavyzdžiui, nustato, kokias temas skelbti ar kurių prenumeruoti ir kaip užtikrinti saugumą.

![Įrenginiai prie paslaugos jungiasi naudodami įrenginio SDK. Serverio kodas prie paslaugos taip pat jungiasi per SDK](../../../../../translated_images/lt/iot-service-connectivity.7e873847921a5d6f.webp)

Tada jūsų įrenginys per šią paslaugą bendrauja su kitomis jūsų programos dalimis – panašiai kaip MQTT protokolu siuntėte telemetriją ir gaudavote komandas. Paprastai tam naudojamas paslaugos SDK arba panaši biblioteka. Žinutės iš jūsų įrenginio siunčiamos į paslaugą, kur jas gali perskaityti kiti programos komponentai; tada žinutės gali būti siunčiamos atgal į įrenginį.

![Įrenginiai, neturintys galiojančio slaptojo rakto, negali prisijungti prie IoT paslaugos](../../../../../translated_images/lt/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Šios paslaugos užtikrina saugumą žinodamos visus įrenginius, kuriems leidžiama prisijungti ir siųsti duomenis. Įrenginiai gali būti iš anksto užregistruojami paslaugoje arba jiems gali būti suteikiami slapti raktai ar sertifikatai, kuriais jie gali užsiregistruoti patys, pirmą kartą prisijungdami prie paslaugos. Nežinomi įrenginiai negali prisijungti: bandant tai padaryti, paslauga atmeta ryšį ir ignoruoja jų siunčiamas žinutes.

✅ Pasidomėkite: kokių trūkumų turi atvira IoT paslauga, prie kurios gali prisijungti bet kuris įrenginys ar kodas? Ar galite rasti konkrečių pavyzdžių, kai įsilaužėliai tuo pasinaudojo?

Kiti jūsų programos komponentai gali prisijungti prie IoT paslaugos, sužinoti apie visus prijungtus ar užregistruotus įrenginius ir tiesiogiai su jais bendrauti – su visais iš karto arba po vieną.

> 💁 IoT paslaugos taip pat turi papildomų galimybių, o debesijos paslaugų teikėjai siūlo papildomas paslaugas ir programas, kurias galima prijungti prie šios paslaugos. Pavyzdžiui, jei norite duomenų bazėje saugoti visas visų įrenginių siunčiamas telemetrijos žinutes, paprastai tereikia keliais spustelėjimais debesijos paslaugų teikėjo konfigūravimo įrankyje prijungti duomenų bazę prie paslaugos ir nukreipti į ją duomenų srautą.

## Sukurti IoT paslaugą debesijoje

Dabar, kai turite „Azure“ prenumeratą, galite užsisakyti IoT paslaugą. „Microsoft“ IoT paslauga vadinama „Azure IoT Hub“.

![„Azure IoT Hub“ logotipas](../../../../../translated_images/lt/azure-iot-hub-logo.28a19de76d0a1932.webp)

Toliau pateiktame vaizdo įraše trumpai apžvelgiama „Azure IoT Hub“:

[![„Azure IoT Hub“ apžvalgos vaizdo įrašas](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą

✅ Skirkite šiek tiek laiko ir pasidomėkite bei perskaitykite „IoT Hub“ apžvalgą [„Microsoft IoT Hub“ dokumentacijoje](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

„Azure“ debesijos paslaugas galima konfigūruoti interneto portale arba naudojant komandų eilutės sąsają (CLI). Šiai užduočiai naudosite CLI.

### Užduotis – įdiegti „Azure CLI“

Norint naudoti „Azure CLI“, pirmiausia ją reikia įdiegti kompiuteryje, kuriame veikia „PC“ arba „Mac“.

1. Vadovaukitės instrukcijomis, pateiktomis [„Azure CLI“ dokumentacijoje](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) , kad įdiegtumėte CLI.

1. „Azure CLI“ palaiko įvairius plėtinius, suteikiančius galimybę valdyti daugybę skirtingų „Azure“ paslaugų. Įdiekite IoT plėtinį komandų eilutėje arba terminale vykdydami šią komandą:

    ```sh
    az extension add --name azure-iot
    ```

1. Komandų eilutėje arba terminale vykdykite šią komandą, kad prisijungtumėte prie „Azure“ prenumeratos naudodami „Azure CLI“.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Jei turite kelias Azure prenumeratas, pavyzdžiui, mokyklos suteiktą ir savo Azure for Students prenumeratą, turėsite pasirinkti, kurią norite naudoti. Vykdykite šią komandą, kad išvardytumėte visas prenumeratas, prie kurių turite prieigą:

    ```sh
    az account list --output table
    ```

    Išvestyje matysite kiekvienos prenumeratos pavadinimą ir jos `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Norėdami pasirinkti prenumeratą, kurią norite naudoti, vykdykite šią komandą:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Pakeiskite `<SubscriptionId>` prenumeratos, kurią norite naudoti, ID. Paleidę šią komandą, dar kartą vykdykite komandą paskyroms išvardyti. Pamatysite, kad `IsDefault` stulpelis bus pažymėtas kaip `True` ką tik nustatytai prenumeratai.

### Užduotis – sukurti išteklių grupę

Azure paslaugos, pavyzdžiui, IoT Hub egzemplioriai, virtualiosios mašinos, duomenų bazės ar DI paslaugos, vadinamos **ištekliais**. Kiekvienas išteklius turi būti išteklių **grupėje**, – tai loginis vieno ar kelių išteklių grupavimas.

> 💁 Naudodami išteklių grupes galite vienu metu valdyti kelias paslaugas. Pavyzdžiui, baigę visas šio projekto pamokas galite panaikinti išteklių grupę, o visi joje esantys ištekliai bus panaikinti automatiškai.

1. Visame pasaulyje yra keli Azure duomenų centrai, suskirstyti į regionus. Kurdami Azure išteklių arba išteklių grupę turite nurodyti, kur norite ją sukurti. Vykdykite šią komandą, kad gautumėte vietų sąrašą:

    ```sh
    az account list-locations --output table
    ```

    Matysite vietų sąrašą. Jis bus ilgas.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Užsirašykite reikšmę iš `Name` stulpelio, nurodančią jums artimiausią regioną. Regionus žemėlapyje galite rasti [Azure geografinių regionų puslapyje](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Vykdykite šią komandą, kad sukurtumėte išteklių grupę, pavadintą `soil-moisture-sensor`. Išteklių grupių pavadinimai turi būti unikalūs jūsų prenumeratoje.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Pakeiskite `<location>` ankstesniame veiksme pasirinkta vieta.

### Užduotis – sukurti IoT Hub

Dabar galite sukurti IoT Hub išteklių savo išteklių grupėje.

1. Vykdykite šią komandą, kad sukurtumėte IoT Hub išteklių:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Pakeiskite `<hub_name>` savo centro pavadinimu. Jis turi būti unikalus visame pasaulyje, t. y. niekas kitas negali sukurti IoT Hub tokiu pačiu pavadinimu. Šis pavadinimas naudojamas URL adresui, kuris nurodo į centrą, todėl jis turi būti unikalus. Galite pasirinkti, pavyzdžiui, pavadinimą `soil-moisture-sensor-` ir gale pridėti unikalų identifikatorių, pavyzdžiui, atsitiktinių žodžių ar savo vardą.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub bus sukurtas. Tai gali užtrukti maždaug minutę.

## Ryšys su IoT Hub

Ankstesnėje pamokoje naudojote MQTT ir siuntėte pranešimus pirmyn ir atgal skirtingomis temomis, kurių kiekviena buvo skirta kitam tikslui. Užuot siuntęs pranešimus skirtingomis temomis, IoT Hub siūlo kelis apibrėžtus būdus įrenginiui bendrauti su centru arba centrui – su įrenginiu.

> 💁 Po gaubtu ryšiui tarp IoT Hub ir jūsų įrenginio gali būti naudojamas MQTT, HTTPS arba AMQP.

* Iš įrenginio į debesį (D2C) pranešimai – tai iš įrenginio į IoT Hub siunčiami pranešimai, pavyzdžiui, telemetrijos duomenys. Tada jūsų programos kodas gali juos nuskaityti iš IoT Hub.

    > 🎓 Po gaubtu IoT Hub naudoja Azure paslaugą, vadinamą [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Kai rašote kodą, kuris nuskaito į centrą siunčiamus pranešimus, jie dažnai vadinami įvykiais.

* Iš debesies į įrenginį (C2D) pranešimai – tai iš programos kodo per IoT Hub į IoT įrenginį siunčiami pranešimai

* Tiesioginio metodo užklausos – tai pranešimai, siunčiami iš programos kodo per IoT Hub į IoT įrenginį, kad jis atliktų kokį nors veiksmą, pavyzdžiui, valdytų pavarą. Į šiuos pranešimus reikia atsakyti, kad programos kodas galėtų sužinoti, ar jie buvo sėkmingai apdoroti.

* Įrenginių dvyniai – tai JSON dokumentai, kurių kopijos sinchronizuojamos įrenginyje ir IoT Hub. Jie naudojami įrenginio nustatymams ar kitoms savybėms saugoti: tai gali būti įrenginio pateiktos savybės arba savybės, kurias reikia įrenginyje nustatyti (kaip norimas) IoT Hub.

IoT Hub gali saugoti pranešimus ir tiesioginio metodo užklausas nustatomą laikotarpį (pagal numatytuosius nustatymus – vieną dieną), todėl, jei įrenginys ar programos kodas praranda ryšį, vėl prisijungęs jis gali gauti pranešimus, išsiųstus jam esant atsijungus. Įrenginių dvyniai IoT Hub saugomi visam laikui, todėl įrenginys bet kada gali vėl prisijungti ir gauti naujausią įrenginio dvynį.

✅ Pasidomėkite: daugiau apie šiuos pranešimų tipus skaitykite [įrenginio ir debesies ryšio gairėse](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), taip pat [debesies ir įrenginio ryšio gairėse](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) IoT Hub dokumentacijoje.

## Prijunkite įrenginį prie IoT paslaugos

Sukūrus centrą, jūsų IoT įrenginys gali prie jo prisijungti. Prie paslaugos gali prisijungti tik užregistruoti įrenginiai, todėl pirmiausia turėsite užregistruoti savo įrenginį. Registruodami įrenginį gausite ryšio eilutę, kurią jis galės naudoti prisijungdamas. Ši ryšio eilutė skirta konkrečiam įrenginiui, joje pateikiama informacija apie IoT Hub, įrenginį ir slaptasis raktas, leidžiantis šiam įrenginiui prisijungti.

> 🎓 Ryšio eilutė – bendrinis terminas, reiškiantis tekstą, kuriame pateikiama ryšio informacija. Tokios eilutės naudojamos jungiantis prie IoT Hub, duomenų bazių ir daugelio kitų paslaugų. Paprastai jose yra paslaugos identifikatorius, pavyzdžiui, URL adresas, ir saugos informacija, pavyzdžiui, slaptasis raktas. Ši informacija perduodama SDK, kad būtų galima prisijungti prie paslaugos.

> ⚠️ Ryšio eilutes reikia saugoti! Sauga išsamiau bus aptarta būsimoje pamokoje.

### Užduotis – užregistruoti IoT įrenginį

IoT įrenginį IoT Hub galima užregistruoti naudojant Azure CLI.

1. Vykdykite šią komandą, kad užregistruotumėte įrenginį:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` pavadinimu, kurį naudojote savo IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Kai jūsų IoT įrenginys prisijungia prie IoT Hub naudodamas SDK, jam reikia ryšio eilutės, kurioje nurodytas centro URL adresas ir slaptasis raktas. Vykdykite šią komandą, kad gautumėte ryšio eilutę:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` pavadinimu, kurį naudojote savo IoT Hub.

1. Išsaugokite išvestyje pateiktą ryšio eilutę – jos prireiks vėliau.

### Užduotis – prijungti IoT įrenginį prie debesies

Vadovaudamiesi atitinkamomis instrukcijomis, prijunkite IoT įrenginį prie debesies:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Vieno plokštės kompiuteris – Raspberry Pi/Virtualus IoT įrenginys](single-board-computer-connect-hub.md)

### Užduotis – stebėti įvykius

Kol kas neatnaujinsite serverio kodo. Vietoj to galite naudoti Azure CLI ir stebėti įvykius iš savo IoT įrenginio.

1. Įsitikinkite, kad jūsų IoT įrenginys veikia ir siunčia dirvožemio drėgmės telemetrijos reikšmes

1. Vykdykite šią komandą komandų eilutėje arba terminale, kad stebėtumėte į IoT Hub siunčiamus pranešimus:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` pavadinimu, kurį naudojote savo IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Lauko `payload` turinys atitiks jūsų IoT įrenginio išsiųstą pranešimą.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Prie šių pranešimų automatiškai pridedama įvairių savybių, pavyzdžiui, jų išsiuntimo laiko žyma. Jos vadinamos *anotacijomis*. Norėdami peržiūrėti visas pranešimų anotacijas, vykdykite šią komandą:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` pavadinimu, kurį naudojote savo IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Laiko reikšmės anotacijose pateiktos [UNIX laiku](https://wikipedia.org/wiki/Unix_time), kuris nurodo sekundžių skaičių nuo 1970 m. sausio 1<sup>osios</sup> vidurnakčio.

    Exit the event monitor when you are done.

### Užduotis – valdyti IoT įrenginį

Taip pat galite naudoti Azure CLI ir iškviesti tiesioginius metodus savo IoT įrenginyje.

1. Vykdykite šią komandą komandų eilutėje arba terminale, kad iškviestumėte IoT įrenginio metodą `relay_on` :

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` pavadinimu, kurį naudojote savo IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Pakartokite ankstesnį veiksmą, bet nustatykite `--method-name` į `relay_off`. Pamatysite, kad relė išsijungs, o IoT įrenginys pateiks atitinkamą išvestį.

---

## 🚀 Iššūkis

Nemokama IoT Hub pakopa leidžia siųsti 8 000 pranešimų per dieną. Jūsų parašytas kodas siunčia telemetrijos pranešimus kas 10 sekundžių. Kiek pranešimų per dieną bus išsiųsta, jei pranešimas siunčiamas kas 10 sekundžių?

Pagalvokite, kaip dažnai reikėtų siųsti dirvožemio drėgmės matavimus. Kaip pakeisti kodą, kad neviršytumėte nemokamos pakopos limito ir matavimus tikrintumėte taip dažnai, kaip reikia, bet ne per dažnai? O kas, jei norėtumėte pridėti antrą įrenginį?

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Apžvalga ir savarankiškas mokymasis

Arduino ir Python skirtas IoT Hub SDK yra atvirojo kodo. „GitHub“ kodo saugyklose rasite pavyzdžių, rodančių, kaip dirbti su įvairiomis IoT Hub funkcijomis.

* Jei naudojate Wio Terminal, peržiūrėkite [Arduino pavyzdžius „GitHub“](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Jei naudojate Raspberry Pi arba virtualųjį įrenginį, peržiūrėkite [Python pavyzdžius „GitHub“](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Užduotis

[Sužinokite apie debesijos paslaugas](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->