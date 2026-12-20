# Kanselahin ang timer

## Mga tagubilin

Sa ngayon, sa araling ito ay sinanay mo na ang isang modelo para maunawaan nito kung paano magtakda ng timer. Isa pang kapaki-pakinabang na feature ang pagkansela ng timer—marahil ay luto na ang tinapay mo at maaari na itong alisin sa oven bago matapos ang timer.

Magdagdag ng bagong intent sa iyong LUIS app para kanselahin ang timer. Hindi nito kakailanganin ng anumang entity, pero mangangailangan ito ng ilang halimbawang pangungusap. Pangasiwaan ito sa iyong serverless code kung ito ang nangungunang intent, at itala na nakilala ang intent at magbalik ng angkop na tugon.

## Pamantayan sa pagmamarka

| Pamantayan | Napakahusay | Katamtaman | Nangangailangan ng pagpapabuti |
| -------- | --------- | -------- | ----------------- |
| Idagdag ang intent na magkansela ng timer sa LUIS app | Naidagdag ang intent at nasanay ang modelo | Naidagdag ang intent pero hindi nasanay ang modelo | Hindi naidagdag ang intent at nasanay ang modelo  |
| Pangasiwaan ang intent sa serverless app | Natukoy ang intent bilang nangungunang intent at naitala ito | Natukoy ang intent bilang nangungunang intent | Hindi natukoy ang intent bilang nangungunang intent |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->