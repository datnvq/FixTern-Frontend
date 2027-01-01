// The only error goiApi throws. Screens can show thongBao to the user as is.
export class LoiApi extends Error {
  constructor(
    readonly ma: string, // for code to recognise the error
    readonly thongBao: string,
  ) {
    super(`${ma}: ${thongBao}`);
    this.name = "LoiApi";
  }
}

// Sends a GET request. T is a promise made by the caller, not checked here.
// fetch is a parameter so this can be tested without a running backend.
export async function goiApi<T>(
  duongDan: string,
  fetcher: typeof fetch = fetch,
): Promise<T> {
  let response: Response;
  try {
    response = await fetcher(duongDan);
  } catch {
    throw new LoiApi(
      "MAT_KET_NOI",
      "Không kết nối được, bạn kiểm tra mạng rồi thử lại.",
    );
  }

  // Not every response is JSON: when the backend is down, Next.js answers
  // with plain text.
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw loiHeThong();
  }

  if (response.ok) return body as T;
  if (laLoiTuBackend(body)) throw new LoiApi(body.ma, body.thongBao);
  throw loiHeThong();
}

// Same code and message as the backend uses for its own 5xx errors.
function loiHeThong(): LoiApi {
  return new LoiApi(
    "LOI_HE_THONG",
    "Hệ thống đang gặp sự cố, bạn thử lại sau.",
  );
}

function laLoiTuBackend(
  body: unknown,
): body is { ma: string; thongBao: string } {
  return (
    typeof body === "object" &&
    body !== null &&
    "ma" in body &&
    typeof body.ma === "string" &&
    "thongBao" in body &&
    typeof body.thongBao === "string"
  );
}
