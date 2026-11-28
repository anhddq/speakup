# SpeakUp — App luyện nói tiếng Anh cho anh Quyền Anh

Phiên bản 1.0 · 28/11/2026

## 1. App có gì

| Phần | Nội dung | Học từ app nào |
|---|---|---|
| Bài test đầu vào | 5 phần (từ vựng, ngữ pháp, nghe, đọc, nói), dễ dần lên khó, tự dừng khi sai 3 câu liên tiếp. Ra trình độ CEFR + TOEIC ước tính + tập nên bắt đầu. | ELSA (test giọng), Duolingo (xếp lớp) |
| Lộ trình 12 tập / 36 bài | Một câu chuyện liền mạch: công ty anh hợp tác với tập đoàn Northstar Global. Gặp đối tác, small talk, gọi điện, hẹn họp, ăn trưa với khách, họp, email, thuyết trình, đi công tác, xử lý sự cố, chốt hợp đồng. | Duolingo Stories, Babbel (hội thoại đời thật) |
| Mỗi tập 3 bài | **Câu chuyện** (nghe hội thoại từng câu, chạm từ để tra nghĩa, câu hỏi hiểu, từ mới) → **Mẫu câu** (nhại theo có chấm điểm, ghép câu, tự nói từ đề tiếng Việt) → **Nhiệm vụ** (âm trọng tâm, nhập vai nói chuyện 5 lượt, viết). | Speak (Học → Luyện → Áp dụng) |
| Chấm phát âm | Tô màu từng từ xanh/vàng/đỏ, chỉ rõ âm sai (VD “/θ/ → máy nghe thành /s/ trong think”), mẹo đặt lưỡi/môi cho người Việt, điểm Chính xác/Trôi chảy/Đầy đủ/Ngữ điệu, nghe lại giọng mình so với mẫu. | ELSA |
| Phòng phát âm | 12 lỗi người Việt hay mắc: âm cuối, th, s/sh, nhấn âm, i/ee, r/l, đuôi -ed, đuôi -s, æ/e, nối âm, ngữ điệu, ngữ điệu câu hỏi. Mỗi bài: vì sao sai, cách đặt miệng, cặp từ dễ nhầm, bài luyện 5 phút. | ELSA |
| Nhại 3 phút | Shadowing 6 câu công sở ngẫu nhiên. | Cake |
| Ôn tập | Thẻ từ & mẫu câu lặp lại ngắt quãng (nói ra đáp án, máy kiểm tra). Câu nói dưới 60 điểm tự vào danh sách luyện lại. | Anki, Speak (Smart review) |
| Nói với AI | Không cần cài gì: nhập vai 12 kịch bản. Có Claude key: hội thoại tự do 10 tình huống + tình huống tự đặt, sửa câu sau mỗi lượt, nhận xét cuối buổi. | Praktika, Speak Tutor, Duolingo Max |
| Động lực | XP, chuỗi ngày học, mục tiêu phút/ngày, biểu đồ điểm nói 14 ngày, bảng kỹ năng phát âm. | Duolingo |

## 2. Chấm phát âm — nói thật về độ chính xác

Anh lo đúng: chỉ dùng “máy nghe ra chữ” thì không chấm được phát âm. App có **2 chế độ**:

- **Cơ bản (mặc định, miễn phí):** ghi âm thật, rồi kết hợp 3 nguồn: (1) nhận diện giọng nói của iPhone lấy tới 5 phương án nghe, (2) đối chiếu **âm vị** từ đúng với từ máy nghe được bằng từ điển phát âm CMU 125.000 từ → biết cụ thể âm nào bị đổi/mất (VD nuốt /t/ cuối, th→s), (3) đo **tốc độ nói và số lần ngắt quãng** từ chính sóng âm bản ghi. Tốt hơn hẳn việc chỉ so chữ, nhưng vẫn là gián tiếp: nếu anh nói sai mà máy vẫn đoán ra đúng từ, lỗi đó có thể lọt.
- **Chuẩn (Azure Pronunciation Assessment):** gửi bản ghi âm lên Microsoft Azure để chấm **từng âm vị trên sóng âm**, có điểm ngữ điệu (prosody). Đây là loại công nghệ các app chấm phát âm thương mại dùng. Gói miễn phí F0 = 5 giờ âm thanh/tháng (khoảng 2.000 lượt nói). Cách lấy key: trong app › Tôi › Cài đặt › Chấm phát âm › Chuẩn · Azure.

