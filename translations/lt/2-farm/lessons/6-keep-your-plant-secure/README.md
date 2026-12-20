# Apsaugokite savo augalą

![Šios pamokos apžvalga sketchnote formatu](../../../../../translated_images/lt/lesson-10.829c86b80b9403bb.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę jo versiją.

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Įvadas

Per kelias pastarąsias pamokas sukūrėte dirvožemio stebėjimo daiktų interneto įrenginį ir prijungėte jį prie debesijos. Bet kas, jei konkuruojančio ūkininko pasamdyti įsilaužėliai perimtų jūsų daiktų interneto įrenginių valdymą? O kas, jei jie siųstų aukštus dirvožemio drėgmės rodmenis, kad augalai niekada nebūtų laistomi, arba įjungtų laistymo sistemą ir paliktų ją veikti nuolat, taip nužudydami augalus dėl perlaistymo ir išleisdami didžiulę sumą vandeniui?

Šioje pamokoje sužinosite, kaip apsaugoti daiktų interneto įrenginius. Kadangi tai paskutinė šio projekto pamoka, taip pat sužinosite, kaip pašalinti debesijos išteklius ir sumažinti galimas išlaidas.

Šioje pamokoje aptarsime:

* [Kodėl reikia apsaugoti daiktų interneto įrenginius?](#why-do-you-need-to-secure-iot-devices)
* [Kriptografiją](#cryptography)
* [Apsaugokite savo daiktų interneto įrenginius](#secure-your-iot-devices)
* [Sukurkite ir naudokite X.509 sertifikatą](#generate-and-use-an-x.509-certificates)

> 🗑 Tai paskutinė šio projekto pamoka, todėl baigę ją ir užduotį nepamirškite pašalinti debesijos paslaugų. Užduočiai atlikti jų reikės, tad pirmiausia būtinai užbaikite užduotį.
>
> Jei reikia instrukcijų, kaip tai padaryti, žr. [projekto išteklių pašalinimo vadovą](../../../clean-up.md) .

## Kodėl reikia apsaugoti daiktų interneto įrenginius?

Daiktų interneto saugumas reiškia, kad prie jūsų debesijos daiktų interneto paslaugos gali prisijungti ir telemetrijos duomenis jai siųsti tik numatyti įrenginiai, o komandas įrenginiams gali siųsti tik jūsų debesijos paslauga. Daiktų interneto duomenys taip pat gali būti asmeniniai, įskaitant medicininius ar intymius duomenis, todėl kuriant visą programą reikia pasirūpinti saugumu, kad šie duomenys nebūtų nutekinti.

Jei jūsų daiktų interneto programa nėra saugi, kyla įvairių pavojų:

* Netikras įrenginys gali siųsti neteisingus duomenis ir dėl to programa reaguos netinkamai. Pavyzdžiui, jis gali nuolat siųsti aukštus dirvožemio drėgmės rodmenis, todėl laistymo sistema niekada neįsijungs ir augalai žus dėl vandens trūkumo
* Neleistini naudotojai gali skaityti duomenis iš daiktų interneto įrenginių, įskaitant asmeninius ar verslui svarbius duomenis
* Įsilaužėliai gali siųsti komandas, kad valdytų įrenginį taip, jog sugadintų jį arba prijungtą aparatinę įrangą
* Prisijungę prie daiktų interneto įrenginio, įsilaužėliai gali juo pasinaudoti, kad patektų į kitus tinklus ir pasiektų privačias sistemas
* Piktavaliai naudotojai gali pasiekti asmens duomenis ir panaudoti juos šantažui

Tai tikri atvejai, kurie nuolat pasitaiko. Keletas pavyzdžių buvo pateikta ankstesnėse pamokose, o štai dar keli:

* 2018 m. įsilaužėliai pasinaudojo atviru „Wi-Fi“ prieigos tašku akvariumo termostate, kad patektų į kazino tinklą ir pavogtų duomenis. [„The Hacker News“ – į kazino įsilaužta per prie interneto prijungtą akvariumo termometrą](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016 m. „Mirai“ botnetas surengė paslaugų trikdymo ataką prieš interneto paslaugų teikėją „Dyn“ ir sutrikdė didelės interneto dalies veikimą. Šis botnetas pasitelkė kenkėjišką programinę įrangą, kad prisijungtų prie daiktų interneto įrenginių, pavyzdžiui, DVR įrašymo įrenginių ir kamerų, kuriuose buvo naudojami numatytieji naudotojų vardai ir slaptažodžiai, o tada surengė ataką. [„The Guardian“ – ekspertų teigimu, interneto veiklą sutrikdžiusi DDoS ataka buvo didžiausia tokio pobūdžio istorijoje](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* „Spiral Toys“ duomenų bazė su jų prie interneto prijungtų žaislų „CloudPets“ naudotojų duomenimis buvo viešai pasiekiama internete. [Troy Hunt – nutekinti ir išpirkos reikalavimams panaudoti duomenys iš prijungtų „CloudPets“ meškiukų, atskleisti vaikų balso pranešimai](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* „Strava“ pažymėjo bėgikus, pro kuriuos prabėgote, ir parodė jų maršrutus, todėl nepažįstami žmonės galėjo sužinoti, kur gyvenate. [Kim Komndo – kūno rengybos programėlė gali nuvesti nepažįstamąjį tiesiai prie jūsų namų – pakeiskite šį nustatymą](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Pasidomėkite: paieškokite daugiau daiktų interneto įsilaužimų ir duomenų nutekėjimo atvejų, ypač susijusių su asmeniniais daiktais, tokiais kaip prie interneto prijungiami dantų šepetėliai ar svarstyklės. Pagalvokite, kokį poveikį tokie įsilaužimai gali turėti aukoms ar klientams.

> 💁 Saugumas – labai plati tema, o šioje pamokoje aptarsime tik kai kuriuos pagrindinius įrenginio prijungimo prie debesijos aspektus. Kitos neaptariamos temos: duomenų pakeitimų stebėjimas jiems perduodant, tiesioginis įsilaužimas į įrenginius ar įrenginių konfigūracijos pakeitimai. Įsilaužimai į daiktų interneto įrenginius kelia tokią didelę grėsmę, kad buvo sukurtos tokios priemonės kaip [„Azure Defender for IoT“](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Šios priemonės panašios į antivirusines ir saugumo priemones, kurias galite turėti savo kompiuteryje, tik skirtos mažiems, mažai energijos naudojantiems daiktų interneto įrenginiams.

## Kriptografija

Prisijungdamas prie daiktų interneto paslaugos, įrenginys naudoja identifikatorių, kad būtų atpažintas. Problema ta, kad šį identifikatorių galima nukopijuoti – įsilaužėlis gali sukurti kenkėjišką įrenginį, kuris naudoja tokį patį identifikatorių kaip tikras įrenginys, bet siunčia neteisingus duomenis.

![Tiek tikri, tiek kenkėjiški įrenginiai galėtų naudoti tą patį identifikatorių telemetrijos duomenims siųsti](../../../../../translated_images/lt/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Šią problemą galima išspręsti siunčiamus duomenis paverčiant užšifruotu formatu, naudojant tam tikrą reikšmę, kurią žino tik įrenginys ir debesija. Šis procesas vadinamas *šifravimu*, o duomenims užšifruoti naudojama reikšmė vadinama *šifravimo raktu*.

![Jei naudojamas šifravimas, priimami tik užšifruoti pranešimai, o kiti atmetami](../../../../../translated_images/lt/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Tuomet debesijos paslauga gali paversti duomenis atgal į skaitomą formatą. Šis procesas vadinamas *iššifravimu*, naudojant tą patį šifravimo raktą arba *iššifravimo raktą*. Jei pranešimo nepavyksta iššifruoti raktu, vadinasi, į įrenginį buvo įsilaužta, todėl pranešimas atmetamas.

Šifravimo ir iššifravimo metodas vadinamas *kriptografija*.

### Ankstyvoji kriptografija

Seniausi kriptografijos būdai buvo pakeitimo šifrai, atsiradę prieš 3 500 metų. Taikant pakeitimo šifrą viena raidė pakeičiama kita. Pavyzdžiui, [Cezario šifras](https://wikipedia.org/wiki/Caesar_cipher) pagrįstas abėcėlės raidžių pastūmimu nustatytu skaičiumi vietų; tik užšifruoto pranešimo siuntėjas ir numatytas gavėjas žino, per kiek raidžių pastumti.

„ [Vigenère“ šifras](https://wikipedia.org/wiki/Vigenère_cipher) šį metodą išplėtojo: tekstui užšifruoti buvo naudojami žodžiai, todėl kiekviena pradinio teksto raidė buvo pastumiama skirtingu atstumu, o ne visada tuo pačiu raidžių skaičiumi.

Kriptografija buvo naudojama įvairiais tikslais, pavyzdžiui, siekiant apsaugoti senovės Mesopotamijos puodžių glazūros receptą, rašyti slaptus meilės laiškelius Indijoje ar slėpti senovės Egipto magiškus užkeikimus.

### Šiuolaikinė kriptografija

Šiuolaikinė kriptografija yra gerokai pažangesnė, todėl ją įveikti sunkiau nei ankstyvuosius metodus. Duomenims šifruoti joje naudojama sudėtinga matematika ir tiek daug galimų raktų, kad neįmanoma surengti visų variantų perrinkimo atakos.

Kriptografija įvairiai naudojama saugiam ryšiui užtikrinti. Jei skaitote šį puslapį „GitHub“, galbūt pastebėjote, kad svetainės adresas prasideda *HTTPS*, Tai reiškia, kad ryšys tarp jūsų naršyklės ir „GitHub“ žiniatinklio serverių yra užšifruotas. Jei kas nors galėtų perskaityti tarp jūsų naršyklės ir „GitHub“ perduodamą interneto srautą, negalėtų suprasti duomenų, nes jie užšifruoti. Kompiuteris gali net užšifruoti visus standžiajame diske esančius duomenis, kad juos pavogęs žmogus negalėtų perskaityti jokių jūsų duomenų be slaptažodžio.

> 🎓 HTTPS reiškia „HyperText Transfer Protocol“ **Secure**

Deja, ne viskas yra saugu. Kai kurie įrenginiai visai neapsaugoti, kiti apsaugoti lengvai nulaužiamais raktais, o kartais visuose to paties tipo įrenginiuose naudojamas tas pats raktas. Pasitaikė atvejų, kai labai asmeniški daiktų interneto įrenginiai turėjo tą patį slaptažodį, skirtą prisijungti prie jų per „Wi-Fi“ ar „Bluetooth“. Jei galite prisijungti prie savo įrenginio, galite prisijungti ir prie kito žmogaus įrenginio. Prisijungę galėtumėte pasiekti labai privačius duomenis arba valdyti jo įrenginį.

> 💁 Nepaisant šiuolaikinės kriptografijos sudėtingumo ir teiginių, kad šifravimo įveikimas gali užtrukti milijardus metų, dėl kvantinių kompiuterių atsirado galimybė per labai trumpą laiką įveikti visus žinomus šifravimo metodus!

### Simetriniai ir asimetriniai raktai

Šifravimas būna dviejų tipų – simetrinis ir asimetrinis.

**Simetrinis** šifravimas reiškia, kad duomenims užšifruoti ir iššifruoti naudojamas tas pats raktas. Tą patį raktą turi žinoti ir siuntėjas, ir gavėjas. Tai mažiausiai saugus šifravimo tipas, nes raktu reikia kažkaip pasidalyti. Kad galėtų nusiųsti gavėjui užšifruotą pranešimą, siuntėjui gali tekti pirmiausia nusiųsti gavėjui raktą.

![Naudojant simetrinio rakto šifravimą, pranešimui užšifruoti ir iššifruoti naudojamas tas pats raktas](../../../../../translated_images/lt/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Jei raktas būtų pavogtas perduodant arba įsilaužėliai įsilaužtų į siuntėjo ar gavėjo įrenginį ir rastų raktą, šifravimą būtų galima įveikti.

![Simetrinio rakto šifravimas saugus tik tada, jei įsilaužėlis negauna rakto – priešingu atveju jis gali perimti ir iššifruoti pranešimą](../../../../../translated_images/lt/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetrinis** šifravimas naudoja 2 raktus – šifravimo ir iššifravimo, vadinamus viešuoju/ir privačiuoju raktu. Pranešimui užšifruoti naudojamas viešasis raktas, tačiau juo negalima pranešimo iššifruoti; privačiuoju raktu pranešimą galima iššifruoti, bet negalima užšifruoti.

![Asimetrinio šifravimo atveju duomenims užšifruoti ir iššifruoti naudojami skirtingi raktai. Šifravimo raktas siunčiamas visiems pranešimų siuntėjams, kad jie galėtų užšifruoti pranešimą prieš siųsdami jį gavėjui, kuriam priklauso raktai](../../../../../translated_images/lt/send-message-asymmetric.7abe327c62615b8c.webp)

Gavėjas pasidalija savo viešuoju raktu, o siuntėjas jį naudoja pranešimui užšifruoti. Išsiuntęs pranešimą, gavėjas jį iššifruoja privačiuoju raktu. Asimetrinis šifravimas saugesnis, nes gavėjas laiko privatųjį raktą paslaptyje ir niekam jo neatskleidžia. Viešuoju raktu gali naudotis bet kas, nes juo galima tik šifruoti pranešimus.

Simetrinis šifravimas yra spartesnis už asimetrinį, o asimetrinis – saugesnis. Kai kuriose sistemose naudojami abu būdai: asimetriniu šifravimu užšifruojamas ir perduodamas simetrinis raktas, o tada simetriniu raktu užšifruojami visi duomenys. Taip simetriniu raktu saugiau pasidalyti siuntėjui ir gavėjui, o duomenis užšifruoti ir iššifruoti galima greičiau.

## Apsaugokite savo daiktų interneto įrenginius

Daiktų interneto įrenginius galima apsaugoti simetriniu arba asimetriniu šifravimu. Simetrinį šifravimą lengviau naudoti, bet jis mažiau saugus.

### Simetriniai raktai

Konfigūruodami daiktų interneto įrenginį darbui su „IoT Hub“, naudojote ryšio eilutę. Štai ryšio eilutės pavyzdys:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Šią ryšio eilutę sudaro trys kabliataškiais atskirtos dalys; kiekvienoje jų yra raktas ir reikšmė:

| Raktas | Reikšmė | Aprašas |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | „IoT Hub“ URL adresas |
| DeviceId | `soil-moisture-sensor` | Unikalus įrenginio ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Simetrinis raktas, žinomas įrenginiui ir „IoT Hub“ |

Paskutinė šios ryšio eilutės dalis – `SharedAccessKey`, tai simetrinis raktas, kurį žino ir įrenginys, ir „IoT Hub“. Šis raktas niekada nesiunčiamas nei iš įrenginio į debesiją, nei iš debesijos į įrenginį. Vietoj to jis naudojamas siunčiamiems arba gaunamiems duomenims užšifruoti.

✅ Atlikite eksperimentą. Kaip manote, kas nutiks, jei pakeisite `SharedAccessKey` ryšio eilutės dalį prijungdami daiktų interneto įrenginį? Išbandykite.

Pirmą kartą bandydamas prisijungti, įrenginys siunčia bendros prieigos parašo (SAS) žetoną, kurį sudaro „IoT Hub“ URL adresas, laiko žyma, nurodanti, kada baigs galioti prieigos parašas (paprastai praėjus 1 dienai nuo dabartinio laiko)ir parašas. Šį parašą sudaro URL adresas ir galiojimo pabaigos laikas, užšifruoti ryšio eilutėje esančiu bendros prieigos raktu.

„IoT Hub“ iššifruoja šį parašą bendros prieigos raktu ir, jei iššifruota reikšmė sutampa su URL adresu ir galiojimo pabaigos laiku, leidžia įrenginiui prisijungti. Taip pat patikrinama, ar dabartinis laikas yra ankstesnis už galiojimo pabaigos laiką, kad kenkėjiškas įrenginys negalėtų perimti tikro įrenginio SAS žetono ir jo panaudoti.

Tai išradingas būdas patikrinti, ar siuntėjas yra tinkamas įrenginys. Nusiuntęs tam tikrus žinomus duomenis ir iššifruotu, ir užšifruotu pavidalu, serveris gali patikrinti įrenginį: iššifravus užšifruotus duomenis, gautas rezultatas turi sutapti su nusiųsta iššifruota versija. Jei sutampa, vadinasi, siuntėjas ir gavėjas turi tą patį simetrinio šifravimo raktą.

> 💁 Dėl galiojimo pabaigos laiko jūsų daiktų interneto įrenginys turi žinoti tikslų laiką. Paprastai jis gaunamas iš [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) serverio. Jei laikas netikslus, prisijungti nepavyks.

Prisijungus, visi duomenys, siunčiami iš įrenginio į „IoT Hub“ arba iš „IoT Hub“ į įrenginį, bus užšifruoti bendros prieigos raktu.

✅ Kaip manote, kas nutiks, jei keli įrenginiai naudos tą pačią ryšio eilutę?

> 💁 Saugumo požiūriu bloga praktika yra saugoti šį raktą kode. Jei įsilaužėlis gaus jūsų pradinį kodą, jis galės gauti ir jūsų raktą. Be to, išleidžiant kodą tai apsunkina darbą, nes kiekvienam įrenginiui tektų iš naujo kompiliuoti kodą su atnaujintu raktu. Geriau įkelti šį raktą iš aparatinės įrangos saugos modulio – IoT įrenginyje esančio lusto, kuriame saugomos užšifruotos reikšmės, kurias gali nuskaityti jūsų kodas.
>
> Mokantis apie IoT dažnai paprasčiau įrašyti raktą į kodą, kaip darėte ankstesnėje pamokoje, tačiau turite užtikrinti, kad šis raktas nebūtų įtrauktas į viešąją pradinio kodo versijų kontrolės sistemą.

Įrenginiai turi 2 raktus ir 2 atitinkamas prisijungimo eilutes. Taip galite keisti raktus – pereiti nuo vieno rakto prie kito, jei pirmasis būtų pažeistas, o pirmąjį raktą sugeneruoti iš naujo.

### X.509 sertifikatai

Kai naudojate asimetrinį šifravimą su viešojo/ir privačiojo rakto pora, savo viešąjį raktą turite pateikti visiems, kurie nori jums siųsti duomenis. Problema ta, kaip rakto gavėjas gali būti tikras, kad tai iš tikrųjų jūsų viešasis raktas, o ne kažkas kitas, apsimetantis jumis? Užuot pateikę raktą, galite pateikti savo viešąjį raktą sertifikate, kurį patikrino patikima trečioji šalis. Toks sertifikatas vadinamas X.509 sertifikatu.

X.509 sertifikatai yra skaitmeniniai dokumentai, kuriuose pateikiama viešojo/ir privačiojo rakto poros viešojo rakto dalis. Juos paprastai išduoda viena iš kelių patikimų organizacijų, vadinamų [sertifikavimo centrais](https://wikipedia.org/wiki/Certificate_authority) (SC), o sertifikavimo centras juos pasirašo skaitmeniniu parašu, patvirtindamas, kad raktas galioja ir priklauso jums. Pasitikite sertifikatu ir tuo, kad viešasis raktas priklauso asmeniui, kuriam, kaip nurodyta sertifikate, jis priklauso, nes pasitikite sertifikavimo centru – panašiai kaip pasitikite pasu ar vairuotojo pažymėjimu, nes pasitikite juos išdavusia šalimi. Sertifikatai kainuoja, todėl bandymams taip pat galite „pasirašyti patys“ – tai yra patys sukurti ir pasirašyti sertifikatą.

> 💁 Niekada nenaudokite paties pasirašyto sertifikato gamybinėje versijoje.

Šiuose sertifikatuose yra įvairių laukų, įskaitant informaciją apie tai, kam priklauso viešasis raktas, jį išdavusį sertifikavimo centrą, galiojimo laikotarpį ir patį viešąjį raktą. Prieš naudojant sertifikatą, gera praktika yra jį patikrinti ir įsitikinti, kad jį pasirašė pirminis sertifikavimo centras.

✅ Visą sertifikato laukų sąrašą rasite [„Microsoft“ vadove „Understanding X.509 Public Key Certificates“](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Naudodami X.509 sertifikatus, tiek siuntėjas, tiek gavėjas turės savo viešuosius ir privačiuosius raktus, taip pat X.509 sertifikatus, kuriuose pateikiamas viešasis raktas. Tada jie kažkokiu būdu apsikeičia X.509 sertifikatais, siųsdami duomenis šifruoja juos vienas kito viešaisiais raktais, o gautus duomenis iššifruoja savo privačiuoju raktu.

![Užuot bendrinę viešąjį raktą, galite bendrinti sertifikatą. Sertifikato naudotojas gali patikrinti, ar jis išduotas jums, kreipdamasis į jį pasirašiusį sertifikavimo centrą.](../../../../../translated_images/lt/send-message-certificate.9cc576ac1e46b76e.webp)

Vienas didelis X.509 sertifikatų naudojimo privalumas – juos galima bendrinti tarp įrenginių. Galite sukurti vieną sertifikatą, įkelti jį į IoT Hub ir naudoti visuose įrenginiuose. Tada kiekvienam įrenginiui tereikia žinoti privatųjį raktą, kad galėtų iššifruoti iš IoT Hub gaunamus pranešimus.

Sertifikatą, kurį jūsų įrenginys naudoja IoT Hub siunčiamiems pranešimams šifruoti, paskelbė „Microsoft“. Tai tas pats sertifikatas, kurį naudoja daugelis „Azure“ paslaugų; kartais jis būna integruotas į SDK

> 💁 Atminkite, viešasis raktas yra būtent tai – viešas. „Azure“ viešuoju raktu galima tik šifruoti į „Azure“ siunčiamus duomenis, o ne juos iššifruoti, todėl jį galima bendrinti visur, įskaitant pradinį kodą. Pavyzdžiui, jį galite rasti [„Azure IoT C“ SDK pradiniame kode](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509 sertifikatai turi daug specifinių terminų. Kai kurių galimų terminų apibrėžtis rasite [X.509 sertifikatų terminų paaiškinime pradedantiesiems](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## X.509 sertifikato generavimas ir naudojimas

X.509 sertifikato generavimo veiksmai:

1. Sukurkite viešojo/ir privačiojo rakto porą. Vienas plačiausiai naudojamų viešojo/ir privačiojo rakto poros generavimo algoritmų vadinamas [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Pateikite viešąjį raktą ir susijusius duomenis pasirašyti sertifikavimo centrui arba pasirašykite patys

„Azure CLI“ turi komandų, skirtų sukurti naują įrenginio tapatybę IoT Hub ir automatiškai sugeneruoti viešojo/ir privačiojo rakto porą bei sukurti paties pasirašytą sertifikatą.

> 💁 Jei norite išsamiai susipažinti su veiksmais, o ne naudoti „Azure CLI“, juos rasite [„Microsoft IoT Hub“ dokumentacijos vadove „Using OpenSSL to create self-signed certificates“](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Užduotis – įrenginio tapatybės sukūrimas naudojant X.509 sertifikatą

1. Vykdykite šią komandą, kad užregistruotumėte naują įrenginio tapatybę ir automatiškai sugeneruotumėte raktus bei sertifikatus:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` į savo IoT Hub pavadinimą.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Užduotis – X.509 sertifikato naudojimas įrenginio kode

Vadovaudamiesi atitinkamu vadovu, prijunkite savo IoT įrenginį prie debesijos naudodami X.509 sertifikatą:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Vienplokštis kompiuteris – Raspberry Pi/Virtualusis IoT įrenginys](single-board-computer-x509.md)

---

## 🚀 Iššūkis

„Azure“ paslaugoms, pavyzdžiui, išteklių grupėms ir IoT Hub, kurti, tvarkyti ir naikinti galima keliais būdais. Vienas iš jų – [„Azure“ portalas](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – žiniatinklio sąsaja su grafine naudotojo sąsaja, skirta „Azure“ paslaugoms tvarkyti.

Eikite į [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ir išbandykite portalą. Pabandykite jame sukurti IoT Hub, o tada jį panaikinti.

**Patarimas** – kurdami paslaugas portale, išteklių grupės iš anksto kurti nereikia – ją galima sukurti kuriant paslaugą. Baigę būtinai ją panaikinkite!

Daug dokumentacijos, mokomųjų medžiagų ir vadovų apie „Azure“ portalą rasite [„Azure“ portalo dokumentacijoje](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Apžvalga ir savarankiškas mokymasis

* Skaitykite apie kriptografijos istoriją [Vikipedijos kriptografijos istorijos puslapyje](https://wikipedia.org/wiki/History_of_cryptography).
* Skaitykite apie X.509 sertifikatus [Vikipedijos X.509 puslapyje](https://wikipedia.org/wiki/X.509).

## Užduotis

[Sukurkite naują IoT įrenginį](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->