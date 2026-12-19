# Sestavte univerzální překladač

## Pokyny

Univerzální překladač je zařízení, které dokáže překládat mezi několika jazyky a umožňuje tak lidem hovořícím různými jazyky komunikovat. Využijte znalosti z několika předchozích lekcí a sestavte univerzální překladač pomocí 2 zařízení IoT.

> Pokud nemáte 2 zařízení, postupujte podle kroků z několika předchozích lekcí a nastavte virtuální zařízení IoT jako jedno ze zařízení IoT.

Jedno zařízení byste měli nastavit pro jeden jazyk a druhé pro jiný. Každé zařízení by mělo přijímat řeč, převádět ji na text, odesílat ji do druhého zařízení přes IoT Hub a aplikaci Functions, poté ji přeložit a přehrát přeloženou řeč.

> 💁 Tip: Při odesílání řeči z jednoho zařízení do druhého odešlete také informaci o tom, v jakém je jazyce, aby se dala snadněji přeložit. Můžete také nejprve zaregistrovat každé zařízení pomocí IoT Hub a aplikace Functions a předat jazyk, který zařízení podporuje, k uložení v Azure Storage. Poté můžete k překladům použít aplikaci Functions a odesílat přeložený text do zařízení IoT.

## Hodnoticí kritéria

| Kritéria | Výborně | Dostatečně | Je třeba zlepšit |
| -------- | --------- | -------- | ----------------- |
| Sestavení univerzálního překladače | Podařilo se sestavit univerzální překladač, který převádí řeč zachycenou jedním zařízením na řeč přehrávanou jiným zařízením v jiném jazyce | Podařilo se zprovoznit některé součásti, například zachytávání řeči nebo překlad, ale nepodařilo se sestavit kompletní řešení | Nepodařilo se sestavit žádnou funkční část univerzálního překladače |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->