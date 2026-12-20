# Linisin ang iyong proyekto

Pagkatapos mong makumpleto ang bawat proyekto, mainam na tanggalin ang iyong mga cloud resource.

Sa mga aralin para sa bawat proyekto, maaaring nakagawa ka ng ilan sa mga sumusunod:

* Isang Resource Group
* Isang IoT Hub
* Mga pagpaparehistro ng IoT device
* Isang Storage Account
* Isang Functions App
* Isang Azure Maps account
* Isang custom vision project
* Isang Azure Container Registry
* Isang cognitive services resource

Walang gastos ang karamihan sa mga resource na ito — maaaring libre talaga ang mga ito, o gumagamit ka ng libreng tier. Para sa mga serbisyong nangangailangan ng bayad na tier, ginagamit mo ang mga ito sa antas na kasama sa libreng allowance, o ilang sentimo lang ang magiging gastos.

Kahit medyo mababa ang mga gastos, mainam na tanggalin ang mga resource na ito kapag tapos ka na. Halimbawa, iisa lang ang IoT Hub na magagamit mo sa libreng tier, kaya kung gusto mong gumawa ng isa pa, kakailanganin mong gumamit ng bayad na tier.

Ginawa ang lahat ng iyong serbisyo sa loob ng mga Resource Group, kaya mas madali itong pamahalaan. Maaari mong tanggalin ang Resource Group, at matatanggal din ang lahat ng serbisyo sa loob nito.

Para tanggalin ang Resource Group, patakbuhin ang sumusunod na command sa iyong terminal o command prompt:

```sh
az group delete --name <resource-group-name>
```

Palitan ang `<resource-group-name>` ng pangalan ng Resource Group na gusto mong gamitin.

May lalabas na kumpirmasyon:

```output
Are you sure you want to perform this operation? (y/n): 
```

Ilagay ang `y` para kumpirmahin at tanggalin ang Resource Group.

Magtatagal nang kaunti ang pagtanggal sa lahat ng serbisyo.

> 💁 Maaari kang magbasa pa tungkol sa pagtanggal ng mga resource group sa [dokumentasyon tungkol sa pagtanggal ng Azure Resource Manager resource group at resource sa Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->