# Výroba a zpracování – využití IoT ke zlepšení zpracování potravin

Jakmile se potraviny dostanou do centrálního skladu nebo zpracovatelského závodu, ne vždy se hned posílají do supermarketů. Často procházejí několika kroky zpracování, například tříděním podle kvality. Dříve šlo o ruční práci – začínalo se na poli, kde sběrači sklízeli pouze zralé ovoce, a potom ve výrobně ovoce putovalo po dopravníkovém pásu a zaměstnanci ručně odstraňovali každý otlačený nebo nahnilý kus. Sám jsem si během letních prázdnin při škole přivydělával sběrem a tříděním jahod a můžu potvrdit, že to není žádná zábava.

Modernější zařízení využívají k třídění IoT. Některá z prvních zařízení, například třídiče od [Weco](https://wecotek.com) používají optické senzory k rozpoznání kvality plodin a odmítají například zelená rajčata. Lze je nasadit přímo v zemědělských sklízecích strojích nebo ve zpracovatelských závodech.

S pokrokem v oblasti umělé inteligence (AI) a strojového učení (ML)mohou být tyto stroje stále pokročilejší a využívat modely ML natrénované k rozlišování mezi ovocem a cizími předměty, jako jsou kameny, hlína nebo hmyz. Tyto modely lze také natrénovat k rozpoznávání kvality ovoce – nejen otlačeného ovoce, ale i k včasnému odhalení chorob nebo jiných problémů plodin.

> 🎓 Termín *model ML* označuje výsledek trénování softwaru pro strojové učení na souboru dat. Můžete například natrénovat model ML k rozlišování mezi zralými a nezralými rajčaty a pak ho použít na nových obrázcích, abyste zjistili, zda jsou rajčata zralá.

V těchto 4 lekcích se naučíte trénovat obrazové modely AI k rozpoznávání kvality ovoce, používat je ze zařízení IoT a spouštět je na okraji sítě – tedy na zařízení IoT, nikoli v cloudu.

> 💁 V těchto lekcích se budou využívat cloudové prostředky. Pokud nedokončíte všechny lekce v tomto projektu, nezapomeňte [vyčistit svůj projekt](../clean-up.md).

## Témata

1. [Natrénujte detektor kvality ovoce](./lessons/1-train-fruit-detector/README.md)
1. [Zkontrolujte kvalitu ovoce ze zařízení IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Spusťte detektor ovoce na okraji sítě](./lessons/3-run-fruit-detector-edge/README.md)
1. [Spusťte detekci kvality ovoce pomocí senzoru](./lessons/4-trigger-fruit-detector/README.md)

## Autoři

Všechny lekce s ♥️ napsali [Jen Fox](https://github.com/jenfoxbot) a [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->