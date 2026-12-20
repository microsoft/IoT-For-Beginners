# Saada teavitusi Twilio abil

## Juhised

Seni oled oma koodis ainult geopiirini jääva kauguse logi kirja pannud. Selles ülesandes tuleb lisada teavitus — kas tekstsõnum või e-kiri — mis saadetakse siis, kui GPS-koordinaadid asuvad geotara sees.

Azure Functions pakub sidumisteks palju võimalusi, sealhulgas kolmandate osapoolte teenuseid, nagu suhtlusplatvorm Twilio.

* Registreeru tasuta kontole aadressil [Twilio.com](https://www.twilio.com)
* Loe dokumentatsiooni Azure Functionsi sidumise kohta Twilio SMS-iga lehelt [Microsofti dokumentatsiooni Azure Functionsi Twilio sidumise leht](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Loe dokumentatsiooni Azure Functionsi sidumise kohta Twilio SendGridiga e-kirjade saatmiseks lehelt [Microsofti dokumentatsiooni Azure Functionsi SendGridi sidumiste leht](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Lisa sidumine oma Functionsi rakendusse, et saada teavitus GPS-koordinaatide paiknemisest geotara sees või sellest väljaspool — mitte mõlema kohta.

## Hindamiskriteeriumid

| Kriteeriumid | Väga hea | Piisav | Vajab parandamist |
| -------- | --------- | -------- | ----------------- |
| Functionsi sidumiste konfigureerimine ning e-kirja või SMS-i vastuvõtmine | Functionsi sidumisi õnnestus konfigureerida ning geotara sees või väljaspool asudes e-kiri või SMS vastu võtta, kuid mitte mõlemal juhul | Sidumisi õnnestus konfigureerida, kuid e-kirja või SMS-i ei õnnestunud saata või sai sõnumi saata ainult siis, kui koordinaadid olid nii geotara sees kui ka sellest väljaspool | Sidumisi ei õnnestunud konfigureerida ega e-kirja või SMS-i saata |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->