# Podpora viacerých jazykov

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-24.4246968ed058510a.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Toto video poskytuje prehľad služieb Azure Speech. Zahŕňa prevod reči na text a textu na reč z predchádzajúcich lekcií, ako aj preklad reči, ktorému sa venuje táto lekcia:

[![Rozpoznávanie reči pomocou niekoľkých riadkov Pythonu z Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Úvod

V posledných 3 lekciách ste sa naučili, ako pomocou umelej inteligencie prevádzať reč na text, porozumieť jazyku a prevádzať text na reč. Ďalšou oblasťou ľudskej komunikácie, v ktorej môže pomôcť umelá inteligencia, je preklad jazykov – prevod z jedného jazyka do druhého, napríklad z angličtiny do francúzštiny.

V tejto lekcii sa naučíte používať umelú inteligenciu na preklad textu, vďaka čomu bude váš inteligentný časovač komunikovať s používateľmi vo viacerých jazykoch.

V tejto lekcii sa budeme venovať týmto témam:

* [Preklad textu](#translate-text)
* [Prekladateľské služby](#translation-services)
* [Vytvorenie prostriedku Translator](#create-a-translator-resource)
* [Podpora viacerých jazykov v aplikáciách pomocou prekladov](#support-multiple-languages-in-applications-with-translations)
* [Preklad textu pomocou služby umelej inteligencie](#translate-text-using-an-ai-service)

> 🗑 Toto je posledná lekcia v tomto projekte, takže po jej dokončení a vypracovaní zadania nezabudnite odstrániť svoje cloudové služby. Tieto služby budete potrebovať na dokončenie zadania, preto ho najprv dokončite.
>
> V prípade potreby si pozrite [príručku na vyčistenie projektu](../../../clean-up.md) s pokynmi, ako to urobiť.

## Preklad textu

Preklad textu je problém informatiky, ktorému sa výskumníci venujú už viac ako 70 rokov. Až teraz sa ho vďaka pokroku v oblasti umelej inteligencie a výpočtového výkonu darí riešiť tak dobre, že preklady sú takmer rovnako kvalitné ako tie od ľudských prekladateľov.

> 💁 Jeho počiatky siahajú ešte ďalej do minulosti, až k [Al-Kindimu](https://wikipedia.org/wiki/Al-Kindi), arabskému kryptografovi z 9. storočia, ktorý vyvinul techniky jazykového prekladu

### Strojový preklad

Preklad textu sa začal ako technológia známa pod názvom strojový preklad (MT), ktorá dokáže prekladať medzi rôznymi jazykovými dvojicami. Strojový preklad funguje tak, že slová v jednom jazyku nahrádza slovami v inom jazyku a používa techniky na výber správneho spôsobu prekladu fráz alebo častí viet v prípadoch, keď doslovný preklad nedáva zmysel.

> 🎓 Keď prekladatelia podporujú preklad z jedného jazyka do druhého, hovoríme o *jazykových dvojiciach*. Rôzne nástroje podporujú rôzne jazykové dvojice a ich ponuka nemusí byť úplná. Prekladač môže napríklad podporovať jazykovú dvojicu angličtina – španielčina a španielčina – taliančina, ale nie angličtina – taliančina.

Napríklad vetu „Hello world“ možno preložiť z angličtiny do francúzštiny nahradením slova „Hello“ slovom „Bonjour“ a slova „world“ slovami „le monde“. Výsledkom je správny preklad „Bonjour le monde“.

Nahrádzanie slov nefunguje, keď sa v rôznych jazykoch tá istá vec vyjadruje rôznymi spôsobmi. Napríklad anglická veta „My name is Jim“ sa do francúzštiny prekladá ako „Je m'appelle Jim“, čo doslova znamená „Volám sa Jim“. „Je“ znamená po francúzsky „ja“, „moi“ znamená „mňa“, no spája sa so slovesom, keďže sa začína samohláskou, a mení sa tak na „m'“. „Appelle“ znamená „volať“ a „Jim“ sa neprekladá, pretože ide o meno, nie o slovo, ktoré možno preložiť. Problémom je aj slovosled: jednoduchým nahradením slov vo vete „Je m'appelle Jim“ by vzniklo „Ja sa volám Jim“, čo má iný slovosled ako anglická veta.

> 💁 Niektoré slová sa nikdy neprekladajú – moje meno je Jim bez ohľadu na to, v akom jazyku ma predstavíte. Pri preklade do jazykov, ktoré používajú iné abecedy alebo odlišné písmená pre jednotlivé hlásky, možno slová *transliterovať*, teda vybrať písmená alebo znaky, ktorých výslovnosť zodpovedá zvuku pôvodného slova.

Problémom pri preklade sú aj idiomy. Ide o frázy, ktorých zaužívaný význam sa líši od doslovného výkladu jednotlivých slov. Anglický idiom „I've got ants in my pants“ napríklad doslova neznamená, že má niekto v oblečení mravce, ale že je nepokojný. Ak by ste ho preložili do nemčiny, poslucháča by ste zmiatli, pretože nemecká verzia znamená „Mám čmeliaky v zadku“.

> 💁 Preklad komplikujú aj rozdiely medzi regiónmi. V americkej angličtine slovo „pants“ v idiome „ants in your pants“ označuje nohavice, zatiaľ čo v britskej angličtine označuje spodnú bielizeň.

✅ Ak hovoríte viacerými jazykmi, skúste si spomenúť na frázy, ktoré sa nedajú preložiť doslovne

Systémy strojového prekladu sa opierajú o rozsiahle databázy pravidiel, ktoré opisujú, ako prekladať určité frázy a idiomy, a tiež o štatistické metódy, ktoré spomedzi možných možností vyberajú najvhodnejšie preklady. Tieto štatistické metódy využívajú rozsiahle databázy textov, ktoré ľudia preložili do viacerých jazykov, a vyberajú najpravdepodobnejší preklad. Táto technika sa nazýva *štatistický strojový preklad*. Niektoré z týchto systémov používajú medzireprezentácie jazyka, vďaka ktorým sa jeden jazyk najprv preloží do medzijazyka a následne z neho do ďalšieho jazyka. Pridanie ďalších jazykov tak vyžaduje preklady do medzijazyka a z neho, nie preklady medzi všetkými ostatnými jazykmi.

### Neurónový preklad

Neurónový preklad využíva možnosti umelej inteligencie a zvyčajne prekladá celé vety pomocou jedného modelu. Tieto modely sa trénujú na rozsiahlych súboroch údajov, ktoré preložili ľudia, napríklad na webových stránkach, knihách a dokumentoch Organizácie Spojených národov.

Modely neurónového prekladu bývajú menšie ako modely strojového prekladu, pretože nepotrebujú rozsiahle databázy fráz a idiomov. Moderné služby umelej inteligencie na preklad často kombinujú viaceré techniky vrátane štatistického strojového prekladu a neurónového prekladu.

Neexistuje presný preklad medzi žiadnou jazykovou dvojicou. Rôzne prekladové modely vytvoria mierne odlišné výsledky v závislosti od údajov použitých na ich trénovanie. Preklady nie sú vždy symetrické – ak preložíte vetu z jedného jazyka do druhého a potom späť do prvého, výsledná veta sa môže mierne líšiť od pôvodnej.

✅ Vyskúšajte rôzne online prekladače, napríklad [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), alebo aplikáciu Apple Translate. Porovnajte preklady niekoľkých viet. Skúste tiež vetu preložiť jedným prekladačom a potom ju preložiť späť pomocou iného.

## Prekladateľské služby

Existuje niekoľko služieb umelej inteligencie, ktoré môžete vo svojich aplikáciách použiť na preklad reči a textu.

### Služba Speech v rámci Cognitive Services

![Logo služby Speech](../../../../../translated_images/sk/azure-speech-logo.a1f08c4befb0159f.webp)

Služba Speech, ktorú ste používali v predchádzajúcich lekciách, dokáže prekladať rozpoznanú reč. Pri rozpoznávaní reči si môžete vyžiadať nielen text reči v rovnakom jazyku, ale aj v iných jazykoch.

> 💁 Táto funkcia je dostupná iba v súprave Speech SDK; rozhranie REST API nemá preklad zabudovaný.

### Služba Translator v rámci Cognitive Services

![Logo služby Translator](../../../../../translated_images/sk/azure-translator-logo.c6ed3a4a433edfd2.webp)

Služba Translator je špecializovaná prekladateľská služba, ktorá dokáže preložiť text z jedného jazyka do jedného alebo viacerých cieľových jazykov. Okrem prekladu podporuje mnoho ďalších funkcií vrátane maskovania vulgarizmov. Umožňuje tiež zadať konkrétny preklad určitého slova alebo vety, pracovať s výrazmi, ktoré nechcete prekladať, alebo určiť konkrétny zaužívaný preklad.

Ak napríklad prekladáte vetu „I have a Raspberry Pi“, ktorá označuje jednodeskový počítač, do iného jazyka, napríklad do francúzštiny, názov „Raspberry Pi“ by ste mali ponechať bez zmeny a neprekladať ho. Výsledkom by malo byť „J’ai un Raspberry Pi“, nie „J’ai une pi aux framboises“.

## Vytvorenie prostriedku Translator

V tejto lekcii budete potrebovať prostriedok Translator. Na preklad textu použijete rozhranie REST API.

### Úloha – vytvorenie prostriedku Translator

1. V termináli alebo príkazovom riadku spustite nasledujúci príkaz a vytvorte prostriedok Translator vo svojej `smart-timer` skupine prostriedkov.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní skupiny prostriedkov.

1. Získajte kľúč služby Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Skopírujte si jeden z kľúčov.

## Podpora viacerých jazykov v aplikáciách pomocou prekladov

V ideálnom prípade by vaša aplikácia mala rozumieť čo najväčšiemu počtu jazykov – od rozpoznávania reči a porozumenia jazyku až po hlasové odpovede. Je to náročná úloha, a preto môžu prekladateľské služby urýchliť uvedenie aplikácie do prevádzky.

![Architektúra inteligentného časovača, ktorý prekladá z japončiny do angličtiny, spracúva informácie v angličtine a potom ich prekladá späť do japončiny](../../../../../translated_images/sk/translated-smart-timer.08ac20057fdc5c37.webp)

Predstavte si, že vytvárate inteligentný časovač, ktorý používa angličtinu v celom procese: rozumie hovorenej angličtine, prevádza ju na text, spracúva porozumenie jazyku v angličtine, vytvára odpovede v angličtine a odpovedá po anglicky. Ak by ste chceli pridať podporu japončiny, mohli by ste začať prekladom hovorenej japončiny na anglický text, ponechať jadro aplikácie nezmenené a potom pred vyslovením odpovede preložiť text odpovede do japončiny. Takto by ste mohli rýchlo pridať podporu japončiny a neskôr rozšíriť aplikáciu o plnú podporu japončiny v celom procese.

> 💁 Nevýhodou spoliehania sa na strojový preklad je, že v rôznych jazykoch a kultúrach sa tie isté veci vyjadrujú odlišne, takže preklad nemusí zodpovedať výrazu, ktorý očakávate.

Strojový preklad tiež otvára nové možnosti pre aplikácie a zariadenia, ktoré dokážu prekladať obsah vytvorený používateľmi priamo počas jeho vytvárania. V sci-fi sa často objavujú „univerzálne prekladače“ – zariadenia, ktoré dokážu prekladať z mimozemských jazykov do (zvyčajne) americkej angličtiny. Ak odhliadneme od mimozemšťanov, tieto zariadenia už nie sú takou sci-fi, ale skôr vedeckým faktom. Existujú aplikácie a zariadenia, ktoré v reálnom čase prekladajú hovorenú reč aj písaný text pomocou kombinácie služieb na rozpoznávanie reči a preklad.

Jedným z príkladov je aplikácia [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) pre mobilné telefóny, ktorú predstavuje toto video:

[![Ukážka funkcie živého prekladu v aplikácii Microsoft Translator](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

Predstavte si, že by ste takéto zariadenie mali k dispozícii, najmä pri cestovaní alebo pri rozhovore s ľuďmi, ktorých jazyk nepoznáte. Automatické prekladacie zariadenia na letiskách alebo v nemocniciach by výrazne zlepšili dostupnosť služieb.

✅ Zistite viac: Sú na trhu dostupné nejaké prekladacie zariadenia IoT? A čo možnosti prekladu zabudované v inteligentných zariadeniach?

> 👽 Hoci zatiaľ neexistujú skutočné univerzálne prekladače, ktoré by nám umožnili rozprávať sa s mimozemšťanmi, [Microsoft Translator podporuje aj klingončinu](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Preklad textu pomocou služby umelej inteligencie

Pomocou služby umelej inteligencie môžete do svojho inteligentného časovača pridať túto funkciu prekladu.

### Úloha – preklad textu pomocou služby umelej inteligencie

Podľa príslušnej príručky preložte text na svojom zariadení IoT:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Jednodeskový počítač – Raspberry Pi](pi-translate-speech.md)
* [Jednodeskový počítač – virtuálne zariadenie](virtual-device-translate-speech.md)

---

## 🚀 Výzva

Ako môžu strojové preklady priniesť úžitok aj iným aplikáciám IoT, nielen inteligentným zariadeniam? Zamyslite sa nad rôznymi spôsobmi, ako môžu preklady pomôcť nielen pri hovorenom slove, ale aj pri texte.

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Opakovanie a samostatné štúdium

* Viac o strojovom preklade sa dočítate na stránke Wikipédie o [strojovom preklade](https://wikipedia.org/wiki/Machine_translation)
* Viac o neurónovom strojovom preklade sa dočítate na stránke Wikipédie o [neurónovom strojovom preklade](https://wikipedia.org/wiki/Neural_machine_translation)
* Zoznam podporovaných jazykov služieb Microsoft Speech nájdete v dokumentácii [o jazykovej a hlasovej podpore služby Speech na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Zadanie

[Vytvorte univerzálny prekladač](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->