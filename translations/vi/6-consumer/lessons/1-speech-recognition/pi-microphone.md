# Cấu hình micrô và loa - Raspberry Pi

Trong phần này của bài học, bạn sẽ thêm micrô và loa vào Raspberry Pi.

## Phần cứng

Raspberry Pi cần có micrô.

Pi không tích hợp micrô, vì vậy bạn cần thêm micrô ngoài. Có nhiều cách để thực hiện việc này:

* Micrô USB
* Tai nghe USB có micrô
* Loa hội nghị USB tất cả trong một
* Bộ chuyển đổi âm thanh USB và micrô có giắc 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi không hỗ trợ tất cả các micrô Bluetooth, vì vậy nếu bạn có micrô hoặc tai nghe Bluetooth, bạn có thể gặp sự cố khi ghép nối hoặc thu âm thanh.

Raspberry Pi có giắc cắm tai nghe 3,5 mm. Bạn có thể dùng giắc này để kết nối tai nghe, tai nghe có micrô hoặc loa. Bạn cũng có thể thêm loa bằng cách dùng:

* Âm thanh HDMI qua màn hình hoặc TV
* Loa USB
* Tai nghe USB có micrô
* Loa hội nghị USB tất cả trong một
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) có gắn loa, qua giắc 3,5 mm hoặc cổng JST

## Kết nối và cấu hình micrô và loa

Cần kết nối và cấu hình micrô cùng loa.

### Tác vụ - kết nối và cấu hình micrô

1. Kết nối micrô theo phương thức phù hợp. Ví dụ: kết nối micrô qua một trong các cổng USB.

1. Nếu đang sử dụng ReSpeaker 2-Mics Pi HAT, bạn có thể tháo Grove base hat rồi lắp ReSpeaker hat vào vị trí đó.

    ![Raspberry Pi gắn ReSpeaker hat](../../../../../translated_images/vi/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Bạn sẽ cần một nút Grove ở phần sau của bài học này, nhưng hat này đã tích hợp sẵn nút đó nên không cần Grove base hat.

    Sau khi lắp hat, bạn cần cài đặt một số trình điều khiển. Hãy tham khảo [hướng dẫn bắt đầu của Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) để biết cách cài đặt trình điều khiển.

    > ⚠️ Hướng dẫn sử dụng `git` để sao chép một kho lưu trữ. Nếu bạn chưa cài `git` trên Pi, bạn có thể cài đặt bằng cách chạy lệnh sau:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Chạy lệnh sau trong Terminal trên Pi hoặc khi kết nối bằng VS Code qua phiên SSH từ xa để xem thông tin về micrô đã kết nối:

    ```sh
    arecord -l
    ```

    Bạn sẽ thấy danh sách các micrô đã kết nối. Danh sách sẽ có dạng như sau:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Giả sử bạn chỉ có một micrô, bạn sẽ chỉ thấy một mục. Việc cấu hình micrô trên Linux có thể phức tạp, vì vậy cách dễ nhất là chỉ dùng một micrô và rút tất cả micrô khác.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tác vụ - kết nối và cấu hình loa

1. Kết nối loa theo phương thức phù hợp.

1. Chạy lệnh sau trong Terminal trên Pi hoặc khi kết nối bằng VS Code qua phiên SSH từ xa để xem thông tin về loa đã kết nối:

    ```sh
    aplay -l
    ```

    Bạn sẽ thấy danh sách các loa đã kết nối. Danh sách sẽ có dạng như sau:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Bạn sẽ luôn thấy `card 0: Headphones` vì đây là giắc cắm tai nghe tích hợp. Nếu bạn đã thêm loa khác, chẳng hạn như loa USB, loa đó cũng sẽ xuất hiện trong danh sách.

1. Nếu bạn đang dùng loa ngoài thay vì loa hoặc tai nghe kết nối với giắc cắm tai nghe tích hợp, bạn cần đặt loa đó làm thiết bị mặc định. Để thực hiện việc này, hãy chạy lệnh sau:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Lệnh này sẽ mở một tệp cấu hình trong `nano`, một trình soạn thảo văn bản chạy trong terminal. Dùng các phím mũi tên trên bàn phím để cuộn xuống cho đến khi tìm thấy dòng sau:

    ```output
    defaults.pcm.card 0
    ```

    Đổi giá trị từ `0` thành số thẻ của thiết bị bạn muốn dùng trong danh sách trả về từ lệnh gọi `aplay -l`. Ví dụ: trong kết quả ở trên có thẻ âm thanh thứ hai tên là `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, sử dụng thẻ số 1. Để dùng thẻ này, tôi sẽ sửa dòng đó thành:

    ```output
    defaults.pcm.card 1
    ```

    Đặt giá trị này thành số thẻ phù hợp. Bạn có thể di chuyển đến số đó bằng các phím mũi tên trên bàn phím, sau đó xóa và nhập số mới như bình thường khi chỉnh sửa tệp văn bản.

1. Lưu các thay đổi và đóng tệp bằng cách nhấn `Ctrl+x`. Nhấn `y` để lưu tệp, sau đó nhấn `return` để chọn tên tệp.

### Tác vụ - kiểm tra micrô và loa

1. Chạy lệnh sau để ghi âm thanh qua micrô trong 5 giây:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Trong khi lệnh này đang chạy, hãy tạo âm thanh vào micrô, chẳng hạn như nói, hát, beatbox, chơi nhạc cụ hoặc làm bất cứ điều gì bạn thích.

1. Sau 5 giây, quá trình ghi âm sẽ dừng. Chạy lệnh sau để phát lại âm thanh:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Bạn sẽ nghe thấy âm thanh được phát lại qua loa. Điều chỉnh âm lượng đầu ra trên loa khi cần.

1. Nếu cần điều chỉnh âm lượng của cổng micrô tích hợp hoặc độ khuếch đại của micrô, bạn có thể dùng tiện ích `alsamixer` . Bạn có thể đọc thêm về tiện ích này tại [trang hướng dẫn sử dụng alsamixer trên Linux](https://linux.die.net/man/1/alsamixer)

1. Nếu gặp lỗi khi phát lại âm thanh, hãy kiểm tra thẻ bạn đã đặt làm `defaults.pcm.card` trong tệp `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->