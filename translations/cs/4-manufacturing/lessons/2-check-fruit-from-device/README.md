# Kontrola kvality ovoce ze zařízení IoT

![Přehled této lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-16.215daf18b00631fb.webp)

> Sketchnot vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Úvod

V minulé lekci jste se seznámili s klasifikátory obrázků a s tím, jak je natrénovat k rozpoznávání dobrého a špatného ovoce. Chcete-li tento klasifikátor obrázků použít v aplikaci IoT, musíte umět pořídit snímek nějakým druhem kamery a odeslat jej do cloudu ke klasifikaci.

V této lekci se seznámíte se snímači kamer a naučíte se je používat se zařízením IoT k pořizování snímků. Naučíte se také volat klasifikátor obrázků ze svého zařízení IoT.

V této lekci se budeme věnovat těmto tématům:

* [Snímače kamer](#camera-sensors)
* [Pořízení snímku pomocí zařízení IoT](#capture-an-image-using-an-iot-device)
* [Publikování klasifikátoru obrázků](#publish-your-image-classifier)
* [Klasifikace obrázků ze zařízení IoT](#classify-images-from-your-iot-device)
* [Vylepšení modelu](#Improve-the-model)

## Snímače kamer

Snímače kamer jsou, jak název napovídá, kamery, které můžete připojit k zařízení IoT. Mohou pořizovat statické snímky nebo zaznamenávat streamované video. Některé poskytují nezpracovaná obrazová data, jiné je komprimují do souboru obrázku, například JPEG nebo PNG. Kamery používané se zařízeními IoT jsou obvykle mnohem menší a mají nižší rozlišení, než na jaké jste možná zvyklí, ale můžete si pořídit i kamery s vysokým rozlišením, které se vyrovnají špičkovým telefonům. K dispozici jsou nejrůznější výměnné objektivy, sestavy s více kamerami, infračervené termokamery i UV kamery.

![Světlo ze scény prochází objektivem a zaostřuje se na snímači CMOS](../../../../../translated_images/cs/cmos-sensor.75f9cd74decb1371.webp)

Většina snímačů kamer používá obrazové snímače, jejichž každý pixel tvoří fotodioda. Objektiv zaostří obraz na obrazový snímač a tisíce či miliony fotodiod zachytí světlo dopadající na každou z nich a zaznamenají ho jako obrazová data pixelů.

> 💁 Objektivy obraz převracejí a snímač kamery jej pak otočí zpět do správné polohy. Stejně je tomu i u vašich očí – to, co vidíte, se na zadní straně oka zachycuje vzhůru nohama a mozek obraz opraví.

> 🎓 Obrazový snímač se označuje jako aktivní pixelový snímač (APS), přičemž nejoblíbenějším typem APS je snímač CMOS (complementary metal-oxide semiconductor). Možná jste už o snímači CMOS v souvislosti se snímači kamer slyšeli.

Snímače kamer jsou digitální snímače, které odesílají obrazová data v digitální podobě, obvykle s pomocí knihovny zajišťující komunikaci. Kamery se připojují pomocí protokolů, jako je SPI, aby mohly odesílat velké objemy dat – obrázky jsou podstatně větší než jednotlivé hodnoty ze snímače, například teplotního.

✅ Jaká omezení týkající se velikosti obrázků platí u zařízení IoT? Zamyslete se zejména nad omezeními hardwaru mikrokontrolérů.

## Pořízení snímku pomocí zařízení IoT

Zařízení IoT můžete použít k pořízení snímku, který se následně klasifikuje.

### Úkol – pořízení snímku pomocí zařízení IoT

Podle příslušného návodu si vyzkoušejte pořízení snímku pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Jednodeskový počítač – Raspberry Pi](pi-camera.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-camera.md)

## Publikování klasifikátoru obrázků

V minulé lekci jste natrénovali klasifikátor obrázků. Než ho budete moct použít ze svého zařízení IoT, musíte model publikovat.

### Iterace modelu

Když se váš model v minulé lekci trénoval, možná jste si všimli, že karta **Výkon** na straně zobrazuje iterace. Když jste model trénovali poprvé, viděli jste *Iteraci 1* v části trénování. Když jste model vylepšili pomocí predikčních obrázků, viděli jste *Iteraci 2* v části trénování.

Při každém trénování modelu vznikne nová iterace. Díky tomu můžete sledovat různé verze modelu natrénované na různých datových sadách. Když spustíte **Rychlý test**, , můžete v rozevíracím seznamu vybrat iteraci a porovnat výsledky několika iterací.

Až budete s některou iterací spokojeni, můžete ji publikovat, aby ji mohly používat externí aplikace. Zařízení tak mohou používat publikovanou verzi, zatímco vy pracujete na nové verzi v několika iteracích. Jakmile s ní budete spokojeni, můžete ji publikovat.

### Úkol – publikování iterace

Iterace se publikují na portálu Custom Vision.

1. Otevřete portál Custom Vision na adrese [CustomVision.ai](https://customvision.ai) a přihlaste se, pokud už nejste přihlášeni. Potom otevřete svůj `fruit-quality-detector` projekt.

1. Vyberte kartu **Výkon** z možností v horní části

1. V seznamu na straně vyberte nejnovější iteraci *Iterace* na straně

1. Vyberte tlačítko **Publikovat** u dané iterace

    ![Tlačítko Publikovat](../../../../../translated_images/cs/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. V dialogovém okně *Publikování modelu* nastavte položku *Prostředek predikcí* na `fruit-quality-detector-prediction` prostředek, který jste vytvořili v minulé lekci. Ponechte název beze změny `Iteration2`a vyberte tlačítko **Publikovat** .

1. Po publikování vyberte tlačítko **Adresa URL predikce** . Zobrazí se podrobnosti rozhraní API pro predikce, které budete potřebovat k volání modelu ze svého zařízení IoT. Dolní část je označena jako *Pokud máte soubor obrázku*, a právě tyto údaje potřebujete. Zkopírujte zobrazenou adresu URL, která bude vypadat například takto:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Kde `<location>` bude umístění, které jste použili při vytváření prostředku Custom Vision, a `<id>` bude dlouhé ID tvořené písmeny a číslicemi.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/cs/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Při publikování nové iterace bude mít jiný název. Jak byste podle vás změnili iteraci, kterou používá zařízení IoT?

## Klasifikace obrázků ze zařízení IoT

Tyto údaje o připojení nyní můžete použít k volání klasifikátoru obrázků ze svého zařízení IoT.

### Úkol – klasifikace obrázků ze zařízení IoT

Podle příslušného návodu si vyzkoušejte klasifikaci obrázků pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-classify-image.md)

## Vylepšení modelu

Možná zjistíte, že výsledky při použití kamery připojené k zařízení IoT neodpovídají vašim očekáváním. Predikce nejsou vždy tak přesné jako při použití obrázků nahraných z počítače. Důvodem je, že model byl natrénován na jiných datech, než jaká se používají pro predikce.

Chcete-li dosáhnout co nejlepších výsledků klasifikátoru obrázků, trénujte model na obrázcích, které se co nejvíce podobají obrázkům používaným k predikcím. Pokud jste například k pořízení trénovacích obrázků použili kameru telefonu, kvalita, ostrost a barvy obrázků se budou lišit od snímků pořízených kamerou připojenou k zařízení IoT.

![Dva snímky banánu: jeden v nízkém rozlišení a špatném osvětlení ze zařízení IoT a druhý ve vysokém rozlišení a dobrém osvětlení z telefonu](../../../../../translated_images/cs/banana-picture-compare.174df164dc326a42.webp)

Na obrázku výše byl banán vlevo vyfotografován kamerou Raspberry Pi Camera, zatímco banán vpravo byl vyfotografován na stejném místě iPhonem. Rozdíl v kvalitě je patrný – snímek z iPhonu je ostřejší, má jasnější barvy a vyšší kontrast.

✅ Co dalšího může způsobit nesprávné predikce u snímků pořízených zařízením IoT? Zamyslete se nad prostředím, ve kterém se zařízení IoT může používat, a nad faktory, které mohou ovlivnit pořizovaný snímek.

Model můžete vylepšit tím, že ho znovu natrénujete na obrázcích pořízených zařízením IoT.

### Úkol – vylepšení modelu

1. Pomocí zařízení IoT klasifikujte několik obrázků zralého i nezralého ovoce.

1. Na portálu Custom Vision znovu natrénujte model pomocí obrázků na kartě *Predikce* .

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k opětovnému trénování klasifikátoru v lekci 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Pokud se vaše obrázky výrazně liší od původních trénovacích obrázků, můžete všechny původní obrázky odstranit tak, že je vyberete na kartě *Trénovací obrázky* a vyberete tlačítko **Odstranit** . Chcete-li vybrat obrázek, přesuňte na něj kurzor a zobrazí se zaškrtávací značka. Kliknutím na ni obrázek vyberete nebo jeho výběr zrušíte.

1. Pomocí výše uvedených kroků natrénujte novou iteraci modelu a publikujte ji.

1. Aktualizujte ve svém kódu adresu URL koncového bodu a aplikaci spusťte znovu.

1. Tyto kroky opakujte, dokud nebudete s výsledky predikcí spokojeni.

---

## 🚀 Výzva

Jak moc ovlivňuje predikci rozlišení obrázku nebo osvětlení?

Zkuste v kódu zařízení změnit rozlišení obrázků a ověřte, zda se tím změní jejich kvalita. Vyzkoušejte také změnu osvětlení.

Pokud byste vytvářeli zařízení určené k prodeji farmám nebo továrnám, jak byste zajistili, aby vždy poskytovalo konzistentní výsledky?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Opakování a samostatné studium

Model Custom Vision jste natrénovali pomocí portálu. To vyžaduje dostupné obrázky – v reálném světě však nemusíte mít k dispozici trénovací data odpovídající snímkům pořizovaným kamerou vašeho zařízení. Tento problém můžete obejít přímým trénováním ze zařízení pomocí trénovacího rozhraní API. Model tak natrénujete na obrázcích pořízených zařízením IoT.

* Přečtěte si o trénovacím rozhraní API v [rychlém průvodci používáním sady Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Zadání

[Odpovídání na výsledky klasifikace](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->