"use client";

import { useEffect, useState } from "react";
import { checkBackend, type BackendStatus } from "@/lib/health";

const messages: Record<BackendStatus | "loading", string> = {
  loading: "Đang kiểm tra backend…",
  ok: "Backend đang chạy.",
  error: "Không gọi được backend.",
};

export default function Home() {
  const [status, setStatus] = useState<BackendStatus | "loading">("loading");

  useEffect(() => {
    checkBackend().then(setStatus);
  }, []);

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-3xl font-bold">FixTern</h1>
      <p className="mt-4" role="status">
        {messages[status]}
      </p>
    </main>
  );
}
