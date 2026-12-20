# Magpadala ng mga notification gamit ang Twilio

## Mga tagubilin

Sa ngayon, sa iyong code ay itinala mo lamang ang distansya mula sa geofence. Sa gawaing ito, kakailanganin mong magdagdag ng notification—text message man o email—kapag nasa loob ng geofence ang mga coordinate ng GPS.

Maraming opsyon ang Azure Functions para sa mga binding, kabilang ang mga third-party na serbisyo gaya ng Twilio, isang platform ng komunikasyon.

* Mag-sign up para sa libreng account sa [Twilio.com](https://www.twilio.com)
* Basahin ang dokumentasyon tungkol sa pag-bind ng Azure Functions sa Twilio SMS sa pahina ng [Microsoft docs tungkol sa Twilio binding para sa Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Basahin ang dokumentasyon tungkol sa pag-bind ng Azure Functions sa Twilio SendGrid para magpadala ng mga email sa pahina ng [Microsoft docs tungkol sa mga SendGrid binding ng Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Idagdag ang binding sa iyong Functions app para makatanggap ng notification kapag nasa loob o labas ng geofence ang mga coordinate ng GPS—hindi sa parehong pagkakataon.

## Rubrik

| Pamantayan | Napakahusay | Sapat | Nangangailangan ng pagpapabuti |
| -------- | --------- | -------- | ----------------- |
| I-configure ang mga binding ng functions at tumanggap ng email o SMS | Na-configure ang mga binding ng functions at nakatanggap ng email o SMS kapag nasa loob o labas ng geofence, pero hindi sa parehong pagkakataon | Na-configure ang mga binding pero hindi nakapagpadala ng email o SMS, o nakapagpadala lamang kapag ang mga coordinate ay nasa loob at labas ng geofence | Hindi na-configure ang mga binding at nakapagpadala ng email o SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->