# Kumuha ng larawan - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng sensor ng camera sa iyong Raspberry Pi at magbabasa ng mga larawan mula rito.

## Hardware

Nangangailangan ng camera ang Raspberry Pi.

Ang camera na gagamitin mo ay isang [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Dinisenyo ang camera na ito para gumana sa Raspberry Pi at ikinokonekta ito gamit ang nakalaang connector sa Pi.

> 💁 Ginagamit ng camera na ito ang [Camera Serial Interface, isang protocol mula sa Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), na kilala bilang MIPI-CSI. Isa itong nakalaang protocol para magpadala ng mga larawan

## Ikonekta ang camera

Maaaring ikonekta ang camera sa Raspberry Pi gamit ang ribbon cable.

### Gawain - ikonekta ang camera

![Isang Raspberry Pi Camera](../../../../../translated_images/tl/pi-camera-module.4278753c31bd6e75.webp)

1. Patayin ang Pi.

1. Ikonekta sa camera ang ribbon cable na kasama nito. Para gawin ito, marahang hilahin ang itim na plastik na clip sa lalagyan para bahagya itong lumabas, pagkatapos ay ipasok ang cable sa socket nang nakaharap palayo sa lente ang asul na bahagi at nakaharap sa lente ang mga metal na pin. Kapag naipasok na ito nang buo, itulak pabalik sa puwesto ang itim na plastik na clip.

    Makakakita ka ng animasyon na nagpapakita kung paano buksan ang clip at ipasok ang cable sa [dokumentasyon ng Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Nakapasok ang ribbon cable sa camera module](../../../../../translated_images/tl/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Alisin ang Grove Base Hat sa Pi.

1. Ipasok ang ribbon cable sa puwang ng camera sa Grove Base Hat. Tiyaking nakaharap sa mga analog port na may label na **A0**, **A1** at iba pa.

    ![Dumaraan ang ribbon cable sa Grove Base Hat](../../../../../translated_images/tl/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Ipasok ang ribbon cable sa camera port sa Pi. Hilahin muli pataas ang itim na plastik na clip, ipasok ang cable, pagkatapos ay itulak pabalik ang clip. Dapat nakaharap sa mga USB at Ethernet port ang asul na bahagi ng cable.

    ![Nakakonekta ang ribbon cable sa socket ng camera sa Pi](../../../../../translated_images/tl/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Ikabit muli ang Grove Base Hat

## I-program ang camera

Maaari nang i-program ang Raspberry Pi para gamitin ang camera gamit ang [PiCamera](https://pypi.org/project/picamera/) Python library.

### Gawain - paganahin ang legacy camera mode

Sa kasamaang-palad, nang ilabas ang Raspberry Pi OS Bullseye, nagbago ang software ng camera na kasama ng OS, kaya hindi na gumagana bilang default ang PiCamera. May kapalit itong ginagawa, na tinatawag na PiCamera2, pero hindi pa ito handang gamitin.

Sa ngayon, maaari mong itakda ang Pi mo sa legacy camera mode para gumana ang PiCamera. Naka-disable din bilang default ang socket ng camera, pero awtomatikong pinapagana ito kapag binuksan ang legacy camera software.

1. Paandarin ang Pi at hintaying mag-boot ito

1. Buksan ang VS Code nang direkta sa Pi o kumonekta gamit ang Remote SSH extension.

1. Patakbuhin ang mga sumusunod na command sa iyong terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Magbabago ito ng setting para paganahin ang legacy camera software, pagkatapos ay ire-reboot ang Pi para magkabisa ang setting na iyon.

1. Hintaying mag-reboot ang Pi, pagkatapos ay buksan muli ang VS Code.

### Gawain - i-program ang camera

I-program ang device.

1. Mula sa terminal, gumawa ng bagong folder sa `pi` home directory ng user na pinangalanang `fruit-quality-detector`. Gumawa ng file sa folder na ito na pinangalanang `app.py`.

1. Buksan ang folder na ito sa VS Code

1. Para magamit ang camera, maaari mong gamitin ang PiCamera Python library. I-install ang Pip package para rito gamit ang sumusunod na command:

    ```sh
    pip3 install picamera
    ```

1. Idagdag ang sumusunod na code sa iyong `app.py` file:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Ini-import ng code na ito ang ilang kinakailangang library, kabilang ang `PiCamera` library.

1. Idagdag ang sumusunod na code sa ibaba nito para simulan ang camera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Gumagawa ang code na ito ng PiCamera object at itinatakda ang resolution sa 640x480. Bagama't sinusuportahan ang mas matataas na resolution (hanggang 3280x2464), gumagana ang image classifier sa mas maliliit na larawan (227x227) kaya hindi na kailangang kumuha at magpadala ng mas malalaking larawan.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/tl/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Tumatagal ng ilang segundo bago magsimula ang camera, kaya ang `time.sleep(2)`

1. Idagdag ang sumusunod na code sa ibaba nito para kunin ang larawan bilang binary data:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Gumagawa ang code na ito ng `BytesIO` object para mag-imbak ng binary data. Binabasa ang larawan mula sa camera bilang JPEG file at iniimbak sa object na ito. May tagapagpahiwatig ng posisyon ang object na ito para malaman kung nasaan ito sa data, upang makapagdagdag ng higit pang data sa dulo kung kinakailangan; kaya ibinabalik ng linya na `image.seek(0)` ito ang posisyon sa simula para mabasa ang lahat ng data sa susunod.

1. Idagdag sa ibaba nito ang sumusunod para i-save ang larawan sa isang file:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Binubuksan ng code na ito ang file na pinangalanang `image.jpg` para sulatan, pagkatapos ay binabasa ang lahat ng data mula sa `BytesIO` object at isinusulat ang mga iyon sa file.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Itutok ang camera sa isang bagay at patakbuhin ang code na ito.

1. Kukunan ng larawan at ise-save ito bilang `image.jpg` sa kasalukuyang folder. Makikita mo ang file na ito sa VS Code explorer. Piliin ang file para makita ang larawan. Kung kailangan itong paikutin, i-update ang `camera.rotation = 0` linya kung kinakailangan at kumuha ng isa pang larawan.

> 💁 Makikita mo ang code na ito sa folder na [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Matagumpay ang programa mo para sa camera!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->