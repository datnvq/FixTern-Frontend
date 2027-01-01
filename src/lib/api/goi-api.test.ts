import { describe, expect, it } from "vitest";
import { goiApi } from "./goi-api";

describe("goiApi", () => {
  it("gọi đúng địa chỉ và trả về dữ liệu", async () => {
    let calledUrl: unknown;
    const fakeFetch = async (url: unknown) => {
      calledUrl = url;
      return Response.json([{ id: 1 }]);
    };

    expect(await goiApi("/api/bai", fakeFetch)).toEqual([{ id: 1 }]);
    expect(calledUrl).toBe("/api/bai");
  });

  it("giữ nguyên ma và thongBao mà backend trả về", async () => {
    const fakeFetch = async () =>
      Response.json(
        { ma: "CHUA_DANG_NHAP", thongBao: "Bạn cần đăng nhập để tiếp tục." },
        { status: 401 },
      );

    await expect(goiApi("/api/bai", fakeFetch)).rejects.toMatchObject({
      name: "LoiApi",
      ma: "CHUA_DANG_NHAP",
      thongBao: "Bạn cần đăng nhập để tiếp tục.",
    });
  });

  it("báo mất kết nối khi không gửi được yêu cầu", async () => {
    const fakeFetch = async () => {
      throw new TypeError("Failed to fetch");
    };

    await expect(goiApi("/api/bai", fakeFetch)).rejects.toMatchObject({
      name: "LoiApi",
      ma: "MAT_KET_NOI",
      thongBao: "Không kết nối được, bạn kiểm tra mạng rồi thử lại.",
    });
  });

  // Each of these must not leak a raw error to the user.
  it.each([
    {
      truongHop: "lỗi không phải JSON",
      response: () => new Response("Internal Server Error", { status: 500 }),
    },
    {
      truongHop: "lỗi JSON thiếu ma và thongBao",
      response: () => Response.json({ message: "x" }, { status: 400 }),
    },
    {
      truongHop: "lỗi JSON là null",
      response: () => Response.json(null, { status: 500 }),
    },
    {
      truongHop: "thành công nhưng không phải JSON",
      response: () => new Response("<html></html>"),
    },
  ])("báo lỗi hệ thống khi phản hồi là $truongHop", async ({ response }) => {
    const fakeFetch = async () => response();

    await expect(goiApi("/api/bai", fakeFetch)).rejects.toMatchObject({
      name: "LoiApi",
      ma: "LOI_HE_THONG",
      thongBao: "Hệ thống đang gặp sự cố, bạn thử lại sau.",
    });
  });
});
