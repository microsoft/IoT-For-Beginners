# Usposobite zaznavalnik kakovosti sadja

![Pregled lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnot je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta videoposnetek predstavlja storitev Azure Custom Vision, ki jo bomo obravnavali v tej lekciji.

[![Custom Vision – strojno učenje na preprost način | Oddaja Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Uvod

Nedavni porast umetne inteligence (AI) in strojnega učenja (ML) razvijalcem danes ponuja širok nabor zmogljivosti. Modele ML je mogoče naučiti prepoznavati različne stvari na slikah, vključno z nezrelim sadjem, kar lahko uporabimo v napravah IoT za pomoč pri razvrščanju pridelkov med žetvijo ali med predelavo v tovarnah in skladiščih.

V tej lekciji boste spoznali klasifikacijo slik – uporabo modelov ML za razlikovanje med slikami različnih stvari. Naučili se boste usposobiti klasifikator slik za razlikovanje med dobrim in slabim sadjem, ki je premalo ali preveč zrelo, obtolčeno ali gnilo.

V tej lekciji bomo obravnavali:

* [Uporaba umetne inteligence in strojnega učenja za razvrščanje hrane](#using-ai-and-ml-to-sort-food)
* [Klasifikacija slik s strojnim učenjem](#image-classification-via-machine-learning)
* [Usposabljanje klasifikatorja slik](#train-an-image-classifier)
* [Preizkušanje klasifikatorja slik](#test-your-image-classifier)
* [Ponovno usposabljanje klasifikatorja slik](#retrain-your-image-classifier)

## Uporaba umetne inteligence in strojnega učenja za razvrščanje hrane

Prehranjevanje svetovnega prebivalstva je zahtevno, zlasti po ceni, ki omogoča dostopnost hrane vsem. Med največjimi stroški je delo, zato se kmetje vse bolj obračajo k avtomatizaciji in orodjem, kot je IoT, da bi zmanjšali stroške dela. Ročno obiranje je delovno intenzivno (in pogosto zelo naporno delo), zato ga nadomeščajo stroji, zlasti v bogatejših državah. Uporaba strojev za obiranje sicer prinaša prihranke, vendar ima tudi slabost – pridelkov med obiranjem ni mogoče razvrščati.

Vsi pridelki ne dozorijo enakomerno. Na rastlini paradižnika so lahko na primer še vedno zeleni plodovi, ko je večina že pripravljena za obiranje. Čeprav je njihovo zgodnje obiranje potratno, je za kmeta ceneje in preprosteje, da vse pobere s stroji in nezrele pridelke pozneje zavrže.

✅ Oglejte si različne vrste sadja ali zelenjave, ki rastejo na bližnjih kmetijah ali na vašem vrtu, ali pa jih poiščite v trgovini. Ali so vsi enako zreli ali opazite razlike?

Z razmahom avtomatiziranega obiranja se je razvrščanje pridelkov s polja preselilo v tovarne. Hrana je potovala po dolgih tekočih trakovih, ob katerih so ekipe ljudi pregledovale pridelke in odstranjevale vse, kar ni ustrezalo zahtevanim standardom kakovosti. Stroji so pocenili obiranje, vendar je ročno razvrščanje hrane še vedno predstavljalo strošek.

![Če zazna rdeč paradižnik, ta nemoteno nadaljuje pot. Če zazna zelen paradižnik, ga vzvod potisne v zabojnik za odpadke](../../../../../translated_images/sl/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Naslednji korak je bila uporaba strojev za razvrščanje, vgrajenih v obiralnike ali nameščenih v predelovalnih obratih. Prva generacija teh strojev je uporabljala optične senzorje za zaznavanje barv, ki so krmilili aktuatorje in z vzvodi ali sunki zraka potiskali zelene paradižnike v zabojnik za odpadke, rdeči paradižniki pa so nadaljevali pot po sistemu tekočih trakov.

V tem videoposnetku zeleni paradižniki med padanjem z enega tekočega traku na drugega padejo v zabojnik, potem ko jih zaznajo in vanj potisnejo vzvodi.

✅ Kakšne pogoje bi morali zagotoviti v tovarni ali na polju, da bi ti optični senzorji delovali pravilno?

Najnovejši razvoj teh strojev za razvrščanje izkorišča umetno inteligenco in strojno učenje. Uporabljajo modele, naučene razlikovati dobre pridelke od slabih, ne le na podlagi očitnih barvnih razlik, kot so zeleni in rdeči paradižniki, temveč tudi na podlagi subtilnejših razlik v videzu, ki lahko kažejo na bolezen ali obtolčenost.

## Klasifikacija slik s strojnim učenjem

Pri tradicionalnem programiranju vzamete podatke, zanje uporabite algoritem in dobite rezultat. V zadnjem projektu ste na primer vzeli koordinate GPS in geografsko omejitev, uporabili algoritem, ki ga je zagotovil Azure Maps, ter dobili rezultat, ki je povedal, ali je bila točka znotraj ali zunaj geografske omejitve. Vnesete več podatkov in dobite več rezultatov.

![Pri tradicionalnem razvoju uporabimo vhodne podatke in algoritem, da dobimo rezultat. Pri strojnem učenju se vhodni podatki in rezultati uporabijo za učenje modela, ki lahko nato na podlagi novih vhodnih podatkov ustvari nove rezultate](../../../../../translated_images/sl/traditional-vs-ml.5c20c169621fa539.webp)

Strojno učenje obrne ta postopek – začnete s podatki in znanimi rezultati, algoritem strojnega učenja pa se uči iz podatkov. Nato lahko vzamete naučeni algoritem, imenovan *model strojnega učenja* ali *model*, in vanj vnesete nove podatke, da dobite nov rezultat.

> 🎓 Postopek, pri katerem se algoritem strojnega učenja uči iz podatkov, se imenuje *učenje*. Vhodni podatki in znani rezultati se imenujejo *učni podatki*.

Modelu bi lahko na primer kot vhodne učne podatke posredovali milijone slik nezrelih banan, pri čemer bi bil učni rezultat nastavljen na `unripe`, nato pa še milijone slik zrelih banan, pri čemer bi bil rezultat nastavljen na `ripe`. Algoritem ML bi nato na podlagi teh podatkov ustvaril model. Modelu bi nato posredovali novo sliko banane, on pa bi napovedal, ali je banana na sliki zrela ali nezrela.

> 🎓 Rezultati modelov ML se imenujejo *napovedi*

![Dve banani: pri prvi je napoved 99,7 % zrelosti in 0,3 % nezrelosti, pri drugi pa 1,4 % zrelosti in 98,6 % nezrelosti](../../../../../translated_images/sl/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Modeli ML ne podajo binarnega odgovora, temveč verjetnosti. Modelu lahko na primer posredujemo sliko banane, ta pa napove, da je banana `ripe` zrela z verjetnostjo 99,7 % in `unripe` nezrela z verjetnostjo 0,3 %. Vaša koda bi nato izbrala najverjetnejšo napoved in določila, da je banana zrela.

Model ML, ki se uporablja za zaznavanje takšnih slik, se imenuje *klasifikator slik* – posredujemo mu označene slike, nato pa nove slike razvršča na podlagi teh oznak.

> 💁 To je poenostavljena razlaga, saj obstaja veliko drugih načinov učenja modelov, pri katerih označeni rezultati niso vedno potrebni, na primer nenadzorovano učenje. Če želite izvedeti več o strojnem učenju, si oglejte [ML for beginners, 24-lekcijski učni načrt o strojnem učenju](https://aka.ms/ML-beginners).

## Usposabljanje klasifikatorja slik

Za uspešno usposabljanje klasifikatorja slik potrebujete milijone slik. Ko pa je klasifikator slik enkrat naučen na milijonih ali milijardah raznovrstnih slik, ga lahko znova uporabite in usposobite z manjšo zbirko slik ter dosežete odlične rezultate. Ta postopek se imenuje *prenosno učenje*.

> 🎓 Pri prenosnem učenju znanje iz obstoječega modela ML prenesete v nov model, ki temelji na novih podatkih.

Ko je klasifikator slik usposobljen za prepoznavanje najrazličnejših slik, lahko zelo dobro prepoznava oblike, barve in vzorce. Prenosno učenje modelu omogoča, da pri prepoznavanju delov slik uporabi že pridobljeno znanje in z njim prepoznava nove slike.

![Ko znate prepoznavati oblike, jih lahko sestavite v različne kombinacije in tako ustvarite čoln ali mačko](../../../../../translated_images/sl/shapes-to-images.1a309f0ea88dd66f.webp)

To si lahko predstavljate podobno kot otroške knjige z oblikami: ko prepoznate polkrog, pravokotnik in trikotnik, lahko glede na njihovo razporeditev prepoznate jadrnico ali mačko. Klasifikator slik prepozna oblike, prenosno učenje pa ga nauči, katera kombinacija predstavlja čoln, mačko ali zrelo banano.

Pri tem vam lahko pomagajo številna orodja, vključno s storitvami v oblaku, s katerimi lahko usposobite model in ga nato uporabljate prek spletnih API-jev.

> 💁 Usposabljanje teh modelov zahteva veliko računske moči, običajno prek grafičnih procesnih enot oziroma GPU-jev. Ista specializirana strojna oprema, zaradi katere so igre na konzoli Xbox videti osupljivo, se lahko uporablja tudi za usposabljanje modelov strojnega učenja. Z oblakom lahko najamete zmogljive računalnike z grafičnimi procesnimi enotami in tako modele usposabljate z računsko močjo, ki jo potrebujete, natanko toliko časa, kot jo potrebujete.

## Custom Vision

Custom Vision je orodje v oblaku za usposabljanje klasifikatorjev slik. Klasifikator lahko usposobite že z majhnim številom slik. Slike lahko naložite prek spletnega portala, spletnega API-ja ali SDK-ja ter vsaki sliki dodelite *oznako* s klasifikacijo te slike. Nato model usposobite in preizkusite njegovo delovanje. Ko ste z modelom zadovoljni, lahko objavite njegove različice, do katerih je mogoče dostopati prek spletnega API-ja ali SDK-ja.

![Logotip Azure Custom Vision](../../../../../translated_images/sl/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Model Custom Vision lahko usposobite že s samo 5 slikami na posamezno klasifikacijo, vendar je več slik bolje. Boljše rezultate lahko dosežete z vsaj 30 slikami.

Custom Vision je del zbirke Microsoftovih orodij za umetno inteligenco, imenovane Cognitive Services. To so orodja umetne inteligence, ki jih lahko uporabljate brez usposabljanja ali z manjšo količino usposabljanja. Med njimi so prepoznavanje in prevajanje govora, razumevanje jezika ter analiza slik. V Azure so na voljo kot storitve z brezplačno ravnjo.

> 💁 Brezplačna raven povsem zadostuje za ustvarjanje modela, njegovo usposabljanje in uporabo pri razvoju. Omejitve brezplačne ravni si lahko ogledate na strani [Omejitve in kvote Custom Vision v Microsoftovi dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Naloga – ustvarite vir kognitivnih storitev

Če želite uporabljati Custom Vision, morate najprej z Azure CLI v Azure ustvariti dva vira kognitivnih storitev: enega za usposabljanje s Custom Vision in drugega za napovedovanje s Custom Vision.

1. Ustvarite skupino virov za ta projekt z imenom `fruit-quality-detector`

1. Z naslednjim ukazom ustvarite brezplačen vir za usposabljanje s Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju skupine virov.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Uporabite `S0` sku, če že imate brezplačen račun za katero koli storitev Cognitive Services.

1. Z naslednjim ukazom ustvarite brezplačen vir za napovedovanje s Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju skupine virov.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Naloga – ustvarite projekt klasifikatorja slik

1. Odprite portal Custom Vision na naslovu [CustomVision.ai](https://customvision.ai)in se vpišite z Microsoftovim računom, ki ste ga uporabili za svoj račun Azure.

1. Sledite razdelku [Ustvarjanje novega projekta v hitrem vodniku za izdelavo klasifikatorja](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) v Microsoftovi dokumentaciji, da ustvarite nov projekt Custom Vision. Uporabniški vmesnik se lahko spremeni, zato je ta dokumentacija vedno najnovejši vir informacij.

    Projekt poimenujte `fruit-quality-detector`.

    Pri ustvarjanju projekta uporabite `fruit-quality-detector-training` vir, ki ste ga ustvarili prej. Izberite vrsto projekta *Classification* vrsto klasifikacije *Multiclass* in domeno *Food* .

    ![Nastavitve projekta Custom Vision z imenom fruit-quality-detector, brez opisa, z virom fruit-quality-detector-training, vrsto projekta classification, vrsto klasifikacije multi class in domeno food](../../../../../translated_images/sl/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Vzemite si nekaj časa in raziščite uporabniški vmesnik Custom Vision za svoj klasifikator slik.

### Naloga – usposobite projekt klasifikatorja slik

Za usposabljanje klasifikatorja slik boste potrebovali več slik sadja dobre in slabe kakovosti, ki jih boste označili kot dobre in slabe, na primer slike zrele in prezrele banane.

> 💁 Ti klasifikatorji lahko razvrščajo slike česar koli. Če nimate pri roki sadja različne kakovosti, lahko uporabite dve različni vrsti sadja ali pa mačke in pse!

Najbolje je, da je na vsaki sliki samo sadje, pri čemer naj bo ozadje enotno ali pa naj se ozadja zelo razlikujejo. Poskrbite, da v ozadju ne bo ničesar, kar bi bilo značilno samo za zrelo ali nezrelo sadje.

> 💁 Pomembno je, da za posamezno oznako ne uporabljate značilnih ozadij ali predmetov, ki niso povezani s klasificirano stvarjo. Sicer se lahko zgodi, da bo klasifikator razvrščal slike samo na podlagi ozadja. Nekoč so klasifikator za kožnega raka učili na slikah običajnih in rakavih znamenj, pri čemer so bila ob rakavih znamenjih vedno ravnila za merjenje njihove velikosti. Izkazalo se je, da je klasifikator skoraj 100-odstotno natančno prepoznaval ravnila na slikah, ne pa rakavih znamenj.

Klasifikatorji slik delujejo pri zelo nizki ločljivosti. Storitev Custom Vision lahko na primer sprejme učne in napovedne slike velikosti do 10240x10240, vendar model uči in izvaja na slikah velikosti 227x227. Večje slike se zmanjšajo na to velikost, zato poskrbite, da predmet, ki ga klasificirate, zavzema velik del slike; sicer je lahko na manjši sliki, ki jo uporabi klasifikator, premajhen.

1. Zberite slike za svoj klasifikator. Za učenje klasifikatorja potrebujete vsaj 5 slik za vsako oznako, vendar velja: več jih je, bolje je. Potrebovali boste tudi nekaj dodatnih slik za preizkušanje klasifikatorja. Vse te slike naj prikazujejo isti predmet, vendar naj bodo različne. Na primer:

    * Z dvema zrelima bananama posnemite nekaj fotografij vsake iz različnih kotov; posnemite vsaj 7 fotografij (5 za učenje, 2 za preizkušanje), v najboljšem primeru pa še več.

        ![Fotografije dveh različnih banan](../../../../../translated_images/sl/banana-training-images.530eb203346d73bc.webp)

    * Enak postopek ponovite z dvema nezrelima bananama

    Imeti bi morali vsaj 10 učnih slik, od tega vsaj 5 zrelih in 5 nezrelih, ter 4 preizkusne slike: 2 zreli in 2 nezreli. Slike naj bodo v obliki PNG ali JPEG in manjše od 6 MB. Če jih na primer ustvarite z iPhonom, so lahko v visokoločljivostni obliki HEIC, zato jih bo treba pretvoriti in morda tudi pomanjšati. Več slik je bolje, imeti pa bi morali podobno število zrelih in nezrelih.

    Če nimate tako zrelega kot nezrelega sadja, lahko uporabite različne vrste sadja ali katera koli dva predmeta, ki ju imate pri roki. Nekaj primerov slik najdete tudi v mapi [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) z zrelimi in nezrelimi bananami, ki jih lahko uporabite.

1. Sledite navodilom v razdelku [Upload and tag images v hitrem začetku za izdelavo klasifikatorja v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) za prenos učnih slik. Zrelo sadje označite kot `ripe`, nezrelo sadje pa kot `unripe`.

    ![Pogovorna okna za prenos prikazujejo nalaganje fotografij zrelih in nezrelih banan](../../../../../translated_images/sl/image-upload-bananas.0751639f3815e0ec.webp)

1. Sledite navodilom v razdelku [Train the classifier v hitrem začetku za izdelavo klasifikatorja v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) za učenje klasifikatorja slik na prenesenih slikah.

    Izbirali boste lahko med različnimi vrstami učenja. Izberite **Quick Training**.

Klasifikator se bo nato začel učiti. Učenje bo trajalo nekaj minut.

> 🍌 Če se odločite pojesti sadje med učenjem klasifikatorja, najprej poskrbite, da boste imeli dovolj slik za preizkušanje.!

## Preizkusite klasifikator slik

Ko je klasifikator naučen, ga lahko preizkusite tako, da mu posredujete novo sliko za klasifikacijo.

### Naloga – preizkusite klasifikator slik

1. Sledite navodilom v razdelku [Test your model v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) za preizkušanje klasifikatorja slik. Uporabite preizkusne slike, ki ste jih ustvarili prej, ne pa slik, ki ste jih uporabili za učenje.

    ![Nezrela banana, ki jo je model z 98,9-odstotno verjetnostjo prepoznal kot nezrelo, z 1,1-odstotno verjetnostjo pa kot zrelo](../../../../../translated_images/sl/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Preizkusite vse preizkusne slike, ki so vam na voljo, in opazujte verjetnosti.

## Znova učite klasifikator slik

Ko preizkusite klasifikator, morda ne bo dal pričakovanih rezultatov. Klasifikatorji slik uporabljajo strojno učenje za napovedovanje vsebine slike na podlagi verjetnosti, da določene značilnosti slike ustrezajo določeni oznaki. Klasifikator ne razume vsebine slike – ne ve, kaj je banana, in ne razume, zakaj je nekaj banana in ne čoln. Klasifikator lahko izboljšate tako, da ga znova naučite s slikami, ki jih je napačno razvrstil.

Vsakič, ko uporabite možnost hitrega preizkusa za napoved, se slika in rezultati shranijo. Te slike lahko uporabite za ponovno učenje modela.

### Naloga – znova naučite klasifikator slik

1. Sledite navodilom v razdelku [Use the predicted image for training v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) za ponovno učenje modela in vsaki sliki dodelite pravilno oznako.

1. Ko je model znova naučen, ga preizkusite z novimi slikami.

---

## 🚀 Izziv

Kaj mislite, da bi se zgodilo, če bi uporabili sliko jagode z modelom, naučenim na bananah, ali sliko napihljive banane, osebe v bananinem kostumu ali celo rumenega risanega lika, na primer nekoga iz Simpsonovih?

Preizkusite in si oglejte napovedi. Slike za preizkus lahko poiščete z iskalnikom [Bing Image search](https://www.bing.com/images/trending).

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Ponavljanje in samostojno učenje

* Ko ste učili klasifikator, ste verjetno videli vrednosti za *Precision*, *Recall*, in *AP* ki ocenjujejo ustvarjeni model. Več o teh vrednostih lahko preberete v razdelku [Evaluate the classifier v hitrem začetku za izdelavo klasifikatorja v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Več o izboljšanju klasifikatorja preberite v razdelku [How to improve your Custom Vision model v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Naloga

[Naučite klasifikator za več vrst sadja in zelenjave](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->