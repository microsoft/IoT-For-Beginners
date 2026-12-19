# Sestavte nové zařízení IoT

## Pokyny

Během posledních 6 lekcí jste se seznámili s digitálním zemědělstvím a s tím, jak používat zařízení IoT ke sběru dat pro předvídání růstu rostlin a automatizaci zavlažování na základě měření vlhkosti půdy.

Využijte své dosavadní znalosti a sestavte nové zařízení IoT pomocí senzoru a akčního členu podle vlastního výběru. Odesílejte telemetrii do služby IoT Hub a pomocí bezserverového kódu na jejím základě ovládejte akční člen. Můžete použít senzor a akční člen, které jste již použili v tomto nebo předchozím projektu, nebo vyzkoušet něco nového, pokud máte k dispozici jiný hardware.

## Hodnoticí kritéria

| Kritéria | Vynikající | Dostatečné | Vyžaduje zlepšení |
| -------- | --------- | -------- | ----------------- |
| Naprogramovat zařízení IoT tak, aby používalo senzor a akční člen | Naprogramoval(a) zařízení IoT, které funguje se senzorem a akčním členem | Naprogramoval(a) zařízení IoT, které funguje se senzorem nebo akčním členem | Nepodařilo se naprogramovat zařízení IoT tak, aby používalo senzor nebo akční člen |
| Připojit zařízení IoT ke službě IoT Hub | Podařilo se nasadit službu IoT Hub, odesílat do ní telemetrii a přijímat z ní příkazy | Podařilo se nasadit službu IoT Hub a buď do ní odesílat telemetrii, nebo z ní přijímat příkazy | Nepodařilo se nasadit službu IoT Hub ani komunikovat s ní ze zařízení IoT |
| Ovládat akční člen pomocí bezserverového kódu | Podařilo se nasadit Azure Function, která ovládá zařízení na základě událostí telemetrie | Podařilo se nasadit Azure Function spouštěnou událostmi telemetrie, ale nepodařilo se ovládat akční člen | Nepodařilo se nasadit Azure Function |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->