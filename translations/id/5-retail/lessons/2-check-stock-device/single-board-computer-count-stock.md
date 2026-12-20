# Hitung stok dari perangkat IoT Anda - Perangkat Keras IoT Virtual dan Raspberry Pi

Kombinasi prediksi dan kotak pembatasnya dapat digunakan untuk menghitung stok dalam gambar

## Tampilkan kotak pembatas

Sebagai langkah debugging yang membantu, Anda tidak hanya dapat mencetak kotak pembatas, tetapi juga menggambarnya pada gambar yang disimpan ke disk saat gambar diambil.

### Tugas - cetak kotak pembatas

1. Pastikan `stock-counter` proyek terbuka di VS Code, dan lingkungan virtual telah diaktifkan jika Anda menggunakan perangkat IoT virtual.

1. Ubah `print` pernyataan dalam `for` loop menjadi seperti berikut untuk mencetak kotak pembatas ke konsol:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Jalankan aplikasi dengan kamera mengarah ke stok di rak. Kotak pembatas akan dicetak ke konsol, dengan nilai left, top, width, dan height dari 0-1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tugas - gambar kotak pembatas pada gambar

1. Paket Pip [Pillow](https://pypi.org/project/Pillow/) dapat digunakan untuk menggambar pada gambar. Instal dengan perintah berikut:

    ```sh
    pip3 install pillow
    ```

    Jika Anda menggunakan perangkat IoT virtual, pastikan untuk menjalankannya dari dalam lingkungan virtual yang telah diaktifkan.

1. Tambahkan pernyataan import berikut di bagian atas `app.py` file:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Ini mengimpor kode yang diperlukan untuk mengedit gambar.

1. Tambahkan kode berikut di akhir `app.py` file:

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

    Kode ini membuka gambar yang sebelumnya disimpan untuk diedit. Kode kemudian mengulang prediksi untuk mendapatkan kotak pembatas, lalu menghitung koordinat kanan bawah menggunakan nilai kotak pembatas dari 0-1. Nilai-nilai ini kemudian dikonversi menjadi koordinat gambar dengan mengalikannya dengan dimensi gambar yang sesuai. Misalnya, jika nilai left adalah 0.5 pada gambar dengan lebar 600 piksel, nilainya akan dikonversi menjadi 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Jalankan aplikasi dengan kamera mengarah ke stok di rak. Anda akan melihat `image.jpg` file di penjelajah VS Code, dan Anda dapat memilihnya untuk melihat kotak pembatas.

    ![4 kaleng pasta tomat dengan kotak pembatas di sekeliling tiap kaleng](../../../../../translated_images/id/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Hitung stok

Pada gambar di atas, kotak pembatas sedikit bertumpang tindih. Jika tumpang tindih ini jauh lebih besar, kotak pembatas mungkin menunjukkan objek yang sama. Untuk menghitung objek dengan benar, Anda perlu mengabaikan kotak yang memiliki tumpang tindih signifikan.

### Tugas - hitung stok dengan mengabaikan tumpang tindih

1. Paket Pip [Shapely](https://pypi.org/project/Shapely/) dapat digunakan untuk menghitung irisan. Jika Anda menggunakan Raspberry Pi, Anda perlu menginstal dependensi pustaka terlebih dahulu:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Instal paket Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Jika Anda menggunakan perangkat IoT virtual, pastikan untuk menjalankannya dari dalam lingkungan virtual yang telah diaktifkan.

1. Tambahkan pernyataan import berikut di bagian atas `app.py` file:

    ```python
    from shapely.geometry import Polygon
    ```

    Ini mengimpor kode yang diperlukan untuk membuat poligon guna menghitung tumpang tindih.

1. Tambahkan kode berikut di atas kode yang menggambar kotak pembatas:

    ```python
    overlap_threshold = 0.20
    ```

    Ini menetapkan persentase tumpang tindih yang diizinkan sebelum kotak pembatas dianggap sebagai objek yang sama. 0.20 menetapkan tumpang tindih sebesar 20%.

1. Untuk menghitung tumpang tindih menggunakan Shapely, kotak pembatas perlu dikonversi menjadi poligon Shapely. Tambahkan fungsi berikut untuk melakukannya:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Ini membuat poligon menggunakan kotak pembatas suatu prediksi.

1. Logika untuk menghapus objek yang tumpang tindih melibatkan perbandingan semua kotak pembatas. Jika ada pasangan prediksi yang kotak pembatasnya bertumpang tindih melebihi ambang batas, hapus salah satu prediksi. Untuk membandingkan semua prediksi, bandingkan prediksi 1 dengan 2, 3, 4, dan seterusnya, lalu 2 dengan 3, 4, dan seterusnya. Kode berikut melakukannya:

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

    Tumpang tindih dihitung menggunakan metode `Polygon.intersection` Shapely yang mengembalikan poligon yang menunjukkan area tumpang tindih. Luasnya kemudian dihitung dari poligon ini. Ambang batas tumpang tindih ini bukan nilai mutlak, tetapi harus berupa persentase dari kotak pembatas. Karena itu, kotak pembatas terkecil dicari, lalu ambang batas tumpang tindih digunakan untuk menghitung luas tumpang tindih yang diizinkan agar tidak melebihi persentase ambang batas tumpang tindih dari kotak pembatas terkecil. Jika tumpang tindih melebihi nilai ini, prediksi ditandai untuk dihapus.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Jalankan aplikasi dengan kamera mengarah ke stok di rak. Output akan menunjukkan jumlah kotak pembatas tanpa tumpang tindih yang melebihi ambang batas. Coba sesuaikan nilai `overlap_threshold` untuk melihat prediksi yang diabaikan.

> 💁 Anda dapat menemukan kode ini di folder [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) atau [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Program penghitung stok Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->