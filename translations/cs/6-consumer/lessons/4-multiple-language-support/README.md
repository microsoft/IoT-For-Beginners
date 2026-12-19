# Podpora více jazyků

![Přehled lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-24.4246968ed058510a.webp)

> Sketchnot vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Toto video přináší přehled hlasových služeb Azure a věnuje se převodu řeči na text a textu na řeč z předchozích lekcí i překladu řeči, kterému se věnuje tato lekce:

[![Rozpoznávání řeči pomocí několika řádků Pythonu z Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Kliknutím na obrázek výše přehrajete video

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Úvod

V posledních 3 lekcích jste se naučili převádět řeč na text, rozpoznávat jazyk a převádět text na řeč, přičemž všechny tyto úlohy využívají umělou inteligenci. Další oblastí lidské komunikace, ve které může AI pomáhat, je překlad jazyků – převod z jednoho jazyka do druhého, například z angličtiny do francouzštiny.

V této lekci se naučíte používat AI k překladu textu, díky čemuž bude váš chytrý časovač komunikovat s uživateli ve více jazycích.

V této lekci se budeme věnovat:

* [Překladu textu](#translate-text)
* [Překladatelským službám](#translation-services)
* [Vytvoření prostředku Translator](#create-a-translator-resource)
* [Podpoře více jazyků v aplikacích pomocí překladů](#support-multiple-languages-in-applications-with-translations)
* [Překladu textu pomocí služby AI](#translate-text-using-an-ai-service)

> 🗑 Toto je poslední lekce v tomto projektu, takže po dokončení této lekce a zadání nezapomeňte odstranit své cloudové služby. K dokončení zadání je budete potřebovat, proto ho nejdříve dokončete.
>
> V případě potřeby se řiďte [průvodcem vyčištěním projektu](../../../clean-up.md) a postupujte podle jeho pokynů.

## Překlad textu

Překlad textu je problém informatiky, který se zkoumá již více než 70 let. Teprve nyní, díky pokroku v oblasti AI a výpočetního výkonu, se blížíme k jeho vyřešení natolik, že překlad je téměř stejně kvalitní jako od lidských překladatelů.

> 💁 Jeho počátky sahají ještě dál do minulosti, až k [Al-Kindímu](https://wikipedia.org/wiki/Al-Kindi), arabskému kryptografovi z 9. století, který vyvinul techniky pro překlad jazyků

### Strojový překlad

Překlad textu začal jako technologie známá pod názvem strojový překlad (MT), která umožňuje překládat mezi různými jazykovými dvojicemi. MT funguje tak, že nahrazuje slova v jednom jazyce slovy v jiném jazyce a přidává techniky pro výběr správných způsobů překladu frází nebo částí vět, když prostý překlad slovo od slova nedává smysl.

> 🎓 Překladatelé, kteří umožňují překlad z jednoho jazyka do druhého, pracují s takzvanými *jazykovými dvojicemi*. Různé nástroje podporují různé jazykové dvojice a jejich nabídka nemusí být úplná. Překladač může například podporovat jazykovou dvojici angličtina–španělština a dvojici španělština–italština, ale ne angličtina–italština.

Například anglickou frázi „Hello world“ lze přeložit do francouzštiny nahrazením slova „Hello“ slovem „Bonjour“ a slova „world“ slovy „le monde“. Správný překlad pak zní „Bonjour le monde“.

Nahrazování slov nefunguje, když se v různých jazycích stejná věc vyjadřuje různými způsoby. Například anglická věta „My name is Jim“ se do francouzštiny překládá jako „Je m'appelle Jim“, což doslova znamená „Říkám si Jim“. „Je“ je francouzsky „já“, „moi“ znamená „mně“, ale protože za ním následuje sloveso začínající na samohlásku, spojuje se s ním a vznikne „m'“. „Appelle“ znamená „volat“ a „Jim“ se nepřekládá, protože jde o jméno, nikoli o slovo, které lze přeložit. Problémem je také slovosled – prosté nahrazení slov ve větě „Je m'appelle Jim“ by vedlo k překladu „Já si říkám Jim“, který má jiný slovosled než anglická věta.

> 💁 Některá slova se nikdy nepřekládají – jmenuji se Jim bez ohledu na to, v jakém jazyce mě představíte. Při překladu do jazyků, které používají jiné abecedy nebo jiné znaky pro různé hlásky, lze slova *transliterovat*, tedy vybrat písmena nebo znaky, které mají odpovídající zvuk, aby zněly stejně jako dané slovo.

Problémem při překladu jsou také idiomy. Jde o fráze se zažitým významem, který se liší od doslovného výkladu jejich slov. Například anglický idiom „I've got ants in my pants“ (doslova „mám v kalhotách mravence“) neznamená, že máte v oblečení mravence, ale že jste neklidní. Pokud byste ho přeložili do němčiny, posluchače byste zmátli, protože německá verze znamená „Mám dole čmeláky“.

> 💁 Různá prostředí přinášejí další složitosti. V idiomu „ants in your pants“ znamená „pants“ v americké angličtině svrchní oděv, zatímco v britské angličtině spodní prádlo.

✅ Pokud mluvíte více jazyky, zkuste si vzpomenout na fráze, které nelze přeložit doslovně

Systémy strojového překladu využívají rozsáhlé databáze pravidel popisujících, jak překládat určité fráze a idiomy, spolu se statistickými metodami, které vybírají vhodné překlady z možných variant. Tyto statistické metody používají obrovské databáze děl, která lidé přeložili do více jazyků, a vybírají nejpravděpodobnější překlad. Této technice se říká *statistický strojový překlad*. Některé z těchto metod používají mezilehlé reprezentace jazyka, díky nimž lze jeden jazyk přeložit do mezilehlého jazyka a z něj pak do dalšího jazyka. Přidávání dalších jazyků tak vyžaduje překlady do mezilehlého jazyka a z něj, nikoli do všech ostatních jazyků a z nich.

### Neuronový překlad

Neuronový překlad využívá výpočetní výkon AI k překladu a obvykle překládá celé věty pomocí jediného modelu. Tyto modely se trénují na obrovských datových sadách lidských překladů, například webových stránek, knih a dokumentů Organizace spojených národů.

Modely neuronového překladu jsou obvykle menší než modely strojového překladu, protože nevyžadují rozsáhlé databáze frází a idiomů. Moderní služby AI, které zajišťují překlad, často kombinují několik technik, například statistický strojový překlad a neuronový překlad.

Žádná jazyková dvojice nemá jediný přesný překlad. Různé překladové modely vytvářejí mírně odlišné výsledky podle dat použitých k jejich trénování. Překlady nejsou vždy symetrické – když přeložíte větu z jednoho jazyka do druhého a pak zpět do prvního, výsledná věta se může mírně lišit.

✅ Vyzkoušejte různé online překladače, například [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), nebo aplikaci Apple Translate. Porovnejte překlady několika vět. Zkuste také překládat jedním překladačem a pak přeložit výsledek zpět pomocí jiného.

## Překladatelské služby

Existuje řada služeb AI, které můžete ve svých aplikacích využít k překladu řeči a textu.

### Služba Cognitive Services Speech

![Logo služby Speech](../../../../../translated_images/cs/azure-speech-logo.a1f08c4befb0159f.webp)

Služba Speech, kterou jste používali v posledních několika lekcích, nabízí možnosti překladu při rozpoznávání řeči. Při rozpoznávání řeči můžete požadovat nejen přepis řeči ve stejném jazyce, ale také v dalších jazycích.

> 💁 Tato možnost je dostupná pouze v sadě Speech SDK; rozhraní REST API nemá překlady integrované.

### Služba Cognitive Services Translator

![Logo služby Translator](../../../../../translated_images/cs/azure-translator-logo.c6ed3a4a433edfd2.webp)

Služba Translator je specializovaná překladatelská služba, která dokáže překládat text z jednoho jazyka do jednoho či více cílových jazyků. Kromě překladu podporuje řadu dalších funkcí, včetně maskování vulgarismů. Umožňuje také určit vlastní překlad konkrétního slova nebo věty, pracovat s výrazy, které nechcete překládat, nebo nastavit konkrétní známý překlad.

Například při překladu věty „I have a Raspberry Pi“ do jiného jazyka, třeba do francouzštiny, kde se mluví o jednodeskovém počítači, byste chtěli název „Raspberry Pi“ ponechat beze změny a nepřekládat ho. Výsledkem by tedy bylo „J’ai un Raspberry Pi“ namísto „J’ai une pi aux framboises“.

## Vytvoření prostředku Translator

Pro tuto lekci budete potřebovat prostředek Translator. K překladu textu použijete REST API.

### Úkol – vytvoření prostředku Translator

1. V terminálu nebo příkazovém řádku spusťte následující příkaz a vytvořte prostředek Translator ve skupině prostředků `smart-timer` .

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umístěním, které jste použili při vytváření skupiny prostředků.

1. Získejte klíč služby Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Zkopírujte si jeden z klíčů.

## Podpora více jazyků v aplikacích pomocí překladů

V ideálním případě by měla celá vaše aplikace rozumět co největšímu počtu jazyků – od rozpoznávání řeči přes porozumění jazyku až po hlasové odpovědi. Je to spousta práce, proto mohou překladatelské služby urychlit vývoj a nasazení aplikace.

![Architektura chytrého časovače, který překládá z japonštiny do angličtiny, zpracovává anglický text a pak jej překládá zpět do japonštiny](../../../../../translated_images/cs/translated-smart-timer.08ac20057fdc5c37.webp)

Představte si, že vytváříte chytrý časovač, který pracuje s angličtinou od začátku do konce: rozumí mluvené angličtině, převádí ji na text, zpracovává jazyk v angličtině, připravuje anglické odpovědi a odpovídá anglickou řečí. Pokud byste chtěli přidat podporu japonštiny, mohli byste začít převodem mluvené japonštiny na anglický text, ponechat jádro aplikace beze změny a před vyslovením odpovědi přeložit její text do japonštiny. Japonštinu byste tak mohli rychle přidat a později rozšířit podporu na celý proces v japonštině.

> 💁 Nevýhodou spoléhání se na strojový překlad je, že různé jazyky a kultury vyjadřují stejné věci různými způsoby, takže překlad nemusí odpovídat výrazu, který očekáváte.

Strojový překlad také otevírá možnosti pro aplikace a zařízení, která překládají obsah vytvořený uživateli průběžně při jeho vytváření. Ve vědeckofantastických dílech se často objevují „univerzální překladače“, zařízení, která dokážou překládat z mimozemských jazyků do (obvykle používané) americké angličtiny. Pokud pomineme mimozemšťany, jsou tato zařízení spíše skutečností než sci-fi. Aplikace a zařízení, která zajišťují překlad mluveného i psaného textu v reálném čase, už existují a kombinují hlasové a překladatelské služby.

Jedním z příkladů je mobilní aplikace [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , kterou představuje toto video:

[![Ukázka funkce živého překladu Microsoft Translator](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Kliknutím na obrázek výše přehrajete video

Představte si, že byste takové zařízení měli k dispozici, zejména při cestování nebo při komunikaci s lidmi, jejichž jazyk neznáte. Automatická překladatelská zařízení na letištích nebo v nemocnicích by výrazně zlepšila přístupnost.

✅ Proveďte průzkum: Jsou na trhu dostupná zařízení IoT, která překládají? A co překladatelské funkce integrované do chytrých zařízení?

> 👽 Přestože neexistují skutečné univerzální překladače, které by nám umožnily mluvit s mimozemšťany, [Microsoft Translator podporuje klingonštinu](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Překlad textu pomocí služby AI

Pomocí služby AI můžete do svého chytrého časovače přidat funkci překladu.

### Úkol – překlad textu pomocí služby AI

Postupujte podle příslušného průvodce a přeložte text na svém zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Jednodeskový počítač – Raspberry Pi](pi-translate-speech.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-translate-speech.md)

---

## 🚀 Výzva

Jak může strojový překlad prospět i jiným aplikacím IoT než chytrým zařízením? Zamyslete se nad různými způsoby, jak mohou překlady pomoci nejen s mluvenými slovy, ale i s textem.

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Opakování a samostudium

* Další informace o strojovém překladu najdete na stránce [Strojový překlad na Wikipedii](https://wikipedia.org/wiki/Machine_translation)
* Další informace o neuronovém strojovém překladu najdete na stránce [Neuronový strojový překlad na Wikipedii](https://wikipedia.org/wiki/Neural_machine_translation)
* Seznam podporovaných jazyků hlasových služeb Microsoftu najdete v dokumentaci [Podpora jazyků a hlasů pro službu Speech na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Zadání

[Vytvořte univerzální překladač](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->