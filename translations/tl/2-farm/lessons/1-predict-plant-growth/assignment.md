# I-visualisa ang datos ng GDD gamit ang Jupyter Notebook

## Mga tagubilin

Sa araling ito, nangalap ka ng datos ng GDD gamit ang IoT sensor. Para makakuha ng mahusay na datos ng GDD, kailangan mong mangalap ng datos sa loob ng maraming araw. Para makatulong sa pag-visualisa ng datos ng temperatura at pagkalkula ng GDD, maaari kang gumamit ng mga tool gaya ng [Jupyter Notebooks](https://jupyter.org) upang suriin ang datos.

Magsimula sa pangangalap ng datos sa loob ng ilang araw. Tiyaking palaging tumatakbo ang code ng server mo habang tumatakbo ang IoT device mo, sa pamamagitan man ng pagsasaayos ng mga setting ng pamamahala ng power o pagpapatakbo ng gaya ng [Python script na ito para manatiling aktibo ang system](https://github.com/jaqsparow/keep-system-active).

Kapag mayroon ka nang datos ng temperatura, maaari mong gamitin ang Jupyter Notebook sa repo na ito para i-visualisa ito at kalkulahin ang GDD. Pinagsasama ng mga Jupyter notebook ang code at mga tagubilin sa mga bloke na tinatawag na *mga cell*, na kadalasang naglalaman ng code sa Python. Maaari mong basahin ang mga tagubilin, at pagkatapos ay patakbuhin ang bawat bloke ng code nang paisa-isa. Maaari mo ring i-edit ang code. Halimbawa, sa notebook na ito, maaari mong i-edit ang batayang temperatura na ginagamit sa pagkalkula ng GDD para sa iyong halaman.

1. Gumawa ng folder na tinatawag na `gdd-calculation`

1. I-download ang [gdd.ipynb](./code-notebook/gdd.ipynb) file at kopyahin ito papunta sa `gdd-calculation` folder.

1. Kopyahin ang `temperature.csv` file na ginawa ng MQTT server

1. Gumawa ng bagong virtual environment ng Python sa `gdd-calculation` folder.

1. I-install ang ilang pip package para sa mga Jupyter notebook, kasama ang mga library na kailangan para pamahalaan at i-plot ang datos:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Patakbuhin ang notebook sa Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Magsisimula ang Jupyter at bubuksan ang notebook sa iyong browser. Sundin ang mga tagubilin sa notebook para i-visualisa ang mga nasukat na temperatura at kalkulahin ang mga growing degree day.

    ![The jupyter notebook](../../../../../translated_images/tl/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Rubric

| Pamantayan | Napakahusay | Katamtaman | Nangangailangan ng Pagpapahusay |
| -------- | --------- | -------- | ----------------- |
| Kumuha ng datos | Kumuha ng datos para sa hindi bababa sa 2 buong araw | Kumuha ng datos para sa hindi bababa sa 1 buong araw | Kumuha ng ilang datos |
| Kalkulahin ang GDD | Matagumpay na patakbuhin ang notebook at kalkulahin ang GDD | Matagumpay na patakbuhin ang notebook | Hindi mapatakbo ang notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->