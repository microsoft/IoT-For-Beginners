# Bumuo ng mas episyenteng siklo ng pagdidilig

## Mga Tagubilin

Sa araling ito, tinalakay kung paano kontrolin ang isang relay gamit ang datos mula sa sensor, at kung paano naman makokontrol ng relay na iyon ang isang bomba para sa sistema ng irigasyon. Para sa isang tiyak na dami ng lupa, dapat pareho palagi ang epekto sa halumigmig ng lupa kapag pinaandar ang bomba sa takdang tagal. Ibig sabihin, matutukoy mo kung ilang segundo ng pagdidilig ang katumbas ng isang partikular na pagbaba sa sukat ng halumigmig ng lupa. Gamit ang datos na ito, makabubuo ka ng mas kontroladong sistema ng irigasyon.

Para sa gawaing ito, kakalkulahin mo kung gaano katagal dapat umandar ang bomba kapag tumaas nang partikular na halaga ang halumigmig ng lupa.

> ⚠️ Kung gumagamit ka ng virtual na IoT hardware, maaari mong gawin ang prosesong ito, pero gayahin ang mga resulta sa pamamagitan ng manu-manong pagtaas ng sukat ng halumigmig ng lupa nang pare-parehong halaga sa bawat segundong nakabukas ang relay.

1. Magsimula sa tuyong lupa. Sukatin ang halumigmig ng lupa.

1. Magdagdag ng takdang dami ng tubig, alinman sa pamamagitan ng pagpapaandar ng bomba nang 1 segundo o pagbuhos ng takdang dami ng tubig.

    > Dapat palaging pare-pareho ang bilis ng pagpapatakbo ng bomba, kaya dapat itong magbigay ng parehong dami ng tubig sa bawat segundong umaandar ito.

1. Hintaying maging matatag ang antas ng halumigmig ng lupa, pagkatapos ay kumuha ng sukat.

1. Ulitin ito nang maraming beses at gumawa ng talahanayan ng mga resulta. Nasa ibaba ang isang halimbawa ng talahanayang ito.

    | Kabuuang Oras ng Pagpapatakbo ng Bomba | Halumigmig ng Lupa | Pagbaba |
    | --- | --: | -: |
    | Tuyo | 643 |  0 |
    | 1s  | 621 | 22 |
    | 2s  | 601 | 20 |
    | 3s  | 579 | 22 |
    | 4s  | 560 | 19 |
    | 5s  | 539 | 21 |
    | 6s  | 521 | 18 |

1. Kuwentahin ang karaniwang pagtaas ng halumigmig ng lupa sa bawat segundong may pagdidilig. Sa halimbawa sa itaas, bumababa nang 20.3 sa karaniwan ang sukat sa bawat segundong may pagdidilig.

1. Gamitin ang datos na ito para pahusayin ang episyensiya ng code ng iyong server, sa pamamagitan ng pagpapaandar sa bomba sa kinakailangang tagal upang maabot ang ninanais na antas ng halumigmig ng lupa.

## Rubrik

| Pamantayan | Napakahusay | Katanggap-tanggap | Nangangailangan ng Pagpapahusay |
| -------- | --------- | -------- | ----------------- |
| Kumuha ng datos ng halumigmig ng lupa | Nakakakuha ng maraming sukat pagkatapos magdagdag ng takdang dami ng tubig | Nakakakuha ng ilang sukat gamit ang takdang dami ng tubig | Isa o dalawang sukat lamang ang nakukuha, o hindi makagamit ng takdang dami ng tubig |
| I-calibrate ang code ng server | Nakakakuwenta ng karaniwang pagbaba sa sukat ng halumigmig ng lupa at naa-update ang code ng server upang magamit ito | Nakakakuwenta ng karaniwang pagbaba pero hindi naa-update ang code ng server, o hindi nakakakuwenta nang tama ng karaniwang halaga pero nagagamit ito upang mai-update nang tama ang code ng server | Hindi nakakakuwenta ng karaniwang halaga o nakakapag-update ng code ng server |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->