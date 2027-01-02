import { goiApi } from "./goi-api";

// One exercise in the list. Kept in step by hand with the backend's BaiView.
// The bug type is left out on purpose: showing it early gives away the answer.
export interface Bai {
  id: number;
  slug: string; // used in the page address, e.g. gio-hang
  tieuDe: string;
  co: "nho" | "vua" | "project";
  doKho: 1 | 2 | 3;
}

// Throws LoiApi when the call fails.
export function layDanhSachBai(fetcher?: typeof fetch): Promise<Bai[]> {
  return goiApi<Bai[]>("/api/bai", fetcher);
}
