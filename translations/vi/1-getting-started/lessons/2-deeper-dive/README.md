# Tìm hiểu sâu hơn về IoT

![Tổng quan bài học dưới dạng sketchnote](../../../../../translated_images/vi/lesson-2.324b0580d620c25e.webp)

> Sketchnote do [Nitya Narasimhan](https://github.com/nitya)thực hiện. Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Bài học này được giảng dạy trong khuôn khổ [chuỗi Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) của [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Bài học gồm 2 video: một bài học dài 1 giờ và một buổi hỏi đáp dài 1 giờ để tìm hiểu sâu hơn một số phần của bài học và trả lời câu hỏi.

[![Bài học 2: Tìm hiểu sâu hơn về IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Bài học 2: Tìm hiểu sâu hơn về IoT - Giờ hỏi đáp](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Nhấp vào các hình ảnh phía trên để xem video

## Câu đố trước bài học

[Câu đố trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Giới thiệu

Bài học này tìm hiểu sâu hơn một số khái niệm đã đề cập trong bài học trước.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Các thành phần của một ứng dụng IoT](#components-of-an-iot-application)
* [Tìm hiểu sâu hơn về vi điều khiển](#deeper-dive-into-microcontrollers)
* [Tìm hiểu sâu hơn về máy tính bo mạch đơn](#deeper-dive-into-single-board-computers)

## Các thành phần của một ứng dụng IoT

Hai thành phần của một ứng dụng IoT là *Internet* và *thiết bị*. Hãy cùng xem xét hai thành phần này chi tiết hơn một chút.

### Thiết bị

![Raspberry Pi 4](../../../../../translated_images/vi/raspberry-pi-4.fd4590d308c3d456.webp)

Phần **Thiết bị** của IoT đề cập đến một thiết bị có thể tương tác với thế giới vật lý. Những thiết bị này thường là các máy tính nhỏ, giá rẻ, chạy ở tốc độ thấp và tiêu thụ ít điện năng — ví dụ như các vi điều khiển đơn giản có RAM tính bằng kilobyte (thay vì gigabyte như trên PC) chỉ chạy ở tốc độ vài trăm megahertz (thay vì gigahertz như trên PC), nhưng đôi khi tiêu thụ ít điện năng đến mức có thể chạy bằng pin trong nhiều tuần, nhiều tháng hoặc thậm chí nhiều năm.

Các thiết bị này tương tác với thế giới vật lý bằng cách sử dụng cảm biến để thu thập dữ liệu từ môi trường xung quanh hoặc điều khiển đầu ra hay bộ truyền động để tạo ra những thay đổi vật lý. Ví dụ điển hình là bộ điều nhiệt thông minh — một thiết bị có cảm biến nhiệt độ, phương tiện để đặt nhiệt độ mong muốn như núm xoay hoặc màn hình cảm ứng, và kết nối với hệ thống sưởi hoặc làm mát có thể được bật khi nhiệt độ phát hiện nằm ngoài phạm vi mong muốn. Cảm biến nhiệt độ phát hiện căn phòng quá lạnh và bộ truyền động bật hệ thống sưởi.

![Sơ đồ minh họa nhiệt độ và núm xoay làm đầu vào cho thiết bị IoT, cùng bộ sưởi được điều khiển làm đầu ra](../../../../../translated_images/vi/basic-thermostat.a923217fd1f37e5a.webp)

Có rất nhiều loại thiết bị khác nhau có thể đóng vai trò là thiết bị IoT, từ phần cứng chuyên dụng chỉ cảm nhận một yếu tố đến các thiết bị đa dụng, thậm chí cả điện thoại thông minh của bạn! Điện thoại thông minh có thể sử dụng cảm biến để phát hiện thế giới xung quanh và bộ truyền động để tương tác với thế giới — ví dụ như dùng cảm biến GPS để xác định vị trí của bạn và loa để đưa ra chỉ dẫn đường đi đến một điểm đến.

✅ Hãy nghĩ đến những hệ thống xung quanh bạn đọc dữ liệu từ cảm biến rồi dùng dữ liệu đó để đưa ra quyết định. Một ví dụ là bộ điều nhiệt của lò nướng. Bạn có thể tìm thêm ví dụ nào không?

### Internet

Phía **Internet** của một ứng dụng IoT gồm các ứng dụng mà thiết bị IoT có thể kết nối để gửi và nhận dữ liệu, cũng như các ứng dụng khác có thể xử lý dữ liệu từ thiết bị IoT và giúp quyết định những yêu cầu cần gửi đến các bộ truyền động của thiết bị IoT.

Một cấu hình điển hình có thể gồm một loại dịch vụ đám mây mà thiết bị IoT kết nối đến; dịch vụ đám mây này xử lý các việc như bảo mật, nhận tin nhắn từ thiết bị IoT và gửi tin nhắn trở lại thiết bị. Sau đó, dịch vụ đám mây này sẽ kết nối với các ứng dụng khác có thể xử lý hoặc lưu trữ dữ liệu cảm biến, hay kết hợp dữ liệu cảm biến với dữ liệu từ các hệ thống khác để đưa ra quyết định.

Các thiết bị cũng không phải lúc nào cũng tự kết nối trực tiếp với Internet qua Wi-Fi hoặc kết nối có dây. Một số thiết bị sử dụng mạng lưới để liên lạc với nhau qua các công nghệ như Bluetooth, kết nối thông qua một thiết bị trung tâm có kết nối Internet.

Với ví dụ về bộ điều nhiệt thông minh, bộ điều nhiệt sẽ kết nối với dịch vụ đám mây qua Wi-Fi tại nhà. Nó gửi dữ liệu nhiệt độ đến dịch vụ đám mây này, rồi dữ liệu được ghi vào một loại cơ sở dữ liệu để chủ nhà có thể kiểm tra nhiệt độ hiện tại và trước đây bằng ứng dụng trên điện thoại. Một dịch vụ khác trên đám mây sẽ biết chủ nhà muốn nhiệt độ bao nhiêu và gửi tin nhắn trở lại thiết bị IoT thông qua dịch vụ đám mây để yêu cầu hệ thống sưởi bật hoặc tắt.

![Sơ đồ minh họa nhiệt độ và núm xoay làm đầu vào cho thiết bị IoT; thiết bị IoT giao tiếp hai chiều với đám mây; đám mây giao tiếp hai chiều với điện thoại; và thiết bị IoT điều khiển bộ sưởi làm đầu ra](../../../../../translated_images/vi/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Một phiên bản thông minh hơn nữa có thể sử dụng AI trên đám mây cùng dữ liệu từ các cảm biến khác kết nối với những thiết bị IoT khác, chẳng hạn như cảm biến hiện diện phát hiện phòng nào đang được sử dụng, cũng như dữ liệu thời tiết và thậm chí cả lịch của bạn, để quyết định cách điều chỉnh nhiệt độ một cách thông minh. Ví dụ, thiết bị có thể tắt hệ thống sưởi nếu đọc được từ lịch rằng bạn đang đi nghỉ, hoặc tắt hệ thống sưởi riêng ở từng phòng tùy theo những phòng bạn sử dụng, đồng thời học từ dữ liệu để ngày càng chính xác hơn theo thời gian.

![Sơ đồ minh họa nhiều cảm biến nhiệt độ và một núm xoay làm đầu vào cho thiết bị IoT; thiết bị IoT giao tiếp hai chiều với đám mây; đám mây giao tiếp hai chiều với điện thoại, lịch và dịch vụ thời tiết; thiết bị IoT điều khiển bộ sưởi làm đầu ra](../../../../../translated_images/vi/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Những dữ liệu nào khác có thể giúp bộ điều nhiệt kết nối Internet trở nên thông minh hơn?

### IoT ở biên

Mặc dù chữ I trong IoT là viết tắt của Internet, các thiết bị này không nhất thiết phải kết nối với Internet. Trong một số trường hợp, thiết bị có thể kết nối với các thiết bị “biên” — thiết bị cổng chạy trên mạng cục bộ của bạn, cho phép xử lý dữ liệu mà không cần gọi qua Internet. Cách này có thể nhanh hơn khi bạn có nhiều dữ liệu hoặc kết nối Internet chậm; cho phép bạn chạy ngoại tuyến khi không thể kết nối Internet, chẳng hạn như trên tàu hoặc tại khu vực xảy ra thảm họa khi ứng phó với khủng hoảng nhân đạo; và giúp giữ dữ liệu riêng tư. Một số thiết bị sẽ chứa mã xử lý được tạo bằng các công cụ đám mây và chạy cục bộ để thu thập, phản hồi dữ liệu mà không cần kết nối Internet để đưa ra quyết định.

Một ví dụ là thiết bị nhà thông minh như Apple HomePod, Amazon Alexa hoặc Google Home, sử dụng AI để nghe giọng nói của bạn. Các mô hình AI này được huấn luyện trên đám mây nhưng chạy cục bộ trên thiết bị. Những thiết bị này sẽ “thức dậy” khi nghe thấy một từ hoặc cụm từ nhất định, và chỉ khi đó mới gửi giọng nói của bạn qua Internet để xử lý. Thiết bị sẽ ngừng gửi giọng nói vào thời điểm thích hợp, chẳng hạn khi phát hiện bạn tạm ngừng nói. Mọi điều bạn nói trước khi đánh thức thiết bị bằng từ đánh thức, và mọi điều bạn nói sau khi thiết bị ngừng nghe, đều sẽ không được gửi qua Internet đến nhà cung cấp thiết bị, nhờ đó được giữ riêng tư.

✅ Hãy nghĩ đến những tình huống khác cần bảo vệ quyền riêng tư, trong đó xử lý dữ liệu ở biên sẽ tốt hơn xử lý trên đám mây. Gợi ý: hãy nghĩ đến các thiết bị IoT có camera hoặc thiết bị ghi hình khác.

### Bảo mật IoT

Với bất kỳ kết nối Internet nào, bảo mật là một yếu tố cần được cân nhắc. Có một câu đùa cũ rằng “chữ S trong IoT là viết tắt của Security” — IoT không có chữ “S”, ngụ ý rằng nó không an toàn.

Các thiết bị IoT kết nối với một dịch vụ đám mây, vì vậy mức độ an toàn của chúng chỉ bằng mức độ an toàn của dịch vụ đám mây đó — nếu dịch vụ đám mây cho phép bất kỳ thiết bị nào kết nối thì dữ liệu độc hại có thể được gửi đến hoặc xảy ra các cuộc tấn công bằng vi-rút. Điều này có thể gây ra hậu quả rất thực tế vì các thiết bị IoT tương tác và điều khiển những thiết bị khác. Ví dụ, [sâu Stuxnet](https://wikipedia.org/wiki/Stuxnet) đã thao túng các van trong máy ly tâm để làm hỏng chúng. Tin tặc cũng đã lợi dụng [lỗ hổng bảo mật để truy cập các thiết bị theo dõi trẻ sơ sinh](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) và các thiết bị giám sát tại nhà khác.

> 💁 Đôi khi, thiết bị IoT và thiết bị biên hoạt động trên một mạng hoàn toàn tách biệt với Internet để giữ dữ liệu riêng tư và an toàn. Cách này được gọi là [cách ly mạng](https://wikipedia.org/wiki/Air_gap_(networking)).

## Tìm hiểu sâu hơn về vi điều khiển

Trong bài học trước, chúng ta đã giới thiệu vi điều khiển. Bây giờ hãy tìm hiểu sâu hơn về chúng.

### CPU

CPU là “bộ não” của vi điều khiển. Đây là bộ xử lý chạy mã của bạn và có thể gửi dữ liệu đến cũng như nhận dữ liệu từ mọi thiết bị được kết nối. CPU có thể chứa một hoặc nhiều lõi — về cơ bản là một hoặc nhiều CPU có thể phối hợp với nhau để chạy mã của bạn.

CPU dựa vào xung nhịp để hoạt động hàng triệu hoặc hàng tỷ lần mỗi giây. Mỗi nhịp, hay chu kỳ, đồng bộ hóa các thao tác mà CPU có thể thực hiện. Với mỗi nhịp, CPU có thể thực thi một lệnh từ chương trình, chẳng hạn như truy xuất dữ liệu từ thiết bị bên ngoài hoặc thực hiện phép tính toán học. Chu kỳ đều đặn này giúp hoàn thành mọi thao tác trước khi xử lý lệnh tiếp theo.

Chu kỳ xung nhịp càng nhanh thì mỗi giây càng xử lý được nhiều lệnh, do đó CPU càng nhanh. Tốc độ CPU được đo bằng [Hertz (Hz)](https://wikipedia.org/wiki/Hertz), một đơn vị tiêu chuẩn trong đó 1 Hz nghĩa là một chu kỳ hoặc một nhịp xung nhịp mỗi giây.

> 🎓 Tốc độ CPU thường được tính bằng MHz hoặc GHz. 1 MHz bằng 1 triệu Hz, 1 GHz bằng 1 tỷ Hz.

> 💁 CPU thực thi chương trình bằng cách sử dụng [chu trình tìm nạp-giải mã-thực thi](https://wikipedia.org/wiki/Instruction_cycle). Với mỗi nhịp xung, CPU sẽ tìm nạp lệnh tiếp theo từ bộ nhớ, giải mã lệnh đó rồi thực thi, chẳng hạn bằng cách sử dụng đơn vị số học và logic (ALU) để cộng 2 số. Một số thao tác thực thi cần nhiều nhịp mới hoàn tất, vì vậy chu kỳ tiếp theo sẽ bắt đầu ở nhịp sau khi lệnh hoàn tất.

![Chu trình tìm nạp, giải mã và thực thi: thao tác tìm nạp lấy một lệnh từ chương trình lưu trong RAM, sau đó CPU giải mã và thực thi lệnh đó](../../../../../translated_images/vi/fetch-decode-execute.2fd6f150f6280392.webp)

Vi điều khiển có tốc độ xung nhịp thấp hơn nhiều so với máy tính để bàn hoặc máy tính xách tay, thậm chí thấp hơn hầu hết điện thoại thông minh. Ví dụ, Wio Terminal có CPU chạy ở tốc độ 120 MHz, tức 120.000.000 chu kỳ mỗi giây.

✅ Một máy tính PC hoặc Mac thông thường có CPU với nhiều lõi chạy ở tốc độ nhiều gigahertz, nghĩa là xung nhịp đạt hàng tỷ lần mỗi giây. Hãy tìm hiểu tốc độ xung nhịp của máy tính bạn và so sánh xem nó nhanh hơn Wio Terminal bao nhiêu lần.

Mỗi chu kỳ xung nhịp tiêu thụ điện năng và tạo ra nhiệt. Nhịp càng nhanh thì càng tiêu thụ nhiều điện và tạo ra nhiều nhiệt. Máy tính PC có bộ tản nhiệt và quạt để loại bỏ nhiệt; nếu không có chúng, máy sẽ quá nóng và tắt trong vài giây. Vi điều khiển thường không có những bộ phận này vì chúng mát hơn nhiều và do đó chạy chậm hơn nhiều. Máy tính PC dùng điện lưới hoặc pin lớn trong vài giờ; vi điều khiển có thể chạy bằng pin nhỏ trong nhiều ngày, nhiều tháng hoặc thậm chí nhiều năm. Vi điều khiển cũng có thể có các lõi chạy ở tốc độ khác nhau, chuyển sang các lõi tiết kiệm điện, chậm hơn khi CPU ít tải để giảm mức tiêu thụ điện năng.

> 💁 Một số máy tính PC và Mac cũng đang sử dụng kết hợp các lõi hiệu năng cao, tốc độ nhanh và các lõi tiết kiệm điện, tốc độ chậm hơn, chuyển đổi giữa chúng để tiết kiệm pin. Ví dụ, chip M1 trong các máy tính xách tay Apple mới nhất có thể chuyển đổi giữa 4 lõi hiệu năng và 4 lõi tiết kiệm điện để tối ưu hóa thời lượng pin hoặc tốc độ tùy theo tác vụ đang chạy.

✅ Hãy tìm hiểu thêm: Đọc về CPU trong bài viết của [CPU trên Wikipedia](https://wikipedia.org/wiki/Central_processing_unit)

#### Bài tập

Tìm hiểu về Wio Terminal.

Nếu bạn đang sử dụng Wio Terminal trong các bài học này, hãy thử tìm CPU. Tìm phần *Tổng quan phần cứng* trên [trang sản phẩm Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) để xem hình ảnh các bộ phận bên trong, rồi thử tìm CPU qua cửa sổ nhựa trong suốt ở mặt sau.

### Bộ nhớ

Vi điều khiển thường có hai loại bộ nhớ: bộ nhớ chương trình và bộ nhớ truy cập ngẫu nhiên (RAM).

Bộ nhớ chương trình là bộ nhớ không khả biến, nghĩa là dữ liệu được ghi vào đó vẫn còn khi thiết bị không có điện. Đây là bộ nhớ dùng để lưu mã chương trình của bạn.

RAM là bộ nhớ được chương trình sử dụng khi chạy, chứa các biến do chương trình cấp phát và dữ liệu thu thập từ thiết bị ngoại vi. RAM là bộ nhớ khả biến; khi mất điện, nội dung sẽ bị mất, khiến chương trình của bạn về cơ bản được đặt lại.

> 🎓 Bộ nhớ chương trình lưu mã của bạn và vẫn giữ nguyên khi không có điện.

> 🎓 RAM được dùng để chạy chương trình và sẽ được đặt lại khi không có điện.

Giống như CPU, bộ nhớ trên vi điều khiển nhỏ hơn PC hoặc Mac nhiều bậc độ lớn. Một PC điển hình có thể có 8 Gigabyte (GB) RAM, tức 8.000.000.000 byte, mỗi byte đủ chỗ để lưu một chữ cái hoặc một số từ 0 đến 255. Một vi điều khiển chỉ có vài Kilobyte (KB) RAM, trong đó một kilobyte bằng 1.000 byte. Wio terminal được đề cập ở trên có 192KB RAM, tức 192.000 byte — ít hơn hơn 40.000 lần so với một PC trung bình!

Sơ đồ bên dưới cho thấy sự khác biệt tương đối về kích thước giữa 192KB và 8GB — chấm nhỏ ở giữa biểu thị 192KB.

![So sánh 192KB với 8GB — lớn hơn hơn 40.000 lần](../../../../../translated_images/vi/ram-comparison.6beb73541b42ac6f.webp)

Dung lượng lưu trữ chương trình cũng nhỏ hơn PC. Một PC điển hình có thể có ổ cứng 500GB để lưu trữ chương trình, trong khi vi điều khiển có thể chỉ có vài kilobyte hoặc nhiều nhất là vài megabyte (MB) dung lượng lưu trữ (1MB bằng 1.000KB, hay 1.000.000 byte). Wio terminal có 4MB dung lượng lưu trữ chương trình.

✅ Tìm hiểu một chút: Máy tính bạn đang dùng để đọc nội dung này có bao nhiêu RAM và dung lượng lưu trữ? So với vi điều khiển thì thế nào?

### Đầu vào/Đầu ra

Vi điều khiển cần các kết nối đầu vào và đầu ra (I/O) để đọc dữ liệu từ cảm biến và gửi tín hiệu điều khiển đến bộ chấp hành. Chúng thường có một số chân đầu vào/đầu ra đa dụng (GPIO) . Có thể cấu hình các chân này bằng phần mềm để làm đầu vào (nghĩa là chúng nhận tín hiệu), hoặc đầu ra (chúng gửi tín hiệu).

🧠⬅️ Chân đầu vào được dùng để đọc giá trị từ cảm biến

🧠➡️ Chân đầu ra gửi lệnh đến bộ chấp hành

✅ Bạn sẽ tìm hiểu thêm về nội dung này trong bài học tiếp theo.

#### Nhiệm vụ

Tìm hiểu về Wio Terminal.

Nếu bạn đang dùng Wio Terminal cho các bài học này, hãy tìm các chân GPIO. Tìm phần *Sơ đồ chân* trên [trang sản phẩm Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) để biết vị trí từng chân. Wio Terminal đi kèm một nhãn dán có thể gắn ở mặt sau, ghi số chân; hãy gắn nhãn ngay nếu bạn chưa làm.

### Kích thước vật lý

Vi điều khiển thường có kích thước nhỏ; loại nhỏ nhất, chẳng hạn như [Freescale Kinetis KL03 MCU đủ nhỏ để nằm gọn trong vết lõm của một quả bóng golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Riêng CPU trong PC có thể có kích thước 40mm x 40mm, chưa tính các bộ tản nhiệt và quạt cần thiết để CPU hoạt động lâu hơn vài giây mà không quá nóng; như vậy nó lớn hơn đáng kể so với cả một vi điều khiển hoàn chỉnh. Bộ công cụ phát triển Wio terminal gồm vi điều khiển, vỏ, màn hình và nhiều cổng kết nối cùng linh kiện có kích thước không lớn hơn CPU Intel i9 trần bao nhiêu, và nhỏ hơn đáng kể so với CPU có bộ tản nhiệt và quạt!

| Thiết bị                          | Kích thước                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6mm x 2mm x 1mm     |
| Wio terminal                    | 72mm x 57mm x 12mm    |
| CPU Intel i9, bộ tản nhiệt và quạt | 136mm x 145mm x 103mm |

### Framework và hệ điều hành

Do tốc độ thấp và dung lượng bộ nhớ nhỏ, vi điều khiển không chạy hệ điều hành (OS) theo nghĩa thường dùng trên máy tính để bàn. Hệ điều hành giúp máy tính của bạn chạy (Windows, Linux hoặc macOS) cần nhiều bộ nhớ và sức mạnh xử lý để chạy các tác vụ hoàn toàn không cần thiết đối với vi điều khiển. Hãy nhớ rằng vi điều khiển thường được lập trình để thực hiện một hoặc một vài tác vụ rất cụ thể, không giống như máy tính đa dụng như PC hoặc Mac cần hỗ trợ giao diện người dùng, phát nhạc hoặc phim, cung cấp công cụ soạn tài liệu hoặc viết mã, chơi trò chơi hay duyệt Internet.

Để lập trình vi điều khiển không có hệ điều hành, bạn cần một số công cụ giúp biên dịch mã theo cách mà vi điều khiển có thể chạy, sử dụng các API có thể giao tiếp với mọi thiết bị ngoại vi. Mỗi vi điều khiển đều khác nhau, vì vậy nhà sản xuất thường hỗ trợ các framework tiêu chuẩn, cho phép bạn làm theo một “công thức” chuẩn để xây dựng mã và chạy mã đó trên mọi vi điều khiển hỗ trợ framework ấy.

Bạn có thể lập trình vi điều khiển bằng một hệ điều hành — thường được gọi là hệ điều hành thời gian thực (RTOS), vì chúng được thiết kế để xử lý việc gửi dữ liệu đến và nhận dữ liệu từ thiết bị ngoại vi theo thời gian thực. Các hệ điều hành này rất nhẹ và cung cấp những tính năng như:

* Đa luồng, cho phép mã của bạn chạy nhiều khối mã cùng lúc, trên nhiều lõi hoặc luân phiên trên một lõi
* Kết nối mạng để giao tiếp an toàn qua Internet
* Các thành phần giao diện người dùng đồ họa (GUI) để xây dựng giao diện người dùng (UI) trên các thiết bị có màn hình.

✅ Tìm hiểu về một số RTOS khác nhau: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) có lẽ là framework vi điều khiển phổ biến nhất, đặc biệt trong giới học sinh, người đam mê và người sáng tạo. Arduino là một nền tảng điện tử mã nguồn mở kết hợp phần mềm và phần cứng. Bạn có thể mua các bo mạch tương thích với Arduino từ chính Arduino hoặc các nhà sản xuất khác, rồi viết mã bằng framework Arduino.

Các bo mạch Arduino được lập trình bằng C hoặc C++. Khi dùng C/C++ cho phép biên dịch mã của bạn thành chương trình rất nhỏ và chạy nhanh, điều cần thiết trên một thiết bị có tài nguyên hạn chế như vi điều khiển. Phần cốt lõi của ứng dụng Arduino được gọi là sketch và là mã C/C++ gồm 2 hàm — `setup` và `loop`. Khi bo mạch khởi động, mã framework Arduino sẽ chạy hàm `setup` một lần, sau đó chạy hàm `loop` lặp đi lặp lại, liên tục cho đến khi ngắt nguồn.

Bạn sẽ viết mã thiết lập trong hàm `setup` , chẳng hạn như kết nối với WiFi và dịch vụ đám mây hoặc khởi tạo các chân đầu vào và đầu ra. Sau đó, mã trong vòng lặp sẽ chứa phần xử lý, chẳng hạn như đọc dữ liệu từ cảm biến và gửi giá trị lên đám mây. Thông thường, bạn sẽ thêm độ trễ vào mỗi vòng lặp. Ví dụ, nếu chỉ muốn gửi dữ liệu cảm biến mỗi 10 giây, bạn sẽ thêm độ trễ 10 giây ở cuối vòng lặp để vi điều khiển có thể ngủ nhằm tiết kiệm điện, rồi chạy lại vòng lặp khi cần, sau 10 giây.

![Một sketch Arduino chạy setup trước, sau đó lặp lại loop liên tục](../../../../../translated_images/vi/arduino-sketch.79590cb837ff7a7c.webp)

✅ Kiến trúc chương trình này được gọi là *vòng lặp sự kiện* hoặc *vòng lặp thông điệp*. Nhiều ứng dụng sử dụng kiến trúc này ngầm bên dưới, và đây là kiến trúc tiêu chuẩn của hầu hết ứng dụng máy tính để bàn chạy trên các hệ điều hành như Windows, macOS hoặc Linux. `loop` lắng nghe thông điệp từ các thành phần giao diện người dùng như nút bấm hoặc thiết bị như bàn phím, rồi phản hồi chúng. Bạn có thể đọc thêm trong [bài viết về vòng lặp sự kiện](https://wikipedia.org/wiki/Event_loop).

Arduino cung cấp các thư viện tiêu chuẩn để tương tác với vi điều khiển và các chân I/O, với những cách triển khai bên dưới khác nhau để chạy trên các vi điều khiển khác nhau. Ví dụ, hàm [`delay` hàm](https://www.arduino.cc/reference/en/language/functions/time/delay/) sẽ tạm dừng chương trình trong một khoảng thời gian nhất định; hàm [`digitalRead` hàm](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) sẽ đọc giá trị `HIGH` hoặc `LOW` từ chân đã cho, bất kể mã được chạy trên bo mạch nào. Các thư viện tiêu chuẩn này giúp mã Arduino viết cho một bo mạch có thể được biên dịch lại cho bất kỳ bo mạch Arduino nào khác và chạy được, miễn là các chân giống nhau và bo mạch hỗ trợ cùng tính năng.

Có một hệ sinh thái lớn gồm các thư viện Arduino của bên thứ ba, cho phép bạn bổ sung tính năng cho dự án Arduino, chẳng hạn như sử dụng cảm biến và bộ chấp hành hoặc kết nối với dịch vụ IoT trên đám mây.

##### Nhiệm vụ

Tìm hiểu về Wio Terminal.

Nếu bạn đang dùng Wio Terminal cho các bài học này, hãy xem lại mã đã viết trong bài học trước. Tìm hàm `setup` và `loop` hàm. Theo dõi đầu ra nối tiếp để thấy hàm loop được gọi lặp đi lặp lại. Thử thêm mã vào hàm `setup` để ghi ra cổng nối tiếp và quan sát rằng mã này chỉ được gọi một lần mỗi khi bạn khởi động lại. Hãy thử khởi động lại thiết bị bằng công tắc nguồn ở bên cạnh để thấy hàm này được gọi mỗi lần thiết bị khởi động lại.

## Tìm hiểu sâu hơn về máy tính bo mạch đơn

Trong bài học trước, chúng ta đã giới thiệu máy tính bo mạch đơn. Bây giờ hãy tìm hiểu sâu hơn về chúng.

### Raspberry Pi

![Logo Raspberry Pi](../../../../../translated_images/vi/raspberry-pi-logo.4efaa16605cee054.webp)

Tổ chức [Raspberry Pi Foundation](https://www.raspberrypi.org) là một tổ chức từ thiện của Vương quốc Anh, được thành lập năm 2009 nhằm thúc đẩy việc học khoa học máy tính, đặc biệt ở cấp trường học. Trong khuôn khổ sứ mệnh này, tổ chức đã phát triển một máy tính bo mạch đơn mang tên Raspberry Pi. Raspberry Pi hiện có 3 biến thể — phiên bản kích thước đầy đủ, Pi Zero nhỏ hơn và mô-đun máy tính có thể tích hợp vào thiết bị IoT hoàn chỉnh của bạn.

![Một Raspberry Pi 4](../../../../../translated_images/vi/raspberry-pi-4.fd4590d308c3d456.webp)

Phiên bản mới nhất của Raspberry Pi kích thước đầy đủ là Raspberry Pi 4B. Thiết bị có CPU (4 lõi) chạy ở tốc độ 1,5GHz, RAM 2, 4 hoặc 8GB, Ethernet gigabit, WiFi, 2 cổng HDMI hỗ trợ màn hình 4k, cổng xuất âm thanh và video composite, các cổng USB (2 USB 2.0, 2 USB 3.0), 40 chân GPIO, đầu nối camera dành cho mô-đun camera Raspberry Pi và khe cắm thẻ SD. Tất cả được bố trí trên một bo mạch có kích thước 88mm x 58mm x 19,5mm và được cấp nguồn bằng bộ nguồn USB-C 3A. Giá khởi điểm là US$35, rẻ hơn nhiều so với PC hoặc Mac.

> 💁 Ngoài ra còn có Pi400, một máy tính tất cả trong một với Pi4 tích hợp bên trong bàn phím.

![Một Raspberry Pi Zero](../../../../../translated_images/vi/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero nhỏ hơn nhiều và tiêu thụ ít điện năng hơn. Thiết bị có CPU lõi đơn 1GHz, RAM 512MB, WiFi (trên mẫu Zero W), một cổng HDMI, một cổng micro-USB, 40 chân GPIO, đầu nối camera dành cho mô-đun camera Raspberry Pi và khe cắm thẻ SD. Thiết bị có kích thước 65mm x 30mm x 5mm và tiêu thụ rất ít điện năng. Pi Zero có giá US$5; phiên bản W có WiFi có giá US$10.

> 🎓 CPU trong cả hai thiết bị này là bộ xử lý ARM, thay vì bộ xử lý Intel/AMD x86 hoặc x64 mà bạn thường thấy trong hầu hết PC và Mac. Chúng tương tự CPU trong một số vi điều khiển, cũng như gần như mọi điện thoại di động, Microsoft Surface X và các máy Mac Apple mới dùng Apple Silicon.

Mọi biến thể Raspberry Pi đều chạy một phiên bản Debian Linux có tên Raspberry Pi OS. Hệ điều hành này có phiên bản lite không có giao diện máy tính để bàn, rất phù hợp cho các dự án “headless” không cần màn hình, hoặc phiên bản đầy đủ có môi trường máy tính để bàn, trình duyệt web, ứng dụng văn phòng, công cụ lập trình và trò chơi. Vì hệ điều hành này là một phiên bản Debian Linux, bạn có thể cài đặt mọi ứng dụng hoặc công cụ chạy trên Debian và được xây dựng cho bộ xử lý ARM bên trong Pi.

#### Nhiệm vụ

Tìm hiểu về Raspberry Pi.

Nếu bạn đang dùng Raspberry Pi cho các bài học này, hãy tìm hiểu về các thành phần phần cứng khác nhau trên bo mạch.

* Bạn có thể tìm thông tin chi tiết về các bộ xử lý được sử dụng trên [trang tài liệu phần cứng Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Tìm hiểu về bộ xử lý được dùng trong Pi mà bạn đang sử dụng.
* Xác định vị trí các chân GPIO. Tìm hiểu thêm về chúng trong [tài liệu GPIO của Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Dùng [hướng dẫn sử dụng chân GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) để xác định các chân khác nhau trên Pi của bạn.

### Lập trình máy tính bo mạch đơn

Máy tính bo mạch đơn là những máy tính hoàn chỉnh, chạy hệ điều hành đầy đủ. Điều này có nghĩa là bạn có thể dùng nhiều ngôn ngữ lập trình, framework và công cụ để lập trình chúng, không giống như vi điều khiển vốn phụ thuộc vào việc framework như Arduino hỗ trợ bo mạch. Hầu hết ngôn ngữ lập trình đều có thư viện cho phép truy cập các chân GPIO để gửi và nhận dữ liệu từ cảm biến và bộ chấp hành.

✅ Bạn quen thuộc với những ngôn ngữ lập trình nào? Chúng có được hỗ trợ trên Linux không?

Ngôn ngữ lập trình phổ biến nhất để xây dựng ứng dụng IoT trên Raspberry Pi là Python. Có một hệ sinh thái phần cứng khổng lồ được thiết kế cho Pi, và gần như tất cả đều có mã cần thiết để sử dụng chúng dưới dạng thư viện Python. Một số hệ sinh thái này dựa trên các “hat” — được gọi như vậy vì chúng nằm trên Pi như một chiếc mũ và kết nối với 40 chân GPIO thông qua một đầu nối lớn. Các hat này cung cấp thêm tính năng, chẳng hạn như màn hình, cảm biến, xe điều khiển từ xa hoặc bộ chuyển đổi cho phép bạn cắm cảm biến bằng cáp tiêu chuẩn hóa

### Sử dụng máy tính bo mạch đơn trong các hệ thống IoT chuyên nghiệp

Máy tính bo mạch đơn được sử dụng trong các triển khai IoT chuyên nghiệp, chứ không chỉ làm bộ công cụ dành cho nhà phát triển. Chúng có thể là một phương tiện mạnh mẽ để điều khiển phần cứng và thực hiện các tác vụ phức tạp như chạy mô hình học máy. Ví dụ, có một [mô-đun máy tính Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) cung cấp toàn bộ sức mạnh của Raspberry Pi 4 nhưng có kiểu dáng nhỏ gọn và giá rẻ hơn, không có hầu hết các cổng kết nối, được thiết kế để lắp vào phần cứng tùy chỉnh.

---

## 🚀 Thử thách

Thử thách ở bài học trước là liệt kê càng nhiều thiết bị IoT trong nhà, trường học hoặc nơi làm việc của bạn càng tốt. Với từng thiết bị trong danh sách này, bạn nghĩ chúng được xây dựng dựa trên vi điều khiển hay máy tính bo mạch đơn, hay thậm chí kết hợp cả hai?

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Ôn tập và tự học

* Đọc [hướng dẫn bắt đầu với Arduino](https://www.arduino.cc/en/Guide/Introduction) để hiểu thêm về nền tảng Arduino.
* Đọc [phần giới thiệu về Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) để tìm hiểu thêm về Raspberry Pi.
* Tìm hiểu thêm về một số khái niệm và từ viết tắt trong bài viết [CPU, MPU, MCU và GPU là gì? trên Tạp chí Kỹ thuật Điện](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Sử dụng các hướng dẫn này cùng với chi phí được nêu khi theo các liên kết trong [hướng dẫn phần cứng](../../../hardware.md) để quyết định nền tảng phần cứng bạn muốn sử dụng, hoặc liệu bạn muốn dùng thiết bị ảo hơn.

## Bài tập

[So sánh và đối chiếu vi điều khiển với máy tính bo mạch đơn](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->