**Khuyến nghị:** dùng Cơ bản vài ngày đầu cho quen, sau đó bật Azure (5 phút cài) để điểm sát thực tế.

## 3. Cài lên iPhone

1. Mở đường link app bằng **Safari** (không dùng Chrome/Zalo trình duyệt trong app).
2. Bấm nút Chia sẻ › **Thêm vào MH chính** → app có icon riêng, mở toàn màn hình.
3. Lần đầu nói: iPhone hỏi quyền **Micro** và **Nhận dạng giọng nói** → Cho phép.
4. Nếu micro không nhận chữ: Cài đặt › Cài đặt chung › Bàn phím › bật **Đọc chính tả**; Cài đặt › Siri › bật Siri.
5. Giọng đọc mẫu hay hơn: Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Anh › tải giọng “Nâng cao/Cao cấp” (Ava, Zoe, Evan…), rồi chọn trong app › Cài đặt.
6. Nếu chế độ Màn hình chính không nhận micro (một số bản iOS có lỗi này), mở trực tiếp trong Safari.

Tiến độ lưu trên iPhone. Sao lưu: app › Tôi › Cài đặt › Dữ liệu › Sao chép bản sao lưu (dán vào Ghi chú).

## 4. Cách học đề xuất (15 phút/ngày)

- Ngày thường: 1 bài trong Lộ trình (10 phút) + Ôn tập thẻ đến hạn (3 phút) + Nhại 3 phút.
- Cuối tuần: Bài test lại mỗi 4 tuần để đo tiến bộ; 1 buổi Nói với AI 10 phút.
- Quy tắc: mỗi câu nói đạt ≥ 80 điểm mới qua; câu đỏ thì bấm vào từ đỏ, nghe chậm, nói lại.

## 5. Hướng nâng cấp (đề xuất, xếp theo giá trị)

| # | Nâng cấp | Vì sao đáng làm | Công sức |
|---|---|---|---|
| 1 | **Gọi điện với AI bằng giọng nói liền mạch** (không bấm nút, AI trả lời bằng giọng tự nhiên — như Praktika/Duolingo Video Call) | Luyện phản xạ nói thật, phần anh cần nhất | Vừa |
| 2 | **Chấm phát âm bằng AI chạy ngay trên máy** (mô hình nhận dạng âm vị, không cần Azure) | Chấm chuẩn miễn phí, không giới hạn | Lớn |
| 3 | **Cấp 3 (B1–B2)**: thuyết trình dài, họp online, phỏng vấn, đàm phán nâng cao + bài nghe dài | Khi xong 12 tập hiện tại (~6–8 tuần) | Vừa |
| 4 | **Video người thật nói mẫu** (khẩu hình miệng) cho 12 bài phát âm | Nhìn miệng dễ bắt chước hơn nghe | Vừa |
| 5 | **Kịch bản theo công việc thật của anh** (giới thiệu Học viện Aris, tiếp khách quốc tế, nói trên sân khấu) | Học đúng câu anh sẽ dùng ngay | Nhỏ |
| 6 | **Báo cáo tuần** tự động: âm yếu nhất, câu hay sai, gợi ý bài tuần tới | Giữ động lực, học có trọng tâm | Nhỏ |
| 7 | **Đồng bộ nhiều thiết bị** (iPhone + iPad + máy tính) | Tiện, không sợ mất tiến độ | Vừa |
| 8 | Đóng gói thành **app iOS thật** (TestFlight) | Micro/nhận diện ổn định hơn chế độ web, có thông báo nhắc học | Lớn, cần tài khoản Apple Developer 99 USD/năm |

## 6. Cấu trúc thư mục (cho lần sửa sau)

- `index.html` — giao diện, màu, chữ
- `js/speech.js` — giọng đọc, ghi âm, nhận diện, **chấm phát âm** (cơ bản + Azure)
- `js/lesson.js` — các dạng bài, dựng bài học, bài test đầu vào
- `js/app.js` — các màn hình
- `js/ai.js` — Gia sư AI (Claude)
- `js/store.js` — lưu tiến độ, lịch ôn tập
- `data/unit-01..12.js` — nội dung 12 tập (thêm tập mới: chép khuôn ở đầu `unit-01.js`)
- `data/pron-data.js` — 12 bài phát âm · `data/placement-test.js` — ngân hàng câu test
- `data/cmudict.txt` — từ điển phát âm CMU (nguồn mở, Carnegie Mellon University)
