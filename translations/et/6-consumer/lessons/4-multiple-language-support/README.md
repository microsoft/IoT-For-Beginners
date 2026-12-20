# Mitme keele tugi

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-24.4246968ed058510a.webp)

> Visuaalse kokkuvõtte autor [Nitya Narasimhan](https://github.com/nitya). Klõpsa pildil, et näha suuremat versiooni.

Selles videos antakse ülevaade Azure’i kõneteenustest, käsitledes varasemates õppetundides tutvustatud kõne tekstiks ja teksti kõneks teisendamist ning ka kõne tõlkimist, mida käsitletakse selles õppetunnis:

[![Kõne tuvastamine mõne Pythoni koodireaga, Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Vaata videot, klõpsates ülaloleval pildil

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Sissejuhatus

Viimase kolme õppetunni jooksul õppisid tehisintellekti abil kõnet tekstiks teisendama, keelt mõistma ja teksti kõneks teisendama. Tehisintellekt saab abiks olla veel ühes inimestevahelise suhtluse valdkonnas: keelte tõlkimises ehk ühest keelest teise tõlkimises, näiteks inglise keelest prantsuse keelde.

Selles õppetunnis õpid kasutama tehisintellekti teksti tõlkimiseks, et sinu nutikas taimer saaks suhelda kasutajatega mitmes keeles.

Selles õppetunnis käsitleme järgmist:

* [Teksti tõlkimine](#translate-text)
* [Tõlketeenused](#translation-services)
* [Tõlkeressursi loomine](#create-a-translator-resource)
* [Tõlgete abil rakendustele mitme keele toe lisamine](#support-multiple-languages-in-applications-with-translations)
* [Teksti tõlkimine tehisintellekti teenuse abil](#translate-text-using-an-ai-service)

> 🗑 See on selle projekti viimane õppetund, nii et pärast selle õppetunni ja ülesande lõpetamist ära unusta pilveteenuseid puhastada. Ülesande tegemiseks läheb neid teenuseid vaja, seega veendu, et lõpetad ülesande kõigepealt.
>
> Vajaduse korral järgi [projekti puhastamise juhendit](../../../clean-up.md) , kus selgitatakse, kuidas seda teha.

## Teksti tõlkimine

Teksti tõlkimine on olnud arvutiteaduse probleem, mida on uuritud üle 70 aasta. Alles nüüd, tänu tehisintellekti ja arvutusvõimsuse arengule, on see peaaegu lahendatud nii hästi, et tulemused on peaaegu sama head kui inimtõlkijatel.

> 💁 Selle juured ulatuvad veel kaugemale, kuni [Al-Kindini](https://wikipedia.org/wiki/Al-Kindi)– 9. sajandi araabia krüptograafini, kes töötas välja keelte tõlkimise võtted

### Masintõlge

Teksti tõlkimine sai alguse tehnoloogiast nimega masintõlge (MT), millega saab tõlkida eri keelepaaride vahel. Masintõlge asendab ühe keele sõnad teise keele sõnadega ning kasutab lisavõtteid, et valida fraaside või lauseosade tõlkimiseks sobivad variandid, kui lihtne sõnasõnaline tõlge ei toimi.

> 🎓 Tõlkijad, mis toetavad tõlkimist ühest keelest teise, on tuntud kui *keelepaarid*. Eri tööriistad toetavad erinevaid keelepaare ja need ei pruugi olla täielikud. Näiteks võib tõlkija toetada inglise-hispaania ja hispaania-itaalia keelepaari, aga mitte inglise-itaalia keelepaari.

Näiteks saab ingliskeelse fraasi „Hello world” prantsuse keelde tõlkida asendamise abil: „Hello” asemel „Bonjour” ja „world” asemel „le monde”. Nii saadakse õige tõlge „Bonjour le monde”.

Sõnade asendamine ei toimi, kui eri keeltes väljendatakse sama mõtet erinevalt. Näiteks tõlgitakse ingliskeelne lause „My name is Jim” prantsuse keelde kui „Je m'appelle Jim” – sõna-sõnalt „Ma kutsun ennast Jimiks”. „Je” tähendab prantsuse keeles „mina”, „moi” tähendab „mind”, kuid kuna sellele järgnev tegusõna algab täishäälikuga, liidetakse need kokku ja „moi” muutub kujule „m'”. „Appelle” tähendab „kutsuma” ning „Jim” jääb tõlkimata, sest see on nimi, mitte tõlgitav sõna. Probleemiks muutub ka sõnade järjestus: lihtne asendus muudaks „Je m'appelle Jim” tõlkeks „Mina ennast kutsun Jimiks”, kus sõnade järjekord erineb inglise keelest.

> 💁 Mõningaid sõnu ei tõlgita kunagi – minu nimi on Jim olenemata keelest, milles mind tutvustatakse. Kui tõlgitakse keeltesse, kus kasutatakse teistsuguseid tähestikke või eri häälikute jaoks erinevaid tähti, saab sõnu *translitereerida*, ehk valida tähed või märgid, mille hääldus vastab algse sõna hääldusele.

Ka idioomid on tõlkimisel probleemiks. Need on väljendid, mille üldtuntud tähendus erineb sõnade otsesest tähendusest. Näiteks ingliskeelne idioom „I've got ants in my pants” ei tähenda sõna-sõnalt, et sul on riiete sees sipelgad, vaid seda, et sa ei suuda paigal püsida. Kui tõlgiksid selle saksa keelde, ajaksid kuulaja segadusse, sest saksa vaste tähendab „mul on tagumikus kimalased”.

> 💁 Eri piirkondades lisandub veel keerukust. Idioomis „ants in your pants” tähendab sõna „pants” Ameerika inglise keeles pealisriiet, Briti inglise keeles aga aluspesu.

✅ Kui oskad mitut keelt, mõtle mõnele väljendile, mida ei saa otse tõlkida

Masintõlkesüsteemid tuginevad suurtele reeglite andmebaasidele, mis kirjeldavad, kuidas tõlkida teatud fraase ja idioome, ning statistilistele meetoditele, mis valivad võimalike variantide seast sobiva tõlke. Need statistilised meetodid kasutavad tohutuid andmebaase, mis sisaldavad inimeste tehtud tõlkeid mitmesse keelde, et valida kõige tõenäolisem tõlge. Seda tehnikat nimetatakse *statistiliseks masintõlkeks*. Mõned neist kasutavad keele vahepealseid esitusi, mille abil tõlgitakse ühest keelest vahekeelde ja seejärel vahekeelest teise keelde. Nii tuleb uute keelte lisamisel luua tõlked vahekeelde ja sealt tagasi, mitte kõigisse teistesse keeltesse ja neist tagasi.

### Närvivõrgutõlge

Närvivõrgutõlkes kasutatakse tõlkimiseks tehisintellekti võimekust. Tavaliselt tõlgitakse terveid lauseid ühe mudeli abil. Mudeleid treenitakse tohutute inimeste tõlgitud andmehulkadega, näiteks veebilehtede, raamatute ja ÜRO dokumentidega.

Närvivõrgutõlke mudelid on tavaliselt masintõlke mudelitest väiksemad, sest need ei vaja tohutuid fraaside ja idioomide andmebaase. Tänapäevased tõlkeid pakkuvad tehisintellekti teenused kasutavad sageli mitut tehnikat, kombineerides statistilist masintõlget ja närvivõrgutõlget.

Ühegi keelepaari puhul ei ole olemas täiuslikku üks-ühele tõlget. Eri tõlkemudelid annavad veidi erinevaid tulemusi olenevalt mudeli treenimiseks kasutatud andmetest. Tõlked ei ole alati sümmeetrilised: kui tõlgid lause ühest keelest teise ja seejärel tagasi algkeelde, võib tulemuseks olla veidi teistsugune lause.

✅ Proovi erinevaid veebitõlkijaid, näiteks [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), või Apple’i tõlkerakendust. Võrdle mõne lause erinevaid tõlkeversioone. Proovi ka tõlkida lause ühes tõlkijas ja seejärel teises tagasi algkeelde.

## Tõlketeenused

Rakendustes saab kõne ja teksti tõlkimiseks kasutada mitmeid tehisintellekti teenuseid.

### Cognitive Servicesi kõneteenus

![Kõneteenuse logo](../../../../../translated_images/et/azure-speech-logo.a1f08c4befb0159f.webp)

Viimaste õppetundide jooksul kasutatud kõneteenusel on kõnetuvastuse jaoks tõlkimisvõimalused. Kõne tuvastamisel saad küsida kõne teksti mitte ainult samas keeles, vaid ka teistes keeltes.

> 💁 See on saadaval ainult kõne SDK-s; REST API-s pole tõlkimisfunktsioone sisse ehitatud.

### Cognitive Servicesi tõlketeenus

![Tõlketeenuse logo](../../../../../translated_images/et/azure-translator-logo.c6ed3a4a433edfd2.webp)

Translator on spetsiaalne tõlketeenus, millega saab tõlkida teksti ühest keelest ühte või mitmesse sihtkeelde. Lisaks tõlkimisele toetab see palju lisafunktsioone, sealhulgas roppuste varjamist. Samuti saad määrata konkreetsele sõnale või lausele kindla tõlke, jätta tõlkimata terminid, mida sa ei soovi tõlkida, või kasutada kindlat üldtuntud tõlget.

Näiteks kui tõlgid lauset „I have a Raspberry Pi”, mis viitab ühelauaarvutile, mõnda teise keelde, näiteks prantsuse keelde, soovid jätta nime „Raspberry Pi” muutmata ega tõlkida seda. Tulemuseks oleks „J’ai un Raspberry Pi”, mitte „J’ai une pi aux framboises”.

## Tõlkeressursi loomine

Selle õppetunni jaoks vajad Translatori ressurssi. Kasutad teksti tõlkimiseks REST API-t.

### Ülesanne – loo tõlkeressurss

1. Käivita terminalis või käsuviibas järgmine käsk, et luua oma `smart-timer` ressursirühmas tõlkeressurss.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Asenda `<location>` asukohaga, mida kasutasid ressursirühma loomisel.

1. Hangi tõlketeenuse võti:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Tee ühest võtmetest koopia.

## Tõlgete abil rakendustele mitme keele toe lisamine

Ideaalses maailmas peaks kogu sinu rakendus mõistma võimalikult paljusid keeli: alates kõne kuulamisest ja keele mõistmisest kuni kõnega vastamiseni. See nõuab palju tööd, mistõttu saavad tõlketeenused rakenduse valmimiseni kuluvat aega lühendada.

![Nutika taimeri arhitektuur: jaapani keele tõlkimine inglise keelde, töötlemine inglise keeles ja seejärel tagasi jaapani keelde tõlkimine](../../../../../translated_images/et/translated-smart-timer.08ac20057fdc5c37.webp)

Kujuta ette, et lood nutikat taimerit, mis kasutab algusest lõpuni inglise keelt: mõistab ingliskeelset kõnet, teisendab selle tekstiks, töötleb keelt inglise keeles, koostab vastused inglise keeles ja vastab ingliskeelse kõnega. Kui soovid lisada jaapani keele toe, võid alustada jaapanikeelse kõne tõlkimisest ingliskeelseks tekstiks, jätta rakenduse põhiosa samaks ja tõlkida vastuse teksti enne selle ettelugemist jaapani keelde. Nii saad kiiresti lisada jaapani keele toe ning hiljem laiendada rakenduse täielikule jaapanikeelsele toele.

> 💁 Masintõlkele toetumise puuduseks on see, et eri keeltes ja kultuurides väljendatakse samu mõtteid erinevalt, mistõttu ei pruugi tõlge vastata väljendile, mida ootad.

Masintõlge avab võimalusi ka rakendustele ja seadmetele, mis tõlgivad kasutajate loodud sisu selle loomise ajal. Ulmekirjanduses esinevad sageli „universaaltõlgid” – seadmed, mis tõlgivad võõrkeeli (tavaliselt) ameerika inglise keelde. Kui tulnukad välja arvata, on need seadmed vähem ulme ja rohkem tegelikkus. Juba praegu on olemas rakendusi ja seadmeid, mis pakuvad kõne ja kirjaliku teksti reaalajas tõlget, kasutades kõne- ja tõlketeenuste kombinatsioone.

Üks näide on [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) mobiilirakendus, mida tutvustatakse selles videos:

[![Microsoft Translatori reaalajas tõlke funktsioon kasutuses](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Vaata videot, klõpsates ülaloleval pildil

Kujuta ette, et sul on selline seade käepärast, eriti reisides või suheldes inimestega, kelle keelt sa ei oska. Automaatse tõlkeseadme olemasolu lennujaamades või haiglates parandaks märkimisväärselt nende ligipääsetavust.

✅ Uuri järele: kas müügil on tõlkimiseks mõeldud asjade interneti seadmeid? Aga nutiseadmetesse sisseehitatud tõlkevõimalusi?

> 👽 Kuigi meil pole tõelisi universaaltõlke, mis võimaldaksid tulnukatega rääkida, toetab [Microsoft Translator küll klingoni keelt](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Teksti tõlkimine tehisintellekti teenuse abil

Saad kasutada tehisintellekti teenust, et lisada see tõlkimisvõimalus oma nutikale taimerile.

### Ülesanne – tõlgi teksti tehisintellekti teenuse abil

Järgi sobivat juhendit, et teisendada oma asjade interneti seadmes teksti tõlkimise abil:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-translate-speech.md)
* [Üheplaadiarvuti – virtuaalseade](virtual-device-translate-speech.md)

---

## 🚀 Väljakutse

Kuidas saaks masintõlge olla kasulik muudele asjade interneti rakendustele peale nutiseadmete? Mõtle eri viisidele, kuidas tõlkimisest kasu saada – mitte ainult kõne, vaid ka teksti puhul.

## Järeltest

[Järeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Kordamine ja iseseisev õpe

* Loe masintõlke kohta lähemalt [Vikipeedia masintõlke lehelt](https://wikipedia.org/wiki/Machine_translation)
* Loe närvivõrgupõhise masintõlke kohta lähemalt [Vikipeedia närvivõrgupõhise masintõlke lehelt](https://wikipedia.org/wiki/Neural_machine_translation)
* Vaata Microsofti kõneteenuste toetatud keelte loendit [Microsoft Docsi kõneteenuse keele- ja hääletuge käsitlevast dokumentatsioonist](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Ülesanne

[Loo universaaltõlk](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->