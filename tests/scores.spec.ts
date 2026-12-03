import http from "node:http";
import { expect, test } from "@playwright/test";

function postRaw(body: string): Promise<{ status: number; json: unknown }> {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: 3000,
        path: "/api/scores",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode ?? 0,
            json: JSON.parse(Buffer.concat(chunks).toString()),
          });
        });
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}

test.describe("Score API", () => {
  test("accepts a score and does not store it", async ({ request }) => {
    const response = await request.post("/api/scores", {
      data: { score: 1200 },
    });

    expect(response.ok()).toBeTruthy();
    expect(await response.json()).toEqual({ ok: true, stored: false });
  });

  test("accepts a score of zero", async ({ request }) => {
    const response = await request.post("/api/scores", {
      data: { score: 0 },
    });

    expect(response.ok()).toBeTruthy();
    expect(await response.json()).toEqual({ ok: true, stored: false });
  });

  test("rejects a non-integer score", async ({ request }) => {
    const response = await request.post("/api/scores", {
      data: { score: 1.5 },
    });

    expect(response.status()).toBe(400);
    expect(await response.json()).toEqual({
      ok: false,
      error: "Score must be a non-negative integer",
    });
  });

  test("rejects a negative score", async ({ request }) => {
    const response = await request.post("/api/scores", {
      data: { score: -1 },
    });

    expect(response.status()).toBe(400);
  });

  test("rejects invalid JSON", async () => {
    const response = await postRaw("{");

    expect(response.status).toBe(400);
    expect(response.json).toEqual({
      ok: false,
      error: "Invalid JSON",
    });
  });
});
