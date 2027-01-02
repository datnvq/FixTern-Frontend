import { describe, expect, it } from "vitest";
import { layDanhSachBai, type Bai } from "./bai";

describe("layDanhSachBai", () => {
  it("gọi /api/bai và trả về danh sách bài", async () => {
    const danhSach: Bai[] = [
      { id: 1, slug: "gio-hang", tieuDe: "Giỏ hàng", co: "nho", doKho: 1 },
    ];
    let calledUrl: unknown;
    const fakeFetch = async (url: unknown) => {
      calledUrl = url;
      return Response.json(danhSach);
    };

    expect(await layDanhSachBai(fakeFetch)).toEqual(danhSach);
    expect(calledUrl).toBe("/api/bai");
  });

  it("để lỗi của goiApi đi tiếp tới nơi gọi", async () => {
    const fakeFetch = async () => {
      throw new TypeError("Failed to fetch");
    };

    await expect(layDanhSachBai(fakeFetch)).rejects.toMatchObject({
      name: "LoiApi",
      ma: "MAT_KET_NOI",
    });
  });
});
