# FixTern Frontend

Giao diện của FixTern. Next.js, TypeScript, Tailwind.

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
