# Nastavenie časovača a hlasová spätná väzba

![Ilustrovaný prehľad tejto lekcie](../../../../../translated_images/sk/lesson-23.f38483e1d4df4828.webp)

> Ilustrácia sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Úvod

Inteligentní asistenti nie sú zariadenia na jednosmernú komunikáciu. Hovoríte na ne a ony odpovedajú:

„Alexa, nastav časovač na 3 minúty“

„Dobre, časovač je nastavený na 3 minúty“

V posledných 2 lekciách ste sa naučili, ako previesť reč na text a potom z tohto textu získať požiadavku na nastavenie časovača. V tejto lekcii sa naučíte, ako nastaviť časovač na zariadení IoT, odpovedať používateľovi hovorenými slovami a potvrdiť nastavenie časovača, ako aj upozorniť ho, keď časovač uplynie.

V tejto lekcii sa budeme venovať:

* [Prevod textu na reč](#text-to-speech)
* [Nastavenie časovača](#set-the-timer)
* [Prevod textu na reč](#convert-text-to-speech)

## Prevod textu na reč

Prevod textu na reč, ako už názov napovedá, je proces prevodu textu na zvuk obsahujúci daný text v podobe hovorených slov. Základným princípom je rozdeliť slová v texte na jednotlivé zvuky (známe ako fonémy), a spojiť zvukové nahrávky týchto zvukov, buď pomocou vopred nahratého zvuku, alebo zvuku generovaného modelmi umelej inteligencie.

![Tri fázy typických systémov na prevod textu na reč](../../../../../translated_images/sk/tts-overview.193843cf3f5ee09f.webp)

Systémy na prevod textu na reč majú zvyčajne 3 fázy:

* Analýza textu
* Lingvistická analýza
* Generovanie zvukovej vlny

### Analýza textu

Analýza textu zahŕňa spracovanie zadaného textu a jeho prevod na slová, ktoré možno použiť na generovanie reči. Ak napríklad prevediete text „Hello world“, analýza textu nie je potrebná a tieto dve slová možno previesť na reč. Ak však máte text „1234“, môže byť potrebné previesť ho buď na slová „One thousand, two hundred thirty four“, alebo „One, two, three, four“ v závislosti od kontextu. Vo vete „I have 1234 apples“ by to bolo „One thousand, two hundred thirty four“, ale vo vete „The child counted 1234“ by to bolo „One, two, three, four“.

Vytvorené slová sa líšia nielen podľa jazyka, ale aj podľa jazykovej oblasti. Napríklad v americkej angličtine sa číslo 120 povie „One hundred twenty“, zatiaľ čo v britskej angličtine „One hundred and twenty“, pričom za slovom označujúcim stovky sa používa „and“.

✅ Medzi ďalšie príklady, ktoré si vyžadujú analýzu textu, patria „in“ ako skrátená forma slova inch a „st“ ako skrátená forma slov saint a street. Napadnú vám ďalšie príklady slov vo vašom jazyku, ktoré sú bez kontextu nejednoznačné?

Po určení slov sa odošlú na lingvistickú analýzu.

### Lingvistická analýza

Lingvistická analýza rozkladá slová na fonémy. Fonémy nezávisia len od použitých písmen, ale aj od ostatných písmen v slove. Napríklad v angličtine sa zvuk písmena „a“ v slovách „car“ a „care“ líši. Angličtina má pre 26 písmen abecedy 44 rôznych foném, pričom niektoré písmená zdieľajú rovnakú fonému, napríklad rovnakú fonému na začiatku slov „circle“ a „serpent“.

✅ Zistite si viac: Aké fonémy má váš jazyk?

Po prevedení slov na fonémy potrebujú tieto fonémy ďalšie údaje, ktoré pomáhajú určiť intonáciu a upravovať tón alebo trvanie podľa kontextu. Napríklad v angličtine možno zvýšením výšky hlasu zmeniť vetu na otázku; zvýšenie výšky hlasu pri poslednom slove naznačuje otázku.

Napríklad veta „You have an apple“ je oznamovacia a hovorí, že máte jablko. Ak sa výška hlasu na konci zvýši, najmä pri slove „apple“, veta sa zmení na otázku „You have an apple?“, ktorou sa pýtate, či máte jablko. Lingvistická analýza musí na základe otázniku na konci rozhodnúť o zvýšení výšky hlasu.

Po vytvorení foném ich možno odoslať na generovanie zvukovej vlny, ktoré vytvorí zvukový výstup.

### Generovanie zvukovej vlny

Prvé elektronické systémy na prevod textu na reč používali samostatné zvukové nahrávky pre každú fonému, čo viedlo k veľmi monotónnym, roboticky znejúcim hlasom. Lingvistická analýza vytvorila fonémy, ktoré sa potom načítali z databázy zvukov a spojili do zvukovej nahrávky.

✅ Zistite si viac: Nájdite zvukové nahrávky zo starších systémov syntézy reči. Porovnajte ich s modernou syntézou reči, napríklad s tou, ktorú používajú inteligentní asistenti.

Modernejšie generovanie zvukovej vlny využíva modely strojového učenia vytvorené pomocou hlbokého učenia (veľmi veľké neurónové siete, ktoré fungujú podobne ako neuróny v mozgu) a vytvárajú prirodzenejšie znejúce hlasy, ktoré sa nedajú rozoznať od ľudských hlasov.

> 💁 Niektoré z týchto modelov strojového učenia možno opätovne trénovať pomocou transferového učenia, aby zneli ako skutoční ľudia. To znamená, že používanie hlasu ako bezpečnostného systému, o čo sa čoraz viac pokúšajú banky, už nie je dobrý nápad, pretože každý, kto má niekoľkominútovú nahrávku vášho hlasu, vás môže napodobniť.

Tieto rozsiahle modely strojového učenia sa trénujú tak, aby spojili všetky tri kroky do komplexných systémov syntézy reči.

## Nastavenie časovača

Ak chcete nastaviť časovač, vaše zariadenie IoT musí zavolať koncový bod REST, ktorý ste vytvorili pomocou bezserverového kódu, a potom použiť získaný počet sekúnd na nastavenie časovača.

### Úloha – zavolajte bezserverovú funkciu a získajte čas časovača

Podľa príslušného návodu zavolajte z vášho zariadenia IoT koncový bod REST a nastavte časovač na požadovaný čas:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-set-timer.md)

## Prevod textu na reč

Rovnakú službu reči, ktorú ste použili na prevod reči na text, môžete použiť aj na prevod textu späť na reč. Zvuk potom môžete prehrávať cez reproduktor zariadenia IoT. Text, ktorý chcete previesť, sa odošle do služby reči spolu s požadovaným typom zvuku (napríklad vzorkovacou frekvenciou), a služba vráti binárne údaje obsahujúce zvuk.

Pri odosielaní tejto požiadavky použijete *jazyk na označovanie syntézy reči* (SSML), značkovací jazyk založený na XML, určený pre aplikácie na syntézu reči. Určuje nielen text, ktorý sa má previesť, ale aj jeho jazyk a použitý hlas. Pri niektorých alebo všetkých slovách v texte možno pomocou neho určiť aj rýchlosť, hlasitosť a výšku hlasu.

Tento SSML napríklad definuje požiadavku na prevod textu „Your 3 minute 5 second time has been set“ na reč pomocou britského anglického hlasu s názvom `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Väčšina systémov na prevod textu na reč ponúka viacero hlasov pre rôzne jazyky s príslušnými prízvukmi, napríklad britský anglický hlas s anglickým prízvukom a novozélandský anglický hlas s novozélandským prízvukom.

### Úloha – prevod textu na reč

Podľa príslušného návodu preveďte text na reč pomocou svojho zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Jednodoskový počítač – Raspberry Pi](pi-text-to-speech.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-text-to-speech.md)

---

## 🚀 Výzva

SSML umožňuje meniť spôsob vyslovovania slov, napríklad zdôrazniť určité slová, vložiť pauzy alebo zmeniť výšku hlasu. Vyskúšajte niektoré z týchto možností: odošlite zo svojho zariadenia IoT rôzne texty SSML a porovnajte výstup. Viac informácií o SSML vrátane toho, ako meniť spôsob vyslovovania slov, nájdete v dokumente [Jazyk na označovanie syntézy reči (SSML) špecifikácii verzie 1.1 konzorcia World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Opakovanie a samoštúdium

* Viac informácií o syntéze reči nájdete na stránke [syntéza reči na Wikipédii](https://wikipedia.org/wiki/Speech_synthesis)
* Viac informácií o tom, ako zločinci využívajú syntézu reči na krádeže, nájdete v článku [„Falošné hlasy pomáhajú kyberzločincom kradnúť peniaze“ na BBC News](https://www.bbc.com/news/technology-48908736)
* Viac informácií o rizikách, ktoré syntetické verzie hlasov predstavujú pre hlasových hercov, nájdete v článku [„Táto žaloba na TikToku ukazuje, ako umelá inteligencia ničí kariéry hlasových hercov“ na Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Zadanie

[Zrušenie časovača](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->