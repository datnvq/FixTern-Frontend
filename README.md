# FixTern Frontend

Giao diện của FixTern. Next.js, TypeScript, Tailwind.

## Cần có

- Node.js 26 (xem file `.nvmrc`). Kiểm tra bằng `node -v`.

Nếu PowerShell báo `npm.ps1 cannot be loaded because running scripts is disabled on this system`, chạy một lần lệnh sau rồi thử lại:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Không muốn đổi cài đặt thì gõ `npm.cmd` thay cho `npm`.

## Chạy trên máy

Chạy backend trước (repo FixTern-Backend, cổng 3001), rồi:

```bash
npm install
npm run dev
```

Mở http://localhost:3000, thấy "Backend đang chạy." là hai bên đã nối được.

Backend ở địa chỉ khác thì chép `.env.example` thành `.env.local` và sửa `BACKEND_URL`.

## Kiểm tra

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
