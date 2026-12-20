# Įvadas į daiktų internetą

![Šios pamokos apžvalga sketchnote formatu](../../../../../translated_images/lt/lesson-1.2606670fa61ee904.webp)

> Sketchnote autorė: [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę versiją.

Ši pamoka buvo dėstoma kaip dalis [„Hello IoT“ serijos](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) iš [„Microsoft Reactor“](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pamoką sudarė 2 vaizdo įrašai: 1 valandos trukmės pamoka ir 1 valandos konsultacija, kurioje išsamiau nagrinėtos kai kurios pamokos dalys ir atsakyta į klausimus.

[![1 pamoka. Įvadas į daiktų internetą](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![1 pamoka. Įvadas į daiktų internetą – konsultacija](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Spustelėkite aukščiau esančius paveikslėlius, kad peržiūrėtumėte vaizdo įrašus

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Įvadas

Šioje pamokoje aptariamos kelios įvadinės daiktų interneto temos ir parodoma, kaip pradėti konfigūruoti aparatinę įrangą.

Šioje pamokoje aptarsime:

* [Kas yra „daiktų internetas“?](#what-is-the-internet-of-things)
* [IoT įrenginiai](#iot-devices)
* [Įrenginio paruošimas](#set-up-your-device)
* [IoT taikymo sritys](#applications-of-iot)
* [Aplink jus esančių IoT įrenginių pavyzdžiai](#examples-of-iot-devices-you-may-have-around-you)

## Kas yra „daiktų internetas“?

Terminą „daiktų internetas“ sugalvojo [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) 1999 m., norėdamas apibūdinti interneto susiejimą su fiziniu pasauliu naudojant jutiklius. Nuo tada šis terminas vartojamas apibūdinti bet kuriam įrenginiui, sąveikaujančiam su jį supančiu fiziniu pasauliu: renkančiam duomenis jutikliais arba sukuriančiam sąveiką realiame pasaulyje vykdikliais (įrenginiais, kurie ką nors atlieka, pavyzdžiui, įjungia jungiklį ar šviesos diodą), paprastai prijungtais prie kitų įrenginių arba interneto.

> **Jutikliai** renka informaciją apie aplinką, pavyzdžiui, matuoja greitį, temperatūrą ar vietą.
>
> **Vykdikliai** elektrinius signalus paverčia realaus pasaulio veiksmais, pavyzdžiui, suaktyvina jungiklį, įjungia šviesas, skleidžia garsus arba siunčia valdymo signalus kitai aparatinei įrangai, kad, pavyzdžiui, būtų įjungtas elektros lizdas.

IoT technologijų sritis apima ne vien įrenginius – jai priklauso ir debesijos paslaugos, galinčios apdoroti jutiklių duomenis arba siųsti užklausas prie IoT įrenginių prijungtiems vykdikliams. Jai priklauso ir įrenginiai, neturintys interneto ryšio arba jo nereikalaujantys; jie dažnai vadinami krašto įrenginiais. Tokie įrenginiai gali patys apdoroti jutiklių duomenis ir į juos reaguoti, paprastai naudodami debesijoje parengtus DI modelius.

IoT yra sparčiai auganti technologijų sritis. Apskaičiuota, kad 2020 m. pabaigoje buvo įdiegta ir prie interneto prijungta 30 milijardų IoT įrenginių. Prognozuojama, kad iki 2025 m. IoT įrenginiai surinks beveik 80 zettabaitų duomenų, arba 80 trilijonų gigabaitų. Tai tikrai daug duomenų!

![Diagrama, kurioje pavaizduotas aktyvių IoT įrenginių skaičius laikui bėgant: nuo mažiau nei 5 milijardų 2015 m. iki daugiau nei 30 milijardų 2025 m.; skaičius nuolat auga](../../../../../images/connected-iot-devices.svg)

✅ Šiek tiek pasidomėkite: kokia IoT įrenginių sugeneruotų duomenų dalis iš tikrųjų panaudojama, o kokia – iššvaistoma? Kodėl tiek daug duomenų ignoruojama?

Šie duomenys yra IoT sėkmės pagrindas. Norėdami sėkmingai kurti IoT sprendimus, turite suprasti, kokius duomenis reikia rinkti, kaip juos rinkti, kaip pagal juos priimti sprendimus ir, jei reikia, kaip tuos sprendimus panaudoti sąveikai su fiziniu pasauliu.

## IoT įrenginiai

Raidė **T** santrumpoje IoT reiškia **Things (daiktai)** – tai įrenginiai, sąveikaujantys su juos supančiu fiziniu pasauliu: renkantys jutiklių duomenis arba sukuriantys realaus pasaulio sąveiką vykdikliais.

Gamybai ar komerciniam naudojimui skirti įrenginiai, pavyzdžiui, vartotojų aktyvumo stebėjimo apyrankės ar pramoninių įrenginių valdikliai, paprastai gaminami pagal užsakymą. Juose naudojamos specialiai sukurtos plokštės, o kartais net ir procesoriai, pritaikyti konkrečiai užduočiai: pavyzdžiui, kad įrenginys būtų pakankamai mažas ir tilptų ant riešo arba pakankamai patvarus, kad veiktų aukštos temperatūros, didelės apkrovos ar stiprios vibracijos sąlygomis gamykloje.

Jei mokotės apie IoT arba kuriate įrenginio prototipą, pradėti reikės nuo kūrėjų rinkinio. Tai universalūs IoT įrenginiai, skirti kūrėjams; juose dažnai būna funkcijų, kurių nebūtų gamybiniame įrenginyje, pavyzdžiui, išoriniai kontaktai jutikliams ar vykdikliams prijungti, derinimo įranga arba papildomi ištekliai, kurie didelės apimties gamyboje be reikalo padidintų kainą.

Šie kūrėjų rinkiniai paprastai skirstomi į dvi kategorijas: mikrovaldiklius ir vienos plokštės kompiuterius. Čia juos trumpai pristatysime, o kitoje pamokoje aptarsime išsamiau.

> 💁 Jūsų telefoną taip pat galima laikyti universaliu IoT įrenginiu su įtaisytais jutikliais ir vykdikliais. Įvairios programėlės skirtingai naudoja jutiklius ir vykdiklius, sąveikaudamos su skirtingomis debesijos paslaugomis. Galite rasti net IoT vadovėlių, kuriuose IoT įrenginiu naudojama telefono programėlė.

### Mikrovaldikliai

Mikrovaldiklis (dar vadinamas MCU (angl. microcontroller unit – mikrovaldiklio įrenginys),) yra mažas kompiuteris, kurį sudaro:

🧠 vienas arba keli centriniai procesoriai (CPU) – mikrovaldiklio „smegenys“, vykdančios jūsų programą

💾 atmintis (RAM ir programos atmintis) – joje saugoma programa, duomenys ir kintamieji

🔌 programuojamos įvesties/išvesties (I/O) jungtys, skirtos ryšiui su išoriniais periferiniais įrenginiais (prijungtais įrenginiais,) pavyzdžiui, jutikliais ir vykdikliais

Mikrovaldikliai paprastai yra nebrangūs skaičiavimo įrenginiai; specialioje aparatinėje įrangoje naudojamų modelių vidutinė kaina sumažėjo iki maždaug JAV$0,50, o kai kurie įrenginiai kainuoja vos 0,03 JAV dolerio. Kūrėjų rinkiniai gali kainuoti vos$0,03 JAV dolerio. Kūrėjų rinkiniai gali kainuoti vos 4 JAV dolerius, o kaina auga pridedant daugiau funkcijų. „$4 JAV dolerius, o kaina auga pridedant daugiau funkcijų. „ [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)“ – mikrovaldiklių kūrėjų rinkinys iš [„Seeed studios“,](https://www.seeedstudio.com) turintis jutiklius, vykdiklius, Wi-Fi ir ekraną, kainuoja apie JAV$30.

![Wio Terminal](../../../../../translated_images/lt/wio-terminal.b8299ee16587db9a.webp)

> 💁 Ieškodami informacijos apie mikrovaldiklius internete, būkite atsargūs: paieškoje įvedę terminą **MCU** rasite daug informacijos apie „Marvel“ kino visatą, o ne apie mikrovaldiklius.

Mikrovaldikliai programuojami atlikti nedaug labai konkrečių užduočių, o ne veikti kaip universalūs kompiuteriai, tokie kaip asmeniniai ar „Mac“ kompiuteriai. Išskyrus labai specifinius atvejus, prie jų negalima prijungti monitoriaus, klaviatūros ir pelės ir naudoti bendrosios paskirties užduotims.

Mikrovaldiklių kūrėjų rinkiniuose paprastai būna papildomų jutiklių ir vykdiklių. Daugumoje plokščių yra vienas ar keli programuojami šviesos diodai ir kiti įrenginiai, pavyzdžiui, standartinės jungtys papildomiems jutikliams ar vykdikliams prijungti, naudojant įvairių gamintojų ekosistemas, arba įtaisyti jutikliai (paprastai populiariausi, pavyzdžiui, temperatūros jutikliai). Kai kuriuose mikrovaldikliuose įtaisytas belaidis ryšys, pavyzdžiui, „Bluetooth“ arba „Wi-Fi“, arba plokštėje yra papildomų mikrovaldiklių, suteikiančių šią galimybę.

> 💁 Mikrovaldikliai paprastai programuojami C/C++ kalba.

### Vienos plokštės kompiuteriai

Vienos plokštės kompiuteris – mažas skaičiavimo įrenginys, kurio visi pilnaverčio kompiuterio komponentai yra vienoje mažoje plokštėje. Jo techninės savybės panašios į stalinio ar nešiojamojo PC arba „Mac“ kompiuterio, jis veikia su visa operacine sistema, tačiau yra mažesnis, naudoja mažiau energijos ir kainuoja gerokai pigiau.

![„Raspberry Pi 4“](../../../../../translated_images/lt/raspberry-pi-4.fd4590d308c3d456.webp)

„Raspberry Pi“ yra vienas populiariausių vienos plokštės kompiuterių.

Kaip ir mikrovaldikliai, vienos plokštės kompiuteriai turi CPU, atmintį ir įvesties/išvesties kontaktus, tačiau turi ir papildomų funkcijų, pavyzdžiui, grafikos lustą monitoriui prijungti, garso išvestis ir USB prievadus klaviatūrai, pelei bei kitiems įprastiems USB įrenginiams, tokiems kaip internetinės kameros ar išoriniai kaupikliai, prijungti. Programos kartu su operacine sistema saugomos SD kortelėse arba standžiuosiuose diskuose, o ne į plokštę įmontuotame atminties luste.

> 🎓 Vienos plokštės kompiuterį galite įsivaizduoti kaip mažesnę ir pigesnę PC ar „Mac“ kompiuterio, kuriuo skaitote šį tekstą, versiją su papildomais GPIO (bendrosios paskirties įvesties/išvesties) kontaktais, skirtais sąveikai su jutikliais ir vykdikliais.

Vienos plokštės kompiuteriai yra pilnaverčiai kompiuteriai, todėl juos galima programuoti bet kuria kalba. IoT įrenginiai paprastai programuojami „Python“ kalba.

### Aparatinės įrangos pasirinkimas likusioms pamokoms

Visose tolesnėse pamokose yra užduočių, kuriose IoT įrenginys naudojamas sąveikai su fiziniu pasauliu ir ryšiui su debesija užmegzti. Kiekvienoje pamokoje galima rinktis iš 3 įrenginių: „Arduino“ (su „Seeed Studios Wio Terminal“), vienos plokštės kompiuterį – arba fizinį įrenginį („Raspberry Pi 4“) – arba virtualų vienos plokštės kompiuterį, veikiantį jūsų PC ar „Mac“ kompiuteryje.

Apie aparatinę įrangą, kurios reikės visoms užduotims atlikti, galite perskaityti [aparatinės įrangos vadove](../../../hardware.md).

> 💁 Užduotims atlikti nereikia pirkti jokios IoT aparatinės įrangos – viską galite atlikti naudodami virtualų vienos plokštės kompiuterį.

Aparatinę įrangą rinkitės patys – tai priklauso nuo to, ką turite namuose ar mokykloje ir kokią programavimo kalbą mokate arba ketinate išmokti. Abiejų tipų aparatinė įranga naudoja tą pačią jutiklių ekosistemą, todėl pradėję vienu būdu galėsite pereiti prie kito ir nepakeisti daugumos rinkinio dalių. Virtualus vienos plokštės kompiuteris prilygs mokymuisi su „Raspberry Pi“; jei vėliau įsigysite įrenginį ir jutiklius, didžiąją dalį kodo galėsite perkelti į „Pi“.

### „Arduino“ kūrėjų rinkinys

Jei norite išmokti kurti mikrovaldikliams, užduotis galite atlikti naudodami „Arduino“ įrenginį. Jums reikės pagrindinių C/C++ programavimo žinių, nes pamokose bus mokoma tik kodo, susijusio su „Arduino“ sistema, naudojamais jutikliais ir vykdikliais bei su debesija sąveikaujančiomis bibliotekomis.

Užduotims atlikti naudosite [„Visual Studio Code“](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) su [„PlatformIO“ plėtiniu, skirtu mikrovaldiklių kūrimui](https://platformio.org). Jei šį įrankį jau gerai išmanote, galite naudoti ir „Arduino IDE“; instrukcijų jai nepateiksime.

### Vienos plokštės kompiuterio kūrėjų rinkinys

Jei norite mokytis kurti IoT sprendimus naudojant vienos plokštės kompiuterius, užduotis galite atlikti su „Raspberry Pi“ arba virtualiu įrenginiu, veikiančiu jūsų PC ar „Mac“ kompiuteryje.

Jums reikės pagrindinių „Python“ programavimo žinių, nes pamokose bus mokoma tik kodo, susijusio su naudojamais jutikliais ir vykdikliais bei su debesija sąveikaujančiomis bibliotekomis.

> 💁 Jei norite išmokti programuoti „Python“ kalba, peržiūrėkite šias dvi vaizdo įrašų serijas:
>
> * [„Python“ pradedantiesiems](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Daugiau „Python“ pradedantiesiems](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Užduotims atlikti naudosite [„Visual Studio Code“.](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Jei naudojate „Raspberry Pi“, galite paleisti „Pi“ su pilnąja „Raspberry Pi OS“ darbalaukio versija ir programuoti tiesiai jame naudodami [„Raspberry Pi OS“ skirtą „VS Code“ versiją](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), arba paleisti „Pi“ kaip įrenginį be ekrano ir programuoti iš savo PC ar „Mac“ kompiuterio, naudodami „VS Code“ su plėtiniu [„Remote SSH“](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , kuris leidžia prisijungti prie „Pi“ ir redaguoti, derinti bei vykdyti kodą taip, tarsi programuotumėte tiesiai jame.

Jei pasirinksite virtualų įrenginį, programuosite tiesiai savo kompiuteryje. Užuot naudoję jutiklius ir vykdiklius, naudosite įrankį šiai aparatinei įrangai imituoti: galėsite nustatyti jutiklių reikšmes, o vykdiklių rezultatai bus rodomi ekrane.

## Įrenginio paruošimas

Prieš pradėdami programuoti IoT įrenginį, turėsite šiek tiek jį paruošti. Vadovaukitės toliau pateiktomis instrukcijomis, atitinkančiomis naudojamą įrenginį.

> 💁 Jei dar neturite įrenginio, skaitykite [aparatinės įrangos vadovą](../../../hardware.md) , kuris padės nuspręsti, kokį įrenginį naudosite ir kokios papildomos aparatinės įrangos reikės įsigyti. Aparatinės įrangos pirkti nebūtina, nes visus projektus galima vykdyti virtualioje aparatinėje įrangoje.

Šiose instrukcijose pateikiamos nuorodos į trečiųjų šalių svetaines, priklausančias naudojamos aparatinės įrangos ar įrankių kūrėjams. Taip užtikrinama, kad visada vadovausitės naujausiomis įvairių įrankių ir aparatinės įrangos instrukcijomis.

Vadovaudamiesi atitinkamu vadovu paruoškite įrenginį ir atlikite projektą „Hello World“. Tai bus pirmasis žingsnis kuriant IoT naktinę lemputę per 4 šios įvadinės dalies pamokas.

* [„Arduino“ – „Wio Terminal“](wio-terminal.md)
* [Vienos plokštės kompiuteris – „Raspberry Pi“](pi.md)
* [Vienos plokštės kompiuteris – virtualus įrenginys](virtual-device.md)

✅ Tiek „Arduino“, tiek vienos plokštės kompiuteriams naudosite VS Code. Jei dar nesate jo naudoję, daugiau apie jį skaitykite [VS Code svetainėje](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## IoT taikymo sritys

IoT apima daugybę naudojimo atvejų, kuriuos galima suskirstyti į kelias plačias grupes:

* Vartotojų IoT
* Komercinis IoT
* Pramoninis IoT
* Infrastruktūros IoT

✅ Šiek tiek pasidomėkite: kiekvienai iš toliau aprašytų sričių raskite po konkretų pavyzdį, kuris nepateiktas tekste.

### Vartotojų daiktų internetas

Vartotojų daiktų internetas – tai daiktų interneto įrenginiai, kuriuos vartotojai perka ir naudoja namuose. Kai kurie iš šių įrenginių yra nepaprastai naudingi, pavyzdžiui, išmanieji garsiakalbiai, išmaniosios šildymo sistemos ir robotai dulkių siurbliai. Kitų nauda kelia abejonių, pavyzdžiui, balsu valdomi čiaupai, kurių paskui negalite išjungti, nes valdymas balsu negirdi jūsų per bėgančio vandens garsą.

Vartotojų daiktų interneto įrenginiai padeda žmonėms daugiau nuveikti savo aplinkoje, ypač milijardui žmonių, turinčių negalią. Robotai dulkių siurbliai gali pasirūpinti švariomis grindimis žmonėms, turintiems judėjimo sunkumų ir negalintiems patiems siurbti, balsu valdomos orkaitės leidžia žmonėms, kurių regėjimas ar motorika riboti, įjungti orkaitę vien balsu, o sveikatos būklės stebėjimo įrenginiai leidžia pacientams patiems stebėti lėtines ligas ir reguliariau gauti išsamesnę informaciją apie savo būklę. Šie įrenginiai tampa tokie įprasti, kad jais kasdien naudojasi net maži vaikai. Pavyzdžiui, per COVID pandemiją nuotoliniu būdu besimokantys mokiniai išmaniųjų namų įrenginiuose nustatydavo laikmačius, padedančius sekti mokyklines užduotis, arba žadintuvus, primenančius apie artėjančias pamokas.

✅ Kokius vartotojų daiktų interneto įrenginius turite su savimi arba namuose?

### Komercinis daiktų internetas

Komercinis daiktų internetas apima daiktų interneto naudojimą darbo vietoje. Biure gali būti įrengti užimtumo jutikliai ir judesio detektoriai, kurie valdo apšvietimą ir šildymą, kad šviesa ir šildymas būtų išjungti, kai jų nereikia, taip sumažinant išlaidas ir išmetamą anglies dioksido kiekį. Gamykloje daiktų interneto įrenginiai gali stebėti pavojus saugai, pavyzdžiui, ar darbuotojai dėvi apsauginius šalmus arba ar triukšmas nepasiekė pavojingo lygio. Mažmeninėje prekyboje daiktų interneto įrenginiai gali matuoti šaldymo patalpų temperatūrą ir įspėti parduotuvės savininką, jei šaldytuvo ar šaldiklio temperatūra neatitinka reikalavimų, arba stebėti prekes lentynose ir nurodyti darbuotojams papildyti išparduotas atsargas. Transporto sektorius vis dažniau naudojasi daiktų internetu, kad stebėtų transporto priemonių buvimo vietą, fiksuotų nuvažiuotą ridą kelių naudotojo mokesčiams apskaičiuoti, sektų vairuotojų darbo valandas ir pertraukas arba praneštų darbuotojams, kai transporto priemonė artėja prie depo, kad jie galėtų pasiruošti ją pakrauti arba iškrauti.

✅ Kokius komercinio daiktų interneto įrenginius turite savo mokykloje arba darbo vietoje?

### Pramoninis daiktų internetas (IIoT)

Pramoninis daiktų internetas, arba IIoT, – tai daiktų interneto įrenginių naudojimas didelio masto įrenginiams valdyti ir prižiūrėti. Jis taikomas įvairiausiose srityse – nuo gamyklų iki skaitmeninio žemės ūkio.

Gamyklos daiktų interneto įrenginius naudoja įvairiais būdais. Įrenginius galima stebėti keliais jutikliais, fiksuojančiais tokius parametrus kaip temperatūra, vibracija ir sukimosi greitis. Šiuos duomenis galima stebėti, kad įrenginį būtų galima sustabdyti, jei jo veikimo parametrai viršija nustatytas ribas – pavyzdžiui, jei jis perkaista, jis išjungiamas. Duomenis taip pat galima kaupti ir analizuoti laikui bėgant, kad būtų galima atlikti prognozuojamąją techninę priežiūrą: DI modeliai analizuoja iki gedimo surinktus duomenis ir pagal juos numato kitus gedimus dar prieš jiems įvykstant.

Skaitmeninis žemės ūkis svarbus, jei planeta turi išmaitinti augančią populiaciją, ypač 2 milijardus žmonių 500 milijonų namų ūkių, kurie pragyvena iš [natūrinio ūkininkavimo](https://wikipedia.org/wiki/Subsistence_agriculture). Skaitmeninis žemės ūkis gali apimti vos kelis jutiklius, kainuojančius po kelis dolerius, arba didžiules komercines sistemas. Ūkininkas gali pradėti nuo temperatūros stebėjimo ir naudoti [augalų augimo laipsniadienius](https://wikipedia.org/wiki/Growing_degree-day) derliaus nuėmimo laikui prognozuoti. Jis gali susieti dirvožemio drėgmės stebėjimo sistemą su automatizuotu laistymu, kad augalai gautų tiek vandens, kiek reikia, bet ne daugiau – taip jie neišdžius, o vanduo nebus švaistomas. Ūkininkai žengia dar toliau ir naudoja dronus, palydovinius duomenis bei DI, kad stebėtų pasėlių augimą, ligas ir dirvožemio kokybę didžiuliuose dirbamos žemės plotuose.

✅ Kokie dar daiktų interneto įrenginiai galėtų padėti ūkininkams?

### Infrastruktūros daiktų internetas

Infrastruktūros daiktų internetas – tai vietinės ir pasaulinės infrastruktūros, kuria žmonės naudojasi kasdien, stebėjimas ir valdymas.

[Išmanieji miestai](https://wikipedia.org/wiki/Smart_city) yra miestai, kuriuose daiktų interneto įrenginiais renkami duomenys apie miestą ir naudojami jo veiklai gerinti. Tokie miestai paprastai valdomi bendradarbiaujant vietos valdžios institucijoms, akademinei bendruomenei ir vietos įmonėms; stebimos ir valdomos įvairios sritys – nuo transporto iki automobilių statymo ir taršos. Pavyzdžiui, Kopenhagos (Danija) gyventojams svarbi oro tarša, todėl ji matuojama, o duomenys naudojami informacijai apie švariausius dviračių ir bėgiojimo maršrutus pateikti.

[Išmanieji elektros tinklai](https://wikipedia.org/wiki/Smart_grid) leidžia geriau analizuoti elektros energijos paklausą, nes renkami duomenys apie suvartojimą atskiruose namuose. Šie duomenys gali padėti priimti sprendimus valstybės mastu, pavyzdžiui, kur statyti naujas elektrines, o asmeniniu lygmeniu suteikti vartotojams įžvalgų apie tai, kiek elektros jie suvartoja, kada ją naudoja, ir net pasiūlymų, kaip sumažinti išlaidas, pavyzdžiui, elektromobilius įkrauti naktį.

✅ Jei galėtumėte savo gyvenamojoje vietovėje įrengti daiktų interneto įrenginius bet kam matuoti, ką pasirinktumėte?

## Daiktų interneto įrenginių, kuriuos galite turėti aplink save, pavyzdžiai

Nustebtumėte sužinoję, kiek daug daiktų interneto įrenginių yra aplink jus. Rašau iš namų, o šie įrenginiai prijungti prie interneto ir turi išmaniųjų funkcijų, pavyzdžiui, juos galima valdyti programėle ar balsu arba jie gali siųsti duomenis į mano telefoną:

* Keli išmanieji garsiakalbiai
* Šaldytuvas, indaplovė, orkaitė ir mikrobangų krosnelė
* Saulės baterijų elektros energijos stebėjimo įrenginys
* Išmanieji kištukiniai lizdai
* Vaizdo skambutis prie durų ir apsaugos kameros
* Išmanusis termostatas su keliais išmaniaisiais kambario jutikliais
* Garažo durų atidarytuvas
* Namų pramogų sistemos ir balsu valdomi televizoriai
* Šviestuvai
* Fizinio aktyvumo ir sveikatos stebėjimo įrenginiai

Visų šių tipų įrenginiai turi jutiklius ir/arba vykdiklius bei palaiko ryšį su internetu. Telefonu galiu patikrinti, ar garažo durys atidarytos, ir paprašyti išmaniojo garsiakalbio jas uždaryti. Galiu net nustatyti laikmatį, kad durys automatiškai užsidarytų, jei naktį vis dar būtų atidarytos. Kai suskamba durų skambutis, galiu telefonu pamatyti, kas atėjo, kad ir kurioje pasaulio vietoje būčiau, ir pasikalbėti su atėjusiuoju per skambutyje įmontuotą garsiakalbį bei mikrofoną. Galiu stebėti gliukozės kiekį kraujyje, širdies ritmą ir miego ypatumus, ieškodamas duomenų dėsningumų, kurie padėtų pagerinti sveikatą. Galiu valdyti šviesas per debesiją ir sėdėti tamsoje, kai nutrūksta interneto ryšys.

---

## 🚀 Iššūkis

Išvardykite kuo daugiau daiktų interneto įrenginių, esančių jūsų namuose, mokykloje arba darbo vietoje – jų gali būti daugiau, nei manote!

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Apžvalga ir savarankiškas mokymasis

Pasidomėkite vartotojų daiktų interneto projektų nauda ir nesėkmėmis. Naujienų svetainėse paieškokite straipsnių apie atvejus, kai kažkas nepavyko, pavyzdžiui, dėl privatumo pažeidimų, aparatinės įrangos problemų ar ryšio trūkumo.

Keletas pavyzdžių:

* Peržiūrėkite „Twitter“ paskyrą **[Internet of Sh*t](https://twitter.com/internetofshit)** *(įspėjimas dėl keiksmažodžių)* joje rasite gerų vartotojų daiktų interneto nesėkmių pavyzdžių.
* [c|net – „Mano Apple Watch išgelbėjo man gyvybę“: 5 žmonės pasakoja savo istorijas](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net – ADT technikas prisipažino daugelį metų šnipinėjęs klientų kamerų transliacijas](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(įspėjimas – nesuderintas vojerizmas)*

## Užduotis

[Išnagrinėkite daiktų interneto projektą](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->