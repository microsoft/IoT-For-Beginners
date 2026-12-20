# Odesílání oznámení pomocí Twilio

## Pokyny

Dosud jste ve svém kódu pouze zaznamenávali vzdálenost od geofence. V tomto úkolu budete muset přidat oznámení, buď textovou zprávu, nebo e-mail, který se odešle, když se souřadnice GPS nacházejí uvnitř geofence.

Azure Functions nabízí mnoho možností vazeb, včetně vazeb na služby třetích stran, jako je Twilio, komunikační platforma.

* Zaregistrujte si bezplatný účet na [Twilio.com](https://www.twilio.com)
* Přečtěte si dokumentaci k navázání Azure Functions na Twilio SMS na stránce [Dokumentace Microsoftu: vazba Twilio pro Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Přečtěte si dokumentaci k navázání Azure Functions na Twilio SendGrid pro odesílání e-mailů na stránce [Dokumentace Microsoftu: vazby SendGrid pro Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Přidejte vazbu do aplikace Functions, aby vás upozornila, když se souřadnice GPS nacházejí uvnitř nebo vně geofence – nikoli v obou případech.

## Hodnocení

| Kritéria | Vynikající | Dostatečné | Je třeba zlepšit |
| -------- | --------- | -------- | ----------------- |
| Nakonfigurujte vazby funkcí a přijímejte e-mail nebo SMS | Podařilo se nakonfigurovat vazby funkcí a přijímat e-mail nebo SMS, když se souřadnice nacházely uvnitř nebo vně geofence, ale ne v obou případech | Podařilo se nakonfigurovat vazby, ale nepodařilo se odeslat e-mail ani SMS, nebo se zpráva odeslala pouze tehdy, když se souřadnice nacházely zároveň uvnitř i vně geofence | Nepodařilo se nakonfigurovat vazby ani odeslat e-mail nebo SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->