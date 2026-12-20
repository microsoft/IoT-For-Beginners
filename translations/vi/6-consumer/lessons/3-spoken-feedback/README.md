# Đặt hẹn giờ và phản hồi bằng lời nói

![Tổng quan bài học bằng hình minh họa ghi chú](../../../../../translated_images/vi/lesson-23.f38483e1d4df4828.webp)

> Hình minh họa ghi chú của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Giới thiệu

Trợ lý thông minh không phải là thiết bị giao tiếp một chiều. Bạn nói với chúng và chúng phản hồi:

"Alexa, đặt hẹn giờ 3 phút"

"Được, hẹn giờ của bạn đã được đặt trong 3 phút"

Trong 2 bài học vừa qua, bạn đã học cách nhận lời nói và chuyển thành văn bản, sau đó trích xuất yêu cầu đặt hẹn giờ từ văn bản đó. Trong bài học này, bạn sẽ học cách đặt hẹn giờ trên thiết bị IoT, phản hồi người dùng bằng lời nói để xác nhận hẹn giờ, và thông báo cho họ khi hết giờ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Chuyển văn bản thành giọng nói](#text-to-speech)
* [Đặt hẹn giờ](#set-the-timer)
* [Chuyển văn bản thành giọng nói](#convert-text-to-speech)

## Chuyển văn bản thành giọng nói

Chuyển văn bản thành giọng nói, đúng như tên gọi, là quá trình chuyển văn bản thành âm thanh chứa nội dung đó dưới dạng lời nói. Nguyên tắc cơ bản là chia các từ trong văn bản thành những âm thanh cấu thành chúng (được gọi là âm vị), rồi ghép âm thanh của những âm đó lại với nhau, bằng cách sử dụng âm thanh thu sẵn hoặc âm thanh do các mô hình AI tạo ra.

![Ba giai đoạn của các hệ thống chuyển văn bản thành giọng nói điển hình](../../../../../translated_images/vi/tts-overview.193843cf3f5ee09f.webp)

Các hệ thống chuyển văn bản thành giọng nói thường có 3 giai đoạn:

* Phân tích văn bản
* Phân tích ngôn ngữ
* Tạo dạng sóng

### Phân tích văn bản

Phân tích văn bản bao gồm việc nhận văn bản được cung cấp và chuyển đổi thành các từ có thể dùng để tạo giọng nói. Ví dụ, nếu chuyển đổi "Hello world" thì không cần phân tích văn bản; có thể chuyển hai từ này thành giọng nói. Tuy nhiên, nếu bạn có "1234", thì có thể cần chuyển thành các từ "One thousand, two hundred thirty four" hoặc "One, two, three, four", tùy theo ngữ cảnh. Với câu "I have 1234 apples" thì sẽ là "One thousand, two hundred thirty four", nhưng với câu "The child counted 1234" thì sẽ là "One, two, three, four".

Các từ được tạo ra không chỉ khác nhau tùy ngôn ngữ mà còn tùy theo vùng miền sử dụng ngôn ngữ đó. Ví dụ, trong tiếng Anh Mỹ, 120 là "One hundred twenty", còn trong tiếng Anh Anh là "One hundred and twenty", có thêm từ "and" sau hàng trăm.

✅ Một số ví dụ khác cần phân tích văn bản gồm "in" là dạng viết tắt của inch, và "st" là dạng viết tắt của saint hoặc street. Bạn có thể nghĩ ra ví dụ nào khác trong ngôn ngữ của mình về những từ mơ hồ nếu không có ngữ cảnh không?

Sau khi xác định được các từ, chúng sẽ được gửi đi để phân tích ngôn ngữ.

### Phân tích ngôn ngữ

Phân tích ngôn ngữ chia các từ thành âm vị. Âm vị không chỉ dựa trên các chữ cái được dùng mà còn phụ thuộc vào những chữ cái khác trong từ. Ví dụ, trong tiếng Anh, âm 'a' trong 'car' khác với âm 'a' trong 'care'. Tiếng Anh có 44 âm vị khác nhau cho 26 chữ cái trong bảng chữ cái; một số chữ cái dùng chung âm vị, chẳng hạn như âm vị ở đầu từ 'circle' và 'serpent'.

✅ Hãy tìm hiểu: Ngôn ngữ của bạn có những âm vị nào?

Sau khi các từ được chuyển thành âm vị, cần bổ sung dữ liệu cho những âm vị này để hỗ trợ ngữ điệu, điều chỉnh cao độ hoặc độ dài tùy theo ngữ cảnh. Ví dụ, trong tiếng Anh, việc tăng cao độ có thể biến một câu thành câu hỏi; cao độ tăng ở từ cuối hàm ý đó là một câu hỏi.

Ví dụ, câu "You have an apple" là một câu khẳng định rằng bạn có một quả táo. Nếu cao độ tăng lên ở cuối câu, tăng ở từ apple, câu đó trở thành câu hỏi "You have an apple?", để hỏi bạn có một quả táo hay không. Phân tích ngôn ngữ cần dựa vào dấu hỏi ở cuối câu để quyết định tăng cao độ.

Sau khi tạo ra các âm vị, có thể gửi chúng đi để tạo dạng sóng và tạo ra âm thanh đầu ra.

### Tạo dạng sóng

Các hệ thống chuyển văn bản thành giọng nói điện tử đời đầu sử dụng bản ghi âm riêng cho từng âm vị, tạo ra giọng nói đều đều, nghe như robot. Phân tích ngôn ngữ tạo ra các âm vị, sau đó chúng được tải từ cơ sở dữ liệu âm thanh và ghép lại với nhau để tạo thành âm thanh.

✅ Hãy tìm hiểu: Tìm một số bản ghi âm từ các hệ thống tổng hợp giọng nói đời đầu. So sánh với công nghệ tổng hợp giọng nói hiện đại, chẳng hạn như công nghệ được dùng trong trợ lý thông minh.

Các phương pháp tạo dạng sóng hiện đại hơn sử dụng các mô hình ML được xây dựng bằng học sâu (các mạng nơ-ron rất lớn hoạt động theo cách tương tự như tế bào thần kinh trong não) để tạo ra giọng nói tự nhiên đến mức không thể phân biệt với giọng người thật.

> 💁 Một số mô hình ML này có thể được huấn luyện lại bằng phương pháp học chuyển giao để tạo giọng nói giống người thật. Điều này có nghĩa là dùng giọng nói làm hệ thống bảo mật không còn là ý tưởng hay—một số ngân hàng ngày càng cố áp dụng cách này—vì bất kỳ ai có bản ghi âm giọng nói của bạn dài vài phút đều có thể giả giọng bạn.

Các mô hình ML lớn này đang được huấn luyện để kết hợp cả ba bước thành các hệ thống tổng hợp giọng nói đầu cuối.

## Đặt hẹn giờ

Để đặt hẹn giờ, thiết bị IoT của bạn cần gọi điểm cuối REST mà bạn đã tạo bằng mã serverless, sau đó dùng số giây nhận được để đặt hẹn giờ.

### Nhiệm vụ - gọi hàm serverless để lấy thời lượng hẹn giờ

Làm theo hướng dẫn phù hợp để gọi điểm cuối REST từ thiết bị IoT và đặt hẹn giờ theo thời lượng cần thiết:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-set-timer.md)

## Chuyển văn bản thành giọng nói

Có thể dùng cùng dịch vụ giọng nói mà bạn đã sử dụng để chuyển giọng nói thành văn bản để chuyển văn bản ngược lại thành giọng nói, rồi phát âm thanh này qua loa trên thiết bị IoT. Văn bản cần chuyển được gửi đến dịch vụ giọng nói cùng với loại âm thanh cần dùng (chẳng hạn như tần số lấy mẫu), và dịch vụ trả về dữ liệu nhị phân chứa âm thanh.

Khi gửi yêu cầu này, bạn sử dụng *Ngôn ngữ đánh dấu tổng hợp giọng nói* (SSML), một ngôn ngữ đánh dấu dựa trên XML dành cho các ứng dụng tổng hợp giọng nói. Ngôn ngữ này không chỉ xác định văn bản cần chuyển đổi mà còn xác định ngôn ngữ của văn bản, giọng đọc cần dùng, và thậm chí có thể xác định tốc độ, âm lượng và cao độ cho một số từ hoặc toàn bộ văn bản.

Ví dụ, SSML này xác định yêu cầu chuyển văn bản "Your 3 minute 5 second time has been set" thành giọng nói bằng giọng tiếng Anh Anh có tên `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Hầu hết hệ thống chuyển văn bản thành giọng nói đều có nhiều giọng đọc cho các ngôn ngữ khác nhau, với các giọng địa phương phù hợp, chẳng hạn như giọng tiếng Anh Anh với ngữ điệu Anh và giọng tiếng Anh New Zealand với ngữ điệu New Zealand.

### Nhiệm vụ - chuyển văn bản thành giọng nói

Làm theo hướng dẫn phù hợp để chuyển văn bản thành giọng nói bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-text-to-speech.md)
* [Máy tính bo mạch đơn - thiết bị ảo](virtual-device-text-to-speech.md)

---

## 🚀 Thử thách

SSML có các cách thay đổi cách phát âm từ, chẳng hạn như nhấn mạnh một số từ, thêm khoảng ngừng hoặc thay đổi cao độ. Hãy thử một vài cách trong số này bằng cách gửi SSML khác nhau từ thiết bị IoT và so sánh kết quả. Bạn có thể đọc thêm về SSML, bao gồm cách thay đổi cách phát âm từ, trong [Ngôn ngữ đánh dấu tổng hợp giọng nói (SSML) đặc tả Phiên bản 1.1 của World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Ôn tập & Tự học

* Đọc thêm về tổng hợp giọng nói trên [trang tổng hợp giọng nói trên Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Đọc thêm về cách tội phạm sử dụng tổng hợp giọng nói để trộm cắp trên [bài viết của BBC News về giọng giả giúp tội phạm mạng đánh cắp tiền](https://www.bbc.com/news/technology-48908736)
* Tìm hiểu thêm về những rủi ro mà các diễn viên lồng tiếng gặp phải từ những phiên bản giọng nói tổng hợp của họ trong [bài viết trên Vice về vụ kiện TikTok làm nổi bật việc AI đang gây thiệt hại cho các diễn viên lồng tiếng](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Bài tập

[Hủy hẹn giờ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->