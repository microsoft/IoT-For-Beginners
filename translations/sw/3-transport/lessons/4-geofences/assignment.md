# Tuma arifa kwa kutumia Twilio

## Maelekezo

Katika msimbo wako hadi sasa umeandika tu umbali wa geofence kwenye logi. Katika zoezi hili utahitaji kuongeza arifa, iwe ujumbe wa maandishi au barua pepe, wakati viwianishi vya GPS viko ndani ya geofence.

Azure Functions ina chaguo nyingi za bindings, ikiwa ni pamoja na huduma za wahusika wengine kama Twilio, jukwaa la mawasiliano.

* Jisajili upate akaunti ya bure kwenye [Twilio.com](https://www.twilio.com)
* Soma nyaraka kuhusu kuunganisha Azure Functions na Twilio SMS kwenye [Ukurasa wa Microsoft Docs kuhusu binding ya Twilio kwa Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Soma nyaraka kuhusu kuunganisha Azure Functions na Twilio SendGrid ili kutuma barua pepe kwenye [Ukurasa wa Microsoft Docs kuhusu bindings za SendGrid za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Ongeza binding kwenye programu yako ya Functions ili upokee arifa viwianishi vya GPS vinapokuwa ndani au nje ya geofence—si hali zote mbili.

## Vigezo vya tathmini

| Kigezo | Bora kabisa | Inatosha | Inahitaji kuboreshwa |
| -------- | --------- | -------- | ----------------- |
| Sanidi bindings za functions na upokee barua pepe au SMS | Aliweza kusanidi bindings za functions na kupokea barua pepe au SMS viwianishi vilipokuwa ndani au nje ya geofence, lakini si katika hali zote mbili | Aliweza kusanidi bindings lakini hakuweza kutuma barua pepe au SMS, au aliweza kutuma tu wakati viwianishi vilikuwa ndani na nje ya geofence kwa wakati mmoja | Hakuweza kusanidi bindings na kutuma barua pepe au SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->