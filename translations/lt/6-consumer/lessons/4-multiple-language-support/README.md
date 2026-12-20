# Palaikykite kelias kalbas

![Šios pamokos apžvalga piešiniais](../../../../../translated_images/lt/lesson-24.4246968ed058510a.webp)

> Piešinį sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę versiją.

Šiame vaizdo įraše apžvelgiamos „Azure“ kalbos paslaugos: kalbos vertimas į tekstą ir teksto vertimas į kalbą, aptarti ankstesnėse pamokose, taip pat kalbos vertimas – tema, nagrinėjama šioje pamokoje:

[![Kalbos atpažinimas naudojant kelias Python kodo eilutes iš „Microsoft Build 2020“](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Įvadas

Per pastarąsias 3 pamokas sužinojote, kaip naudojant DI kalbą paversti tekstu, suprasti kalbą ir tekstą paversti kalba. Kita žmonių bendravimo sritis, kuriai gali padėti DI, yra kalbų vertimas – teksto vertimas iš vienos kalbos į kitą, pavyzdžiui, iš anglų į prancūzų.

Šioje pamokoje sužinosite, kaip naudojant DI versti tekstą, kad išmanusis laikmatis galėtų bendrauti su naudotojais keliomis kalbomis.

Šioje pamokoje aptarsime:

* [Versti tekstą](#translate-text)
* [Vertimo paslaugos](#translation-services)
* [Sukurti vertimo išteklių](#create-a-translator-resource)
* [Palaikyti kelias kalbas programose naudojant vertimus](#support-multiple-languages-in-applications-with-translations)
* [Versti tekstą naudojant DI paslaugą](#translate-text-using-an-ai-service)

> 🗑 Tai paskutinė šio projekto pamoka, todėl baigę ją ir atlikę užduotį nepamirškite išvalyti debesijos paslaugų. Šių paslaugų reikės užduočiai atlikti, todėl pirmiausia būtinai ją atlikite.
>
> Jei reikia instrukcijų, kaip tai padaryti, žr. [projekto išvalymo vadovą](../../../clean-up.md) .

## Versti tekstą

Teksto vertimas yra informatikos problema, tyrinėjama jau daugiau nei 70 metų. Tik dabar, dėl DI ir kompiuterių galios pažangos, jos sprendimas beveik prilygsta vertimui, kurį atlieka žmogus.

> 💁 Ištakos siekia dar senesnius laikus – net iki [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), IX a. arabų kriptografo, sukūrusio kalbų vertimo metodus

### Mašininis vertimas

Teksto vertimas iš pradžių buvo vadinamas mašininiu vertimu (MT), kuriuo galima versti iš vienos kalbos į kitą. MT veikia pakeisdamas vienos kalbos žodžius kitos kalbos žodžiais ir taikydamas papildomus metodus, padedančius parinkti tinkamą frazių ar sakinių dalių vertimą, kai paprastas vertimas pažodžiui netinka.

> 🎓 Vertimo įrankiuose palaikomas vertimas iš vienos kalbos į kitą; tokios kalbų kombinacijos vadinamos *kalbų poromis*. Skirtingi įrankiai palaiko skirtingas kalbų poras, o jų palaikymas gali būti ribotas. Pavyzdžiui, vertyklė gali palaikyti anglų–ispanų ir ispanų–italų kalbų poras, bet nepalaikyti anglų–italų kalbų poros.

Pavyzdžiui, frazę „Hello world“ iš anglų kalbos į prancūzų kalbą galima išversti pakeičiant „Hello“ į „Bonjour“, o „world“ į „le monde“. Taip gaunamas taisyklingas vertimas „Bonjour le monde“.

Žodžių pakeitimas neveikia, kai skirtingose kalbose tas pats dalykas išreiškiamas skirtingai. Pavyzdžiui, angliškas sakinys „My name is Jim“ prancūziškai verčiamas „Je m'appelle Jim“ – pažodžiui „Aš vadinu save Jimu“. „Je“ prancūziškai reiškia „aš“, „moi“ – „mane“, tačiau šis žodis susilieja su veiksmažodžiu, nes pastarasis prasideda balse, todėl gaunama „m'“. „Appelle“ reiškia „vadinti“, o „Jim“ neverčiamas, nes tai vardas, o ne verčiamas žodis. Problema tampa ir žodžių tvarka: paprastai pakeitus žodžius, „Je m'appelle Jim“ taptų „Aš save vadinu Jimu“, o žodžių tvarka skirtųsi nuo angliškos.

> 💁 Kai kurie žodžiai niekada neverčiami – mano vardas yra Jim, kad ir kokia kalba mane pristatytumėte. Verčiant į kalbas, kuriose naudojamos kitos abėcėlės arba skirtingi garsai žymimi kitomis raidėmis, žodžiai gali būti *perrašomi kita rašto sistema*, t. y. parenkamos raidės ar simboliai, kurie atitinka tinkamą tarimą ir skamba panašiai kaip duotas žodis.

Vertimui problemų kelia ir idiomos. Tai frazės, kurių nusistovėjusi reikšmė skiriasi nuo tiesioginės žodžių interpretacijos. Pavyzdžiui, angliška idioma „I've got ants in my pants“ pažodžiui nereiškia, kad drabužiuose yra skruzdėlių – ji reiškia neramumą. Išvertus ją į vokiečių kalbą, klausytojas sutriktų, nes vokiška versija reiškia „Man užpakalyje yra kamanės“.

> 💁 Skirtingose vietovėse atsiranda papildomų keblumų. Idiomoje „ants in your pants“ amerikiečių anglų kalbos žodis „pants“ reiškia viršutinius drabužius, o britų anglų kalboje – apatinius.

✅ Jei mokate kelias kalbas, pagalvokite apie frazes, kurių negalima išversti tiesiogiai

Mašininio vertimo sistemos remiasi didelėmis taisyklių duomenų bazėmis, kuriose aprašyta, kaip versti tam tikras frazes ir idiomas, taip pat statistiniais metodais, padedančiais iš galimų variantų parinkti tinkamus vertimus. Taikant šiuos statistinius metodus naudojamos didžiulės žmonių į kelias kalbas išverstų tekstų duomenų bazės, kad būtų parinktas labiausiai tikėtinas vertimas. Šis metodas vadinamas *statistiniu mašininiu vertimu*. Kai kuriuose iš šių metodų naudojami tarpiniai kalbos atvaizdai: iš vienos kalbos tekstas verčiamas į tarpinę kalbą, o iš jos – į kitą kalbą. Taip įtraukiant naujas kalbas reikia versti į tarpinę kalbą ir iš jos, o ne iš kiekvienos kalbos į visas kitas ir atvirkščiai.

### Neuroninis vertimas

Neuroniniame vertime naudojamos DI galimybės, o paprastai visas sakinys verčiamas vienu modeliu. Šie modeliai mokomi naudojant didžiulius žmonių išverstų duomenų rinkinius, pavyzdžiui, tinklalapius, knygas ir Jungtinių Tautų dokumentus.

Neuroninio vertimo modeliai paprastai yra mažesni už mašininio vertimo modelius, nes jiems nereikia didžiulių frazių ir idiomų duomenų bazių. Šiuolaikinės DI paslaugos, teikiančios vertimo funkcijas, dažnai derina kelis metodus – statistinį mašininį ir neuroninį vertimą.

Nėra tobulo vertimo tarp jokios kalbų poros. Skirtingi vertimo modeliai pateiks šiek tiek skirtingus rezultatus, atsižvelgiant į jų mokymui naudotus duomenis. Vertimai ne visada yra simetriški: išvertus sakinį iš vienos kalbos į kitą, o paskui atgal į pirmąją, rezultatas gali šiek tiek skirtis nuo pradinio sakinio.

✅ Išbandykite įvairias internetines vertykles, pavyzdžiui, [„Bing Translate“](https://www.bing.com/translator), [„Google Translate“](https://translate.google.com), arba „Apple Translate“ programėlę. Palyginkite kelių sakinių vertimus. Taip pat pabandykite išversti tekstą viena vertykle, o tada – kita atgal į pradinę kalbą.

## Vertimo paslaugos

Yra nemažai DI paslaugų, kurias galima naudoti programose kalbai ir tekstui versti.

### „Cognitive Services“ kalbos paslauga

![Kalbos paslaugos logotipas](../../../../../translated_images/lt/azure-speech-logo.a1f08c4befb0159f.webp)

Per pastarąsias kelias pamokas naudota kalbos paslauga turi kalbos atpažinimo vertimo funkcijas. Atpažindami kalbą galite gauti ne tik jos tekstą ta pačia kalba, bet ir kitomis kalbomis.

> 💁 Ši funkcija pasiekiama tik naudojant kalbos SDK; REST API neturi integruotų vertimo funkcijų.

### „Cognitive Services“ vertimo paslauga

![Vertimo paslaugos logotipas](../../../../../translated_images/lt/azure-translator-logo.c6ed3a4a433edfd2.webp)

„Translator“ yra specializuota vertimo paslauga, galinti versti tekstą iš vienos kalbos į vieną ar kelias tikslines kalbas. Be vertimo, ji palaiko daugybę papildomų funkcijų, įskaitant necenzūrinių žodžių maskavimą. Taip pat galite nurodyti konkretų žodžio ar sakinio vertimą – tai naudinga dirbant su terminais, kurių nenorite versti, arba kai reikia konkretaus, plačiai žinomo vertimo.

Pavyzdžiui, verčiant sakinį „I have a Raspberry Pi“ į kitą kalbą, tarkime, prancūzų, norėtųsi, kad vienplokštis kompiuteris „Raspberry Pi“ liktų nepakeistas. Taigi būtų verčiama „J’ai un Raspberry Pi“, o ne „J’ai une pi aux framboises“.

## Sukurti vertimo išteklių

Šiai pamokai reikės „Translator“ ištekliaus. Tekstui versti naudosite REST API.

### Užduotis – sukurti vertimo išteklių

1. Terminale arba komandų eilutėje įvykdykite šią komandą, kad savo `smart-timer` išteklių grupėje sukurtumėte vertimo išteklių.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Pakeiskite `<location>` vietos pavadinimu, kurį naudojote kurdami išteklių grupę.

1. Gaukite vertimo paslaugos raktą:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Nukopijuokite vieną iš raktų.

## Palaikyti kelias kalbas programose naudojant vertimus

Idealiu atveju visa jūsų programa turėtų suprasti kuo daugiau skirtingų kalbų: nuo kalbos klausymosi ir supratimo iki atsakymo balsu. Tam reikia daug darbo, todėl vertimo paslaugos gali paspartinti programos kūrimą ir pateikimą naudotojams.

![Išmaniojo laikmačio architektūra: japonų kalba verčiama į anglų, apdorojama anglų kalba, o tada išverčiama atgal į japonų](../../../../../translated_images/lt/translated-smart-timer.08ac20057fdc5c37.webp)

Įsivaizduokite, kad kuriate išmanųjį laikmatį, kuris visą darbą atlieka anglų kalba: supranta šnekamąją anglų kalbą ir paverčia ją tekstu, anglų kalba apdoroja kalbą, rengia atsakymus anglų kalba ir atsako anglišku balsu. Jei norėtumėte pridėti japonų kalbos palaikymą, galėtumėte pradėti nuo šnekamosios japonų kalbos vertimo į anglišką tekstą, palikti pagrindinę programos dalį nepakeistą, o prieš ištariant atsakymą išversti jo tekstą į japonų kalbą. Taip galėtumėte greitai pridėti japonų kalbos palaikymą, o vėliau išplėsti jį iki viso proceso japonų kalba.

> 💁 Mašininio vertimo trūkumas tas, kad skirtingose kalbose ir kultūrose tie patys dalykai išreiškiami skirtingai, todėl vertimas gali neatitikti tikėtinos formuluotės.

Mašininis vertimas taip pat atveria galimybių kurti programėles ir įrenginius, kurie verčia naudotojų kuriamą turinį jam atsirandant. Mokslinėje fantastikoje dažnai vaizduojami „universalūs vertėjai“ – įrenginiai, galintys versti iš ateivių kalbų į (paprastai vartojamą) amerikiečių anglų kalbą. Jei nekreipsime dėmesio į ateivius, šie įrenginiai jau yra nebe mokslinė fantastika, o tikrovė. Jau yra programėlių ir įrenginių, kurie, derindami kalbos ir vertimo paslaugas, realiuoju laiku verčia sakytinį ir rašytinį tekstą.

Vienas iš pavyzdžių – [„Microsoft Translator“](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) programėlė mobiliesiems telefonams, pristatoma šiame vaizdo įraše:

[![„Microsoft Translator“ tiesioginės vertimo funkcijos demonstracija](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą

Įsivaizduokite, kad tokį įrenginį turite, ypač keliaudami arba bendraudami su žmonėmis, kurių kalbos nemokate. Automatinio vertimo įrenginiai oro uostuose ar ligoninėse gerokai pagerintų prieinamumą.

✅ Pasidomėkite: ar galima įsigyti komercinių daiktų interneto įrenginių, kurie verčia tekstą? O kaip dėl vertimo funkcijų, integruotų į išmaniuosius įrenginius?

> 👽 Nors tikrų universalių vertėjų, leidžiančių kalbėtis su ateiviais, nėra, [„Microsoft Translator“ palaiko klingonų kalbą](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Versti tekstą naudojant DI paslaugą

Šią vertimo funkciją savo išmaniajam laikmačiui galite suteikti naudodami DI paslaugą.

### Užduotis – versti tekstą naudojant DI paslaugą

Atlikite atitinkamame vadove nurodytus veiksmus, kad išverstume tekstą jūsų daiktų interneto įrenginyje:

* [„Arduino“ – „Wio Terminal“](wio-terminal-translate-speech.md)
* [Vienplokštis kompiuteris – „Raspberry Pi“](pi-translate-speech.md)
* [Vienplokštis kompiuteris – virtualus įrenginys](virtual-device-translate-speech.md)

---

## 🚀 Iššūkis

Kaip mašininis vertimas gali būti naudingas ne tik išmaniesiems įrenginiams, bet ir kitoms daiktų interneto programoms? Pagalvokite, kaip vertimas gali padėti ne tik verčiant sakytinę kalbą, bet ir tekstą.

## Testas po pamokos

[Testas po pamokos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie mašininį vertimą skaitykite [Vikipedijos puslapyje apie mašininį vertimą](https://wikipedia.org/wiki/Machine_translation)
* Daugiau apie neuroninį mašininį vertimą skaitykite [Vikipedijos puslapyje apie neuroninį mašininį vertimą](https://wikipedia.org/wiki/Neural_machine_translation)
* Peržiūrėkite „Microsoft“ kalbos paslaugų palaikomų kalbų sąrašą [„Microsoft Docs“ dokumentacijoje apie kalbos paslaugos kalbų ir balso palaikymą](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Užduotis

[Sukurkite universalų vertėją](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->