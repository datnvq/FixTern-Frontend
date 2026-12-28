import { describe, expect, it } from "vitest";
import { checkBackend } from "./health";

describe("checkBackend", () => {
  it("báo ok khi backend trả về ok", async () => {
    const fakeFetch = async () => Response.json({ status: "ok" });

    expect(await checkBackend(fakeFetch)).toBe("ok");
  });

  it("báo lỗi khi backend trả mã lỗi", async () => {
    const fakeFetch = async () =>
      Response.json({ status: "ok" }, { status: 500 });

    expect(await checkBackend(fakeFetch)).toBe("error");
  });

  it("báo lỗi khi không gọi được backend", async () => {
    const fakeFetch = async () => {
      throw new Error("mất mạng");
    };

    expect(await checkBackend(fakeFetch)).toBe("error");
  });
});
