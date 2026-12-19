# Rozpoznávání řeči pomocí zařízení IoT

![Přehled této lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-21.e34de51354d6606f.webp)

> Sketchnot vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Toto video nabízí přehled služby Azure Speech, které se budeme v této lekci věnovat:

[![Jak začít používat prostředek Speech ve službě Cognitive Services z kanálu Microsoft Azure na YouTube](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Kliknutím na obrázek výše přehrajete video

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Úvod

'Alexo, nastav časovač na 12 minut'

'Alexo, jaký je stav časovače?'

'Alexo, nastav časovač na 8 minut s názvem brokolice v páře'

Chytrá zařízení jsou stále rozšířenější. Nenajdeme je jen v podobě chytrých reproduktorů, jako jsou HomePody, Echo a Google Home, ale také v našich telefonech a hodinkách, a dokonce i ve svítidlech a termostatech.

> 💁 Doma mám alespoň 19 zařízení s hlasovými asistenty, a to počítám jen ta, o kterých vím!

Ovládání hlasem zvyšuje přístupnost, protože lidem s omezenou pohyblivostí umožňuje komunikovat se zařízeními. Ať už jde o trvalé postižení, například vrozenou absenci paží, nebo o dočasné postižení, jako jsou zlomené ruce, případně když máte plné ruce nákupu či malých dětí, možnost ovládat domácnost hlasem místo rukama otevírá nové možnosti. Zakřičet „Hej Siri, zavři garážová vrata“ při přebalování miminka a zvládání neposedného batolete může život trochu, ale účinně zpříjemnit.

Jedním z oblíbenějších způsobů využití hlasových asistentů je nastavování časovačů, zejména těch kuchyňských. Možnost nastavit hlasem více časovačů je v kuchyni velmi užitečná – nemusíte přestat hníst těsto, míchat polévku ani si čistit ruce od náplně do knedlíků, abyste mohli použít klasický časovač.

V této lekci se naučíte přidat rozpoznávání řeči do zařízení IoT. Dozvíte se o mikrofonech jako senzorech, o tom, jak zachytit zvuk z mikrofonu připojeného k zařízení IoT, a jak pomocí umělé inteligence převést slyšené zvuky na text. Ve zbytku tohoto projektu vytvoříte chytrý kuchyňský časovač, který dokáže nastavovat časovače hlasem a v několika jazycích.

V této lekci se budeme věnovat:

* [Mikrofony](#microphones)
* [Zachytávání zvuku ze zařízení IoT](#capture-audio-from-your-iot-device)
* [Převod řeči na text](#speech-to-text)
* [Převod řeči na text](#convert-speech-to-text)

## Mikrofony

Mikrofony jsou analogové senzory, které převádějí zvukové vlny na elektrické signály. Vibrace ve vzduchu způsobují nepatrný pohyb součástí mikrofonu, což vede k drobným změnám elektrických signálů. Tyto změny se následně zesílí a vytvoří elektrický výstup.

### Typy mikrofonů

Existuje několik různých typů mikrofonů:

* Dynamické – Dynamické mikrofony mají magnet připevněný k pohyblivé membráně, která se pohybuje uvnitř cívky a vytváří elektrický proud. Funguje to opačně než u většiny reproduktorů, kde elektrický proud pohybuje magnetem v cívce a ten zase membránou, která vytváří zvuk. Reproduktory tedy lze použít jako dynamické mikrofony a dynamické mikrofony jako reproduktory. V zařízeních, jako jsou interkomy, kde uživatel buď poslouchá, nebo mluví, ale nedělá obojí současně, může jedno zařízení fungovat jako reproduktor i mikrofon.

    Dynamické mikrofony ke svému fungování nepotřebují napájení; elektrický signál vzniká přímo v mikrofonu.

    ![Patti Smith zpívá do mikrofonu Shure SM58 (dynamický kardioidní) mikrofon](../../../../../translated_images/cs/dynamic-mic.8babac890a2d80df.webp)

* Páskové – Páskové mikrofony se podobají dynamickým mikrofonům, ale místo membrány mají kovový pásek. Tento pásek se pohybuje v magnetickém poli a vytváří elektrický proud. Stejně jako dynamické mikrofony nepotřebují ani páskové mikrofony ke svému fungování napájení.

    ![Americký herec Edmund Lowe stojí u rozhlasového mikrofonu (označený jako (NBC) Blue Network), drží scénář, 1942](../../../../../translated_images/cs/ribbon-mic.eacc8e092c7441ca.webp)

* Kondenzátorové – Kondenzátorové mikrofony mají tenkou kovovou membránu a pevnou kovovou zadní desku. Na obě se přivádí elektrický náboj, a když membrána vibruje, mění se statický náboj mezi deskami a vzniká signál. Kondenzátorové mikrofony potřebují ke svému fungování napájení, kterému se říká *fantomové napájení*.

    ![Kondenzátorový mikrofon AKG Acoustics C451B s malou membránou](../../../../../translated_images/cs/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – Mikrofony MEMS (mikroelektromechanické systémy) jsou mikrofony na čipu. Mají membránu citlivou na tlak, vyrytou do křemíkového čipu, a fungují podobně jako kondenzátorový mikrofon. Tyto mikrofony mohou být velmi malé a lze je integrovat do obvodů.

    ![Mikrofon MEMS na desce plošných spojů](../../../../../translated_images/cs/mems-microphone.80574019e1f5e4d9.webp)

    Na obrázku výše je čip označený jako **LEFT** mikrofon MEMS s miniaturní membránou širokou méně než milimetr.

✅ Proveďte průzkum: Jaké mikrofony máte kolem sebe – v počítači, telefonu, náhlavní soupravě nebo jiných zařízeních? O jaký typ mikrofonů jde?

### Digitální zvuk

Zvuk je analogový signál nesoucí velmi podrobné informace. Aby bylo možné tento signál převést na digitální, je třeba zvuk tisíckrát za sekundu vzorkovat.

> 🎓 Vzorkování je převod zvukového signálu na digitální hodnotu, která vyjadřuje signál v daném okamžiku.

![Čárový graf signálu se samostatnými body v pravidelných intervalech](../../../../../translated_images/cs/sampling.6f4fadb3f2d9dfe7.webp)

Digitální zvuk se vzorkuje pomocí pulzně kódové modulace neboli PCM. PCM spočívá v odečtení napětí signálu a výběru nejbližší diskrétní hodnoty, která odpovídá tomuto napětí, podle předem určené velikosti.

> 💁 PCM si můžete představit jako obdobu pulzně šířkové modulace (PWM) pro senzory (O PWM jsme se učili už v [lekci 3 projektu Začínáme](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM převádí analogový signál na digitální, zatímco PWM převádí digitální signál na analogový.

Většina streamovacích hudebních služeb například nabízí 16bitový nebo 24bitový zvuk. To znamená, že napětí převádějí na hodnotu, která se vejde do 16bitového nebo 24bitového celého čísla. U 16bitového zvuku se hodnota vejde do rozsahu od −32 768 do 32 767, u 24bitového zvuku do rozsahu od −8 388 608 do 8 388 607. Čím více bitů, tím blíže je vzorek tomu, co skutečně slyšíme.

> 💁 Možná jste slyšeli o 8bitovém zvuku, často označovaném jako LoFi. Jde o zvuk vzorkovaný pouze pomocí 8 bitů, tedy v rozsahu od −128 do 127. První počítačový zvuk byl kvůli omezením hardwaru omezen na 8 bitů, proto se s ním často setkáte v retro hrách.

Tyto vzorky se pořizují tisíckrát za sekundu při přesně stanovených vzorkovacích frekvencích měřených v kHz (tisíce odečtů za sekundu). Streamovací hudební služby používají u většiny zvuku frekvenci 48 kHz, ale některé bezztrátové formáty zvuku používají až 96 kHz, nebo dokonce 192 kHz. Čím vyšší je vzorkovací frekvence, tím více se zvuk blíží originálu – ovšem jen do určité míry. Vedou se spory o to, zda lidé poznají rozdíl při frekvencích vyšších než 48 kHz.

✅ Proveďte průzkum: Pokud používáte streamovací hudební službu, jakou vzorkovací frekvenci a bitovou hloubku používá? Pokud používáte CD, jaká je vzorkovací frekvence a bitová hloubka zvuku na CD?

Existuje řada různých formátů zvukových dat. Pravděpodobně znáte soubory mp3 – jde o zvuková data komprimovaná tak, aby zabrala méně místa, aniž by se ztratila kvalita. Nezkomprimovaný zvuk se často ukládá do souboru WAV – ten obsahuje 44 bajtů informací v hlavičce, za nimiž následují nezpracovaná zvuková data. Hlavička obsahuje například informace o vzorkovací frekvenci (například 16000 pro 16 kHz) a velikosti vzorku (16 pro 16bitový zvuk)i počtu kanálů. Za hlavičkou obsahuje soubor WAV nezpracovaná zvuková data.

> 🎓 Počet kanálů udává, kolik různých zvukových proudů tvoří zvuk. Například stereo zvuk s levým a pravým kanálem má 2 kanály. Systém prostorového zvuku 7.1 pro domácí kino má 8 kanálů.

### Velikost zvukových dat

Zvuková data jsou poměrně objemná. Například záznam nezkomprimovaného 16bitového zvuku při frekvenci 16 kHz (což je dostatečná frekvence pro použití s modelem převodu řeči na text)zabere 32 kB dat za každou sekundu zvuku:

* 16 bitů znamená 2 bajty na vzorek (1 bajt má 8 bitů).
* 16 kHz znamená 16 000 vzorků za sekundu.
* 16 000 × 2 bajty = 32 000 bajtů za sekundu.

To se může zdát jako malé množství dat, ale pokud používáte mikrokontrolér s omezenou pamětí, může jít o velký objem. Například Wio Terminal má 192 kB paměti, do které se musí vejít také programový kód a proměnné. I kdyby byl váš programový kód nepatrný, nedokázali byste zachytit více než 5 sekund zvuku.

Mikrokontroléry mohou využívat další úložiště, například karty SD nebo flash paměť. Při vytváření zařízení IoT, které zachytává zvuk, musíte zajistit nejen dostupnost dalšího úložiště, ale také to, aby váš kód zapisoval zvuk zachycený mikrofonem přímo do tohoto úložiště. Při odesílání do cloudu pak streamujte data z úložiště do webového požadavku. Vyhnete se tak nedostatku paměti, který by nastal při pokusu uchovávat celý blok zvukových dat najednou v paměti.

## Zachytávání zvuku ze zařízení IoT

Zařízení IoT můžete připojit k mikrofonu a zachytávat zvuk připravený k převodu na text. Připojit k němu můžete také reproduktory pro přehrávání zvuku. V pozdějších lekcích je využijete k poskytování zvukové zpětné vazby, ale reproduktory je užitečné zapojit už nyní, abyste mohli otestovat mikrofon.

### Úkol – konfigurace mikrofonu a reproduktorů

Podle příslušného návodu nakonfigurujte mikrofon a reproduktory pro své zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Jednodeskový počítač – Raspberry Pi](pi-microphone.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-microphone.md)

### Úkol – zachytávání zvuku

Podle příslušného návodu zachyťte zvuk pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Jednodeskový počítač – Raspberry Pi](pi-audio.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-audio.md)

## Převod řeči na text

Převod řeči na text neboli rozpoznávání řeči využívá umělou inteligenci k převodu slov ve zvukovém signálu na text.

### Modely rozpoznávání řeči

Při převodu řeči na text se vzorky zvukového signálu seskupí a předají modelu strojového učení založenému na rekurentní neuronové síti (RNN). Jde o typ modelu strojového učení, který dokáže využít předchozí data k rozhodování o příchozích datech. RNN může například určit, že jeden blok zvukových vzorků odpovídá zvuku „Hel“. Když obdrží další blok, který vyhodnotí jako zvuk „lo“, může jej spojit s předchozím zvukem, zjistit, že „Hello“ je platné slovo, a zvolit ho jako výsledek.

Modely strojového učení pokaždé přijímají data stejné velikosti. Klasifikátor obrázků, který jste vytvořili v dřívější lekci, obrázky změní na pevně stanovenou velikost a zpracuje je. Stejně tak modely řeči musí zpracovávat zvukové úseky pevné délky. Aby určily správný výsledek, musí umět kombinovat výstupy několika předpovědí a rozlišit například „Hi“ od „Highway“ nebo „flock“ od „floccinaucinihilipilification“.

Modely řeči jsou také dostatečně pokročilé na to, aby rozuměly kontextu a opravovaly rozpoznaná slova podle toho, jak zpracovávají další zvuky. Když například řeknete „I went to the shops to get two bananas and an apple too“, použijete tři slova, která znějí stejně, ale píší se odlišně – „to“, „two“ a „too“. Modely řeči dokážou porozumět kontextu a zvolit správný pravopis slova.

> 💁 Některé služby rozpoznávání řeči umožňují přizpůsobení, díky němuž lépe fungují v hlučném prostředí, například v továrnách, nebo rozpoznávají odborné výrazy, například názvy chemických látek. Tyto úpravy se trénují pomocí ukázkového zvuku a jeho přepisu a využívají transfer learning stejně jako klasifikátor obrázků, který jste v dřívější lekci natrénovali jen na několika obrázcích.

### Ochrana soukromí

Při používání převodu řeči na text ve spotřebitelském zařízení IoT je ochrana soukromí nesmírně důležitá. Tato zařízení nepřetržitě poslouchají zvuk, takže jako uživatel nechcete, aby se všechno, co řeknete, odesílalo do cloudu a převádělo na text. To by nejen spotřebovalo velké množství internetového připojení, ale mělo by to také závažné důsledky pro ochranu soukromí, zejména když někteří výrobci chytrých zařízení náhodně vybírají zvukové záznamy, aby je [lidé porovnali s vygenerovaným textem a pomohli tak zlepšit jejich model](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Chcete, aby chytré zařízení odesílalo zvuk do cloudu ke zpracování pouze tehdy, když ho používáte, nikoli když zachytí zvuk ve vaší domácnosti, který může zahrnovat soukromé schůzky nebo intimní chvíle. Většina chytrých zařízení funguje tak, že čeká na *aktivovací slovo*, tedy klíčovou frázi, například „Alexa“, „Hey Siri“ nebo „OK Google“, která zařízení probudí a přiměje ho poslouchat, co říkáte, dokud nezaznamená přestávku ve vaší řeči, což znamená, že jste domluvili.

> Detekce probouzecího slova se také označuje jako *detekce klíčových slov* nebo *rozpoznávání klíčových slov*.

Tato probouzecí slova se detekují přímo v zařízení, nikoli v cloudu. Tato chytrá zařízení mají malé modely AI, které běží přímo v zařízení, naslouchají probouzecímu slovu a po jeho detekování začnou streamovat zvuk do cloudu, kde se rozpozná. Tyto modely jsou velmi specializované a naslouchají pouze probouzecímu slovu.

> 💁 Některé technologické společnosti zvyšují ochranu soukromí svých zařízení tím, že převod řeči na text provádějí přímo v zařízení. Apple oznámil, že v rámci aktualizací iOS a macOS z roku 2021 nabídne převod řeči na text přímo v zařízení a dokáže zpracovat mnoho požadavků bez nutnosti použít cloud. Umožňují to výkonné procesory v jejich zařízeních, na kterých mohou běžet modely ML.

✅ Jaké jsou podle vás důsledky ukládání zvuku odesílaného do cloudu pro soukromí a etiku? Měl by se tento zvuk ukládat, a pokud ano, jak? Myslíte si, že využívání nahrávek pro účely vymáhání práva je přijatelnou kompenzací za ztrátu soukromí?

Detekce probouzecích slov obvykle využívá techniku známou jako TinyML, tedy převod modelů ML tak, aby mohly běžet na mikrokontrolérech. Tyto modely jsou malé a jejich provoz spotřebovává jen velmi málo energie.

Abyste se vyhnuli složitostem spojeným s trénováním a používáním modelu pro detekci probouzecího slova, chytrý časovač, který v této lekci sestavujete, bude k zapnutí rozpoznávání řeči používat tlačítko.

> 💁 Pokud chcete zkusit vytvořit model pro detekci probouzecího slova, který poběží na zařízení Wio Terminal nebo Raspberry Pi, podívejte se na tento [tutoriál Edge Impulse o reakci na váš hlas](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Pokud k tomu chcete použít počítač, můžete vyzkoušet [rychlý průvodce Začínáme s vlastními klíčovými slovy v dokumentaci Microsoftu](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Převod řeči na text

![Logo služby Speech](../../../../../translated_images/cs/azure-speech-logo.a1f08c4befb0159f.webp)

Stejně jako u klasifikace obrázků v předchozím projektu existují předpřipravené služby AI, které dokážou zpracovat zvukový soubor s řečí a převést jej na text. Jednou z takových služeb je Speech Service, která je součástí Cognitive Services – předpřipravených služeb AI, jež můžete používat ve svých aplikacích.

### Úkol – konfigurace prostředku AI pro řeč

1. Vytvořte pro tento projekt skupinu prostředků s názvem `smart-timer`

1. Pomocí následujícího příkazu vytvořte bezplatný prostředek pro rozpoznávání řeči:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umístěním, které jste použili při vytváření skupiny prostředků.

1. K přístupu k prostředku pro rozpoznávání řeči z vašeho kódu budete potřebovat klíč API. Spuštěním následujícího příkazu klíč získáte:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Zkopírujte si jeden z klíčů.

### Úkol – převod řeči na text

Postupujte podle příslušného návodu na převod řeči na text ve vašem zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-speech-to-text.md)
* [Jednodeskový počítač – Raspberry Pi](pi-speech-to-text.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-speech-to-text.md)

---

## 🚀 Výzva

Rozpoznávání řeči se používá už dlouho a neustále se zdokonaluje. Prozkoumejte jeho současné možnosti a porovnejte, jak se postupem času vyvíjely, včetně přesnosti strojového přepisu ve srovnání s přepisem člověkem.

Jaká je podle vás budoucnost rozpoznávání řeči?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Opakování a samostudium

* Přečtěte si o různých typech mikrofonů a jejich fungování v článku [Jaký je rozdíl mezi dynamickými a kondenzátorovými mikrofony na webu Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Další informace o službě Speech v Cognitive Services najdete v [dokumentaci ke službě Speech na webu Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Přečtěte si o detekci klíčových slov v [dokumentaci k rozpoznávání klíčových slov na webu Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Zadání

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->