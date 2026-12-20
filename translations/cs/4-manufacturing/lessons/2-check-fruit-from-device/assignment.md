# Reagujte na výsledky klasifikace

## Pokyny

Vaše zařízení klasifikovalo obrázky a má k dispozici hodnoty predikcí. Zařízení může tyto informace nějak využít – může je odeslat do IoT Hub ke zpracování jinými systémy nebo může ovládat akční člen, například rozsvítit LED, když ovoce není zralé.

Přidejte do zařízení kód, který bude reagovat podle vašeho výběru – buď bude odesílat data do IoT Hub, ovládat akční člen, nebo obojí zkombinuje a odešle data do IoT Hub, kde bezserverový kód určí, zda je ovoce zralé, a odešle zpět příkaz k ovládání akčního členu.

## Hodnoticí kritéria

| Kritéria | Vynikající | Dostačující | Je třeba zlepšit |
| -------- | --------- | -------- | ----------------- |
| Reakce na predikce | Dokázal(a) implementovat reakci na predikce, která konzistentně funguje u predikcí se stejnou hodnotou. | Dokázal(a) implementovat reakci nezávislou na predikcích, například pouze odesílat nezpracovaná data do IoT Hub. | Nedokázal(a) naprogramovat zařízení tak, aby reagovalo na predikce. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->