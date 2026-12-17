# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (bài được thực hiện với Codex theo yêu cầu; không dùng Claude Code).

- Họ tên: người nộp tự điền
- Lớp: người nộp tự điền
- Bản Claude Code (`claude --version`): không sử dụng Claude Code
- Chế độ đã dùng: Codex; không phải Claude Manual
- Ngày làm: 2026-12-18

## 1. Nhật ký

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Trong lúc chuẩn bị, mã `rename` đã được thêm vào working copy trước khi commit Lần 0. Đã gỡ phần đó, amend commit Lần 0 chỉ còn app cốt lõi; sau đó mới thêm `rename` ở Lần 1. | `git show --stat 0a412ed`: commit Lần 0 chỉ thêm `todo.js`; `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`. | Sửa: tách phần rename ra khỏi commit Lần 0 trước khi tiếp tục. |
| 1 | Không thấy chỗ hỏng trong `rename`; tên rỗng và số sai bị từ chối, trạng thái việc được giữ. | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`. | Giữ: test lần 0 và 1 đều qua. |
| 2 | Không thấy chỗ hỏng ở hạn; ngày lịch được kiểm tra độc lập múi giờ, hạn được giữ qua `done` và `rename`. | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`. | Giữ: test lần 0 đến 2 đều qua. |
| 3 | Không thấy chỗ hỏng ở `delete`; xóa không dùng lại số và lệnh sai không đổi dữ liệu. | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`. | Giữ: test lần 0 đến 3 đều qua. |

## 2. Số liệu từng lần

Số liệu được ghi sau khi phần mã của lần đó hoàn tất, trước khi xử lý tiếp.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi hoàn tất (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `todo.js` | 8/8 | 8/8 | 1 yêu cầu cho Codex | 0 |
| 1 | `todo.js` | 12/12 | 12/12 | 1 yêu cầu cho Codex | 0 |
| 2 | `todo.js` | 19/19 | 19/19 | 1 yêu cầu cho Codex | 0 |
| 3 | `todo.js` | 25/25 | 25/25 | 1 yêu cầu cho Codex | 0 |
