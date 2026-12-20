# Bumuo ng tagasuri ng kalidad ng prutas

## Mga tagubilin

Buuin ang tagasuri ng kalidad ng prutas!

Gamitin ang lahat ng natutuhan mo sa ngayon at buuin ang prototype ng tagasuri ng kalidad ng prutas. Simulan ang pag-uuri ng larawan batay sa kalapitan gamit ang isang AI model na tumatakbo sa edge, iimbak ang mga resulta ng pag-uuri sa storage, at kontrolin ang isang LED batay sa pagkahinog ng prutas.

Dapat mong mabuo ito gamit ang code na naisulat mo na sa lahat ng naunang aralin.

## Rubrik

| Pamantayan | Napakahusay | Sapat | Nangangailangan ng pagpapahusay |
| -------- | --------- | -------- | ----------------- |
| I-configure ang lahat ng serbisyo | Nakapag-set up ng IoT Hub, Azure Functions application, at Azure Storage | Nakapag-set up ng IoT Hub, pero hindi ng Azure Functions app o Azure Storage | Hindi nakapag-set up ng anumang serbisyo ng internet IoT |
| Subaybayan ang kalapitan at ipadala ang data sa IoT Hub kung ang isang bagay ay mas malapit kaysa sa paunang itinakdang distansya, at i-trigger ang camera sa pamamagitan ng isang command | Nasukat ang distansya at nakapagpadala ng mensahe sa IoT Hub kapag sapat nang malapit ang isang bagay, at nakapagpadala ng command para i-trigger ang camera | Nasubaybayan ang kalapitan at naipadala ito sa IoT Hub, pero hindi nakapagpadala ng command sa camera | Hindi nasukat ang distansya at nakapagpadala ng mensahe sa IoT Hub, o nakapag-trigger ng command  |
| Kumuha ng larawan, uriin ito, at ipadala ang mga resulta sa IoT Hub | Nakapagkuha ng larawan, nauri ito gamit ang isang edge device, at naipadala ang mga resulta sa IoT Hub | Nauri ang larawan pero hindi gamit ang isang edge device, o hindi naipadala ang mga resulta sa IoT Hub | Hindi nauri ang isang larawan |
| I-on o i-off ang LED batay sa mga resulta ng pag-uuri gamit ang isang command na ipinadala sa isang device | Nai-on ang LED sa pamamagitan ng isang command kung hilaw ang prutas | Naipadala ang command sa device pero hindi nakontrol ang LED | Hindi nakapagpadala ng command para kontrolin ang LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->