# FixTern Frontend

@AGENTS.md

Next.js, TypeScript, Tailwind. Quy tắc chung của dự án nằm ở `../CLAUDE.md`.

- Gọi API bằng đường dẫn `/api/...`; `next.config.ts` chuyển tiếp sang backend (`BACKEND_URL`).
- Cổng khi chạy trên máy: 3000. Backend chạy ở 3001.
- Đáp án và gợi ý không được nằm trong code frontend.
- Lệnh: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
- Comment trong code viết bằng tiếng Anh. Người dùng tự commit, agent không commit hay push.
- Trước khi giao cho người dùng commit: chạy lint, typecheck, test, build như CI.
