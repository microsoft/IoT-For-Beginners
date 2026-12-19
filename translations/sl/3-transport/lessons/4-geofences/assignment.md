# Pošiljanje obvestil s Twiliom

## Navodila

V dosedanji kodi ste zgolj izpisali razdaljo do geografske ograje. V tej nalogi boste morali dodati obvestilo, bodisi besedilno bodisi e-poštno sporočilo, ko so koordinate GPS znotraj geografske ograje.

Azure Functions ponuja številne možnosti za vezave, tudi na storitve tretjih oseb, kot je Twilio, komunikacijska platforma.

* Prijavite se za brezplačen račun na [Twilio.com](https://www.twilio.com)
* Preberite dokumentacijo o vezavi Azure Functions na Twilio SMS v [Microsoftovi dokumentaciji o vezavi Twilio za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Preberite dokumentacijo o vezavi Azure Functions na Twilio SendGrid za pošiljanje e-pošte v [Microsoftovi dokumentaciji o vezavah SendGrid za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Dodajte vezavo v svojo aplikacijo Functions, da boste obveščeni, ko so koordinate GPS znotraj ali zunaj geografske ograje – ne pa oboje.

## Ocenjevalna lestvica

| Merila | Odlično | Zadostno | Potrebno izboljšanje |
| -------- | --------- | -------- | ----------------- |
| Konfiguracija vezav funkcij in prejem e-poštnega sporočila ali SMS-a | Uspelo je konfigurirati vezave funkcij in prejeti e-poštno sporočilo ali SMS, ko so bile koordinate znotraj ali zunaj geografske ograje, vendar ne oboje | Uspelo je konfigurirati vezave, vendar ni bilo mogoče poslati e-poštnega sporočila ali SMS-a oziroma ga je bilo mogoče poslati samo, kadar so bile koordinate hkrati znotraj in zunaj geografske ograje | Ni bilo mogoče konfigurirati vezav in poslati e-poštnega sporočila ali SMS-a |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->