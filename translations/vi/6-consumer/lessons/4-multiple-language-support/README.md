# Hỗ trợ nhiều ngôn ngữ

![Tổng quan bài học bằng sketchnote](../../../../../translated_images/vi/lesson-24.4246968ed058510a.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Video này giới thiệu tổng quan về các dịch vụ giọng nói Azure, bao gồm chuyển giọng nói thành văn bản và chuyển văn bản thành giọng nói từ các bài học trước, cũng như dịch giọng nói, chủ đề được đề cập trong bài học này:

[![Nhận dạng giọng nói bằng một vài dòng Python từ Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Giới thiệu

Trong 3 bài học vừa qua, bạn đã tìm hiểu về chuyển giọng nói thành văn bản, hiểu ngôn ngữ và chuyển văn bản thành giọng nói, tất cả đều được hỗ trợ bởi AI. Một lĩnh vực khác trong giao tiếp của con người mà AI có thể hỗ trợ là dịch ngôn ngữ - chuyển đổi từ ngôn ngữ này sang ngôn ngữ khác, chẳng hạn như từ tiếng Anh sang tiếng Pháp.

Trong bài học này, bạn sẽ tìm hiểu cách sử dụng AI để dịch văn bản, giúp bộ hẹn giờ thông minh tương tác với người dùng bằng nhiều ngôn ngữ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Dịch văn bản](#translate-text)
* [Dịch vụ dịch thuật](#translation-services)
* [Tạo tài nguyên Translator](#create-a-translator-resource)
* [Hỗ trợ nhiều ngôn ngữ trong ứng dụng bằng bản dịch](#support-multiple-languages-in-applications-with-translations)
* [Dịch văn bản bằng dịch vụ AI](#translate-text-using-an-ai-service)

> 🗑 Đây là bài học cuối cùng trong dự án này, vì vậy sau khi hoàn thành bài học và bài tập, đừng quên dọn dẹp các dịch vụ đám mây của bạn. Bạn sẽ cần các dịch vụ này để hoàn thành bài tập, vì vậy hãy nhớ hoàn thành bài tập trước.
>
> Tham khảo [hướng dẫn dọn dẹp dự án](../../../clean-up.md) nếu cần để biết cách thực hiện việc này.

## Dịch văn bản

Dịch văn bản là một vấn đề trong khoa học máy tính đã được nghiên cứu hơn 70 năm. Chỉ đến nay, nhờ những tiến bộ trong AI và năng lực tính toán, vấn đề này mới gần được giải quyết đến mức chất lượng gần bằng dịch giả con người.

> 💁 Nguồn gốc của lĩnh vực này thậm chí còn xa xưa hơn, có thể truy về [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), một nhà mật mã học người Ả Rập thế kỷ thứ 9, người đã phát triển các kỹ thuật dịch ngôn ngữ

### Dịch máy

Ban đầu, dịch văn bản là một công nghệ được gọi là Dịch máy (MT), có thể dịch giữa các cặp ngôn ngữ khác nhau. MT hoạt động bằng cách thay thế từ ở ngôn ngữ này bằng từ ở ngôn ngữ khác, đồng thời áp dụng các kỹ thuật để chọn cách dịch cụm từ hoặc một phần câu phù hợp khi dịch từng từ đơn giản không tạo ra ý nghĩa.

> 🎓 Khi các công cụ dịch hỗ trợ dịch giữa ngôn ngữ này và ngôn ngữ khác, chúng được gọi là *cặp ngôn ngữ*. Các công cụ khác nhau hỗ trợ những cặp ngôn ngữ khác nhau và phạm vi hỗ trợ có thể không đầy đủ. Ví dụ: một công cụ dịch có thể hỗ trợ cặp tiếng Anh sang tiếng Tây Ban Nha và cặp tiếng Tây Ban Nha sang tiếng Ý, nhưng không hỗ trợ tiếng Anh sang tiếng Ý.

Ví dụ, câu “Hello world” trong tiếng Anh có thể được dịch sang tiếng Pháp bằng cách thay thế: “Bonjour” cho “Hello” và “le monde” cho “world”, tạo thành bản dịch chính xác “Bonjour le monde”.

Việc thay thế từ không hiệu quả khi các ngôn ngữ khác nhau diễn đạt cùng một ý theo những cách khác nhau. Ví dụ, câu tiếng Anh “My name is Jim” được dịch sang tiếng Pháp là “Je m'appelle Jim” - theo nghĩa đen là “Tôi tự gọi mình là Jim”. “Je” trong tiếng Pháp có nghĩa là “I”, “moi” là “me”, nhưng được nối với động từ vì động từ bắt đầu bằng nguyên âm, nên trở thành “m'”; “appelle” có nghĩa là gọi, còn “Jim” không được dịch vì đó là tên riêng, không phải từ có thể dịch. Trật tự từ cũng là một vấn đề - nếu chỉ thay thế từ đơn giản, “Je m'appelle Jim” sẽ thành “Tôi chính mình gọi Jim”, với trật tự từ khác tiếng Anh.

> 💁 Một số từ không bao giờ được dịch - tên tôi vẫn là Jim dù dùng ngôn ngữ nào để giới thiệu tôi. Khi dịch sang những ngôn ngữ dùng bảng chữ cái khác hoặc dùng các chữ cái khác nhau cho những âm khác nhau, thì từ ngữ có thể được *chuyển tự*, nghĩa là chọn các chữ cái hoặc ký tự tạo ra âm thanh phù hợp để phát âm giống với từ đã cho.

Thành ngữ cũng là một vấn đề trong dịch thuật. Đây là những cụm từ có nghĩa được hiểu khác với cách diễn giải trực tiếp từng từ. Ví dụ, thành ngữ tiếng Anh “I've got ants in my pants” không có nghĩa đen là có kiến trong quần áo, mà chỉ sự bồn chồn. Nếu dịch câu này sang tiếng Đức, bạn sẽ khiến người nghe bối rối, vì phiên bản tiếng Đức có nghĩa là “Tôi có ong nghệ ở dưới mông”.

> 💁 Các vùng miền khác nhau tạo thêm những điểm phức tạp. Với thành ngữ “ants in your pants”, trong tiếng Anh Mỹ, “pants” chỉ quần mặc bên ngoài, còn trong tiếng Anh Anh, “pants” là đồ lót.

✅ Nếu bạn nói được nhiều ngôn ngữ, hãy nghĩ đến một vài cụm từ không thể dịch trực tiếp

Các hệ thống dịch máy dựa vào những cơ sở dữ liệu lớn chứa các quy tắc mô tả cách dịch một số cụm từ và thành ngữ, cùng với các phương pháp thống kê để chọn bản dịch phù hợp trong số các lựa chọn khả thi. Các phương pháp thống kê này sử dụng cơ sở dữ liệu khổng lồ gồm những tác phẩm được con người dịch sang nhiều ngôn ngữ để chọn ra bản dịch có khả năng phù hợp nhất; kỹ thuật này được gọi là *dịch máy thống kê*. Một số phương pháp trong đó sử dụng các biểu diễn trung gian của ngôn ngữ, cho phép dịch một ngôn ngữ sang ngôn ngữ trung gian, rồi từ ngôn ngữ trung gian sang một ngôn ngữ khác. Nhờ vậy, việc bổ sung ngôn ngữ mới chỉ cần dịch sang và từ ngôn ngữ trung gian, thay vì phải dịch sang và từ tất cả các ngôn ngữ khác.

### Dịch bằng mạng nơ-ron

Dịch bằng mạng nơ-ron tận dụng sức mạnh của AI để dịch, thường là dịch cả câu bằng một mô hình. Các mô hình này được huấn luyện trên những tập dữ liệu khổng lồ do con người dịch, chẳng hạn như trang web, sách và tài liệu của Liên Hợp Quốc.

Các mô hình dịch bằng mạng nơ-ron thường nhỏ hơn các mô hình dịch máy vì không cần những cơ sở dữ liệu khổng lồ chứa cụm từ và thành ngữ. Các dịch vụ AI hiện đại cung cấp tính năng dịch thường kết hợp nhiều kỹ thuật, pha trộn dịch máy thống kê và dịch bằng mạng nơ-ron

Không có bản dịch tương ứng tuyệt đối giữa bất kỳ cặp ngôn ngữ nào. Các mô hình dịch khác nhau sẽ cho ra kết quả hơi khác nhau tùy theo dữ liệu dùng để huấn luyện mô hình. Bản dịch cũng không phải lúc nào cũng đối xứng - nếu bạn dịch một câu từ ngôn ngữ này sang ngôn ngữ khác rồi dịch ngược lại ngôn ngữ ban đầu, câu nhận được có thể hơi khác.

✅ Hãy thử các công cụ dịch trực tuyến khác nhau như [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), hoặc ứng dụng dịch của Apple. So sánh bản dịch của một vài câu. Ngoài ra, hãy thử dịch bằng một công cụ rồi dịch ngược lại bằng một công cụ khác.

## Dịch vụ dịch thuật

Có một số dịch vụ AI mà bạn có thể sử dụng trong ứng dụng để dịch giọng nói và văn bản.

### Dịch vụ Speech của Cognitive Services

![Logo của dịch vụ Speech](../../../../../translated_images/vi/azure-speech-logo.a1f08c4befb0159f.webp)

Dịch vụ Speech mà bạn đã sử dụng trong vài bài học vừa qua có khả năng dịch trong tính năng nhận dạng giọng nói. Khi nhận dạng giọng nói, bạn có thể yêu cầu không chỉ văn bản của lời nói bằng cùng ngôn ngữ, mà còn bằng các ngôn ngữ khác.

> 💁 Tính năng này chỉ khả dụng trong Speech SDK; REST API không tích hợp sẵn chức năng dịch.

### Dịch vụ Translator của Cognitive Services

![Logo của dịch vụ Translator](../../../../../translated_images/vi/azure-translator-logo.c6ed3a4a433edfd2.webp)

Dịch vụ Translator là dịch vụ dịch thuật chuyên dụng có thể dịch văn bản từ một ngôn ngữ sang một hoặc nhiều ngôn ngữ đích. Ngoài dịch thuật, dịch vụ còn hỗ trợ nhiều tính năng bổ sung, bao gồm che từ ngữ tục tĩu. Dịch vụ cũng cho phép bạn chỉ định bản dịch cụ thể cho một từ hoặc câu nhất định, để xử lý các thuật ngữ bạn không muốn dịch hoặc cần một bản dịch quen thuộc cụ thể.

Ví dụ, khi dịch câu “I have a Raspberry Pi”, nói về máy tính bo mạch đơn, sang một ngôn ngữ khác như tiếng Pháp, bạn sẽ muốn giữ nguyên tên “Raspberry Pi” thay vì dịch nó, tạo ra câu “J’ai un Raspberry Pi” thay cho “J’ai une pi aux framboises”.

## Tạo tài nguyên Translator

Trong bài học này, bạn sẽ cần một tài nguyên Translator. Bạn sẽ dùng REST API để dịch văn bản.

### Nhiệm vụ - tạo tài nguyên Translator

1. Trong terminal hoặc dấu nhắc lệnh, chạy lệnh sau để tạo tài nguyên Translator trong `smart-timer` nhóm tài nguyên của bạn.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Thay `<location>` bằng vị trí bạn đã dùng khi tạo Resource Group.

1. Lấy khóa cho dịch vụ Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Sao chép một trong các khóa.

## Hỗ trợ nhiều ngôn ngữ trong ứng dụng bằng bản dịch

Trong một thế giới lý tưởng, toàn bộ ứng dụng của bạn nên hiểu được càng nhiều ngôn ngữ càng tốt, từ nhận dạng lời nói, hiểu ngôn ngữ cho đến phản hồi bằng giọng nói. Việc này đòi hỏi rất nhiều công sức, vì vậy các dịch vụ dịch thuật có thể rút ngắn thời gian phát triển ứng dụng.

![Kiến trúc bộ hẹn giờ thông minh dịch từ tiếng Nhật sang tiếng Anh, xử lý bằng tiếng Anh rồi dịch ngược lại sang tiếng Nhật](../../../../../translated_images/vi/translated-smart-timer.08ac20057fdc5c37.webp)

Hãy tưởng tượng bạn đang xây dựng một bộ hẹn giờ thông minh hoạt động hoàn toàn bằng tiếng Anh: hiểu tiếng Anh được nói và chuyển thành văn bản, xử lý việc hiểu ngôn ngữ bằng tiếng Anh, tạo câu trả lời bằng tiếng Anh và phản hồi bằng giọng nói tiếng Anh. Nếu muốn bổ sung hỗ trợ tiếng Nhật, bạn có thể bắt đầu bằng cách dịch lời nói tiếng Nhật sang văn bản tiếng Anh, giữ nguyên phần lõi của ứng dụng, rồi dịch văn bản phản hồi sang tiếng Nhật trước khi đọc câu trả lời thành tiếng. Cách này giúp bạn nhanh chóng bổ sung hỗ trợ tiếng Nhật, sau đó có thể mở rộng để hỗ trợ tiếng Nhật toàn diện từ đầu đến cuối.

> 💁 Nhược điểm của việc dựa vào dịch máy là mỗi ngôn ngữ và nền văn hóa có những cách diễn đạt cùng một ý khác nhau, nên bản dịch có thể không phù hợp với cách diễn đạt bạn mong đợi.

Dịch máy cũng mở ra khả năng tạo ra các ứng dụng và thiết bị có thể dịch nội dung do người dùng tạo ngay khi nội dung đó được tạo ra. Các tác phẩm khoa học viễn tưởng thường có “thiết bị dịch phổ quát”, có thể dịch từ ngôn ngữ ngoài hành tinh sang (thường là) tiếng Anh Mỹ. Nếu bỏ qua yếu tố người ngoài hành tinh, những thiết bị này ngày càng ít là khoa học viễn tưởng và ngày càng giống sự thật khoa học hơn. Đã có các ứng dụng và thiết bị dịch giọng nói và văn bản viết theo thời gian thực bằng cách kết hợp các dịch vụ giọng nói và dịch thuật.

Một ví dụ là ứng dụng điện thoại di động [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , được giới thiệu trong video này:

[![Tính năng trực tiếp của Microsoft Translator đang hoạt động](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

Hãy tưởng tượng bạn có sẵn một thiết bị như vậy, đặc biệt khi đi du lịch hoặc giao tiếp với những người không nói ngôn ngữ bạn biết. Các thiết bị dịch tự động ở sân bay hoặc bệnh viện sẽ cải thiện đáng kể khả năng tiếp cận.

✅ Hãy tìm hiểu: Có thiết bị IoT dịch thuật nào được bán trên thị trường không? Còn các tính năng dịch thuật tích hợp trong thiết bị thông minh thì sao?

> 👽 Tuy chưa có thiết bị dịch phổ quát thực sự cho phép chúng ta trò chuyện với người ngoài hành tinh, nhưng [Microsoft Translator có hỗ trợ tiếng Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Dịch văn bản bằng dịch vụ AI

Bạn có thể sử dụng dịch vụ AI để bổ sung khả năng dịch này cho bộ hẹn giờ thông minh.

### Nhiệm vụ - dịch văn bản bằng dịch vụ AI

Thực hiện theo hướng dẫn phù hợp để chuyển đổi văn bản trên thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-translate-speech.md)
* [Máy tính bo mạch đơn - thiết bị ảo](virtual-device-translate-speech.md)

---

## 🚀 Thử thách

Dịch máy có thể mang lại lợi ích gì cho các ứng dụng IoT khác ngoài thiết bị thông minh? Hãy nghĩ đến những cách dịch thuật có thể hữu ích, không chỉ với lời nói mà còn với văn bản.

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Ôn tập & Tự học

* Đọc thêm về dịch máy trên [trang dịch máy trên Wikipedia](https://wikipedia.org/wiki/Machine_translation)
* Đọc thêm về dịch máy bằng mạng nơ-ron trên [trang dịch máy bằng mạng nơ-ron trên Wikipedia](https://wikipedia.org/wiki/Neural_machine_translation)
* Xem danh sách ngôn ngữ được dịch vụ giọng nói Microsoft hỗ trợ trong tài liệu [hỗ trợ ngôn ngữ và giọng nói cho dịch vụ Speech trên Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Bài tập

[Xây dựng thiết bị dịch phổ quát](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->