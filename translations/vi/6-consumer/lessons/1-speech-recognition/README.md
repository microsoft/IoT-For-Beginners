# Nhận dạng giọng nói bằng thiết bị IoT

![Tổng quan bài học dưới dạng sketchnote](../../../../../translated_images/vi/lesson-21.e34de51354d6606f.webp)

> Sketchnote do [Nitya Narasimhan thực hiện](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Video này giới thiệu tổng quan về dịch vụ Azure Speech, chủ đề sẽ được đề cập trong bài học này:

[![Cách bắt đầu sử dụng tài nguyên Speech của Cognitive Services từ kênh YouTube Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

## Bài trắc nghiệm trước bài học

[Bài trắc nghiệm trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Giới thiệu

'Alexa, đặt hẹn giờ 12 phút'

'Alexa, trạng thái hẹn giờ'

'Alexa, đặt hẹn giờ 8 phút tên là hấp bông cải xanh'

Các thiết bị thông minh ngày càng phổ biến. Không chỉ là loa thông minh như HomePod, Echo và Google Home, mà còn được tích hợp trong điện thoại, đồng hồ, thậm chí cả đèn và bộ điều nhiệt.

> 💁 Nhà tôi có ít nhất 19 thiết bị có trợ lý giọng nói, và đó chỉ là những thiết bị mà tôi biết!

Điều khiển bằng giọng nói giúp tăng khả năng tiếp cận bằng cách cho phép những người bị hạn chế vận động tương tác với thiết bị. Dù đó là khuyết tật vĩnh viễn, chẳng hạn như sinh ra không có tay, hay khuyết tật tạm thời như gãy tay, hoặc khi tay đang xách đầy đồ mua sắm hay bế trẻ nhỏ, khả năng điều khiển nhà cửa bằng giọng nói thay vì bằng tay mở ra nhiều cơ hội tiếp cận. Việc hét lên “Này Siri, đóng cửa nhà để xe” trong khi đang thay tã cho em bé và trông chừng một đứa trẻ hiếu động có thể là một cải thiện nhỏ nhưng hữu ích cho cuộc sống.

Một trong những cách dùng trợ lý giọng nói phổ biến hơn là đặt hẹn giờ, đặc biệt là hẹn giờ trong bếp. Có thể đặt nhiều hẹn giờ chỉ bằng giọng nói rất hữu ích trong bếp — không cần dừng nhào bột, khuấy súp hay rửa nhân bánh bao dính trên tay để dùng bộ hẹn giờ vật lý.

Trong bài học này, bạn sẽ tìm hiểu cách tích hợp nhận dạng giọng nói vào thiết bị IoT. Bạn sẽ tìm hiểu về micrô với vai trò là cảm biến, cách thu âm thanh từ micrô gắn với thiết bị IoT và cách dùng AI để chuyển những gì nghe được thành văn bản. Trong phần còn lại của dự án này, bạn sẽ xây dựng một bộ hẹn giờ nhà bếp thông minh có thể đặt giờ bằng giọng nói và hỗ trợ nhiều ngôn ngữ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Micrô](#microphones)
* [Thu âm thanh từ thiết bị IoT](#capture-audio-from-your-iot-device)
* [Chuyển giọng nói thành văn bản](#speech-to-text)
* [Chuyển giọng nói thành văn bản](#convert-speech-to-text)

## Micrô

Micrô là cảm biến tương tự, chuyển sóng âm thành tín hiệu điện. Rung động trong không khí khiến các bộ phận bên trong micrô dịch chuyển một chút, từ đó tạo ra những thay đổi nhỏ trong tín hiệu điện. Sau đó, các thay đổi này được khuếch đại để tạo ra đầu ra điện.

### Các loại micrô

Micrô có nhiều loại khác nhau:

* Động — Micrô động có nam châm gắn với màng rung chuyển động trong một cuộn dây, tạo ra dòng điện. Điều này trái ngược với hầu hết loa: chúng dùng dòng điện để làm nam châm trong cuộn dây chuyển động, khiến màng rung dịch chuyển và tạo ra âm thanh. Điều này có nghĩa là có thể dùng loa làm micrô động và micrô động làm loa. Trong các thiết bị như hệ thống liên lạc nội bộ, nơi người dùng chỉ nghe hoặc nói chứ không làm cả hai cùng lúc, một thiết bị có thể vừa đóng vai trò là loa vừa là micrô.

    Micrô động không cần nguồn điện để hoạt động; tín hiệu điện được tạo ra hoàn toàn từ micrô.

    ![Patti Smith hát vào micrô Shure SM58 (loại cardioid động) micrô](../../../../../translated_images/vi/dynamic-mic.8babac890a2d80df.webp)

* Ruy-băng — Micrô ruy-băng tương tự micrô động, nhưng dùng một dải kim loại thay cho màng rung. Dải này chuyển động trong từ trường và tạo ra dòng điện. Giống như micrô động, micrô ruy-băng không cần nguồn điện để hoạt động.

    ![Edmund Lowe, diễn viên người Mỹ, đứng trước micrô phát thanh (có nhãn (NBC) Blue Network), cầm kịch bản, năm 1942](../../../../../translated_images/vi/ribbon-mic.eacc8e092c7441ca.webp)

* Tụ điện — Micrô tụ điện có một màng rung kim loại mỏng và một tấm kim loại cố định phía sau. Điện được cấp vào cả hai bộ phận này; khi màng rung dao động, điện tích tĩnh giữa hai tấm thay đổi và tạo ra tín hiệu. Micrô tụ điện cần nguồn điện để hoạt động — gọi là *nguồn Phantom*.

    ![Micrô tụ điện màng nhỏ C451B của AKG Acoustics](../../../../../translated_images/vi/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS — Micrô hệ thống vi cơ điện tử, hay MEMS, là micrô được chế tạo trên chip. Chúng có màng nhạy áp suất được khắc trên chip silicon và hoạt động tương tự micrô tụ điện. Những micrô này có thể rất nhỏ và được tích hợp vào mạch điện.

    ![Micrô MEMS trên bảng mạch](../../../../../translated_images/vi/mems-microphone.80574019e1f5e4d9.webp)

    Trong hình phía trên, chip có nhãn **LEFT** là micrô MEMS, với màng rung nhỏ rộng chưa đến một milimét.

✅ Hãy tìm hiểu: Xung quanh bạn có những micrô nào — trong máy tính, điện thoại, tai nghe hay các thiết bị khác? Chúng thuộc loại micrô nào?

### Âm thanh số

Âm thanh là tín hiệu tương tự mang thông tin rất chi tiết. Để chuyển tín hiệu này sang dạng số, cần lấy mẫu âm thanh nhiều nghìn lần mỗi giây.

> 🎓 Lấy mẫu là quá trình chuyển tín hiệu âm thanh thành một giá trị số đại diện cho tín hiệu tại thời điểm đó.

![Biểu đồ đường thể hiện một tín hiệu với các điểm rời rạc tại những khoảng cố định](../../../../../translated_images/vi/sampling.6f4fadb3f2d9dfe7.webp)

Âm thanh số được lấy mẫu bằng Điều chế mã xung (PCM). PCM đọc điện áp của tín hiệu rồi chọn giá trị rời rạc gần nhất với điện áp đó dựa trên kích thước đã xác định.

> 💁 Bạn có thể xem PCM như phiên bản dành cho cảm biến của điều chế độ rộng xung, hay PWM (PWM đã được đề cập trong [bài 3 của dự án bắt đầu tìm hiểu](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM chuyển tín hiệu tương tự sang dạng số, còn PWM chuyển tín hiệu số sang dạng tương tự.

Ví dụ, hầu hết dịch vụ phát nhạc trực tuyến cung cấp âm thanh 16 bit hoặc 24 bit. Điều này có nghĩa là chúng chuyển điện áp thành một giá trị phù hợp với số nguyên 16 bit hoặc 24 bit. Âm thanh 16 bit biểu diễn giá trị trong khoảng từ -32.768 đến 32.767; âm thanh 24 bit nằm trong khoảng từ −8.388.608 đến 8.388.607. Số bit càng nhiều thì mẫu càng gần với những gì tai chúng ta thực sự nghe được.

> 💁 Có thể bạn đã nghe nói đến âm thanh 8 bit, thường được gọi là LoFi. Đây là âm thanh được lấy mẫu chỉ bằng 8 bit, nên có dải giá trị từ -128 đến 127. Âm thanh trên máy tính đời đầu bị giới hạn ở 8 bit do hạn chế phần cứng, vì vậy loại âm thanh này thường xuất hiện trong trò chơi cổ điển.

Các mẫu này được lấy hàng nghìn lần mỗi giây, với tốc độ lấy mẫu được xác định rõ và đo bằng KHz (hàng nghìn lần đọc mỗi giây). Các dịch vụ phát nhạc trực tuyến dùng 48KHz cho hầu hết âm thanh, nhưng một số âm thanh “không mất dữ liệu” có thể dùng đến 96KHz hoặc thậm chí 192KHz. Tốc độ lấy mẫu càng cao thì âm thanh càng gần với bản gốc, cho đến một giới hạn nhất định. Hiện vẫn còn tranh luận về việc con người có phân biệt được sự khác biệt trên 48KHz hay không.

✅ Hãy tìm hiểu: Nếu dùng dịch vụ phát nhạc trực tuyến, dịch vụ đó sử dụng tốc độ và kích thước lấy mẫu nào? Nếu dùng CD, tốc độ và kích thước lấy mẫu của âm thanh CD là bao nhiêu?

Có nhiều định dạng dữ liệu âm thanh khác nhau. Có lẽ bạn đã nghe nói đến tệp mp3 — dữ liệu âm thanh được nén để giảm kích thước mà không làm giảm chất lượng. Âm thanh chưa nén thường được lưu dưới dạng tệp WAV — loại tệp có 44 byte thông tin tiêu đề, theo sau là dữ liệu âm thanh thô. Tiêu đề chứa các thông tin như tốc độ lấy mẫu (ví dụ: 16000 cho 16KHz) và kích thước mẫu (16 cho 16 bit), cùng số kênh. Sau tiêu đề, tệp WAV chứa dữ liệu âm thanh thô.

> 🎓 Kênh cho biết số luồng âm thanh khác nhau tạo nên âm thanh. Ví dụ, âm thanh stereo trái-phải có 2 kênh. Âm thanh vòm 7.1 cho hệ thống rạp hát tại nhà có 8 kênh.

### Kích thước dữ liệu âm thanh

Dữ liệu âm thanh tương đối lớn. Ví dụ, việc thu âm thanh chưa nén 16 bit ở tần số 16KHz (một tốc độ đủ tốt để dùng với mô hình chuyển giọng nói thành văn bản)cần 32KB dữ liệu cho mỗi giây âm thanh:

* 16 bit nghĩa là 2 byte cho mỗi mẫu (1 byte bằng 8 bit).
* 16KHz tương đương 16.000 mẫu mỗi giây.
* 16.000 x 2 byte = 32.000 byte mỗi giây.

Con số này có vẻ nhỏ, nhưng nếu bạn dùng vi điều khiển có bộ nhớ hạn chế thì đây có thể là lượng dữ liệu lớn. Ví dụ, Wio Terminal có 192KB bộ nhớ và bộ nhớ đó phải chứa mã chương trình cùng các biến. Ngay cả khi mã chương trình rất nhỏ, bạn cũng không thể thu âm quá 5 giây.

Vi điều khiển có thể truy cập bộ nhớ bổ sung, chẳng hạn như thẻ SD hoặc bộ nhớ flash. Khi xây dựng thiết bị IoT thu âm thanh, bạn cần đảm bảo không chỉ có bộ nhớ bổ sung mà mã của bạn còn ghi âm thanh thu từ micrô trực tiếp vào bộ nhớ đó; khi gửi lên đám mây, hãy truyền dữ liệu từ bộ nhớ vào yêu cầu web. Nhờ vậy, bạn có thể tránh hết bộ nhớ do cố giữ toàn bộ khối dữ liệu âm thanh trong bộ nhớ cùng lúc.

## Thu âm thanh từ thiết bị IoT

Thiết bị IoT có thể được kết nối với micrô để thu âm thanh, sẵn sàng chuyển thành văn bản. Thiết bị cũng có thể được kết nối với loa để phát âm thanh. Trong các bài học sau, loa sẽ được dùng để phản hồi bằng âm thanh, nhưng việc thiết lập loa ngay bây giờ sẽ hữu ích để kiểm tra micrô.

### Nhiệm vụ — cấu hình micrô và loa

Làm theo hướng dẫn phù hợp để cấu hình micrô và loa cho thiết bị IoT của bạn:

* [Arduino — Wio Terminal](wio-terminal-microphone.md)
* [Máy tính bo mạch đơn — Raspberry Pi](pi-microphone.md)
* [Máy tính bo mạch đơn — thiết bị ảo](virtual-device-microphone.md)

### Nhiệm vụ — thu âm thanh

Làm theo hướng dẫn phù hợp để thu âm thanh trên thiết bị IoT của bạn:

* [Arduino — Wio Terminal](wio-terminal-audio.md)
* [Máy tính bo mạch đơn — Raspberry Pi](pi-audio.md)
* [Máy tính bo mạch đơn — thiết bị ảo](virtual-device-audio.md)

## Chuyển giọng nói thành văn bản

Chuyển giọng nói thành văn bản, hay nhận dạng giọng nói, là việc dùng AI để chuyển lời nói trong tín hiệu âm thanh thành văn bản.

### Mô hình nhận dạng giọng nói

Để chuyển giọng nói thành văn bản, các mẫu từ tín hiệu âm thanh được nhóm lại rồi đưa vào mô hình học máy dựa trên mạng nơ-ron hồi quy (RNN). Đây là loại mô hình học máy có thể dùng dữ liệu trước đó để đưa ra quyết định về dữ liệu đầu vào. Ví dụ, RNN có thể nhận diện một khối mẫu âm thanh là âm “Hel”; khi nhận được khối tiếp theo mà nó cho là âm “lo”, nó có thể kết hợp với âm trước đó, nhận thấy “Hello” là một từ hợp lệ và chọn từ đó làm kết quả.

Mô hình ML luôn nhận dữ liệu có cùng kích thước trong mỗi lần xử lý. Bộ phân loại hình ảnh bạn xây dựng trong bài học trước thay đổi kích thước hình ảnh về một kích thước cố định rồi xử lý chúng. Mô hình giọng nói cũng vậy: chúng phải xử lý các đoạn âm thanh có kích thước cố định. Mô hình giọng nói cần kết hợp đầu ra của nhiều lần dự đoán để đưa ra kết quả, nhờ đó phân biệt được “Hi” với “Highway”, hoặc “flock” với “floccinaucinihilipilification”.

Mô hình giọng nói cũng đủ tiên tiến để hiểu ngữ cảnh và có thể sửa lại những từ nhận diện được khi xử lý thêm âm thanh. Ví dụ, nếu bạn nói “I went to the shops to get two bananas and an apple too”, bạn sẽ dùng ba từ phát âm giống nhau nhưng được viết khác nhau — to, two và too. Mô hình giọng nói có thể hiểu ngữ cảnh và dùng cách viết phù hợp.

> 💁 Một số dịch vụ giọng nói cho phép tùy chỉnh để hoạt động tốt hơn trong môi trường ồn ào như nhà máy hoặc với các từ chuyên ngành như tên hóa chất. Các tùy chỉnh này được huấn luyện bằng cách cung cấp âm thanh mẫu và bản chép lời, đồng thời sử dụng phương pháp học chuyển giao, giống như cách bạn huấn luyện bộ phân loại hình ảnh chỉ với vài hình ảnh trong bài học trước.

### Quyền riêng tư

Khi dùng chức năng chuyển giọng nói thành văn bản trong thiết bị IoT dành cho người tiêu dùng, quyền riêng tư vô cùng quan trọng. Các thiết bị này liên tục nghe âm thanh, nên người tiêu dùng không muốn mọi lời mình nói đều bị gửi lên đám mây và chuyển thành văn bản. Việc này không chỉ sử dụng nhiều băng thông Internet mà còn ảnh hưởng nghiêm trọng đến quyền riêng tư, đặc biệt khi một số nhà sản xuất thiết bị thông minh chọn ngẫu nhiên âm thanh để [con người đối chiếu với văn bản được tạo ra nhằm giúp cải thiện mô hình](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Bạn chỉ muốn thiết bị thông minh gửi âm thanh lên đám mây để xử lý khi bạn đang sử dụng thiết bị, chứ không phải khi thiết bị nghe thấy âm thanh trong nhà, vốn có thể bao gồm các cuộc họp riêng tư hoặc những tương tác thân mật. Hầu hết thiết bị thông minh hoạt động bằng cách dùng *từ đánh thức*, một cụm từ khóa như “Alexa”, “Này Siri” hoặc “OK Google” khiến thiết bị “thức dậy” và lắng nghe những gì bạn nói cho đến khi phát hiện khoảng ngừng trong lời nói, báo hiệu rằng bạn đã nói xong.

> 🎓 Phát hiện từ đánh thức còn được gọi là *Nhận diện từ khóa* hoặc *Nhận dạng từ khóa*.

Các từ đánh thức này được phát hiện trên thiết bị chứ không phải trên đám mây. Những thiết bị thông minh này có các mô hình AI nhỏ chạy trên thiết bị, lắng nghe từ đánh thức và khi phát hiện được từ đó, chúng sẽ bắt đầu truyền âm thanh lên đám mây để nhận dạng. Các mô hình này rất chuyên biệt và chỉ lắng nghe từ đánh thức.

> 💁 Một số công ty công nghệ đang bổ sung thêm tính năng bảo mật cho thiết bị của họ và thực hiện một phần quá trình chuyển giọng nói thành văn bản ngay trên thiết bị. Apple đã thông báo rằng trong các bản cập nhật iOS và macOS năm 2021, họ sẽ hỗ trợ chuyển giọng nói thành văn bản trên thiết bị và xử lý được nhiều yêu cầu mà không cần dùng đến đám mây. Điều này có được nhờ các bộ xử lý mạnh mẽ trong thiết bị của họ, có thể chạy các mô hình ML.

✅ Bạn nghĩ việc lưu trữ âm thanh được gửi lên đám mây có những hệ quả gì về quyền riêng tư và đạo đức? Có nên lưu trữ âm thanh này không, và nếu có thì lưu trữ như thế nào? Bạn có nghĩ việc sử dụng bản ghi âm cho hoạt động thực thi pháp luật là sự đánh đổi xứng đáng cho việc mất đi quyền riêng tư không?

Phát hiện từ đánh thức thường sử dụng một kỹ thuật có tên là TinyML, tức là chuyển đổi các mô hình ML để chúng có thể chạy trên vi điều khiển. Các mô hình này có kích thước nhỏ và tiêu thụ rất ít năng lượng khi chạy.

Để tránh sự phức tạp khi huấn luyện và sử dụng mô hình từ đánh thức, bộ hẹn giờ thông minh bạn đang xây dựng trong bài học này sẽ dùng một nút bấm để bật tính năng nhận dạng giọng nói.

> 💁 Nếu muốn thử tạo mô hình phát hiện từ đánh thức để chạy trên Wio Terminal hoặc Raspberry Pi, hãy xem hướng dẫn này về [phản hồi bằng giọng nói của bạn của Edge Impulse](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Nếu muốn dùng máy tính để thực hiện việc này, bạn có thể thử [hướng dẫn bắt đầu nhanh về Từ khóa tùy chỉnh trong tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Chuyển giọng nói thành văn bản

![Logo dịch vụ giọng nói](../../../../../translated_images/vi/azure-speech-logo.a1f08c4befb0159f.webp)

Tương tự như phân loại hình ảnh trong một dự án trước, có những dịch vụ AI được xây dựng sẵn có thể nhận âm thanh dưới dạng tệp và chuyển thành văn bản. Một trong những dịch vụ đó là Speech Service, thuộc Cognitive Services, một bộ dịch vụ AI được xây dựng sẵn mà bạn có thể sử dụng trong ứng dụng của mình.

### Nhiệm vụ - cấu hình tài nguyên AI giọng nói

1. Tạo một Nhóm tài nguyên cho dự án này có tên là `smart-timer`

1. Dùng lệnh sau để tạo tài nguyên giọng nói miễn phí:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Thay thế `<location>` bằng vị trí bạn đã dùng khi tạo Nhóm tài nguyên.

1. Bạn sẽ cần một khóa API để truy cập tài nguyên giọng nói từ mã của mình. Chạy lệnh sau để lấy khóa:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Sao chép một trong các khóa.

### Nhiệm vụ - chuyển giọng nói thành văn bản

Làm theo hướng dẫn phù hợp để chuyển giọng nói thành văn bản trên thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Máy tính đơn bo mạch - Raspberry Pi](pi-speech-to-text.md)
* [Máy tính đơn bo mạch - thiết bị ảo](virtual-device-speech-to-text.md)

---

## 🚀 Thử thách

Nhận dạng giọng nói đã tồn tại từ lâu và không ngừng được cải thiện. Tìm hiểu các khả năng hiện tại và so sánh sự phát triển của chúng theo thời gian, bao gồm độ chính xác của bản chép lời do máy tạo ra so với bản chép lời của con người.

Bạn nghĩ tương lai sẽ ra sao đối với công nghệ nhận dạng giọng nói?

## Câu đố sau bài giảng

[Câu đố sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Ôn tập và tự học

* Đọc về các loại micrô khác nhau và cách chúng hoạt động trong bài viết [sự khác biệt giữa micrô điện động và micrô tụ điện trên Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Tìm hiểu thêm về Speech Service của Cognitive Services trong [tài liệu về Speech Service trên Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Đọc về nhận diện từ khóa trong [tài liệu về nhận dạng từ khóa trên Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Bài tập

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->