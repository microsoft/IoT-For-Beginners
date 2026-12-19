# Nastavení časovače a hlasová zpětná vazba

![Přehled této lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-23.f38483e1d4df4828.webp)

> Sketchnot vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte jeho větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Úvod

Chytří asistenti nejsou zařízení pro jednosměrnou komunikaci. Mluvíte na ně a oni odpovídají:

„Alexo, nastav časovač na 3 minuty“

„Dobře, časovač je nastaven na 3 minuty“

V předchozích 2 lekcích jste se naučili převést řeč na text a poté z tohoto textu extrahovat požadavek na nastavení časovače. V této lekci se naučíte nastavit časovač na zařízení IoT, odpovědět uživateli mluveným potvrzením nastavení časovače a upozornit ho, až časovač doběhne.

V této lekci probereme:

* [Převod textu na řeč](#text-to-speech)
* [Nastavení časovače](#set-the-timer)
* [Převod textu na řeč](#convert-text-to-speech)

## Převod textu na řeč

Převod textu na řeč, jak název napovídá, je proces převodu textu na zvuk obsahující daný text v podobě mluvených slov. Základním principem je rozložit slova v textu na jejich jednotlivé zvuky (známé jako fonémy), a tyto zvuky spojit do zvukového záznamu, buď pomocí předem nahraného zvuku, nebo zvuku generovaného modely AI.

![Tři fáze typických systémů převodu textu na řeč](../../../../../translated_images/cs/tts-overview.193843cf3f5ee09f.webp)

Systémy převodu textu na řeč mají obvykle 3 fáze:

* Analýza textu
* Lingvistická analýza
* Generování zvukové vlny

### Analýza textu

Analýza textu spočívá v převodu zadaného textu na slova, která lze použít ke generování řeči. Pokud například převádíte text „Hello world“, není potřeba žádná analýza textu, protože obě slova lze převést na řeč. Pokud však máte text „1234“, může být nutné převést jej buď na slova „One thousand, two hundred thirty four“, nebo „One, two, three, four“, podle kontextu. Ve větě „I have 1234 apples“ by to bylo „One thousand, two hundred thirty four“, ale ve větě „The child counted 1234“ by to bylo „One, two, three, four“.

Výsledná slova se liší nejen podle jazyka, ale také podle jeho regionální varianty. Například v americké angličtině se číslo 120 řekne „One hundred twenty“, zatímco v britské angličtině „One hundred and twenty“, tedy s použitím slova „and“ za stovkami.

✅ Mezi další příklady vyžadující analýzu textu patří „in“ jako zkrácený zápis palce a „st“ jako zkrácený zápis pro svatého nebo ulici. Napadají vás ve vašem jazyce další příklady slov, jejichž význam je bez kontextu nejednoznačný?

Jakmile jsou slova určena, předají se k lingvistické analýze.

### Lingvistická analýza

Lingvistická analýza rozkládá slova na fonémy. Fonémy nezávisí jen na použitých písmenech, ale také na ostatních písmenech ve slově. Například v angličtině se zvuk písmene „a“ ve slovech „car“ a „care“ liší. Angličtina má pro 26 písmen abecedy 44 různých fonémů, z nichž některé sdílejí různá písmena, například stejný foném na začátku slov „circle“ a „serpent“.

✅ Udělejte si malý průzkum: Jaké fonémy má váš jazyk?

Jakmile jsou slova převedena na fonémy, je třeba k nim přidat další údaje, které umožňují vyjádřit intonaci a upravit tón nebo délku podle kontextu. Například v angličtině lze zvýšením výšky hlasu změnit větu na otázku; pokud se zvýší výška hlasu u posledního slova, naznačuje to otázku.

Například věta „You have an apple“ je oznamovací a říká, že máte jablko. Pokud se na konci výška hlasu zvedne, tedy u slova „apple“, věta se změní na otázku „You have an apple?“, která se ptá, zda máte jablko. Lingvistická analýza musí použít otazník na konci věty jako pokyn ke zvýšení výšky hlasu.

Jakmile jsou fonémy vytvořeny, lze je předat ke generování zvukové vlny, které vytvoří zvukový výstup.

### Generování zvukové vlny

První elektronické systémy převodu textu na řeč používaly samostatné zvukové záznamy pro každý foném, což vedlo k velmi monotónním, roboticky znějícím hlasům. Lingvistická analýza vytvořila fonémy, které se načetly z databáze zvuků a spojily do výsledného zvuku.

✅ Udělejte si malý průzkum: Najděte zvukové záznamy z raných systémů syntézy řeči. Porovnejte je s moderní syntézou řeči, například s tou, kterou používají chytří asistenti.

Modernější generování zvukové vlny využívá modely ML vytvořené pomocí hlubokého učení (velmi rozsáhlé neuronové sítě, které fungují podobně jako neurony v mozku) a vytvářejí přirozeněji znějící hlasy, které nelze odlišit od lidských.

> 💁 Některé z těchto modelů ML lze pomocí transfer learningu znovu natrénovat tak, aby zněly jako skuteční lidé. Používat tedy hlas jako bezpečnostní prvek, o což se banky stále častěji pokoušejí, už není dobrý nápad, protože kdokoli, kdo má několikaminutový záznam vašeho hlasu, vás může napodobit.

Tyto rozsáhlé modely ML se trénují tak, aby spojily všechny tři kroky do systémů syntézy řeči typu end-to-end.

## Nastavení časovače

Chcete-li nastavit časovač, musí vaše zařízení IoT zavolat koncový bod REST, který jste vytvořili pomocí bezserverového kódu, a poté použít získaný počet sekund k nastavení časovače.

### Úkol – zavolání bezserverové funkce pro získání času časovače

Podle příslušného návodu zavolejte z vašeho zařízení IoT koncový bod REST a nastavte časovač na požadovanou dobu:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-set-timer.md)

## Převod textu na řeč

Stejnou řečovou službu, kterou jste použili k převodu řeči na text, lze použít i k převodu textu zpět na řeč, kterou pak lze přehrát přes reproduktor zařízení IoT. Text určený k převodu se odešle řečové službě spolu s typem požadovaného zvuku (například vzorkovací frekvencí), a vrátí se binární data obsahující zvuk.

Při odesílání tohoto požadavku použijete *značkovací jazyk pro syntézu řeči* (SSML), značkovací jazyk založený na XML určený pro aplikace syntézy řeči. Určuje nejen text, který se má převést, ale také jeho jazyk a použitý hlas; pro některá nebo všechna slova lze dokonce nastavit rychlost, hlasitost a výšku hlasu.

Tento SSML například definuje požadavek na převod textu „Your 3 minute 5 second time has been set“ na řeč hlasem britské angličtiny nazývaným `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Většina systémů převodu textu na řeč má pro různé jazyky více hlasů s příslušnými přízvuky, například hlas britské angličtiny s anglickým přízvukem a hlas novozélandské angličtiny s novozélandským přízvukem.

### Úkol – převod textu na řeč

Podle příslušného návodu vyzkoušejte převod textu na řeč pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Jednodeskový počítač – Raspberry Pi](pi-text-to-speech.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-text-to-speech.md)

---

## 🚀 Výzva

SSML umožňuje měnit způsob vyslovování slov, například zdůrazňovat určitá slova, vkládat pauzy nebo měnit výšku hlasu. Vyzkoušejte některé z těchto možností: odešlete ze svého zařízení IoT různé texty SSML a porovnejte výstup. Více o SSML, včetně toho, jak změnit způsob vyslovování slov, najdete ve [Značkovacím jazyce pro syntézu řeči (SSML) specifikaci verze 1.1 konsorcia World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Opakování a samostudium

* Přečtěte si více o syntéze řeči na [stránce Wikipedie o syntéze řeči](https://wikipedia.org/wiki/Speech_synthesis)
* Přečtěte si na [zprávě BBC o tom, jak „falešné hlasy pomáhají kyberzločincům krást peníze“](https://www.bbc.com/news/technology-48908736)
* Zjistěte více o rizicích, která syntetické verze hlasů představují pro hlasové herce, v článku [Tato žaloba TikToku upozorňuje na to, jak AI poškozuje hlasové herce, na webu Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Zadání

[Zrušení časovače](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->