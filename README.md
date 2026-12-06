# JapanVocab

Web học từ vựng, ngữ pháp và kanji JLPT N5 theo giáo trình Minna no Nihongo (bài 1–25), giải nghĩa bằng tiếng Việt. Mở `index.html` bằng trình duyệt hoặc bật GitHub Pages cho repo.

## Tính năng
Web có 4 mục: **Từ vựng** (Học thẻ, Luyện tập, Danh sách), **Ngữ pháp** (Bài học, Luyện tập), **Kanji** (Bảng chữ, Luyện tập) và **Tiến độ**.

- **Học thẻ** theo lặp lại ngắt quãng (ôn lại sau 1, 3, 7, 14, 30, 60 ngày). Từ mới có thẻ giới thiệu, sau đó phải nhớ đúng 2 lần mới tính là đã học.
- **Luyện tập** với 4 chế độ: Trắc nghiệm, Nghe, Gõ từ (gõ romaji, tự đổi sang kana), Điền câu (điền từ vào câu ví dụ).
- **Câu ví dụ** kèm bản dịch và phát âm cho từng từ.
- **Ngữ pháp** bài 1–25 (129 mẫu câu): phần *Bài học* giải thích bằng tiếng Việt kèm ví dụ có phát âm; phần *Luyện tập* chọn từ điền vào chỗ trống (256 câu), lịch ôn lại giống từ vựng. Bản dịch chỉ hiện sau khi trả lời để không lộ đáp án.
- **Furigana**: trong phần Ngữ pháp, mọi mẫu câu, ví dụ, câu luyện và đáp án có chữ kanji đều có cách đọc nhỏ phía trên, bật/tắt bằng ô "Hiện furigana". Câu hỏi "chữ này đọc là gì" không hiện furigana trong 「」.
- **Kanji** (104 chữ N5, xếp theo bài xuất hiện trong từ vựng Minna): *Bảng chữ* có âm Hán Việt, nghĩa, âm On/Kun và từ ví dụ (bấm vào chữ để xem chi tiết); *Luyện tập* có 3 dạng: nhìn chữ chọn âm Hán Việt và nghĩa, nhìn âm Hán Việt chọn chữ, đọc từ có chữ đó. Lịch ôn lại giống từ vựng.
- **Từ hay quên** được gom riêng để ôn tập trung; có thể ghi mẹo nhớ cho từng từ.
- **Chuỗi ngày học** và mục tiêu mỗi ngày.
- **Sao lưu / chuyển máy**: xuất và nhập tiến độ bằng file hoặc mã.

## Cấu trúc
- `data.js`: từ vựng, mỗi dòng `kana|kanji|nghĩa`
- `examples.js`: câu ví dụ, mỗi dòng `kana|câu tiếng Nhật|bản dịch` (cùng thứ tự với `data.js`)
- `grammar.js`: ngữ pháp theo bài, mỗi mẫu gồm `p` (mẫu câu), `m` (nghĩa), `e` (giải thích), `ex` (ví dụ `[câu, bản dịch]`), `q` (câu luyện `[câu có ＿＿, đáp án, [3 đáp án sai], bản dịch]`; đáp án `∅` nghĩa là không cần điền gì)
- `kanji.js`: kanji, mỗi dòng `chữ|bài|âm Hán Việt|nghĩa|âm On|âm Kun|từ thêm` (từ thêm dạng `từ=cách đọc=nghĩa;…`; từ ví dụ còn lại được lấy tự động từ `data.js`)
- `furigana.js`: cách đọc cho câu trong `grammar.js`, dạng `{漢字|かな}`; được tạo tự động, không sửa tay
- `tools/build-furigana.js`: tạo lại `furigana.js` sau khi sửa `grammar.js`. Chạy `npm install kuromoji && node tools/build-furigana.js`; cách đọc sai thì thêm vào bảng `FIX` trong file này
- `app.js`: logic của web
- `index.html`: giao diện
