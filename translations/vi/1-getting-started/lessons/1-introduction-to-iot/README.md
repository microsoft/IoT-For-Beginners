# Giới thiệu về IoT

![Tổng quan bài học dưới dạng sketchnote](../../../../../translated_images/vi/lesson-1.2606670fa61ee904.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Bài học này được giảng dạy trong khuôn khổ [loạt bài Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Bài học gồm 2 video: một bài học dài 1 giờ và một giờ hỏi đáp, đi sâu hơn vào một số phần của bài học và trả lời câu hỏi.

[![Bài học 1: Giới thiệu về IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Bài học 1: Giới thiệu về IoT - Giờ hỏi đáp](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Nhấp vào các hình ảnh phía trên để xem video

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Giới thiệu

Bài học này đề cập đến một số chủ đề nhập môn về Internet vạn vật và hướng dẫn bạn bắt đầu thiết lập phần cứng.

Trong bài học này, chúng ta sẽ tìm hiểu:

* ['Internet vạn vật' là gì?](#what-is-the-internet-of-things)
* [Thiết bị IoT](#iot-devices)
* [Thiết lập thiết bị](#set-up-your-device)
* [Ứng dụng của IoT](#applications-of-iot)
* [Ví dụ về các thiết bị IoT có thể có quanh bạn](#examples-of-iot-devices-you-may-have-around-you)

## 'Internet vạn vật' là gì?

Thuật ngữ 'Internet vạn vật' được đặt ra bởi [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) vào năm 1999, để chỉ việc kết nối Internet với thế giới vật lý thông qua các cảm biến. Kể từ đó, thuật ngữ này được dùng để mô tả mọi thiết bị tương tác với thế giới vật lý xung quanh, bằng cách thu thập dữ liệu từ cảm biến hoặc tạo ra tương tác trong thế giới thực thông qua bộ chấp hành (thiết bị thực hiện một việc nào đó, chẳng hạn như bật công tắc hoặc đèn LED), thường được kết nối với các thiết bị khác hoặc Internet.

> **Cảm biến** thu thập thông tin từ thế giới xung quanh, chẳng hạn như đo tốc độ, nhiệt độ hoặc vị trí.
>
> **Bộ chấp hành** chuyển đổi tín hiệu điện thành các tương tác trong thế giới thực, chẳng hạn như kích hoạt công tắc, bật đèn, phát âm thanh hoặc gửi tín hiệu điều khiển đến phần cứng khác, ví dụ như bật ổ cắm điện.

IoT với tư cách là một lĩnh vực công nghệ không chỉ bao gồm các thiết bị mà còn có các dịch vụ trên đám mây có thể xử lý dữ liệu cảm biến hoặc gửi yêu cầu đến các bộ chấp hành được kết nối với thiết bị IoT. Lĩnh vực này cũng bao gồm các thiết bị không có hoặc không cần kết nối Internet, thường được gọi là thiết bị biên. Những thiết bị này có thể tự xử lý và phản hồi dữ liệu cảm biến, thường bằng các mô hình AI được huấn luyện trên đám mây.

IoT là một lĩnh vực công nghệ phát triển nhanh chóng. Ước tính đến cuối năm 2020, có 30 tỷ thiết bị IoT được triển khai và kết nối với Internet. Trong tương lai, ước tính đến năm 2025, các thiết bị IoT sẽ thu thập gần 80 zettabyte dữ liệu, tương đương 80 nghìn tỷ gigabyte. Đó là một lượng dữ liệu khổng lồ!

![Biểu đồ thể hiện số lượng thiết bị IoT đang hoạt động theo thời gian, với xu hướng tăng từ dưới 5 tỷ vào năm 2015 lên hơn 30 tỷ vào năm 2025](../../../../../images/connected-iot-devices.svg)

✅ Hãy tìm hiểu một chút: Bao nhiêu dữ liệu do các thiết bị IoT tạo ra thực sự được sử dụng, và bao nhiêu bị lãng phí? Vì sao có quá nhiều dữ liệu bị bỏ qua?

Dữ liệu này là chìa khóa thành công của IoT. Để trở thành nhà phát triển IoT thành công, bạn cần hiểu dữ liệu mình cần thu thập, cách thu thập dữ liệu, cách đưa ra quyết định dựa trên dữ liệu đó và cách dùng những quyết định ấy để tương tác với thế giới vật lý khi cần.

## Thiết bị IoT

Chữ **T** trong IoT là viết tắt của **Things (Vạn vật)** - tức là các thiết bị tương tác với thế giới vật lý xung quanh bằng cách thu thập dữ liệu từ cảm biến hoặc tạo ra tương tác trong thế giới thực thông qua bộ chấp hành.

Các thiết bị dùng trong sản xuất hoặc thương mại, chẳng hạn như vòng đeo tay theo dõi sức khỏe cho người tiêu dùng hay bộ điều khiển máy móc công nghiệp, thường được chế tạo riêng. Chúng sử dụng bo mạch tùy chỉnh, thậm chí có thể cả bộ xử lý tùy chỉnh, được thiết kế để đáp ứng nhu cầu của một nhiệm vụ cụ thể, dù là đủ nhỏ để đeo trên cổ tay hay đủ bền để hoạt động trong môi trường nhà máy có nhiệt độ cao, áp lực lớn hoặc độ rung mạnh.

Nếu là nhà phát triển đang tìm hiểu về IoT hoặc tạo nguyên mẫu thiết bị, bạn cần bắt đầu với bộ công cụ phát triển. Đây là những thiết bị IoT đa năng được thiết kế cho nhà phát triển sử dụng, thường có các tính năng không có trên thiết bị sản xuất, chẳng hạn như một bộ chân cắm ngoài để kết nối cảm biến hoặc bộ chấp hành, phần cứng hỗ trợ gỡ lỗi hoặc tài nguyên bổ sung vốn sẽ làm tăng chi phí không cần thiết khi sản xuất hàng loạt.

Các bộ công cụ phát triển này thường thuộc một trong hai loại: vi điều khiển và máy tính bo mạch đơn. Hai loại này sẽ được giới thiệu ở đây và chúng ta sẽ tìm hiểu chi tiết hơn trong bài học tiếp theo.

> 💁 Điện thoại của bạn cũng có thể được xem là một thiết bị IoT đa năng, với các cảm biến và bộ chấp hành tích hợp sẵn. Các ứng dụng khác nhau có thể dùng những cảm biến và bộ chấp hành này theo nhiều cách khác nhau cùng với các dịch vụ đám mây khác nhau. Bạn thậm chí có thể tìm thấy một số hướng dẫn IoT sử dụng ứng dụng điện thoại làm thiết bị IoT.

### Vi điều khiển

Một vi điều khiển (còn được gọi là MCU, viết tắt của microcontroller unit (bộ vi điều khiển)) là một máy tính nhỏ gồm có:

🧠 Một hoặc nhiều bộ xử lý trung tâm (CPU) - 'bộ não' của vi điều khiển, nơi chạy chương trình của bạn

💾 Bộ nhớ (RAM và bộ nhớ chương trình) - nơi lưu trữ chương trình, dữ liệu và biến

🔌 Các kết nối đầu vào/đầu ra (I/O) - để giao tiếp với các thiết bị ngoại vi bên ngoài (các thiết bị được kết nối) như cảm biến và bộ chấp hành

Vi điều khiển thường là các thiết bị tính toán có chi phí thấp; giá trung bình của những loại dùng trong phần cứng tùy chỉnh giảm xuống còn khoảng đô la Mỹ$0,50, và có một số thiết bị chỉ có giá 0,03 đô la Mỹ. Bộ công cụ phát triển có giá khởi điểm chỉ từ 4 đô la Mỹ, chi phí tăng lên khi bạn bổ sung thêm tính năng. Bộ$4 đô la Mỹ. Bộ công cụ phát triển có giá khởi điểm chỉ từ 4 đô la Mỹ, chi phí tăng lên khi bạn bổ sung thêm tính năng. Bộ$4 đô la Mỹ, chi phí tăng lên khi bạn bổ sung thêm tính năng. Bộ [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), một bộ công cụ phát triển vi điều khiển của [Seeed studios](https://www.seeedstudio.com) có cảm biến, bộ chấp hành, WiFi và màn hình, có giá khoảng$30.

![Một thiết bị Wio Terminal](../../../../../translated_images/vi/wio-terminal.b8299ee16587db9a.webp)

> 💁 Khi tìm kiếm thông tin về vi điều khiển trên Internet, hãy cẩn thận với từ khóa **MCU** vì kết quả tìm kiếm sẽ có rất nhiều thông tin về Marvel Cinematic Universe chứ không phải vi điều khiển.

Vi điều khiển được thiết kế để lập trình thực hiện một số lượng giới hạn các tác vụ rất cụ thể, thay vì làm máy tính đa năng như PC hoặc Mac. Ngoại trừ một số trường hợp rất đặc biệt, bạn không thể kết nối màn hình, bàn phím và chuột để sử dụng chúng cho các tác vụ đa năng.

Các bộ công cụ phát triển vi điều khiển thường đi kèm với cảm biến và bộ chấp hành bổ sung trên bo mạch. Hầu hết bo mạch có một hoặc nhiều đèn LED mà bạn có thể lập trình, cùng với các thiết bị khác như đầu nối tiêu chuẩn để bổ sung cảm biến hoặc bộ chấp hành từ nhiều hệ sinh thái của nhà sản xuất khác nhau, hoặc cảm biến tích hợp (thường là những loại phổ biến nhất, chẳng hạn như cảm biến nhiệt độ). Một số vi điều khiển có kết nối không dây tích hợp như Bluetooth hoặc WiFi, hoặc có thêm vi điều khiển trên bo mạch để bổ sung khả năng kết nối này.

> 💁 Vi điều khiển thường được lập trình bằng C/C++.

### Máy tính bo mạch đơn

Máy tính bo mạch đơn là một thiết bị tính toán nhỏ, có đầy đủ các thành phần của một máy tính hoàn chỉnh trên một bo mạch nhỏ duy nhất. Các thiết bị này có thông số kỹ thuật gần với PC hoặc Mac để bàn hay máy tính xách tay, chạy hệ điều hành đầy đủ, nhưng nhỏ hơn, tiêu thụ ít điện hơn và rẻ hơn đáng kể.

![Một thiết bị Raspberry Pi 4](../../../../../translated_images/vi/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi là một trong những máy tính bo mạch đơn phổ biến nhất.

Giống như vi điều khiển, máy tính bo mạch đơn có CPU, bộ nhớ và các chân/đầu ra, nhưng chúng có thêm các tính năng như chip đồ họa để kết nối màn hình, đầu ra âm thanh và cổng USB để kết nối bàn phím, chuột cùng các thiết bị USB tiêu chuẩn khác như webcam hoặc ổ lưu trữ ngoài. Chương trình được lưu trên thẻ SD hoặc ổ cứng cùng với hệ điều hành, thay vì trên một chip bộ nhớ tích hợp trên bo mạch.

> 🎓 Bạn có thể hình dung máy tính bo mạch đơn như một phiên bản nhỏ hơn, rẻ hơn của chiếc PC hoặc Mac mà bạn đang dùng để đọc nội dung này, được bổ sung GPIO (đầu vào đa năng/đầu ra) để tương tác với cảm biến và bộ chấp hành.

Máy tính bo mạch đơn là máy tính có đầy đủ tính năng nên có thể được lập trình bằng bất kỳ ngôn ngữ nào. Thiết bị IoT thường được lập trình bằng Python.

### Lựa chọn phần cứng cho các bài học còn lại

Tất cả các bài học tiếp theo đều có bài tập sử dụng thiết bị IoT để tương tác với thế giới vật lý và giao tiếp với đám mây. Mỗi bài học hỗ trợ 3 lựa chọn thiết bị: Arduino (sử dụng Seeed Studios Wio Terminal), hoặc máy tính bo mạch đơn, có thể là thiết bị vật lý (Raspberry Pi 4) hoặc máy tính bo mạch đơn ảo chạy trên PC hoặc Mac của bạn.

Bạn có thể đọc về phần cứng cần thiết để hoàn thành tất cả bài tập trong [hướng dẫn phần cứng](../../../hardware.md).

> 💁 Bạn không cần mua bất kỳ phần cứng IoT nào để hoàn thành bài tập; bạn có thể thực hiện mọi thứ bằng máy tính bo mạch đơn ảo.

Bạn có thể tự chọn phần cứng tùy theo những gì mình có sẵn ở nhà hoặc ở trường, cũng như ngôn ngữ lập trình bạn đã biết hoặc dự định học. Cả hai loại phần cứng đều dùng cùng một hệ sinh thái cảm biến, nên nếu bắt đầu theo một hướng, bạn có thể chuyển sang hướng còn lại mà không cần thay thế hầu hết bộ thiết bị. Máy tính bo mạch đơn ảo tương đương với việc học trên Raspberry Pi; phần lớn mã có thể chuyển sang Pi nếu sau này bạn có thiết bị và cảm biến.

### Bộ công cụ phát triển Arduino

Nếu muốn tìm hiểu về phát triển vi điều khiển, bạn có thể hoàn thành bài tập bằng thiết bị Arduino. Bạn cần có hiểu biết cơ bản về C/và lập trình C++, vì các bài học chỉ hướng dẫn phần mã liên quan đến nền tảng Arduino, các cảm biến và bộ chấp hành được sử dụng, cũng như các thư viện giao tiếp với đám mây.

Các bài tập sẽ sử dụng [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) cùng với [tiện ích PlatformIO để phát triển vi điều khiển](https://platformio.org). Nếu đã quen dùng công cụ này, bạn cũng có thể dùng Arduino IDE, vì sẽ không có hướng dẫn về công cụ này.

### Bộ công cụ phát triển máy tính bo mạch đơn

Nếu muốn tìm hiểu về phát triển IoT bằng máy tính bo mạch đơn, bạn có thể hoàn thành bài tập bằng Raspberry Pi hoặc thiết bị ảo chạy trên PC hoặc Mac của mình.

Bạn cần có hiểu biết cơ bản về lập trình Python, vì các bài học chỉ hướng dẫn phần mã liên quan đến các cảm biến và bộ chấp hành được sử dụng, cũng như các thư viện giao tiếp với đám mây.

> 💁 Nếu muốn học lập trình Python, hãy xem hai loạt video sau:
>
> * [Python cho người mới bắt đầu](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Thêm bài học Python cho người mới bắt đầu](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Các bài tập sẽ sử dụng [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Nếu dùng Raspberry Pi, bạn có thể chạy Pi với phiên bản máy tính để bàn đầy đủ của Raspberry Pi OS và viết toàn bộ mã trực tiếp trên Pi bằng [phiên bản VS Code dành cho Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), hoặc chạy Pi như một thiết bị không màn hình và viết mã từ PC hoặc Mac bằng VS Code cùng với [tiện ích Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) cho phép bạn kết nối với Pi, chỉnh sửa, gỡ lỗi và chạy mã như thể bạn đang viết mã trực tiếp trên đó.

Nếu chọn thiết bị ảo, bạn sẽ viết mã trực tiếp trên máy tính của mình. Thay vì truy cập cảm biến và bộ chấp hành, bạn sẽ dùng một công cụ mô phỏng phần cứng này, cung cấp các giá trị cảm biến mà bạn có thể xác định và hiển thị kết quả hoạt động của bộ chấp hành trên màn hình.

## Thiết lập thiết bị

Trước khi bắt đầu lập trình thiết bị IoT, bạn cần thực hiện một số bước thiết lập nhỏ. Hãy làm theo hướng dẫn phù hợp bên dưới tùy theo thiết bị bạn sẽ sử dụng.

> 💁 Nếu bạn chưa có thiết bị, hãy tham khảo [hướng dẫn phần cứng](../../../hardware.md) để quyết định sẽ sử dụng thiết bị nào và cần mua thêm phần cứng gì. Bạn không cần mua phần cứng vì tất cả dự án đều có thể chạy trên phần cứng ảo.

Các hướng dẫn này có liên kết đến trang web của bên thứ ba do nhà sản xuất phần cứng hoặc công cụ bạn sẽ sử dụng cung cấp. Nhờ vậy, bạn luôn dùng được hướng dẫn mới nhất cho các công cụ và phần cứng khác nhau.

Hãy làm theo hướng dẫn phù hợp để thiết lập thiết bị và hoàn thành dự án 'Hello World'. Đây sẽ là bước đầu tiên để tạo đèn ngủ IoT trong 4 bài học thuộc phần bắt đầu này.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi.md)
* [Máy tính bo mạch đơn - Thiết bị ảo](virtual-device.md)

✅ Bạn sẽ dùng VS Code cho cả Arduino lẫn máy tính bo mạch đơn. Nếu chưa từng dùng công cụ này, hãy tìm hiểu thêm trên [trang web VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Ứng dụng của IoT

IoT bao gồm rất nhiều trường hợp sử dụng, thuộc một số nhóm lớn:

* IoT tiêu dùng
* IoT thương mại
* IoT công nghiệp
* IoT hạ tầng

✅ Hãy tìm hiểu một chút: Với mỗi lĩnh vực được mô tả dưới đây, hãy tìm một ví dụ cụ thể chưa được nêu trong văn bản.

### IoT tiêu dùng

IoT tiêu dùng là các thiết bị IoT mà người tiêu dùng mua và sử dụng trong nhà. Một số thiết bị này vô cùng hữu ích, chẳng hạn như loa thông minh, hệ thống sưởi thông minh và robot hút bụi. Những thiết bị khác thì hữu ích không rõ ràng, chẳng hạn như vòi nước điều khiển bằng giọng nói, khiến bạn không thể tắt vòi vì thiết bị không nghe được lệnh khi tiếng nước đang chảy.

Các thiết bị IoT tiêu dùng giúp mọi người làm được nhiều việc hơn trong môi trường xung quanh, đặc biệt là 1 tỷ người khuyết tật. Robot hút bụi có thể giúp những người gặp khó khăn trong di chuyển, không thể tự hút bụi, giữ sàn nhà sạch sẽ; lò nướng điều khiển bằng giọng nói giúp người có thị lực hoặc khả năng vận động hạn chế làm nóng lò chỉ bằng giọng nói; thiết bị theo dõi sức khỏe giúp bệnh nhân tự theo dõi các bệnh mạn tính, với những cập nhật thường xuyên và chi tiết hơn về tình trạng của họ. Các thiết bị này đang trở nên phổ biến đến mức ngay cả trẻ nhỏ cũng sử dụng chúng trong sinh hoạt hằng ngày. Ví dụ, học sinh học trực tuyến trong đại dịch COVID đã đặt hẹn giờ trên các thiết bị nhà thông minh để theo dõi việc học hoặc đặt chuông báo nhắc về các buổi học sắp tới.

✅ Bạn đang mang theo người hoặc có những thiết bị IoT tiêu dùng nào trong nhà?

### IoT thương mại

IoT thương mại bao gồm việc sử dụng IoT tại nơi làm việc. Trong môi trường văn phòng, có thể sử dụng cảm biến hiện diện và cảm biến chuyển động để điều chỉnh đèn và hệ thống sưởi, chỉ bật đèn và sưởi khi cần, qua đó giảm chi phí và lượng khí thải carbon. Trong nhà máy, các thiết bị IoT có thể giám sát những mối nguy về an toàn, chẳng hạn như công nhân không đội mũ bảo hộ hoặc tiếng ồn đã đạt mức nguy hiểm. Trong ngành bán lẻ, thiết bị IoT có thể đo nhiệt độ kho lạnh và cảnh báo chủ cửa hàng nếu tủ lạnh hoặc tủ đông nằm ngoài khoảng nhiệt độ yêu cầu; hoặc chúng có thể theo dõi hàng hóa trên kệ để hướng dẫn nhân viên bổ sung những mặt hàng đã bán hết. Ngành vận tải ngày càng phụ thuộc vào IoT để theo dõi vị trí phương tiện, ghi lại quãng đường di chuyển trên đường nhằm tính phí sử dụng đường, theo dõi giờ làm và việc tuân thủ thời gian nghỉ của tài xế, hoặc thông báo cho nhân viên khi phương tiện sắp đến bến để chuẩn bị bốc dỡ hàng.

✅ Trường học hoặc nơi làm việc của bạn có những thiết bị IoT thương mại nào?

### IoT công nghiệp (IIoT)

IoT công nghiệp, hay IIoT, là việc sử dụng các thiết bị IoT để điều khiển và quản lý máy móc trên quy mô lớn. Phạm vi ứng dụng rất rộng, từ nhà máy đến nông nghiệp số.

Các nhà máy sử dụng thiết bị IoT theo nhiều cách khác nhau. Máy móc có thể được giám sát bằng nhiều cảm biến để theo dõi những yếu tố như nhiệt độ, độ rung và tốc độ quay. Sau đó, dữ liệu này có thể được theo dõi để dừng máy nếu các chỉ số vượt quá giới hạn nhất định — chẳng hạn như máy chạy quá nóng và bị tắt. Dữ liệu này cũng có thể được thu thập và phân tích theo thời gian để thực hiện bảo trì dự đoán: các mô hình AI sẽ xem xét dữ liệu trước khi xảy ra sự cố, rồi dùng dữ liệu đó để dự đoán những sự cố khác trước khi chúng xảy ra.

Nông nghiệp số rất quan trọng để hành tinh có thể nuôi sống dân số ngày càng tăng, đặc biệt là 2 tỷ người thuộc 500 triệu hộ gia đình đang sống dựa vào [nông nghiệp tự cung tự cấp](https://wikipedia.org/wiki/Subsistence_agriculture). Nông nghiệp số có thể chỉ cần một vài cảm biến giá vài đô la, hoặc là những hệ thống thương mại khổng lồ. Nông dân có thể bắt đầu bằng cách theo dõi nhiệt độ và sử dụng [tổng nhiệt độ sinh trưởng](https://wikipedia.org/wiki/Growing_degree-day) để dự đoán khi nào cây trồng sẵn sàng thu hoạch. Họ có thể kết nối hệ thống theo dõi độ ẩm đất với hệ thống tưới nước tự động để cung cấp cho cây lượng nước cần thiết, nhưng không nhiều hơn, nhờ đó cây không bị khô héo mà cũng không lãng phí nước. Nông dân thậm chí còn tiến xa hơn bằng cách sử dụng máy bay không người lái, dữ liệu vệ tinh và AI để theo dõi sự phát triển của cây trồng, dịch bệnh và chất lượng đất trên những vùng đất nông nghiệp rộng lớn.

✅ Những thiết bị IoT nào khác có thể giúp ích cho nông dân?

### IoT hạ tầng

IoT hạ tầng là việc giám sát và điều khiển cơ sở hạ tầng ở địa phương và trên toàn cầu mà mọi người sử dụng hằng ngày.

[Thành phố thông minh](https://wikipedia.org/wiki/Smart_city) là những khu vực đô thị sử dụng thiết bị IoT để thu thập dữ liệu về thành phố và dùng dữ liệu đó để cải thiện hoạt động của thành phố. Những thành phố này thường được vận hành thông qua sự hợp tác giữa chính quyền địa phương, giới học thuật và doanh nghiệp địa phương; họ theo dõi và quản lý nhiều lĩnh vực, từ giao thông đến bãi đỗ xe và ô nhiễm. Ví dụ, tại Copenhagen, Đan Mạch, ô nhiễm không khí là vấn đề được người dân địa phương quan tâm, vì vậy mức ô nhiễm được đo đạc và dữ liệu được dùng để cung cấp thông tin về những tuyến đường đạp xe và chạy bộ có không khí trong lành nhất.

[Lưới điện thông minh](https://wikipedia.org/wiki/Smart_grid) cho phép phân tích nhu cầu điện tốt hơn bằng cách thu thập dữ liệu sử dụng ở cấp từng hộ gia đình. Dữ liệu này có thể định hướng các quyết định ở cấp quốc gia, chẳng hạn như xây nhà máy điện mới ở đâu, cũng như ở cấp cá nhân bằng cách giúp người dùng biết họ đang sử dụng bao nhiêu điện, vào thời điểm nào, thậm chí đưa ra gợi ý giảm chi phí, chẳng hạn như sạc ô tô điện vào ban đêm.

✅ Nếu có thể lắp thêm thiết bị IoT để đo bất cứ thứ gì ở nơi bạn sống, bạn sẽ chọn đo gì?

## Ví dụ về các thiết bị IoT có thể có xung quanh bạn

Bạn sẽ ngạc nhiên khi biết có bao nhiêu thiết bị IoT ở quanh mình. Tôi đang viết bài này tại nhà và có những thiết bị sau được kết nối Internet, với các tính năng thông minh như điều khiển qua ứng dụng, điều khiển bằng giọng nói hoặc gửi dữ liệu đến điện thoại của tôi:

* Nhiều loa thông minh
* Tủ lạnh, máy rửa bát, lò nướng và lò vi sóng
* Thiết bị theo dõi điện năng của tấm pin mặt trời
* Ổ cắm thông minh
* Chuông cửa có hình và camera an ninh
* Bộ điều nhiệt thông minh cùng nhiều cảm biến phòng thông minh
* Thiết bị mở cửa ga-ra
* Hệ thống giải trí tại nhà và TV điều khiển bằng giọng nói
* Đèn
* Thiết bị theo dõi thể chất và sức khỏe

Tất cả các loại thiết bị này đều có cảm biến và/hoặc bộ truyền động, đồng thời kết nối với Internet. Tôi có thể xem trên điện thoại liệu cửa ga-ra có đang mở hay không, rồi yêu cầu loa thông minh đóng cửa lại. Tôi thậm chí có thể đặt hẹn giờ để nếu cửa vẫn mở vào ban đêm, nó sẽ tự động đóng lại. Khi chuông cửa reo, tôi có thể xem trên điện thoại ai đang ở đó dù mình đang ở bất cứ đâu trên thế giới, rồi nói chuyện với họ qua loa và micrô tích hợp trong chuông cửa. Tôi có thể theo dõi đường huyết, nhịp tim và giấc ngủ, tìm kiếm các quy luật trong dữ liệu để cải thiện sức khỏe. Tôi có thể điều khiển đèn qua đám mây, và rồi ngồi trong bóng tối khi kết nối Internet bị mất.

---

## 🚀 Thử thách

Hãy liệt kê càng nhiều thiết bị IoT càng tốt trong nhà, trường học hoặc nơi làm việc của bạn — có thể có nhiều hơn bạn nghĩ!

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Ôn tập và tự học

Tìm hiểu về lợi ích và thất bại của các dự án IoT tiêu dùng. Tìm các bài viết trên trang tin tức về những lần dự án gặp trục trặc, chẳng hạn như vấn đề quyền riêng tư, sự cố phần cứng hoặc vấn đề do thiếu kết nối.

Một số ví dụ:

* Hãy xem tài khoản Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(cảnh báo có lời tục tĩu)* để xem một số ví dụ điển hình về các dự án IoT tiêu dùng thất bại.
* [c|net - Apple Watch đã cứu mạng tôi: 5 người kể lại câu chuyện của họ](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Kỹ thuật viên ADT nhận tội theo dõi trái phép hình ảnh từ camera của khách hàng trong nhiều năm](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(cảnh báo nội dung - hành vi nhìn trộm không có sự đồng thuận)*

## Bài tập

[Tìm hiểu một dự án IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->