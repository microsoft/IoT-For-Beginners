# Sestavte detektor kvality ovoce

## Pokyny

Sestavte detektor kvality ovoce!

Využijte vše, co jste se dosud naučili, a sestavte prototyp detektoru kvality ovoce. Spouštějte klasifikaci obrázků na základě vzdálenosti pomocí modelu AI běžícího na okrajovém zařízení, ukládejte výsledky klasifikace do úložiště a ovládejte LED podle zralosti ovoce.

Měli byste být schopni vše sestavit s využitím kódu, který jste napsali v dosavadních lekcích.

## Hodnoticí kritéria

| Kritéria | Vynikající | Dostačující | Je třeba zlepšit |
| -------- | --------- | -------- | ----------------- |
| Nakonfigurujte všechny služby | Podařilo se nastavit IoT Hub, aplikaci Azure Functions a Azure Storage | Podařilo se nastavit IoT Hub, ale nikoli aplikaci Azure Functions ani Azure Storage | Nepodařilo se nastavit žádné internetové služby IoT |
| Sledujte vzdálenost a odešlete data do IoT Hub, pokud je objekt blíže než předem stanovená vzdálenost, a příkazem spusťte kameru | Podařilo se změřit vzdálenost a odeslat zprávu do IoT Hub, když byl objekt dostatečně blízko, a odeslat příkaz ke spuštění kamery | Podařilo se měřit vzdálenost a odesílat data do IoT Hub, ale nepodařilo se odeslat příkaz kameře | Nepodařilo se změřit vzdálenost a odeslat zprávu do IoT Hub ani spustit příkaz  |
| Pořiďte snímek, klasifikujte jej a odešlete výsledky do IoT Hub | Podařilo se pořídit snímek, klasifikovat jej pomocí zařízení na okraji sítě a odeslat výsledky do IoT Hub | Podařilo se klasifikovat snímek, ale ne pomocí zařízení na okraji sítě, nebo se nepodařilo odeslat výsledky do IoT Hub | Nepodařilo se klasifikovat snímek |
| Zapněte nebo vypněte LED podle výsledků klasifikace pomocí příkazu odeslaného zařízení | Podařilo se zapnout LED příkazem, pokud bylo ovoce nezralé | Podařilo se odeslat příkaz zařízení, ale nikoli ovládat LED | Nepodařilo se odeslat příkaz k ovládání LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->