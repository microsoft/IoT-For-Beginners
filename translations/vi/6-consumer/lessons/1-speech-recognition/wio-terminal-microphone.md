# Thiết lập micrô và loa của bạn - Wio Terminal

Trong phần này của bài học, bạn sẽ bổ sung micrô và loa cho Wio Terminal. Wio Terminal đã được tích hợp sẵn micrô và bạn có thể dùng micrô này để thu giọng nói.

## Phần cứng

Wio Terminal đã được tích hợp sẵn micrô và bạn có thể dùng micrô này để thu âm thanh phục vụ nhận dạng giọng nói.

![Micrô trên Wio Terminal](../../../../../translated_images/vi/wio-mic.3f8c843dbe8ad917.webp)

Để bổ sung loa, bạn có thể sử dụng [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Đây là một bo mạch ngoài có 2 micrô MEMS, cùng với đầu nối loa và giắc cắm tai nghe.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/vi/respeaker.f5d19d1c6b14ab16.webp)

Bạn cần bổ sung tai nghe, loa có đầu cắm 3,5 mm hoặc loa có kết nối JST, chẳng hạn như [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Để kết nối ReSpeaker 2-Mics Pi Hat, bạn sẽ cần các dây nối jumper 40 chân (còn được gọi là dây đực-đực) .

> 💁 Nếu bạn thành thạo việc hàn, bạn có thể sử dụng [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) để kết nối ReSpeaker.

Bạn cũng cần thẻ SD để tải xuống và phát lại âm thanh. Wio Terminal chỉ hỗ trợ thẻ SD có dung lượng tối đa 16 GB và thẻ cần được định dạng theo hệ thống tệp FAT32 hoặc exFAT.

### Nhiệm vụ - kết nối ReSpeaker Pi Hat

1. Khi Wio Terminal đã tắt nguồn, hãy dùng dây jumper và các ổ cắm GPIO ở mặt sau Wio Terminal để kết nối ReSpeaker 2-Mics Pi Hat với Wio Terminal:

    Các chân cần được kết nối như sau:

    ![Sơ đồ chân](../../../../../translated_images/vi/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Đặt ReSpeaker và Wio Terminal sao cho các ổ cắm GPIO hướng lên trên và nằm ở bên trái.

1. Bắt đầu từ ổ cắm ở góc trên bên trái của cụm ổ cắm GPIO trên ReSpeaker. Nối ổ cắm trên cùng bên trái của ReSpeaker với ổ cắm trên cùng bên trái của Wio Terminal bằng một dây jumper nối chân với chân.

1. Lặp lại thao tác này dọc theo các ổ cắm GPIO ở bên trái. Đảm bảo các chân được cắm chắc chắn.

    ![ReSpeaker có các chân bên trái được nối với các chân bên trái của Wio Terminal](../../../../../translated_images/vi/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker có các chân bên trái được nối với các chân bên trái của Wio Terminal](../../../../../translated_images/vi/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Nếu các dây jumper của bạn được nối thành dải, hãy giữ chúng liền với nhau — như vậy sẽ dễ đảm bảo bạn đã nối tất cả các dây theo đúng thứ tự.

1. Lặp lại thao tác với các ổ cắm GPIO bên phải trên ReSpeaker và Wio Terminal. Các dây này cần đi vòng qua những dây đã được nối.

    ![ReSpeaker có các chân bên phải được nối với các chân bên phải của Wio Terminal](../../../../../translated_images/vi/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker có các chân bên phải được nối với các chân bên phải của Wio Terminal](../../../../../translated_images/vi/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Nếu các dây jumper của bạn được nối thành dải, hãy tách chúng thành hai dải. Luồn mỗi dải qua một bên của các dây đã nối.

    > 💁 Bạn có thể dùng băng dính để cố định các chân thành một khối, giúp chúng không bị tuột ra khi bạn nối tất cả các chân.
    >
    > ![Các chân được cố định bằng băng dính](../../../../../translated_images/vi/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Bạn cần bổ sung loa.

    * Nếu dùng loa có cáp JST, hãy kết nối cáp với cổng JST trên ReSpeaker.

      ![Loa được kết nối với ReSpeaker bằng cáp JST](../../../../../translated_images/vi/respeaker-jst-speaker.a441d177809df945.webp)

    * Nếu dùng loa có đầu cắm 3,5 mm hoặc tai nghe, hãy cắm chúng vào giắc cắm 3,5 mm.

      ![Loa được kết nối với ReSpeaker qua giắc cắm 3,5 mm](../../../../../translated_images/vi/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Nhiệm vụ - thiết lập thẻ SD

1. Kết nối thẻ SD với máy tính, dùng đầu đọc ngoài nếu máy tính không có khe cắm thẻ SD.

1. Định dạng thẻ SD bằng công cụ phù hợp trên máy tính, đảm bảo sử dụng hệ thống tệp FAT32 hoặc exFAT.

1. Lắp thẻ SD vào khe cắm thẻ SD ở bên trái Wio Terminal, ngay bên dưới nút nguồn. Đảm bảo thẻ được đẩy vào hết cỡ và khớp vào vị trí — bạn có thể cần dùng một dụng cụ mỏng hoặc một thẻ SD khác để đẩy thẻ vào hết.

    ![Lắp thẻ SD vào khe cắm bên dưới công tắc nguồn](../../../../../translated_images/vi/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Để tháo thẻ SD, hãy ấn nhẹ thẻ vào trong để thẻ bật ra. Bạn sẽ cần một dụng cụ mỏng để làm việc này, chẳng hạn như tua vít đầu dẹt hoặc một thẻ SD khác.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->