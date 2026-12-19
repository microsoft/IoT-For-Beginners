# Tìm hiểu ngôn ngữ

![Tổng quan bài học bằng hình phác thảo](../../../../../translated_images/vi/lesson-22.6148ea28500d9e00.webp)

> Hình phác thảo của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình để xem phiên bản lớn hơn.

## Bài trắc nghiệm trước bài học

[Bài trắc nghiệm trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Giới thiệu

Trong bài học trước, bạn đã chuyển lời nói thành văn bản. Để sử dụng văn bản này để lập trình bộ hẹn giờ thông minh, mã của bạn cần hiểu được nội dung đã nói. Bạn có thể giả định rằng người dùng sẽ nói một cụm từ cố định, chẳng hạn như "Đặt hẹn giờ 3 phút", rồi phân tích cụm từ đó để xác định thời lượng hẹn giờ. Tuy nhiên, cách này không thân thiện với người dùng lắm. Nếu người dùng nói "Đặt hẹn giờ trong 3 phút", bạn hoặc tôi sẽ hiểu ý họ, nhưng mã của bạn thì không; mã sẽ chờ một cụm từ cố định.

Đây là lúc cần đến khả năng hiểu ngôn ngữ: sử dụng các mô hình AI để diễn giải văn bản và trả về những chi tiết cần thiết. Ví dụ, mô hình có thể nhận cả "Đặt hẹn giờ 3 phút" lẫn "Đặt hẹn giờ trong 3 phút" và hiểu rằng cần đặt hẹn giờ trong 3 phút.

Trong bài học này, bạn sẽ tìm hiểu về các mô hình hiểu ngôn ngữ, cách tạo và huấn luyện chúng, cũng như cách sử dụng chúng trong mã của bạn.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Hiểu ngôn ngữ](#language-understanding)
* [Tạo mô hình hiểu ngôn ngữ](#create-a-language-understanding-model)
* [Ý định và thực thể](#intents-and-entities)
* [Sử dụng mô hình hiểu ngôn ngữ](#use-the-language-understanding-model)

## Hiểu ngôn ngữ

Con người đã sử dụng ngôn ngữ để giao tiếp hàng trăm nghìn năm. Chúng ta giao tiếp bằng từ ngữ, âm thanh hoặc hành động và hiểu những gì được nói, cả ý nghĩa của từ ngữ, âm thanh hoặc hành động lẫn ngữ cảnh của chúng. Chúng ta hiểu được sự chân thành và mỉa mai, nhờ đó cùng một từ ngữ có thể mang những ý nghĩa khác nhau tùy theo giọng điệu của chúng ta.

✅ Hãy nghĩ về một số cuộc trò chuyện gần đây của bạn. Có bao nhiêu phần trong cuộc trò chuyện sẽ khó hiểu đối với máy tính vì cần đến ngữ cảnh?

Hiểu ngôn ngữ, còn được gọi là hiểu ngôn ngữ tự nhiên, là một phần của lĩnh vực trí tuệ nhân tạo có tên là xử lý ngôn ngữ tự nhiên (hay NLP), tập trung vào việc đọc hiểu và cố gắng nắm bắt chi tiết của các từ hoặc câu. Nếu bạn sử dụng trợ lý giọng nói như Alexa hoặc Siri, nghĩa là bạn đã sử dụng các dịch vụ hiểu ngôn ngữ. Đây là những dịch vụ AI hoạt động phía sau hậu trường, chuyển câu "Alexa, phát album mới nhất của Taylor Swift" thành cảnh con gái tôi nhảy quanh phòng khách theo những giai điệu yêu thích của cô bé.

> 💁 Máy tính, dù đã có nhiều tiến bộ, vẫn còn một chặng đường dài mới có thể thực sự hiểu văn bản. Khi nói đến khả năng hiểu ngôn ngữ của máy tính, chúng ta không ám chỉ điều gì gần với khả năng giao tiếp tiên tiến của con người; thay vào đó, chúng ta muốn nói đến việc tiếp nhận một số từ ngữ và trích xuất các chi tiết quan trọng.

Con người chúng ta hiểu ngôn ngữ mà hầu như không cần suy nghĩ. Nếu tôi nhờ một người khác "phát album mới nhất của Taylor Swift", họ sẽ tự nhiên hiểu ý tôi. Với máy tính thì việc này khó hơn. Máy tính phải tiếp nhận những từ ngữ được chuyển từ lời nói thành văn bản và xác định các thông tin sau:

* Cần phát nhạc
* Nhạc của nghệ sĩ Taylor Swift
* Cần phát một album đầy đủ gồm nhiều bài hát theo thứ tự
* Taylor Swift có nhiều album, vì vậy cần sắp xếp chúng theo thứ tự thời gian và chọn album được phát hành gần đây nhất

✅ Hãy nghĩ về một số câu bạn từng nói khi đưa ra yêu cầu, chẳng hạn như gọi cà phê hoặc nhờ người thân đưa cho bạn thứ gì đó. Hãy thử chia câu đó thành những phần thông tin mà máy tính cần trích xuất để hiểu câu nói.

Mô hình hiểu ngôn ngữ là các mô hình AI được huấn luyện để trích xuất những chi tiết nhất định từ ngôn ngữ, sau đó được huấn luyện cho các tác vụ cụ thể bằng phương pháp học chuyển giao, giống như cách bạn đã huấn luyện mô hình Custom Vision bằng một tập ảnh nhỏ. Bạn có thể lấy một mô hình rồi huấn luyện nó bằng văn bản mà bạn muốn nó hiểu.

## Tạo mô hình hiểu ngôn ngữ

![Logo LUIS](../../../../../translated_images/vi/luis-logo.5cb4f3e88c020ee6.webp)

Bạn có thể tạo mô hình hiểu ngôn ngữ bằng LUIS, một dịch vụ hiểu ngôn ngữ của Microsoft thuộc Cognitive Services.

### Nhiệm vụ - tạo tài nguyên tạo lập

Để sử dụng LUIS, bạn cần tạo một tài nguyên tạo lập.

1. Sử dụng lệnh sau để tạo tài nguyên tạo lập trong `smart-timer` nhóm tài nguyên của bạn:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Thay thế `<location>` bằng vị trí bạn đã sử dụng khi tạo Nhóm tài nguyên.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > chọn một khu vực khác.

    This will create a free-tier LUIS authoring resource.

### Nhiệm vụ - tạo ứng dụng hiểu ngôn ngữ

1. Mở cổng thông tin LUIS tại [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) trong trình duyệt của bạn và đăng nhập bằng cùng tài khoản bạn đã dùng cho Azure.

1. Làm theo hướng dẫn trong hộp thoại để chọn gói đăng ký Azure, sau đó chọn `smart-timer-luis-authoring` tài nguyên bạn vừa tạo.

1. Trong danh sách *Ứng dụng hội thoại* , hãy chọn **Ứng dụng mới** để tạo ứng dụng mới. Đặt tên ứng dụng mới là `smart-timer`, rồi đặt *Ngôn ngữ* thành ngôn ngữ của bạn.

    > 💁 Có một trường dành cho tài nguyên dự đoán. Bạn có thể tạo tài nguyên thứ hai chỉ để dự đoán, nhưng tài nguyên tạo lập miễn phí cho phép thực hiện 1.000 dự đoán mỗi tháng, đủ dùng trong quá trình phát triển, vì vậy bạn có thể để trống trường này.

1. Đọc hướng dẫn xuất hiện sau khi tạo ứng dụng để hiểu các bước cần thực hiện nhằm huấn luyện mô hình hiểu ngôn ngữ. Đóng hướng dẫn khi bạn đọc xong.

## Ý định và thực thể

Khả năng hiểu ngôn ngữ dựa trên *ý định* và *thực thể*. Ý định là mục đích của lời nói, chẳng hạn như phát nhạc, đặt hẹn giờ hoặc gọi món. Thực thể là đối tượng mà ý định đề cập đến, chẳng hạn như album, thời lượng hẹn giờ hoặc loại thức ăn. Mỗi câu được mô hình diễn giải cần có ít nhất một ý định và có thể có thêm một hoặc nhiều thực thể.

Một số ví dụ:

| Câu                                            | Ý định           | Thực thể                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "Phát album mới nhất của Taylor Swift"             | *phát nhạc*     | *album mới nhất của Taylor Swift*         |
| "Đặt hẹn giờ 3 phút"                              | *đặt hẹn giờ*    | *3 phút*                                |
| "Hủy hẹn giờ của tôi"                                   | *hủy hẹn giờ* | Không có                                       |
| "Gọi 3 bánh pizza dứa cỡ lớn và một phần salad Caesar" | *gọi món*     | *3 bánh pizza dứa cỡ lớn*, *salad Caesar* |

✅ Với những câu bạn đã nghĩ đến lúc nãy, ý định và các thực thể (nếu có) trong câu đó là gì?

Để huấn luyện LUIS, trước tiên bạn thiết lập các thực thể. Đây có thể là một danh sách thuật ngữ cố định hoặc được mô hình học từ văn bản. Ví dụ: bạn có thể cung cấp danh sách cố định các món ăn có trong thực đơn, kèm theo các biến thể (hoặc từ đồng nghĩa) của mỗi từ, chẳng hạn như *cà tím* và *cà tím aubergine* là các biến thể của từ *aubergine*. LUIS cũng có các thực thể dựng sẵn có thể sử dụng, chẳng hạn như số và địa điểm.

Để đặt hẹn giờ, bạn có thể sử dụng một thực thể gồm các thực thể số dựng sẵn cho thời gian và một thực thể khác cho đơn vị, chẳng hạn như phút và giây. Mỗi đơn vị có thể có nhiều biến thể để bao gồm dạng số ít và số nhiều, chẳng hạn như minute và minutes.

Sau khi xác định các thực thể, bạn tạo các ý định. Mô hình sẽ học các ý định này dựa trên những câu ví dụ bạn cung cấp, (được gọi là phát ngôn). Ví dụ, đối với ý định *đặt hẹn giờ* , bạn có thể cung cấp các câu sau:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Sau đó, bạn cho LUIS biết phần nào trong các câu này tương ứng với những thực thể nào:

![Câu đặt hẹn giờ trong 1 phút 12 giây được chia thành các thực thể](../../../../../translated_images/vi/sentence-as-intent-entities.301401696f992259.webp)

Câu `set a timer for 1 minute and 12 seconds` có ý định là `set timer`. Câu này cũng có 2 thực thể, mỗi thực thể có 2 giá trị:

|            | thời gian | đơn vị   |
| ---------- | ---: | ------ |
| 1 phút   | 1    | phút |
| 12 giây | 12   | giây |

Để huấn luyện một mô hình tốt, bạn cần có nhiều câu ví dụ khác nhau, bao quát những cách khác nhau mà mọi người có thể dùng để yêu cầu cùng một việc.

> 💁 Cũng như mọi mô hình AI khác, dữ liệu bạn dùng để huấn luyện càng nhiều và càng chính xác thì mô hình càng tốt.

✅ Hãy nghĩ về những cách khác nhau mà bạn có thể dùng để yêu cầu cùng một việc và mong đợi người khác hiểu.

### Nhiệm vụ - thêm thực thể vào mô hình hiểu ngôn ngữ

Đối với bộ hẹn giờ, bạn cần thêm 2 thực thể - một thực thể cho đơn vị thời gian (phút hoặc giây)và một thực thể cho số phút hoặc giây.

Bạn có thể tìm hướng dẫn sử dụng cổng thông tin LUIS trong tài liệu [Hướng dẫn bắt đầu nhanh: Xây dựng ứng dụng trong cổng thông tin LUIS trên Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Trong cổng thông tin LUIS, chọn thẻ *Thực thể* và thêm thực thể dựng sẵn *số* bằng cách chọn nút **Thêm thực thể dựng sẵn** , sau đó chọn *số* trong danh sách.

1. Tạo thực thể mới cho đơn vị thời gian bằng nút **Tạo** . Đặt tên cho thực thể là `time unit` và đặt loại thành *Danh sách*. Thêm giá trị cho `minute` và `second` vào danh sách *Giá trị chuẩn hóa* , đồng thời thêm dạng số ít và số nhiều vào danh sách *từ đồng nghĩa* . Nhấn `return` sau khi thêm từng từ đồng nghĩa để đưa từ đó vào danh sách.

    | Giá trị chuẩn hóa | Từ đồng nghĩa        |
    | ---------------- | --------------- |
    | phút           | phút, phút |
    | giây           | giây, giây |

### Nhiệm vụ - thêm ý định vào mô hình hiểu ngôn ngữ

1. Trong thẻ *Ý định* , chọn nút **Tạo** để tạo ý định mới. Đặt tên cho ý định này là `set timer`.

1. Trong phần ví dụ, nhập nhiều cách khác nhau để đặt hẹn giờ bằng phút, giây hoặc kết hợp cả phút lẫn giây. Ví dụ:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Hãy kết hợp số viết bằng chữ và số dạng chữ số để mô hình học cách xử lý cả hai.

1. Khi bạn nhập từng ví dụ, LUIS sẽ bắt đầu phát hiện thực thể, gạch dưới và gắn nhãn cho những thực thể tìm thấy.

    ![Các ví dụ có số và đơn vị thời gian được LUIS gạch dưới](../../../../../translated_images/vi/luis-intent-examples.25716580b2d2723c.webp)

### Nhiệm vụ - huấn luyện và kiểm tra mô hình

1. Sau khi cấu hình thực thể và ý định, bạn có thể huấn luyện mô hình bằng nút **Huấn luyện** trên thanh menu phía trên. Chọn nút này, mô hình sẽ được huấn luyện trong vài giây. Nút sẽ chuyển sang màu xám trong khi huấn luyện và được bật lại khi hoàn tất.

1. Chọn nút **Kiểm tra** trên thanh menu phía trên để kiểm tra mô hình hiểu ngôn ngữ. Nhập văn bản như `set a timer for 5 minutes and 4 seconds` rồi nhấn Enter. Câu sẽ xuất hiện trong một hộp bên dưới hộp văn bản mà bạn đã nhập, và bên dưới đó sẽ là *ý định hàng đầu*, hoặc ý định được phát hiện có xác suất cao nhất. Kết quả này phải là `set timer`. Tên ý định sẽ đi kèm với xác suất cho biết ý định được phát hiện có đúng hay không.

1. Chọn tùy chọn **Kiểm tra chi tiết** để xem phân tích chi tiết kết quả. Bạn sẽ thấy ý định có điểm cao nhất cùng xác suất phần trăm của nó, cũng như danh sách các thực thể được phát hiện.

1. Đóng ngăn *Kiểm tra* khi bạn hoàn tất việc kiểm tra.

### Nhiệm vụ - phát hành mô hình

Để sử dụng mô hình này trong mã, bạn cần phát hành mô hình. Khi phát hành từ LUIS, bạn có thể chọn môi trường dàn dựng để kiểm thử hoặc môi trường sản phẩm để phát hành chính thức. Trong bài học này, môi trường dàn dựng là phù hợp.

1. Trong cổng thông tin LUIS, chọn nút **Phát hành** trên thanh menu phía trên.

1. Đảm bảo rằng *khe Dàn dựng* được chọn, sau đó chọn **Xong**. Bạn sẽ thấy thông báo khi ứng dụng được phát hành.

1. Bạn có thể kiểm tra bằng curl. Để tạo lệnh curl, bạn cần ba giá trị - điểm cuối, ID ứng dụng (ID ứng dụng) và khóa API. Bạn có thể truy cập các giá trị này trong thẻ **QUẢN LÝ** có thể chọn trên thanh menu phía trên.

    1. Trong mục *Cài đặt* , hãy sao chép ID ứng dụng

    1. Trong mục *Tài nguyên Azure* , chọn *Tài nguyên tạo lập*, và sao chép *Khóa chính* và *URL điểm cuối*

1. Chạy lệnh curl sau trong dấu nhắc lệnh hoặc cửa sổ dòng lệnh:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Thay thế `<endpoint url>` bằng URL điểm cuối trong mục *Tài nguyên Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Đầu ra của lời gọi này sẽ là một tài liệu JSON mô tả truy vấn, ý định hàng đầu và danh sách các thực thể được phân loại theo kiểu.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    JSON ở trên được tạo ra khi truy vấn bằng `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Sử dụng mô hình hiểu ngôn ngữ

Sau khi được xuất bản, có thể gọi mô hình LUIS từ mã. Trong các bài học trước, bạn đã sử dụng IoT Hub để xử lý việc giao tiếp với các dịch vụ đám mây, gửi dữ liệu đo từ xa và lắng nghe lệnh. Cách này rất bất đồng bộ — sau khi dữ liệu đo từ xa được gửi, mã của bạn không chờ phản hồi; nếu dịch vụ đám mây ngừng hoạt động, bạn cũng sẽ không biết.

Với bộ hẹn giờ thông minh, chúng ta muốn nhận được phản hồi ngay lập tức để có thể cho người dùng biết rằng bộ hẹn giờ đã được đặt hoặc thông báo cho họ rằng các dịch vụ đám mây không khả dụng. Để thực hiện việc này, thiết bị IoT sẽ gọi trực tiếp một điểm cuối web thay vì dựa vào IoT Hub.

Thay vì gọi LUIS từ thiết bị IoT, bạn có thể sử dụng mã không máy chủ với một loại trình kích hoạt khác — trình kích hoạt HTTP. Cách này cho phép ứng dụng hàm lắng nghe các yêu cầu REST và phản hồi chúng. Hàm này sẽ là một điểm cuối REST mà thiết bị có thể gọi.

> 💁 Mặc dù bạn có thể gọi LUIS trực tiếp từ thiết bị IoT, nhưng tốt hơn nên sử dụng một giải pháp như mã không máy chủ. Nhờ vậy, khi muốn thay đổi ứng dụng LUIS được gọi, chẳng hạn khi huấn luyện một mô hình tốt hơn hoặc huấn luyện mô hình bằng ngôn ngữ khác, bạn chỉ cần cập nhật mã trên đám mây, không cần triển khai lại mã cho hàng nghìn hoặc thậm chí hàng triệu thiết bị IoT.

### Nhiệm vụ - tạo ứng dụng hàm không máy chủ

1. Tạo một ứng dụng Azure Functions có tên `smart-timer-trigger`, rồi mở ứng dụng này trong VS Code

1. Thêm một trình kích hoạt HTTP vào ứng dụng này, đặt tên là `speech-trigger` bằng lệnh sau trong terminal của VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Lệnh này sẽ tạo một trình kích hoạt HTTP có tên `text-to-timer`.

1. Kiểm tra trình kích hoạt HTTP bằng cách chạy ứng dụng hàm. Khi ứng dụng chạy, bạn sẽ thấy điểm cuối được liệt kê trong đầu ra:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Kiểm tra bằng cách mở [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL trong trình duyệt.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Nhiệm vụ - sử dụng mô hình hiểu ngôn ngữ

1. SDK cho LUIS có sẵn dưới dạng gói Pip. Thêm dòng sau vào tệp `requirements.txt` để thêm gói này làm phần phụ thuộc:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Đảm bảo terminal của VS Code đã kích hoạt môi trường ảo, rồi chạy lệnh sau để cài đặt các gói Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Nếu gặp lỗi, bạn có thể cần nâng cấp pip bằng lệnh sau:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Thêm các mục mới vào tệp `local.settings.json` cho khóa API LUIS, URL điểm cuối và ID ứng dụng từ thẻ **MANAGE** trong cổng thông tin LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Thay `<endpoint url>` bằng URL điểm cuối từ mục *Azure Resources* trong thẻ **MANAGE** . Giá trị này sẽ là `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Thêm các lệnh nhập sau vào tệp `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Lệnh này nhập một số thư viện hệ thống, cũng như các thư viện để tương tác với LUIS.

1. Xóa nội dung của phương thức `main` và thêm mã sau:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Đoạn mã này tải các giá trị bạn đã thêm vào tệp `local.settings.json` cho ứng dụng LUIS, tạo đối tượng thông tin xác thực bằng khóa API của bạn, sau đó tạo đối tượng ứng dụng khách LUIS để tương tác với ứng dụng LUIS.

1. Trình kích hoạt HTTP này sẽ được gọi với văn bản cần hiểu được truyền dưới dạng JSON, trong thuộc tính có tên `text`. Mã sau trích xuất giá trị từ phần thân của yêu cầu HTTP và ghi giá trị đó vào bảng điều khiển. Thêm mã này vào hàm `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Để yêu cầu dự đoán từ LUIS, hãy gửi một yêu cầu dự đoán — một tài liệu JSON chứa văn bản cần dự đoán. Tạo yêu cầu này bằng mã sau:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Sau đó có thể gửi yêu cầu này đến LUIS, sử dụng vị trí thử nghiệm mà ứng dụng của bạn đã được xuất bản lên:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Phản hồi dự đoán chứa ý định hàng đầu — ý định có điểm dự đoán cao nhất — cùng với các thực thể. Nếu ý định hàng đầu là `set timer`, thì có thể đọc các thực thể để xác định thời lượng cần thiết cho bộ hẹn giờ:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Các thực thể `number` sẽ là một mảng các số. Ví dụ: nếu bạn nói *"Đặt bộ hẹn giờ bốn phút 17 giây."*, thì mảng `number` sẽ chứa 2 số nguyên - 4 và 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Mã này cũng định nghĩa một biến đếm tổng thời gian tính bằng giây của bộ hẹn giờ. Biến này sẽ được điền bằng các giá trị lấy từ những thực thể.

1. Các thực thể không được liên kết với nhau, nhưng chúng ta có thể đưa ra một số giả định. Chúng sẽ xuất hiện theo thứ tự được nói, vì vậy có thể dùng vị trí trong mảng để xác định số nào tương ứng với đơn vị thời gian nào. Ví dụ:

    * *"Đặt bộ hẹn giờ 30 giây"* - câu này sẽ có một số, `30`và một đơn vị thời gian, `second` vì vậy số duy nhất sẽ tương ứng với đơn vị thời gian duy nhất.
    * *"Đặt bộ hẹn giờ 2 phút 30 giây"* - câu này sẽ có hai số, `2` và `30`, cùng hai đơn vị thời gian, `minute` và `second` vì vậy số đầu tiên sẽ tương ứng với đơn vị thời gian đầu tiên (2 phút), còn số thứ hai sẽ tương ứng với đơn vị thời gian thứ hai (30 giây).

    Mã sau lấy số lượng mục trong các thực thể số, rồi dùng giá trị đó để trích xuất mục đầu tiên từ mỗi mảng, sau đó lần lượt đến mục thứ hai, v.v. Thêm mã này bên trong khối `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Với câu *"Đặt bộ hẹn giờ bốn phút 17 giây."*, vòng lặp này sẽ chạy hai lần, cho các giá trị sau:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Bên trong vòng lặp này, hãy sử dụng số và đơn vị thời gian để tính tổng thời gian của bộ hẹn giờ, cộng thêm 60 giây cho mỗi phút và số giây tương ứng với phần giây.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Bên ngoài vòng lặp qua các thực thể này, hãy ghi tổng thời gian của bộ hẹn giờ vào nhật ký:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Số giây cần được trả về từ hàm dưới dạng phản hồi HTTP. Ở cuối khối `if` , hãy thêm đoạn mã sau:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Mã này tạo tải trọng chứa tổng số giây của bộ hẹn giờ, chuyển tải trọng thành chuỗi JSON và trả về dưới dạng kết quả HTTP với mã trạng thái 200, nghĩa là lời gọi đã thành công.

1. Cuối cùng, bên ngoài khối `if` , hãy xử lý trường hợp không nhận diện được ý định bằng cách trả về mã lỗi:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 là mã trạng thái cho *không tìm thấy*.

1. Chạy ứng dụng hàm và kiểm tra bằng curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Thay `<text>` bằng văn bản yêu cầu của bạn, chẳng hạn `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    Lời gọi curl sẽ trả về kết quả sau:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Số giây của bộ hẹn giờ nằm trong giá trị `"seconds"` .

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Nhiệm vụ - cung cấp hàm cho thiết bị IoT

1. Để thiết bị IoT gọi điểm cuối REST, thiết bị cần biết URL. Khi truy cập điểm cuối trước đó, bạn đã sử dụng `localhost`, đây là cách viết tắt để truy cập các điểm cuối REST trên máy cục bộ. Để thiết bị IoT có thể truy cập, bạn cần xuất bản lên đám mây hoặc lấy địa chỉ IP để truy cập cục bộ.

    > ⚠️ Nếu đang sử dụng Wio Terminal, bạn sẽ dễ chạy ứng dụng hàm cục bộ hơn, vì có một số thư viện phụ thuộc khiến bạn không thể triển khai ứng dụng hàm theo cách đã thực hiện trước đó. Hãy chạy ứng dụng hàm cục bộ và truy cập ứng dụng qua địa chỉ IP của máy tính. Nếu muốn triển khai lên đám mây, bài học sau sẽ hướng dẫn cách thực hiện.

    * Xuất bản ứng dụng Functions - làm theo hướng dẫn trong các bài học trước để xuất bản ứng dụng hàm lên đám mây. Sau khi xuất bản, URL sẽ là `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, trong đó `<APP_NAME>` là tên ứng dụng hàm của bạn. Hãy nhớ xuất bản cả các thiết đặt cục bộ.

      Khi làm việc với trình kích hoạt HTTP, theo mặc định, chúng được bảo vệ bằng khóa ứng dụng hàm. Để lấy khóa này, hãy chạy lệnh sau:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Sao chép giá trị của mục `default` trong mục `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Cần thêm khóa này làm tham số truy vấn vào URL, vì vậy URL cuối cùng sẽ là `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, trong đó `<APP_NAME>` là tên ứng dụng hàm của bạn và  `<FUNCTION_KEY>` là khóa hàm mặc định của bạn.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Kiểm tra endpoint bằng cách truy cập endpoint bằng curl.

---

## 🚀 Thử thách

Có nhiều cách để yêu cầu cùng một việc, chẳng hạn như đặt hẹn giờ. Hãy nghĩ ra những cách khác nhau để thực hiện việc này và dùng chúng làm ví dụ trong ứng dụng LUIS của bạn. Hãy thử các cách đó để xem mô hình của bạn xử lý nhiều cách yêu cầu đặt hẹn giờ tốt đến mức nào.

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Ôn tập & Tự học

* Tìm hiểu thêm về LUIS và các khả năng của nó trên [Language Understanding (LUIS) trang tài liệu trên Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Tìm hiểu thêm về khả năng hiểu ngôn ngữ trên [trang hiểu ngôn ngữ tự nhiên trên Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* Tìm hiểu thêm về trình kích hoạt HTTP trong [tài liệu về trình kích hoạt HTTP của Azure Functions trên Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Bài tập

[Hủy bộ hẹn giờ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->