# JapanVocab

Web học từ vựng JLPT N5 theo giáo trình Minna no Nihongo (bài 1–25), giải nghĩa bằng tiếng Việt. Mở `index.html` bằng trình duyệt hoặc bật GitHub Pages cho repo.

## Tính năng
- **Học thẻ** theo lặp lại ngắt quãng (ôn lại sau 1, 3, 7, 14, 30, 60 ngày). Từ mới có thẻ giới thiệu, sau đó phải nhớ đúng 2 lần mới tính là đã học.
- **Luyện tập** với 4 chế độ: Trắc nghiệm, Nghe, Gõ từ (gõ romaji, tự đổi sang kana), Điền câu (điền từ vào câu ví dụ).
- **Câu ví dụ** kèm bản dịch và phát âm cho từng từ.
- **Từ hay quên** được gom riêng để ôn tập trung; có thể ghi mẹo nhớ cho từng từ.
- **Chuỗi ngày học** và mục tiêu mỗi ngày.
- **Sao lưu / chuyển máy**: xuất và nhập tiến độ bằng file hoặc mã.

## Cấu trúc
- `data.js`: từ vựng, mỗi dòng `kana|kanji|nghĩa`
- `examples.js`: câu ví dụ, mỗi dòng `kana|câu tiếng Nhật|bản dịch` (cùng thứ tự với `data.js`)
- `app.js`: logic của web
- `index.html`: giao diện
