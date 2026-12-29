# anhvutt151.github.io

Trang GitHub Pages tĩnh. Nội dung chính là tài liệu tự học song ngữ Anh–Việt trong `course_role_dev/`.

## Chạy thử

Không có build, dependency hay test. Mở thẳng file `.html`, hoặc chạy `python -m http.server` ở gốc repo. Giữ trang là một file HTML độc lập, CSS và JS nằm bên trong.

## Sửa tài liệu

- Mỗi tài liệu có một cặp `.md` và `.html` cùng tên, không tự đồng bộ. Sửa nội dung thì sửa cả hai; chỉ đổi CSS/JS thì không cần sửa `.md`. Stop hook `.claude/hooks/check-sync.mjs` sẽ nhắc nếu quên.
- Giữ tiếng Anh và tiếng Việt khớp nhau. Trong `.md`, bản dịch nằm sau `*VI:*`; trong `.html`, mỗi cặp câu là `.pair` chứa `.en` và `.vi`.
- Sửa có trọng tâm, không format lại toàn bộ file HTML.

## Không làm mất dữ liệu người đọc

Tiến độ và ghi chú lưu trong `localStorage`, khóa `ai-cap-lim`.

- Không đổi khóa này hoặc các id `ch-N` của chương.
- Checklist, ô ghi chú và câu tự chấm được lưu theo thứ tự xuất hiện (`c0`, `n0`, `q0`…). Thêm, xóa hoặc đổi chỗ ở giữa trang sẽ làm lệch dữ liệu cũ; hãy báo người dùng trước khi làm.
- Tài liệu mới phải dùng khóa `localStorage` riêng.

## Giấy phép

Giữ nguyên phần ghi nguồn Anthropic, bản quyền và CC BY-NC-SA 4.0 trong cả hai file.

## Commit

Commit message không được có các từ "claude", "opus", "sonnet" (không phân biệt hoa thường), kể cả trong dòng `Co-Authored-By`. Hook `.claude/hooks/check-commit-msg.mjs` sẽ chặn nếu có.
