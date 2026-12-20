# Posielanie upozornení pomocou Twilio

## Pokyny

Doteraz ste vo svojom kóde iba zaznamenávali vzdialenosť od geozóny. V tejto úlohe budete musieť pridať upozornenie, buď textovú správu, alebo e-mail, keď sa súradnice GPS nachádzajú v geozóne.

Azure Functions ponúka mnoho možností väzieb vrátane väzieb na služby tretích strán, ako je Twilio, komunikačná platforma.

* Zaregistrujte si bezplatný účet na [Twilio.com](https://www.twilio.com)
* Prečítajte si dokumentáciu o väzbe Azure Functions na Twilio SMS na stránke [Microsoft Docs o väzbe Twilio pre Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Prečítajte si dokumentáciu o väzbe Azure Functions na Twilio SendGrid na odosielanie e-mailov na stránke [Microsoft Docs o väzbách SendGrid pre Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Pridajte väzbu do aplikácie Functions, aby ste dostávali upozornenia, keď sa súradnice GPS nachádzajú v geozóne alebo mimo nej – nie v oboch prípadoch.

## Hodnotiaca tabuľka

| Kritériá | Výborné | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Nakonfigurovať väzby funkcií a prijímať e-mail alebo SMS | Podarilo sa nakonfigurovať väzby funkcií a prijímať e-mail alebo SMS, keď sa súradnice nachádzali v geozóne alebo mimo nej, ale nie v oboch prípadoch | Podarilo sa nakonfigurovať väzby, ale nepodarilo sa odoslať e-mail alebo SMS, prípadne ich bolo možné odoslať iba vtedy, keď sa súradnice nachádzali v geozóne aj mimo nej | Nepodarilo sa nakonfigurovať väzby a odoslať e-mail alebo SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->