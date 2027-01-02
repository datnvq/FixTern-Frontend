"use client";

import { useEffect, useState } from "react";
import { layDanhSachBai, type Bai } from "@/lib/api/bai";
import { LoiApi } from "@/lib/api/goi-api";

// Exactly one of these is true at any time, so the page cannot show a list and
// an error together.
type TrangThai =
  | { loai: "dang-tai" }
  | { loai: "xong"; danhSach: Bai[] }
  | { loai: "loi"; thongBao: string };

const tenCo: Record<Bai["co"], string> = {
  nho: "Nhỏ",
  vua: "Vừa",
  project: "Project",
};

// Temporary page to prove the frontend, backend and database work together.
// The real exercise list (KB-01) replaces it.
export default function Home() {
  const [trangThai, setTrangThai] = useState<TrangThai>({ loai: "dang-tai" });

  useEffect(() => {
    layDanhSachBai()
      .then((danhSach) => setTrangThai({ loai: "xong", danhSach }))
      .catch((loi: unknown) =>
        setTrangThai({
          loai: "loi",
          thongBao:
            loi instanceof LoiApi ? loi.thongBao : "Có lỗi, bạn tải lại trang.",
        }),
      );
  }, []);

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-3xl font-bold">FixTern</h1>
      <h2 className="mt-6 text-xl font-semibold">Danh sách bài</h2>
      <div className="mt-4">
        <NoiDung trangThai={trangThai} />
      </div>
    </main>
  );
}

function NoiDung({ trangThai }: { trangThai: TrangThai }) {
  if (trangThai.loai === "dang-tai") {
    return <p role="status">Đang tải danh sách bài…</p>;
  }
  if (trangThai.loai === "loi") {
    return <p role="alert">{trangThai.thongBao}</p>;
  }
  if (trangThai.danhSach.length === 0) {
    return <p>Chưa có bài nào.</p>;
  }
  return (
    <ul className="space-y-3">
      {trangThai.danhSach.map((bai) => (
        <li key={bai.id} className="rounded border p-4">
          <p className="font-medium">{bai.tieuDe}</p>
          <p className="text-sm">
            Cỡ: {tenCo[bai.co]} · Độ khó: {bai.doKho}/3
          </p>
        </li>
      ))}
    </ul>
  );
}
