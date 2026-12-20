# Kira stok daripada peranti IoT anda - Perkakasan IoT Maya dan Raspberry Pi

Gabungan ramalan dan kotak pembatasnya boleh digunakan untuk mengira stok dalam imej

## Paparkan kotak pembatas

Sebagai langkah penyahpepijatan yang berguna, anda bukan sahaja boleh mencetak kotak pembatas, malah boleh melukisnya pada imej yang disimpan ke cakera semasa imej dirakam.

### Tugas - cetak kotak pembatas

1. Pastikan `stock-counter` projek dibuka dalam VS Code dan persekitaran maya diaktifkan jika anda menggunakan peranti IoT maya.

1. Tukar `print` pernyataan `for` dalam gelung kepada yang berikut untuk mencetak kotak pembatas ke konsol:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Jalankan aplikasi dengan kamera menghala ke stok di rak. Kotak pembatas akan dicetak ke konsol, dengan nilai kiri, atas, lebar dan tinggi daripada 0 hingga 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tugas - lukis kotak pembatas pada imej

1. Pakej Pip [Pillow](https://pypi.org/project/Pillow/) boleh digunakan untuk melukis pada imej. Pasangkannya dengan arahan berikut:

    ```sh
    pip3 install pillow
    ```

    Jika anda menggunakan peranti IoT maya, pastikan anda menjalankannya dari dalam persekitaran maya yang telah diaktifkan.

1. Tambahkan pernyataan import berikut pada bahagian atas fail `app.py` fail:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Ini mengimport kod yang diperlukan untuk mengedit imej.

1. Tambahkan kod berikut pada bahagian akhir `app.py` fail:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Kod ini membuka imej yang disimpan sebelum ini untuk diedit. Kemudian kod ini menggelung melalui ramalan untuk mendapatkan kotak pembatas, lalu mengira koordinat kanan bawah menggunakan nilai kotak pembatas daripada 0 hingga 1. Nilai ini kemudian ditukar kepada koordinat imej dengan mendarabkannya dengan dimensi imej yang berkenaan. Contohnya, jika nilai kiri ialah 0.5 pada imej yang lebarnya 600 piksel, nilainya akan ditukar kepada 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Jalankan aplikasi dengan kamera menghala ke stok di rak. Anda akan melihat fail `image.jpg` dalam penjelajah VS Code, dan anda boleh memilihnya untuk melihat kotak pembatas.

    ![4 tin pes tomato dengan kotak pembatas di sekeliling setiap tin](../../../../../translated_images/ms/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Kira stok

Dalam imej yang ditunjukkan di atas, kotak pembatas bertindih sedikit. Jika pertindihan ini jauh lebih besar, kotak pembatas itu mungkin menunjukkan objek yang sama. Untuk mengira objek dengan betul, anda perlu mengabaikan kotak yang mempunyai pertindihan ketara.

### Tugas - kira stok dengan mengabaikan pertindihan

1. Pakej Pip [Shapely](https://pypi.org/project/Shapely/) boleh digunakan untuk mengira persilangan. Jika anda menggunakan Raspberry Pi, anda perlu memasang kebergantungan pustaka terlebih dahulu:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Pasang pakej Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Jika anda menggunakan peranti IoT maya, pastikan anda menjalankannya dari dalam persekitaran maya yang telah diaktifkan.

1. Tambahkan pernyataan import berikut pada bahagian atas fail `app.py` fail:

    ```python
    from shapely.geometry import Polygon
    ```

    Ini mengimport kod yang diperlukan untuk mencipta poligon bagi mengira pertindihan.

1. Tambahkan kod berikut di atas kod yang melukis kotak pembatas:

    ```python
    overlap_threshold = 0.20
    ```

    Ini mentakrifkan peratusan pertindihan yang dibenarkan sebelum kotak pembatas dianggap sebagai objek yang sama. 0.20 mentakrifkan pertindihan sebanyak 20%.

1. Untuk mengira pertindihan menggunakan Shapely, kotak pembatas perlu ditukar menjadi poligon Shapely. Tambahkan fungsi berikut untuk melakukannya:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Ini mencipta poligon menggunakan kotak pembatas bagi sesuatu ramalan.

1. Logik untuk mengalih keluar objek yang bertindih melibatkan perbandingan semua kotak pembatas. Jika mana-mana pasangan ramalan mempunyai kotak pembatas yang bertindih melebihi ambang, salah satu ramalan itu akan dipadamkan. Untuk membandingkan semua ramalan, bandingkan ramalan 1 dengan 2, 3, 4 dan seterusnya, kemudian 2 dengan 3, 4 dan seterusnya. Kod berikut melakukannya:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Pertindihan dikira menggunakan kaedah `Polygon.intersection` Shapely yang mengembalikan poligon yang mempunyai kawasan bertindih. Luasnya kemudian dikira daripada poligon ini. Ambang pertindihan ini bukan nilai mutlak, tetapi perlu berupa peratusan kotak pembatas. Oleh itu, kotak pembatas yang paling kecil dikenal pasti, lalu ambang pertindihan digunakan untuk mengira keluasan pertindihan yang dibenarkan supaya peratusan pertindihan tidak melebihi ambang bagi kotak pembatas terkecil. Jika pertindihan melebihinya, ramalan itu ditandakan untuk dipadamkan.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Jalankan aplikasi dengan kamera menghala ke stok di rak. Output akan menunjukkan bilangan kotak pembatas tanpa pertindihan yang melebihi ambang. Cuba laraskan nilai `overlap_threshold` untuk melihat ramalan yang diabaikan.

> 💁 Anda boleh menemukan kod ini dalam folder [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) atau [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) folder.

😀 Program pengira stok anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->