# Pagmamanupaktura at pagproseso - paggamit ng IoT para mapahusay ang pagproseso ng pagkain

Kapag nakarating na ang pagkain sa isang sentrong hub o pabrika ng pagproseso, hindi ito laging direktang ipinadadala sa mga supermarket. Kadalasan, dumaraan ang pagkain sa ilang hakbang ng pagproseso, gaya ng pagsasala ayon sa kalidad. Dati, mano-mano itong ginagawa—nagsisimula sa bukid, kung saan namimitas lamang ng hinog na prutas ang mga mamimitas, at nagpapatuloy sa pabrika, kung saan dumaraan ang mga prutas sa conveyor belt at mano-manong inaalis ng mga empleyado ang mga pasa o bulok na prutas. Dahil namitas at nagsala na ako ng mga strawberry bilang trabahong pangtag-araw noong nag-aaral pa ako, masasabi kong hindi ito masayang trabaho.

Umaasa ang mas makabagong mga sistema sa IoT para sa pagsasala. Gumagamit ang ilan sa mga pinakaunang kagamitang gaya ng mga sorter mula sa [Weco](https://wecotek.com) ng mga optical sensor para matukoy ang kalidad ng ani, halimbawa, upang itakwil ang mga berdeng kamatis. Maaaring ikabit ang mga ito sa mga pang-ani mismo sa bukid o sa mga pabrika ng pagproseso.

Habang umuunlad ang Artipisyal na Intelihensiya (AI) at Pagkatuto ng Makina (ML), nagiging mas sopistikado ang mga makinang ito at gumagamit ng mga modelong ML na sinanay upang makilala ang mga prutas at mga bagay na hindi dapat kasama, gaya ng mga bato, dumi o insekto. Maaari ring sanayin ang mga modelong ito upang matukoy ang kalidad ng prutas—hindi lamang ang mga prutas na may pasa, kundi pati ang mga maagang palatandaan ng sakit o iba pang problema sa pananim.

> 🎓 Ang terminong *modelong ML* ay tumutukoy sa resultang nalilikha kapag sinanay ang software para sa pagkatuto ng makina gamit ang isang hanay ng datos. Halimbawa, maaari kang magsanay ng modelong ML upang makilala ang mga hinog at hilaw na kamatis, at pagkatapos ay gamitin ang modelo sa mga bagong larawan upang malaman kung hinog na ang mga kamatis o hindi.

Sa 4 na araling ito, matututuhan mo kung paano magsanay ng mga modelong AI na gumagamit ng larawan upang matukoy ang kalidad ng prutas, kung paano gamitin ang mga ito mula sa isang IoT device, at kung paano patakbuhin ang mga ito sa edge—ibig sabihin, sa isang IoT device sa halip na sa cloud.

> 💁 Gagamit ang mga araling ito ng ilang mapagkukunan sa cloud. Kung hindi mo tatapusin ang lahat ng aralin sa proyektong ito, tiyaking [linisin ang iyong proyekto](../clean-up.md).

## Mga Paksa

1. [Magsanay ng panukoy sa kalidad ng prutas](./lessons/1-train-fruit-detector/README.md)
1. [Suriin ang kalidad ng prutas mula sa isang IoT device](./lessons/2-check-fruit-from-device/README.md)
1. [Patakbuhin ang panukoy ng prutas mo sa edge](./lessons/3-run-fruit-detector-edge/README.md)
1. [Pasimulan ang pagtukoy sa kalidad ng prutas gamit ang sensor](./lessons/4-trigger-fruit-detector/README.md)

## Mga Pasasalamat

Isinulat nang may ♥️ ang lahat ng aralin nina [Jen Fox](https://github.com/jenfoxbot) at [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->