import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FixTern",
  description: "Luyện đọc code lạ, tìm lỗi và sửa lỗi.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
